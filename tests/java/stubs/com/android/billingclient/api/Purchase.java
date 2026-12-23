package com.android.billingclient.api;
public class Purchase {
    public static class PurchaseState { public static final int PURCHASED = 1, PENDING = 2; }
    public static class Product { public String getProductId() { return ""; } } // (Billing 9.2.1)
    public java.util.List<Product> getProductsList() { return java.util.Collections.emptyList(); }
    public int getPurchaseState() { return 0; }
    public boolean isAcknowledged() { return true; }
    public String getPurchaseToken() { return ""; }
}
