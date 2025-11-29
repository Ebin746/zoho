import axios from "axios";
console.log("ENV DOMAIN:", process.env.SHOPIFY_STORE_DOMAIN);
console.log("ENV TOKEN:", process.env.SHOPIFY_ADMIN_TOKEN);

const store = process.env.SHOPIFY_STORE_DOMAIN
const version = process.env.SHOPIFY_API_VERSION || "2025-10";
const token = process.env.SHOPIFY_ADMIN_TOKEN

if (!store || !token) {
  console.warn("SHOPIFY_STORE_DOMAIN or SHOPIFY_ADMIN_TOKEN not set in .env");
}

export const shopify = axios.create({
  baseURL: `https://${store}/admin/api/${version}`,
  headers: {
    "X-Shopify-Access-Token": token,
    "Content-Type": "application/json"
  },
  timeout: 10000
});
