package com.android.billingclient.api;
/** A stand-in for Google Play: a test sets how the connection ends (setup) and that there is no purchase. */
public class BillingClient {
    public static class BillingResponseCode { public static final int OK = 0, USER_CANCELED = 1, SERVICE_UNAVAILABLE = 2, BILLING_UNAVAILABLE = 3, ITEM_UNAVAILABLE = 4, ITEM_ALREADY_OWNED = 7, NETWORK_ERROR = 12, FEATURE_NOT_SUPPORTED = -2, SERVICE_DISCONNECTED = -1; }
    public static class ProductType { public static final String INAPP = "inapp"; }
    public static int setup = BillingResponseCode.OK;
    public static QueryProductDetailsResult products = new QueryProductDetailsResult();
    /** What Google Play has. */
    public static java.util.List<Purchase> purchases = new java.util.ArrayList<>();
    /** The service goes away before it is connected (setup is not told). */
    public static boolean lost;
    private boolean ready;
    /** ((2.3.1, WA-4, WA-6) the client that cannot be made so many times; the connection that throws; who is told of purchases last; and with
     * hold, the questions of the purchases (and the connections) that wait for the test to answer them, in the order they were asked) */
    public static int broken;
    public static boolean throwing, hold, holdConnect;
    public static PurchasesUpdatedListener updates;
    public static final java.util.List<PurchasesResponseListener> asked = new java.util.ArrayList<>();
    public static final java.util.List<Runnable> connections = new java.util.ArrayList<>();
    public static void answer(int k, int code, java.util.List<Purchase> list) { asked.get(k).onQueryPurchasesResponse(new BillingResult(code), list); }
    public static void fresh() { broken = 0; throwing = hold = holdConnect = lost = false; setup = launch = BillingResponseCode.OK; products = new QueryProductDetailsResult(); asked.clear(); connections.clear(); purchases = new java.util.ArrayList<>(); }
    public static Builder newBuilder(android.content.Context c) { return new Builder(); }
    public static class Builder {
        public Builder setListener(PurchasesUpdatedListener l) { updates = l; return this; }
        public Builder enablePendingPurchases(PendingPurchasesParams p) { return this; }
        public Builder enableAutoServiceReconnection() { return this; }
        public BillingClient build() { if (broken > 0) { broken--; throw new IllegalStateException("billing"); } return new BillingClient(); }
    }
    public boolean isReady() { return ready; }
    public void startConnection(final BillingClientStateListener l) { if (throwing) throw new SecurityException("bind"); if (holdConnect) { connections.add(() -> { ready = true; l.onBillingSetupFinished(new BillingResult(BillingResponseCode.OK)); }); return; } if (lost) { l.onBillingServiceDisconnected(); return; } ready = setup == BillingResponseCode.OK; l.onBillingSetupFinished(new BillingResult(setup)); }
    public void endConnection() { ready = false; }
    public void queryProductDetailsAsync(QueryProductDetailsParams p, ProductDetailsResponseListener l) { l.onProductDetailsResponse(new BillingResult(BillingResponseCode.OK), products); }
    public void queryPurchasesAsync(QueryPurchasesParams p, PurchasesResponseListener l) { if (hold) { asked.add(l); return; } l.onQueryPurchasesResponse(new BillingResult(BillingResponseCode.OK), purchases); }
    public static int bought;
    /** How the purchase screen begins. */
    public static int launch = BillingResponseCode.OK;
    public BillingResult launchBillingFlow(android.app.Activity a, BillingFlowParams p) { bought++; return new BillingResult(launch); }
    public void acknowledgePurchase(AcknowledgePurchaseParams p, AcknowledgePurchaseResponseListener l) { }
}
