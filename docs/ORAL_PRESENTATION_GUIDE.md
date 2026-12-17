# CampusGo Oral Presentation and Code Search Guide

Use this guide to find the implementation quickly when explaining a feature.

## Find code with Ctrl+Shift+F

In VS Code, press **Ctrl+Shift+F**, search for a phrase from the table, and open the listed file. Limit the search to the main file if results are too broad.

## Feature lookup

| If asked about… | Search this | Main file(s) | What to explain |
|---|---|---|---|
| Registration and sign-in | `isValidUniversityId` or `const login` | `src/screens/Auth.js`, `src/context/AppContext.js` | Registration requires a 9-digit numeric ID, `@ua.edu.lb` email, profile details, and a 6+ character password. Sign-in checks an account registered locally on this device and rejects an unknown ID or wrong password. This is not university authentication. |
| Account storage | `AsyncStorage.setItem` | `src/services/storage.js`, `src/context/AppContext.js` | The whole app state, including accounts, profile, wallet, cart and orders, is persisted locally. Passwords are not hashed; use demo credentials only. |
| Navigation | `createBottomTabNavigator` | `src/navigation/AppNavigator.js` | The app has Home, Butler, Cart, Orders, and Account tabs, with stacks for nested store, checkout, tracking, and wallet screens. |
| Store and product data | `"products"` or `"storeId"` | `src/data/campus.json` | The local dataset contains stores, products, prices, categories, stock, locations, and delivery slots. |
| Search and catalog filters | `export function SearchScreen` | `src/screens/Shop.js` | Search and category filters operate on the local catalog. Store cards use configured open hours; unavailable products cannot be added. |
| Cart behavior | `const addItem` or `changeQty` | `src/context/AppContext.js`, `src/screens/Shop.js`, `src/screens/Checkout.js`, `src/utils/rules.cjs` | Cart quantity changes update shared state. The cart is limited to one store, enforces a $2 minimum for all orders, and calculates delivery fees. |
| Product options | `ProductDetailsModal` | `src/components/ProductDetailsModal.js`, `src/screens/Shop.js` | Product details let users select applicable sizes and extras, adjust quantity, and review the calculated price before adding to cart. |
| Printing | `getDocumentAsync` or `printingPrice` | `src/screens/Shop.js`, `src/components/PrintJobSummary.js`, `src/utils/rules.cjs` | The user types/pastes text or selects a PDF, then sets page count, copies, color, sides, binding, and optional instructions. Content/reference and settings are stored locally and shown in cart/order details; the app does not transmit them to a print shop. |
| Checkout and delivery timing | `slotEligibility` | `src/screens/Checkout.js`, `src/utils/rules.cjs`, `src/data/campus.json` | The user selects from six buildings, a floor and room, an eligible break, and payment method. Ineligible breaks are disabled and checked again on submission. |
| Wallet and transactions | `const topup` or `payment === "wallet"` | `src/context/AppContext.js`, `src/screens/Profile.js`, `src/screens/Checkout.js` | The wallet starts at $20. Top-ups and wallet deductions are local simulations; cash is recorded as a demo payment choice. |
| Orders and filters | `storeFilter` or `const checkout` | `src/screens/Orders.js`, `src/context/AppContext.js` | Orders are stored locally and history can be filtered by status and store. Reorder copies available items back to the cart. |
| Tracking and cancellation | `timeline` or `canCancel` | `src/screens/Orders.js`, `src/context/AppContext.js`, `src/utils/rules.cjs` | Tracking status advances on a timer while the tracking screen is open. Only Received orders may be cancelled; wallet orders receive a simulated refund. |
| Ratings | `setRating` | `src/screens/Orders.js`, `src/context/AppContext.js` | A user can submit a rating and comment from the tracking screen; it is saved on the local order. |
| Campus Butler | `Campus Butler` | `src/screens/Butler.js` | Butler is a shortcut page for stores, printing, cart, wallet, and order status. |
| Shared UI and theme | `export const styles` | `src/components/UI.js`, `src/constants/theme.js` | Shared buttons, cards, fields, titles, and theme values keep screens consistent. |
| Business-rule tests | `test(` | `tests/rules.test.js`, `package.json` | Run `npm run check` to run the included Node tests. They cover selected rules and data counts, not the full device experience. |

## Short project explanation

> CampusGo is a React Native and Expo prototype for ordering food, drinks, stationery, and printing services on campus. Users register locally, browse stores, build a one-store cart, choose a campus delivery location and break, and follow a simulated order. React Navigation handles screens, React context manages shared app state, local JSON supplies the catalog, and AsyncStorage saves demo state on the device. Authentication, passwords, payments, printing submission, and delivery progress are not production services.

## Common questions

**Where is the catalog?** Store, product, location, delivery-slot, and price examples are in `src/data/campus.json`.

**Where are accounts and orders saved?** `src/context/AppContext.js` manages state and `src/services/storage.js` saves it using AsyncStorage on the device.

**Can I sign in with any ID?** No. An account must first be registered on the same device, and the password must match. The ID must be exactly 9 digits.

**Is authentication secure or connected to the university?** No. This is simulated local authentication; credentials are stored in local app state without password hashing. Do not use real credentials.

**Are payments, printing, and delivery real?** Payment and delivery are simulated. Text or a PDF can be added to the local demo order, but no backend sends the print request to a print shop; there is no payment processor, courier service, backend, or GPS.

**How do I run the rule checks?** From the project root, run `npm run check`.

**Where are the user instructions?** See [`USER_GUIDE.md`](USER_GUIDE.md) for account setup, shopping, printing, checkout, orders, and wallet steps.
