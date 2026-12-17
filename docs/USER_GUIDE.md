# CampusGo User Guide

CampusGo is a mobile prototype for campus food, drinks, stationery, and printing orders. Wallet payments, print fulfillment, and delivery progress are simulations; the app does not contact university systems, stores, or couriers.

## Start the app

1. Install Node.js, open a terminal in the project folder, and run `npm install`.
2. Start Expo with `npx expo start`.
3. Open the project with a compatible Expo Go app or a configured Android/iOS emulator.

## Create an account and sign in

1. Choose **Create account** and enter your name, university email, 9-digit university ID, faculty, phone number, and password.
2. The university email must use `@ua.edu.lb`; the ID accepts exactly nine digits; the password must have at least six characters.
3. Sign in with the same ID and password. An account must be registered on this device first.

Accounts are stored locally on the device for this demonstration. Passwords are not hashed; use demo credentials only.

## Browse and add products

1. On Home, use the category chips or search to find a store or product.
2. Open a store to see its hours, preparation time, and products grouped by category.
3. Select **Details and customize** on an available product. Choose a size, any listed extras, and a quantity, then review the calculated price.
4. Add the item to your cart. A cart can contain items from one store at a time. If you switch stores, confirm the prompt to replace the current cart.
5. Change quantities or remove items in Cart. The subtotal must be at least **$2.00** before checkout; delivery fees and any free-delivery threshold are shown in the totals.

## Submit a printing request

1. Open **Printing service** and choose **Type text** to enter or paste text, or **Attach PDF** to select a local PDF and enter a document title.
2. Set the number of printed pages (1–200), copies, color mode, single- or double-sided output, and binding. Optional instructions can be added.
3. Check the displayed price and add the print job to your cart. Printing requests also follow the $2 minimum order subtotal.

The prototype keeps the typed text or selected local file reference with the demo order. It does not upload the document to a print office or create a real print job.

## Choose delivery and payment

1. From Cart, continue to Checkout once the minimum is met.
2. Select one of the six campus buildings, then choose a floor and classroom. Optionally name the location (for example, **My Lab**) so it can be saved for next time.
3. Choose an enabled class break. Passed breaks and breaks that do not leave enough preparation and delivery time are disabled. The app rechecks the selected break when the order is submitted.
4. Choose Campus Wallet or cash on delivery and review the subtotal, delivery fee, and payable total.
5. Place the order. An insufficient wallet balance requires choosing cash or adding funds in the Wallet screen.

Delivery times, courier details, and cash/wallet handling are simulated. The Home summary shows the next eligible break based on the current cart's store, or the quickest-preparation store when the cart is empty.

## Orders, tracking, and wallet

- **Orders** shows order history and supports status/store filters, reorder, and opening order details.
- Tracking progress and courier/ETA details are simulated. Orders may be cancelled while their status is **Received**; wallet refunds are also simulated.
- A rating and optional comment can be submitted for a delivered order.
- **Wallet** shows the demo balance, supports simulated top-ups, and lists transactions.
- **Account/Profile** shows account details and saved locations. Sign out returns to the sign-in screen; it does not erase the locally saved account.

## Sample data and source

Stores, products, opening hours, buildings, floors, class breaks, and prices are in `src/data/campus.json`. The account and order state is managed in `src/context/AppContext.js` and persisted through `src/services/storage.js` with AsyncStorage.

This is a local prototype: there is no real university authentication, secure server-side account storage, payment processor, print-shop integration, courier dispatch, or GPS tracking.
