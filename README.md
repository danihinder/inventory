# Inventory

Mobile PWA for warehouse inventory counts – runs directly in the phone browser, no app store needed.

**App URL:** `https://danihinder.github.io/inventory/`

---

## Install

**Android (Chrome):**
Address bar → ⋮ menu → "Add to Home screen"

**iOS (Safari):**
Share icon → "Add to Home Screen"

The app also works without installation directly in the browser.

---

## How to use

The bar at the bottom switches between the three areas: **Search**, **Warehouses** and **Inventory**.
The app reopens where you left off. An orange dot on **Inventory** means a count is in progress.

### 1. Start an inventory

Tap **Inventory** in the bar at the bottom.

**📋 Planned – you received a list from the back office**

1. In Outlook, save the Excel attachment to the files on your phone
2. In the app, tap **Open Back Office List** and select the saved file

Keep the warehouse code in the filename, e.g. `Inventory CHU.8678 Edubook.xlsx` – the app uses it to detect the warehouse.

**⚡ Spontaneous – no list needed**

Select the warehouse you want to count and tap **Start Without List**.
The app creates the list itself from the latest stock data. The date of that data is shown;
a red warning appears if it is more than 14 days old.

### 2. Scan items

Tap **Start Scanning** and hold the barcode in the center of the frame.

- Only **7- or 10-digit** item numbers are accepted (Code 128 and Code 39). Other barcodes on the label, such as the country code, are ignored.
- After a successful scan, enter the quantity and tap **Add**. The scanner is ready for the next item right away.
- A red **"already added"** message means the label you just counted is still in view. Move it away to scan the next item. After a moment, the same item can be scanned again.
- Use 🔦 for the flashlight and 📷 to switch the camera, if your phone supports it.
- **Sound** turns beep and vibration on or off.

If a barcode is damaged or cannot be read, type the number into **Manual Entry** below the scan button.

To correct a quantity, change it in the **Counted Items** list. Set it to 0 to remove the item.

### 3. Merge with a colleague

When several people count the same warehouse, each person starts the same inventory on their own phone. Then:

1. Person A: **Merge with Colleague** → **Show QR Code**
2. Person B: **Merge with Colleague** → **Scan Colleague's QR Code** → scan the code on Person A's phone
3. The quantities are added together

You can keep counting and merge again later: only the difference is added, nothing is counted twice.
Do not tap **Start New Inventory** in between – the app would treat it as a new count.

One QR code holds about 590 different items. The app warns you before the limit is reached.

### 4. Send the result

Tap **Send Filled XLSX**.

**iPhone:** The share sheet opens. Choose Outlook and paste the recipients – the app has already copied them. The subject is shown below the button.

**Android:** The file is saved to **Downloads**. Then:

1. Tap **Open Email** – recipients, CC and subject are already filled in
2. **Attach the file** from Downloads
3. Send

Afterwards, tap **Start New Inventory** to begin a new count. This deletes the current count from the phone.

### Search

Results appear while you type and narrow down with every character:

- **Number:** any part of the item number, e.g. `10701`
- **Text:** any part of the description, e.g. `valve`
- **Combined:** all words must match, e.g. `valve 1070`

Tap a result to see the details, or scan a barcode.

**Favorites:** Tap the ★ next to a part to save it – the star turns yellow. **★ only** shows just your favorites. When the search field is empty, your favorites are listed right away. They are stored only on your phone.
Shows which warehouses carry the part and their current stock levels.

### Warehouses

Browse all items in any warehouse with their stock levels and age.

---

## Good to know

- The count is stored only on your phone and survives closing or reloading the app.
- After the first use with an internet connection, the app also works offline.
- The app updates itself. The current version is shown at the top as **Build**.
- The app does not collect any usage data.

---

<img width="30%" height="2036" alt="grafik" src="https://github.com/user-attachments/assets/2542d00f-db7b-4ce6-b180-b362411000bb" />
<img width="30%" height="2286" alt="grafik" src="https://github.com/user-attachments/assets/82a19913-5d63-4421-96ca-e329ba42c420" />
<img width="30%" height="2286" alt="grafik" src="https://github.com/user-attachments/assets/2fffacce-e33b-42c1-ac27-844ede6e4110" />
<img width="30%" height="2286" alt="grafik" src="https://github.com/user-attachments/assets/2ad6863d-6a7d-4cf6-b15d-8cc07743e0f9" />
<img width="30%" height="2226" alt="grafik" src="https://github.com/user-attachments/assets/a9d33fcb-b75b-4c09-95f1-1974d7a32f43" />
