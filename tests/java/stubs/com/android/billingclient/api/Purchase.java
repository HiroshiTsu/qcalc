package com.android.billingclient.api;
public class Purchase {
    public static class PurchaseState { public static final int PURCHASED = 1, PENDING = 2; }
    /** (Billing 9.2.1) */
    public static class Product {
        private final String id;
        public Product(String id) { this.id = id; }
        public String getProductId() { return id; }
    }
    private final java.util.List<Product> products = new java.util.ArrayList<>();
    private int state;
    private String token = "";
    public Purchase() { }
    public Purchase(String product, int state) { products.add(new Product(product)); this.state = state; }
    public Purchase(String product, int state, String token) { this(product, state); this.token = token; }
    public java.util.List<Product> getProductsList() { return products; }
    public int getPurchaseState() { return state; }
    public boolean isAcknowledged() { return true; }
    public String getPurchaseToken() { return token; }
}
