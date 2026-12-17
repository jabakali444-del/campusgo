# CampusGo - Antonine Campus Delivery

CampusGo is a React Native and Expo mobile prototype for Université Antonine. It lets students and staff browse campus stores, order food and supplies, submit printing jobs, and arrange simulated delivery to campus locations.

## App screenshots

| Browse campus stores | Customize an item |
| --- | --- |
| <img src="docs/01-browse.webp" alt="CampusGo home and campus store list" width="240"> | <img src="docs/02-customize.webp" alt="Product options for size, extras, and quantity" width="240"> |

| Schedule and pay | Track your order |
| --- | --- |
| <img src="docs/03-checkout.webp" alt="Checkout with a class break, payment options, and order total" width="240"> | <img src="docs/04-tracking.webp" alt="Order tracking with simulated delivery progress" width="240"> |

Screenshots show different orders from the CampusGo demo.

## Current capabilities

- Local account registration with name, `@ua.edu.lb` email, faculty, phone, password, and a 9-digit numeric university ID.
- Sign-in using the registered university ID and password. Unknown IDs and incorrect passwords are rejected.
- Store and product browsing, text search, category filters, product images, store opening rules, and out-of-stock handling.
- Product details include applicable size and extras options, quantity selection, and a calculated price.
- Cart quantity controls, one-store-per-cart restriction, a $2 minimum subtotal for every order, delivery fees, and free-delivery threshold.
- Printing requests can use text typed or pasted into the app, or a selected PDF. Configure printed page count, copies, black-and-white or color, single or double-sided output, binding, and optional instructions. The text/PDF reference and settings are stored with the local demo order but are not sent to a printer.
- Checkout with all six campus buildings, floors and rooms, named saved locations, disabled ineligible delivery breaks, timing revalidation, and simulated wallet or cash payment.
- Local order history with status and store filters, simulated progress, cancellation eligibility, ratings/comments, and reorder.
- Campus wallet with demo top-ups and a transaction list.
- Campus Butler shortcuts to stores, printing, cart, wallet, and orders.
- AsyncStorage persistence for app state on the device.

## Prototype limitations

Authentication is local to the device and is not connected to a university identity service. Passwords are stored as part of the locally persisted demo state and are not safely hashed; do not use real credentials. Wallet, cash payment, printing fulfillment, and delivery tracking are simulations. Typed text or a selected PDF is saved locally with the order, but there is no server to transmit it to a print shop. There is no backend, real payment processing, courier dispatch, or GPS tracking.

## Install and run

From the project root, with Node.js installed:

```bash
npm install
npx expo start
```

The project declares Expo SDK 58 with React Native 0.88.1. The installed Expo Go client must support this SDK; otherwise use an Android/iOS emulator with the matching Expo toolchain. Device compatibility and the complete app flow have not yet been verified.

To open the project in a web browser for a quick preview, run:

```bash
npx expo start --web
```

## Demo flow

1. Create an account with a 9-digit numeric ID, valid `@ua.edu.lb` address, and password of at least 6 characters.
2. Sign in using that same ID and password. The app rejects IDs without a locally registered account and incorrect passwords.
3. Browse or search stores and products, then add available products from one store to the cart. For printing, type/paste the content or attach a PDF, then choose print settings.
4. Meet the $2 minimum subtotal and choose a building, room, eligible delivery break, and demo payment method.
5. Review order status and details, then use tracking, rating, reorder, or cancellation where available.
6. Use the account area for profile, wallet top-ups, transactions, saved locations, and sign-out.

The initial demo wallet balance is $20. Delivery rules, sample stores, locations, slots, and prices are configured in `src/data/campus.json`. Demo accounts are saved locally; sign-out does not delete account credentials from this device.

## Source structure

```text
App.js
src/
  components/    Shared UI primitives and catalog images
  constants/     Design theme
  context/       App state and account/cart/order actions
  data/          Local campus stores, products, locations and prices
  navigation/    Tab and stack navigators
  screens/       Auth, shopping, checkout, orders, Butler and profile
  services/      AsyncStorage persistence
  utils/         Business rules and validation
tests/           Node built-in rule tests
docs/             Project report, checklist and presentation guide
assets/           Product images
```

## Mock dataset

`src/data/campus.json` contains 4 stores, 25 products, 6 buildings, 5 delivery slots, and printing and delivery pricing settings.

## Checks

Run the automated rule checks with:

```bash
npm run check
```

The tests cover university email domain validation, delivery fee threshold, printing price and page limits, a delivery timing rejection case, cancellation eligibility, and mock-data minimum counts. They do not verify authentication flows, the rendered app, or end-to-end behavior on a phone. Device verification should be recorded separately.

See [`docs/PROJECT_RULES.md`](docs/PROJECT_RULES.md) for feature status and [`docs/ORAL_PRESENTATION_GUIDE.md`](docs/ORAL_PRESENTATION_GUIDE.md) for code lookup and presentation notes.
See [`docs/USER_GUIDE.md`](docs/USER_GUIDE.md) for full instructions for students using the prototype.
