# RetailIQ — Frontend demo

A frontend-only e-commerce analytics application built with React, Vite and Apache ECharts. No authentication, backend, external API, or database.

## Run locally
```bash
npm install
npm run dev
```

```bash
npm run build
```

## Demo
Open the landing page and select **Explore live demo**, or upload a CSV / Excel file. The application parses the first Excel sheet in browser memory and provides a column-mapping step. Data is reset on refresh or when starting a new sample session. Sample data is synthetic.

Required columns: product, date, quantity, unit price. Additional fields: order ID, category, status, payment, customer ID, unit cost, total discount, channel. Missing order status is treated as delivered; missing order ID gives each row a unique ID. Currency is displayed in INR; no currency conversion is performed. Net revenue counts delivered rows less discounts. Gross profit is unavailable without cost data. Reports export CSV; PDF uses browser printing.

Pages: Home, Upload, Overview, Sales, Products, Transactions, Customers, Comparisons, Data Explorer, Reports.
