# Smart Retail Guardian — Web App Prototype

A responsive, offline-first retail management web application prototype built with HTML, CSS and vanilla JavaScript.

## Included working features
- Dashboard with sales, credit, stock and expiry summaries
- Product CRUD (add, edit, delete)
- Customer registration and outstanding credit summary
- Cash, credit and partial-payment sales recording
- Stock reduction when a sale is saved
- Customer reminder message preparation with SMS and WhatsApp hand-off links
- Expiry date tracking and low-stock indicators
- Local notification/event list
- Rule-based sales/stock insights (not a trained ML model)
- Demo safety panel (simulated readings only)
- IndexedDB local persistence and service-worker app-shell caching
- Owner profile popup with editable owner name, shop name, phone, email and shop address (saved locally)
- JSON backup export/import

## New: Barcode Scanner and Shop Expenses
**Barcode Scanner**
- New *Barcode Scanner* page: scan (or type) a barcode to find a product, then *Sell this item*, *Add stock* or *Edit product*. Unknown barcodes offer *Add as new product* with the barcode pre-filled.
- *Sales & Billing*: a "Scan barcode" box and Camera button add items to the bill. The camera stays open, so you can scan item after item. USB / Bluetooth scanners work too: click the box, scan, and the scanner's Enter key adds the item.
- *Products*: a Camera button beside the SKU / Barcode field fills it from a scan, and saving warns if another product already uses that barcode.
- Camera scanning uses the browser's built-in BarcodeDetector where available (Chrome / Android) and otherwise the bundled ZXing library (`zxing.min.js`, works offline). The browser only allows the camera on **https://** or **localhost**.
- Products match on their *SKU / Barcode* field, so enter the real barcode number there (the demo products use made-up codes such as MIL-001).

**Shop Expenses**
- New *Shop Expenses* page: add, edit and delete expenses (date, category, amount, payment method, description, notes), filter by month and category, see totals, a category breakdown and **net profit** (sales profit minus expenses), and export the list as CSV.
- Dashboard shows *This Month's Expenses* and *This Month's Net Profit*.
- Do not record stock purchases as expenses: their cost is already counted in the sales profit.
- Expenses are included in JSON backup / restore and in "Delete all records". Older backups still import fine.
- English, Tamil and Sinhala texts are included for both features.

## New: Voice input (one mic per form)
- Every form has one **Speak to fill** mic at the top: Sale, Customer, Product, Expense, Customer payment, Add stock and My Profile. The Barcode Scanner page and the Expenses filters have one too. List pages also have **By voice / Voice sale** buttons that open the form and start listening at once.
- Say everything in one go; the whole form is filled. You can name the fields (“name Kumar, phone 0771234567, address Vavuniya”) or, for simple forms, just speak naturally (“Electricity 3500 cash yesterday”, “Kumar 0771234567”).
- **Sale:** “Customer Kumar, 2 Milk Packet, 3 Sugar, credit, paid 500, due 25 December” picks the customer, adds each product with its quantity, and sets payment type, amount paid and due date. “New customer Ravi phone 0765555555” creates a new customer.
- Works in English, Tamil and Sinhala (switch language in the listening panel). Numbers (“five hundred”, “ஐநூறு”), dates (“yesterday”, “15 December 2026”), digits read out one by one, and “name at gmail dot com” are understood.
- Product and customer names must be spoken the way they are saved (an English product name is best spoken in English).
- Needs a browser with speech recognition (Chrome / Edge / Android Chrome / Safari), microphone permission and an internet connection. Not available in Firefox or offline.

## Run it
Service workers and PWA features require localhost or HTTPS. From this folder run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. You can also use VS Code Live Server. Avoid opening `index.html` by double-clicking it; localhost is the recommended way to run the app and enables service-worker/PWA features.

## Important limitations before real-world deployment
1. **Cloud sync is not connected yet.** IndexedDB stores data in this browser profile. Add a secure backend and sync queue before using across multiple devices.
2. **Customer SMS/WhatsApp are not auto-sent.** The reminder screen opens the phone's SMS composer or WhatsApp with a prepared message. Automatic sending requires a server-side SMS/WhatsApp Business provider integration, consent and credentials. Never put provider API secrets in frontend JavaScript.
3. **Credit due dates:** the sales form records a due date and the app creates a local due notification when the app is opened after the due date. A background server scheduler and automatic customer messaging are not implemented.
4. **Safety readings are simulated.** Real fire/temperature monitoring requires suitable certified sensors, ESP32 firmware, secure gateway/API and independent alarms. This web app is not a life-safety device.
5. **AI insights are rule-based summaries**, not trained machine learning. A real forecasting model needs historical data and validation.
6. Add authentication, authorization, encryption, audit logs, input validation, server-side backups, privacy controls and legal review before handling real customer/financial data.

## Suggested next implementation stage
- Backend API (Node.js/Express or Python/FastAPI)
- PostgreSQL or Firebase cloud database
- Device/user authentication and shop-specific access control
- Conflict-safe offline sync using unique transaction IDs and idempotent server writes
- Due-date scheduler and FCM/SMS/WhatsApp provider integration
- ESP32 telemetry ingestion endpoint
- Validated ML forecasting service


## Update notes
- Fixed the database startup bug: the app now stores the resolved IndexedDB connection rather than the initialization Promise. This was the main cause of the empty page.
- Added a visible error panel if local storage or page rendering fails, instead of leaving the content area blank.
- Updated the service-worker cache version so browsers fetch the corrected application files.

## Simple and Advanced modes
The top bar includes a Mode selector. Simple mode is the default and hides the advanced AI Insights and Shop Safety demo pages to keep the daily workflow uncluttered. Advanced mode displays all existing modules. The selected mode is remembered in this browser using localStorage. This is a front-end usability setting, not a user-role or security permission system.

## Language selection
Use the language button in the top bar to switch the entire interface between English and Tamil. The choice is saved in this browser and remains selected after refresh.


## Record deletion controls
- Delete individual products, sales, customers, notifications and safety logs from their relevant screens.
- Deleting a sale restores its sold quantities to product stock and removes sale-linked notifications.
- A customer with sales history cannot be deleted until the linked sales are deleted.
- Reports & Backup includes a two-step confirmed option to delete all shop records from this browser. The owner profile and app preferences are retained.
