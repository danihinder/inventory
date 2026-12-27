# 📦 Inventory Scanner

Find parts, check stock in every warehouse and count inventories with your phone.
Runs in the browser, no app store and no login needed.

**Open the app: [danihinder.github.io/inventory](https://danihinder.github.io/inventory/)**

| | |
|---|---|
| [Install](#install) | Put the app on your home screen |
| [Search](#search) | Which warehouse has the part I need? |
| [Warehouses](#warehouses) | What is in this warehouse? |
| [Inventory](#inventory) | Count a warehouse and send the result |
| [Where the data comes from](#where-the-data-comes-from) | How current are the stock levels? |
| [Good to know](#good-to-know) | Offline use, updates, privacy |
| [About this project](#about-this-project) | Who is behind it, feedback |

---

## Install

Open the [app link](https://danihinder.github.io/inventory/) on your phone, then add it to the home screen. The app also works without this step, directly in the browser.

### Android – Chrome

1. Open the **⋮** menu and tap **Installieren und Verknüpfung erstellen** (Install and create shortcut)
2. Tap **Installieren** (Install)
3. Confirm with **Installieren**

<p>
<img src="https://danihinder.github.io/inventory/docs/img/install-android-chrome-1.png" width="23%" alt="Chrome menu with the install entry highlighted">
<img src="https://danihinder.github.io/inventory/docs/img/install-android-chrome-2.png" width="23%" alt="Choice between install and shortcut">
<img src="https://danihinder.github.io/inventory/docs/img/install-android-chrome-3.png" width="23%" alt="Confirm the installation">
<img src="https://danihinder.github.io/inventory/docs/img/icon-android.png" width="16%" alt="App icon on the Android home screen">
</p>

### Android – Firefox

Open the **⋮** menu and tap **App zum Startbildschirm hinzufügen** (Add app to home screen).

<img src="https://danihinder.github.io/inventory/docs/img/install-android-firefox.png" width="23%" alt="Firefox menu with the home screen entry highlighted">

### iPhone

Open the **Share** menu of the browser and tap **Add to Home Screen**.

<p>
<img src="https://danihinder.github.io/inventory/docs/img/install-ios.png" width="23%" alt="iPhone share menu with Add to Home Screen highlighted">
<img src="https://danihinder.github.io/inventory/docs/img/icon-ios.png" width="16%" alt="App icon on the iPhone home screen">
</p>

---

The bar at the bottom switches between **Search**, **Warehouses** and **Inventory**.
The app always reopens where you left off.

## Search

Results appear while you type and narrow down with every character:

- **Number:** any part of the item number, e.g. `107005`
- **Text:** any part of the description, e.g. `filter`
- **Combined:** all words must match, e.g. `filter 107005`
- **Barcode:** tap 📷 and scan the label

Tap a result to see which warehouses have the part. **QOH** is the stock on hand, **MIN** the reorder quantity.

**Favorites:** Tap the ★ next to a part, it turns yellow. Your favorites are listed whenever the search field is empty. **★ only** searches only within your favorites.

<p>
<img src="https://danihinder.github.io/inventory/docs/img/search.png" width="30%" alt="Search results for filter 107005">
<img src="https://danihinder.github.io/inventory/docs/img/part.png" width="30%" alt="Stock of one part in all warehouses">
<img src="https://danihinder.github.io/inventory/docs/img/search-favorites.png" width="30%" alt="Search within favorites only">
</p>

**⚙ Filter warehouses** hides warehouses you are not interested in.

**ℹ️** explains the text colors: the paler the text, the longer the part has been in stock. It also shows the date of the stock data.

<p>
<img src="https://danihinder.github.io/inventory/docs/img/filter.png" width="30%" alt="Select the warehouses to show">
<img src="https://danihinder.github.io/inventory/docs/img/colors.png" width="30%" alt="Colors by storage duration and date of the data">
</p>

---

## Warehouses

Select a warehouse to see all its parts. Tap a part to see where else it is in stock.

<img src="https://danihinder.github.io/inventory/docs/img/warehouse.png" width="30%" alt="Parts list of one warehouse">

---

## Inventory

### 1. Start

**📋 Planned – you received a list from the back office**

1. In Outlook, save the Excel attachment to the files on your phone
2. In the app, tap **Open Back Office List** and select the saved file

Keep the warehouse code in the file name, e.g. `Inventory CHU.8678 Edubook.xlsx`. The app uses it to detect the warehouse.

**⚡ Spontaneous – no list needed**

Select the warehouse and tap **Start Without List**. The app creates the list from the latest stock data. A red warning appears if that data is more than 14 days old.

<img src="https://danihinder.github.io/inventory/docs/img/start.png" width="30%" alt="Start a planned or spontaneous inventory">

### 2. Count

1. Tap **Start Scanning**. The first time, allow access to the camera
2. Hold the barcode in the center of the frame
3. Enter the quantity and tap **Add**. The scanner is ready for the next part right away

<p>
<img src="https://danihinder.github.io/inventory/docs/img/camera-ios.png" width="30%" alt="Allow camera access on the iPhone">
<img src="https://danihinder.github.io/inventory/docs/img/quantity.png" width="30%" alt="Enter the quantity">
<img src="https://danihinder.github.io/inventory/docs/img/scan-photo.jpg" width="30%" alt="Red message: part already added">
</p>

- **Red "already added" message:** the label you just counted is still in view. Move it away and scan the next part.
- **Same part in another place?** Just scan it again, the quantity is added.
- **Barcode damaged?** Type the number into **Manual Entry**.
- **Too dark or blurry?** Use 🔦 for the flashlight and 📷 to switch the camera, if your phone supports it.
- **Wrong quantity?** Correct it in the **Counted Items** list. Set it to 0 to remove the part.

<img src="https://danihinder.github.io/inventory/docs/img/counting.png" width="30%" alt="List of counted items">

### 3. Count together (optional)

Each person starts the same inventory on their own phone. To combine the counts:

1. Person A: **Merge with Colleague** → **Show QR Code**
2. Person B: **Merge with Colleague** → **Scan Colleague's QR Code**

Person B now has the total of both counts and sends the result.

<p>
<img src="https://danihinder.github.io/inventory/docs/img/merge.png" width="30%" alt="Merge screen">
<img src="https://danihinder.github.io/inventory/docs/img/merge-qr.png" width="30%" alt="QR code with the own count">
</p>

You can keep counting and merge again later: only the difference is added, nothing is counted twice. Do not tap **Start New Inventory** in between, the app would treat it as a new count.

One QR code holds about 590 different items. The app warns you before the limit is reached.

### 4. Send

Tap **Send Filled XLSX**.

**Android**

1. The file is saved to **Downloads**
2. Tap **Open Email**. Recipients and subject are already filled in
3. **Attach the file** from Downloads and send the email

**iPhone**

1. The share sheet opens. Choose **Outlook**
2. Paste the recipients, the app has already copied them
3. Check the subject (it is shown below the button) and send the email

<p>
<img src="https://danihinder.github.io/inventory/docs/img/send.png" width="30%" alt="Send button with recipients and subject">
<img src="https://danihinder.github.io/inventory/docs/img/send-android.png" width="30%" alt="Android: steps to send the email">
</p>

### 5. Start the next one

**Start New Inventory** deletes the current count from your phone. Send the result first.

<img src="https://danihinder.github.io/inventory/docs/img/new-inventory.png" width="30%" alt="Confirm deleting the current inventory">

---

## Where the data comes from

The stock data is updated **once a week**. It is the same data we all receive in the weekly inventory email: it is extracted from that email automatically and transferred to the app.

Changes made since then are not included. To see how current the data is, tap **ℹ️** in Search or Warehouses and look for **Data as of**.

---

## Good to know

- **Your count** is stored only on your phone and survives closing the app. The same goes for your favorites.
- **Offline:** After the first use with an internet connection, the app also works without one.
- **Updates** install themselves. The current version is shown at the top as **Build**.
- **Privacy:** The app does not collect any usage data.

---

## About this project

This app is a vibe-coded hobby project of mine and has nothing to do with Canon. It only works with our own warehouse list, so it is not suitable for other departments.

It is not a secret, but there is no need to shout it from the rooftops either.

Found a bug or have an idea for improving it? I am grateful for any feedback.
