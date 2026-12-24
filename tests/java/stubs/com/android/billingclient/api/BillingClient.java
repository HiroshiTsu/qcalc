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
    public static Builder newBuilder(android.content.Context c) { return new Builder(); }
    public static class Builder {
        public Builder setListener(PurchasesUpdatedListener l) { return this; }
        public Builder enablePendingPurchases(PendingPurchasesParams p) { return this; }
        public Builder enableAutoServiceReconnection() { return this; }
        public BillingClient build() { return new BillingClient(); }
    }
    public boolean isReady() { return ready; }
    public void startConnection(BillingClientStateListener l) { if (lost) { l.onBillingServiceDisconnected(); return; } ready = setup == BillingResponseCode.OK; l.onBillingSetupFinished(new BillingResult(setup)); }
    public void endConnection() { ready = false; }
    public void queryProductDetailsAsync(QueryProductDetailsParams p, ProductDetailsResponseListener l) { l.onProductDetailsResponse(new BillingResult(BillingResponseCode.OK), products); }
    public void queryPurchasesAsync(QueryPurchasesParams p, PurchasesResponseListener l) { l.onQueryPurchasesResponse(new BillingResult(BillingResponseCode.OK), purchases); }
    public static int bought;
    public BillingResult launchBillingFlow(android.app.Activity a, BillingFlowParams p) { bought++; return new BillingResult(BillingResponseCode.OK); }
    public void acknowledgePurchase(AcknowledgePurchaseParams p, AcknowledgePurchaseResponseListener l) { }
}
