import Papa from "papaparse";
import * as XLSX from "xlsx";
export const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home & Living",
  "Beauty",
  "Accessories",
];
const catalog = [
  ["Wireless earbuds", "Electronics", 2499, 1290],
  ["Smartwatch", "Electronics", 3999, 2200],
  ["Bluetooth speaker", "Electronics", 1899, 900],
  ["USB-C power bank", "Electronics", 1499, 720],
  ["Classic sneakers", "Fashion", 2999, 1550],
  ["Cotton essentials tee", "Fashion", 899, 340],
  ["Everyday backpack", "Fashion", 1999, 880],
  ["Ceramic mug set", "Home & Living", 799, 340],
  ["Desk lamp", "Home & Living", 1699, 750],
  ["Glass water bottle", "Home & Living", 699, 240],
  ["Daily skincare kit", "Beauty", 1299, 500],
  ["Hydrating serum", "Beauty", 1099, 420],
  ["Travel grooming kit", "Beauty", 1499, 650],
  ["Leather card holder", "Accessories", 849, 280],
  ["Polarized sunglasses", "Accessories", 1599, 670],
  ["Canvas tote", "Accessories", 599, 200],
];
export function demoData() {
  let seed = 462;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  let rows = [];
  const months = [126, 151, 177, 192, 222, 278];
  for (let m = 0; m < 6; m++)
    for (let i = 0; i < months[m]; i++) {
      const p = catalog[Math.floor(rnd() * catalog.length)],
        r = rnd(),
        status =
          r < 0.055
            ? "Cancelled"
            : r < 0.105
              ? "Returned"
              : r < 0.15
                ? "Pending"
                : "Delivered";
      const date = new Date(
        Date.UTC(
          2026,
          m,
          1 + Math.floor(rnd() * new Date(2026, m + 1, 0).getDate()),
        ),
      )
        .toISOString()
        .slice(0, 10);
      const qty = 1 + Math.floor(rnd() * 3),
        price = p[2],
        discount = rnd() < 0.26 ? Math.round(price * qty * 0.1) : 0;
      rows.push({
        id: "ORD-" + (10001 + rows.length),
        product: p[0],
        category: p[1],
        date,
        qty,
        price,
        cost: p[3],
        discount,
        status,
        payment: [
          "UPI",
          "Credit card",
          "Debit card",
          "Cash on delivery",
          "Wallet",
        ][Math.floor(rnd() * 5)],
        customer: "CUS-" + (1001 + Math.floor(rnd() * 480)),
        channel: ["Online store", "Marketplace", "Social commerce"][
          Math.floor(rnd() * 3)
        ],
      });
    }
  return rows.sort((a, b) => a.date.localeCompare(b.date));
}
export const fields = [
  {
    key: "product",
    label: "Product name",
    req: true,
    aliases: [
      "product",
      "productname",
      "item",
      "itemname",
      "description",
      "title",
      "sku",
    ],
  },
  {
    key: "date",
    label: "Order date",
    req: true,
    aliases: [
      "date",
      "orderdate",
      "transactiondate",
      "purchasedate",
      "invoicedate",
      "createdat",
      "timestamp",
    ],
  },
  {
    key: "qty",
    label: "Quantity",
    req: true,
    aliases: ["qty", "quantity", "units", "unitssold", "quantitysold"],
  },
  {
    key: "price",
    label: "Unit price",
    req: true,
    aliases: [
      "price",
      "unitprice",
      "sellingprice",
      "sellingrate",
      "rate",
      "unitcostprice",
      "salesprice",
    ],
  },
  {
    key: "id",
    label: "Order ID",
    aliases: [
      "id",
      "orderid",
      "order",
      "transactionid",
      "invoice",
      "invoiceno",
      "invoicenumber",
    ],
  },
  {
    key: "category",
    label: "Category",
    aliases: ["category", "productcategory", "department"],
  },
  {
    key: "status",
    label: "Order status",
    aliases: ["status", "orderstatus", "transactionstatus"],
  },
  {
    key: "payment",
    label: "Payment method",
    aliases: ["payment", "paymentmethod", "paymenttype", "modeofpayment"],
  },
  {
    key: "customer",
    label: "Customer ID",
    aliases: ["customer", "customerid", "customername", "buyer", "email"],
  },
  {
    key: "cost",
    label: "Unit cost",
    aliases: ["cost", "unitcost", "costprice", "purchaseprice"],
  },
  {
    key: "discount",
    label: "Total discount",
    aliases: ["discount", "discountamount", "totaldiscount"],
  },
  {
    key: "channel",
    label: "Sales channel",
    aliases: ["channel", "saleschannel", "platform", "source"],
  },
];
const normalize = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
export function autoMap(headers) {
  return Object.fromEntries(
    fields.map((f) => [
      f.key,
      headers.find((h) => f.aliases.includes(normalize(h))) || "",
    ]),
  );
}
export async function readFile(file) {
  if (file.size > 20 * 1024 * 1024)
    throw Error("Please choose a file smaller than 20 MB.");
  let raw, headers;
  if (/\.csv$/i.test(file.name)) {
    const res = Papa.parse(await file.text(), {
      header: true,
      skipEmptyLines: "greedy",
      transformHeader: (h) => h.trim(),
    });
    if (res.errors.some((e) => e.type === "Quotes"))
      throw Error(
        "The CSV contains broken quotes. Please check its formatting.",
      );
    raw = res.data;
    headers = res.meta.fields || [];
  } else if (/\.xlsx?$/i.test(file.name)) {
    const book = XLSX.read(await file.arrayBuffer(), {
      type: "array",
      cellDates: true,
    });
    const sheet = book.Sheets[book.SheetNames[0]];
    raw = XLSX.utils.sheet_to_json(sheet, { defval: "", raw: true });
    headers = Object.keys(raw[0] || {});
  } else throw Error("Choose a CSV, XLSX or XLS file.");
  if (!raw.length || !headers.length)
    throw Error("The file contains no data rows.");
  return { raw, headers, name: file.name, map: autoMap(headers) };
}
function number(v) {
  if (v === undefined || v === null || String(v).trim() === "") return NaN;
  return Number(String(v).replace(/[₹$€,£\s]/g, ""));
}
function iso(v) {
  if (v instanceof Date && !isNaN(v)) return v.toISOString().slice(0, 10);
  if (typeof v === "number" && v > 20000 && v < 90000)
    return new Date((v - 25569) * 86400000).toISOString().slice(0, 10);
  let str = String(v || "").trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(str) && !isNaN(Date.parse(str)))
    return str.slice(0, 10);
  let d = new Date(str);
  return isNaN(d) ? null : d.toISOString().slice(0, 10);
}
export function parseMapped(raw, map) {
  let invalid = 0;
  const rows = raw.flatMap((r, i) => {
    const get = (k) => (map[k] ? r[map[k]] : ""),
      product = String(get("product") || "").trim(),
      date = iso(get("date")),
      qty = number(get("qty")),
      price = number(get("price")),
      cost = number(get("cost")),
      discount = number(get("discount"));
    if (
      !product ||
      !date ||
      !Number.isFinite(qty) ||
      qty <= 0 ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      invalid++;
      return [];
    }
    let s = String(get("status") || "Delivered")
        .trim()
        .toLowerCase(),
      status = /cancel|failed|void/.test(s)
        ? "Cancelled"
        : /return|refund/.test(s)
          ? "Returned"
          : /pending|processing|shipped|unpaid/.test(s)
            ? "Pending"
            : /delivered|completed|paid|success|fulfilled/.test(s)
              ? "Delivered"
              : s === "delivered"
                ? "Delivered"
                : "Other";
    return [
      {
        id: String(get("id") || "ROW-" + (i + 1)),
        product,
        date,
        qty,
        price,
        cost: Number.isFinite(cost) && cost >= 0 ? cost : null,
        discount: Number.isFinite(discount) ? Math.max(0, discount) : 0,
        category: String(get("category") || "Uncategorized"),
        status,
        payment: String(get("payment") || "Unspecified"),
        customer: String(get("customer") || ""),
        channel: String(get("channel") || "Unspecified"),
      },
    ];
  });
  return { rows, invalid };
}
export const revenue = (r) =>
  r.status === "Delivered" ? Math.max(0, r.qty * r.price - r.discount) : 0;
export const money = (n) =>
  n == null
    ? "—"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(n);
export const count = (n) => new Intl.NumberFormat("en-IN").format(n);
export const sum = (rows, fn) => rows.reduce((a, r) => a + fn(r), 0);
export const group = (rows, key) => {
  const g = {};
  for (const r of rows) {
    const k = typeof key === "function" ? key(r) : r[key];
    (g[k] ??= []).push(r);
  }
  return g;
};
export function stats(rows) {
  const completed = rows.filter((r) => r.status === "Delivered"),
    orders = new Set(rows.map((r) => r.id)).size,
    delivered = new Set(completed.map((r) => r.id)).size,
    rev = sum(rows, revenue),
    units = sum(completed, (r) => r.qty),
    profit =
      completed.length && completed.every((r) => r.cost !== null)
        ? sum(completed, (r) => revenue(r) - r.cost * r.qty)
        : null;
  return {
    rev,
    orders,
    delivered,
    units,
    profit,
    aov: delivered ? rev / delivered : 0,
    returns: new Set(
      rows.filter((r) => r.status === "Returned").map((r) => r.id),
    ).size,
    customers: new Set(rows.map((r) => r.customer).filter(Boolean)).size,
  };
}
export function monthly(rows) {
  return Object.entries(group(rows, (r) => r.date.slice(0, 7)))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => ({
      key: k,
      label: new Date(k + "-01T12:00:00").toLocaleDateString("en", {
        month: "short",
        year: "2-digit",
      }),
      ...stats(v),
    }));
}
export function ranking(rows, key) {
  return Object.entries(group(rows, key))
    .map(([name, v]) => ({ name, ...stats(v) }))
    .sort((a, b) => b.rev - a.rev);
}
export function downloadCSV(rows, name = "retailiq-data.csv") {
  const csv = Papa.unparse(rows, { escapeFormulae: true });
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8;" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
