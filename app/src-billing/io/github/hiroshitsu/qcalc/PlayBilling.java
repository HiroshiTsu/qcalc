package io.github.hiroshitsu.qcalc;

import android.app.Activity;
import android.content.Context;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.AcknowledgePurchaseResponseListener;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.ProductDetailsResponseListener;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesResponseListener;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryProductDetailsResult;
import com.android.billingclient.api.QueryPurchasesParams;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The purchase of QCalc Pro in Google Play (Google Play Billing Library 8): the one-time product
 * Pro.PRODUCT_ID. Only built when the app is built with the library (see Pro.java, app/build.gradle);
 * Pro loads this class by its name.
 *
 * A purchase is acknowledged after it is paid (Google Play refunds purchases that are not
 * acknowledged within three days). Purchases are asked for at the start and whenever the app
 * comes back to the screen, so that a purchase made outside the app (a promo code in the Play
 * Store, a pending payment that was completed) is found, and a refunded one is no longer counted.
 *
 * (2.3.1, WA-6) What Google Play tells is taken in the order it was asked (number(), told()): a question takes its number when it is
 * asked, a purchase when it is told, and an answer older than what is known already is not used. Until 2.3.0 a question asked before the
 * purchase and answered after it, with "none", took the purchase back. Only a whole list that was read, asked after all that is known,
 * can say that there is no purchase (any more).
 */
final class PlayBilling implements Pro.Store, PurchasesUpdatedListener {

    private final Pro.Owner owner;
    private final BillingClient client;
    private ProductDetails details;
    private boolean connecting, userAsked;
    private final List<Runnable> waiting = new ArrayList<Runnable>();
    /** The last number given (number()), the number of what is known, and whether the screen is gone (end()): under order. */
    private final Object order = new Object();
    private int numbers, known;
    private boolean closed;

    PlayBilling(Context context, Pro.Owner owner) {
        this.owner = owner;
        client = BillingClient.newBuilder(context.getApplicationContext())
                .setListener(this)
                .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                .enableAutoServiceReconnection()
                .build();
    }

    @Override
    public void start() {
        refresh();
    }

    @Override
    public void refresh() {
        whenReady(new Runnable() {
            @Override
            public void run() {
                if (details == null) queryDetails(null);
                queryPurchases(false);
            }
        }, false);
    }

    @Override
    public void restore() {
        // ((2.2.1, fix/java-stop-221) that the user asked goes with the question itself. It was kept in a field until the answer: when
        // Google Play could not be reached, the next question (the app shown again) said "No purchase of QCalc Pro was found")
        whenReady(new Runnable() {
            @Override
            public void run() {
                queryPurchases(true);
            }
        }, true);
    }

    @Override
    public void buy(final Activity activity) {
        whenReady(new Runnable() {
            @Override
            public void run() {
                ProductDetails d;
                synchronized (PlayBilling.this) {
                    d = details;
                }
                if (d != null) launch(activity, d);
                else queryDetails(activity);
            }
        }, true);
    }

    @Override
    public void end() {
        synchronized (order) {
            closed = true; // (first: an answer on its way changes nothing any more)
        }
        synchronized (this) {
            waiting.clear();
        }
        try {
            client.endConnection();
        } catch (RuntimeException ignored) {
            // (not connected)
        }
    }

    /** Runs the task once the connection to Google Play is ready. */
    private void whenReady(Runnable task, boolean asked) {
        if (isClosed()) return; // quiet-ok: the screen that asked is gone
        synchronized (this) {
            if (!client.isReady()) {
                if (asked) userAsked = true;
                waiting.add(task);
                if (connecting) return;
                connecting = true;
                task = null;
            }
        }
        if (task != null) {
            task.run();
            return;
        }
        BillingClientStateListener told = new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(BillingResult result) {
                boolean ok = result.getResponseCode() == BillingClient.BillingResponseCode.OK;
                ended(ok, ok ? null : problem(result));
            }

            @Override
            public void onBillingServiceDisconnected() {
                // (2.2.1, NG-231) before it was connected: what was asked for has failed, as any other failure. It waited for the next
                // connection until then: the purchase screen opened by itself when the app was shown again, minutes after the tap
                ended(false, CANNOT_CONNECT);
            }
        };
        try {
            client.startConnection(told);
        } catch (RuntimeException e) {
            // (2.3.1, WA-4) a failure as the others: the app closed at its start, and what was asked next waited for ever
            ended(false, CANNOT_CONNECT);
        }
    }

    private static final String CANNOT_CONNECT = Pro.CANNOT_CONNECT;

    /** The connection is ready (what waited for it is done), or it failed: what waited is dropped, and said when the user asked for it. */
    private void ended(boolean ok, String problem) {
        List<Runnable> tasks;
        boolean report;
        synchronized (this) {
            if (!connecting) return; // (a connection lost later: the library connects again by itself)
            connecting = false;
            tasks = new ArrayList<Runnable>(waiting);
            waiting.clear();
            report = userAsked;
            userAsked = false;
        }
        if (isClosed()) return; // quiet-ok: the screen that asked is gone
        if (ok) for (Runnable t : tasks) t.run();
        else if (report) owner.message(problem);
    }

    /** The price, and with an activity the purchase screen after it. */
    private void queryDetails(final Activity buyWith) {
        QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                .setProductList(Collections.singletonList(QueryProductDetailsParams.Product.newBuilder()
                        .setProductId(Pro.PRODUCT_ID)
                        .setProductType(BillingClient.ProductType.INAPP)
                        .build()))
                .build();
        client.queryProductDetailsAsync(params, new ProductDetailsResponseListener() {
            @Override
            public void onProductDetailsResponse(BillingResult result, QueryProductDetailsResult found) {
                ProductDetails d = null;
                if (result.getResponseCode() == BillingClient.BillingResponseCode.OK && found != null) {
                    for (ProductDetails p : found.getProductDetailsList()) {
                        if (Pro.PRODUCT_ID.equals(p.getProductId())) d = p;
                    }
                }
                if (d == null) {
                    if (buyWith != null) owner.message(result.getResponseCode() == BillingClient.BillingResponseCode.OK
                            ? "QCalc Pro cannot be bought right now" : problem(result));
                    return;
                }
                synchronized (PlayBilling.this) {
                    details = d;
                }
                ProductDetails.OneTimePurchaseOfferDetails offer = d.getOneTimePurchaseOfferDetails();
                if (offer != null) owner.price(offer.getFormattedPrice());
                if (buyWith != null) launch(buyWith, d);
            }
        });
    }

    private void launch(final Activity activity, final ProductDetails d) {
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (isClosed() || Review.gone(activity)) return; // quiet-ok: the screen that asked is gone
                BillingFlowParams.ProductDetailsParams.Builder product =
                        BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(d);
                // the offer the user can buy (Library 8: one-time products have purchase options)
                String token = offerToken(d);
                if (token != null) product.setOfferToken(token);
                BillingFlowParams params = BillingFlowParams.newBuilder()
                        .setProductDetailsParamsList(Collections.singletonList(product.build()))
                        .build();
                BillingResult r = client.launchBillingFlow(activity, params);
                int code = r.getResponseCode();
                if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) queryPurchases(true); // (the user is at the Buy button: what came of it is said)
                else if (code != BillingClient.BillingResponseCode.OK
                        && code != BillingClient.BillingResponseCode.USER_CANCELED) owner.message(problem(r));
            }
        });
    }

    /** Results of the purchase screen. */
    @Override
    public void onPurchasesUpdated(BillingResult result, List<Purchase> purchases) {
        int code = result.getResponseCode();
        if (code == BillingClient.BillingResponseCode.OK && purchases != null) {
            told(number(), purchases, false, false);
        } else if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
            queryPurchases(true);
        } else if (code != BillingClient.BillingResponseCode.USER_CANCELED) {
            owner.message(problem(result));
        }
    }

    private int number() {
        synchronized (order) {
            return ++numbers;
        }
    }

    private boolean isClosed() {
        synchronized (order) {
            return closed;
        }
    }

    /** The purchases asked for; report: the user asked (Restore, or Buy of what is there already), so that none, or a failure, is said. */
    private void queryPurchases(final boolean report) {
        final int number = number();
        client.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build(),
                new PurchasesResponseListener() {
                    @Override
                    public void onQueryPurchasesResponse(BillingResult result, List<Purchase> purchases) {
                        boolean read = result.getResponseCode() == BillingClient.BillingResponseCode.OK;
                        if (!read || purchases == null) {
                            // keep what is known (no network, for example)
                            if (report) owner.message(read ? CANNOT_CONNECT : problem(result));
                            return;
                        }
                        told(number, purchases, true, report);
                    }
                });
    }

    /**
     * What Google Play told of the purchases: owned, pending or none; acknowledges a new purchase. number: its place in the order; whole:
     * all there are (a question answered), so that no purchase of Pro in it means that there is none; not whole: those just made.
     */
    private void told(int number, List<Purchase> purchases, boolean whole, boolean report) {
        boolean owned = false, pending = false;
        String waits = null;
        for (Purchase p : purchases) {
            if (!isPro(p)) continue;
            if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) owned = true;
            else if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) {
                pending = true;
                waits = p.getPurchaseToken();
            }
        }
        if (!whole && !owned && !pending) return; // quiet-ok: a purchase of something else says nothing of Pro
        boolean late;
        synchronized (order) {
            if (closed) return; // quiet-ok: the screen that asked is gone, and the next one asks itself
            late = number < known;
            if (!late) {
                known = number;
                owner.owned(owned, pending);
            }
        }
        if (late) {
            if (report) queryPurchases(true); // (the user waits for an answer: asked again)
            return;
        }
        for (Purchase p : purchases) {
            if (isPro(p) && p.getPurchaseState() == Purchase.PurchaseState.PURCHASED && !p.isAcknowledged()) acknowledge(p);
        }
        // (once for each purchase: it was said every time the app was shown again until the payment was made. The Pro panel says it as long as it waits)
        if (!owned && pending) {
            if (owner.newPending(waits) || report) owner.message("The payment is pending. QCalc Pro will be unlocked when it is complete.");
        } else if (!owned && report) owner.message("No purchase of QCalc Pro was found");
    }

    // (2.2.1: getProducts() is deprecated since Billing 9.2.1; getProductsList() reads the same purchase, also of an older Google Play)
    private static boolean isPro(Purchase p) {
        for (Purchase.Product x : p.getProductsList()) if (Pro.PRODUCT_ID.equals(x.getProductId())) return true;
        return false;
    }

    private void acknowledge(Purchase p) {
        AcknowledgePurchaseParams params = AcknowledgePurchaseParams.newBuilder()
                .setPurchaseToken(p.getPurchaseToken())
                .build();
        client.acknowledgePurchase(params, new AcknowledgePurchaseResponseListener() {
            @Override
            public void onAcknowledgePurchaseResponse(BillingResult result) {
                // if this fails, the next query of the purchases tries again
            }
        });
    }

    /** The offer token of the purchase option to buy: the backward-compatible one, else the first. */
    private static String offerToken(ProductDetails d) {
        ProductDetails.OneTimePurchaseOfferDetails offer = d.getOneTimePurchaseOfferDetails();
        if (offer != null && offer.getOfferToken() != null) return offer.getOfferToken();
        List<ProductDetails.OneTimePurchaseOfferDetails> all = d.getOneTimePurchaseOfferDetailsList();
        if (all != null) {
            for (ProductDetails.OneTimePurchaseOfferDetails o : all) {
                if (o.getOfferToken() != null) return o.getOfferToken();
            }
        }
        return null;
    }

    /** A message for a result that is not OK. */
    private static String problem(BillingResult r) {
        switch (r.getResponseCode()) {
            case BillingClient.BillingResponseCode.BILLING_UNAVAILABLE:
            case BillingClient.BillingResponseCode.FEATURE_NOT_SUPPORTED:
                return "Google Play is not available on this device";
            case BillingClient.BillingResponseCode.SERVICE_UNAVAILABLE:
            case BillingClient.BillingResponseCode.SERVICE_DISCONNECTED:
            case BillingClient.BillingResponseCode.NETWORK_ERROR:
                return CANNOT_CONNECT;
            case BillingClient.BillingResponseCode.ITEM_UNAVAILABLE:
                return "QCalc Pro cannot be bought right now";
            default:
                return "The purchase could not be completed (" + r.getResponseCode() + ")";
        }
    }
}
