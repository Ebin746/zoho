// src/services/googleSheets.service.js
import { google } from "googleapis";
import fs from "fs";

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets.readonly"];

function getAuth() {
  const keyFile = process.env.SHEETS_KEYFILE_PATH;

  if (!keyFile || !fs.existsSync(keyFile)) {
    throw new Error("Google Sheets key file not found. Check SHEETS_KEYFILE_PATH.");
  }

  return new google.auth.GoogleAuth({
    keyFile,
    scopes: SCOPES
  });
}

export async function readDeals() {
  const spreadsheetId = process.env.SHEET_ID;
  const range = process.env.SHEET_RANGE;

  if (!spreadsheetId) throw new Error("Missing SHEET_ID in .env");

  const auth = getAuth();
  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range
  });

  const rows = response.data.values || [];

  if (rows.length < 2) return [];

  const headers = rows[0];
  const data = rows.slice(1);

  // convert rows to objects
  const items = data.map(row => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = row[i] || null;
    });
    return obj;
  });

  // group variants by product_id
  const productMap = new Map();

  for (const row of items) {
    const pid = row.product_id;
    if (!pid) continue;

    const variant = {
      id: Number(row.variant_id),
      title: row.variant_title,
      price: row.variant_price,
      compare_at_price: row.variant_compare_at_price,
      sku: row.variant_sku
    };

    if (!productMap.has(pid)) {
      productMap.set(pid, {
        id: Number(pid),
        title: row.title,
        description: row.description,
        image: row.image,
        product_url: row.product_url,
        variants: []
      });
    }

    productMap.get(pid).variants.push(variant);
  }

  return Array.from(productMap.values());
}
