package com.android.billingclient.api;
public class QueryProductDetailsParams {
    public static Builder newBuilder() { return new Builder(); }
    public static class Builder { public Builder setProductList(java.util.List<Product> l) { return this; } public QueryProductDetailsParams build() { return new QueryProductDetailsParams(); } }
    public static class Product {
        public static Builder newBuilder() { return new Builder(); }
        public static class Builder { public Builder setProductId(String s) { return this; } public Builder setProductType(String s) { return this; } public Product build() { return new Product(); } }
    }
}
