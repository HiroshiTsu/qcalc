package com.android.billingclient.api;
public class Purchase {
    public static class PurchaseState { public static final int PURCHASED = 1, PENDING = 2; }
    public java.util.List<String> getProducts() { return java.util.Collections.emptyList(); }
    public int getPurchaseState() { return 0; }
    public boolean isAcknowledged() { return true; }
    public String getPurchaseToken() { return ""; }
}
