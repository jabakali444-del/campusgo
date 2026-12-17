# CampusGo feature and assignment checklist

This checklist reflects the current source code and the assignment brief.

## Assignment PDF cross-check

Compared with the assignment brief on 2026-12-01. Partial means related code exists, but the required behavior or demonstration is incomplete.

| Assignment requirement | Status | Evidence / gap |
|---|---|---|
| React Native / Expo, React Navigation tabs and stack, functional components and Hooks | Met in source | `App.js`, `src/navigation/AppNavigator.js`, and React screens/components. |
| Use `FlatList` for lists | Mostly met in source | Main store, product, cart, order, and transaction lists use `FlatList`; some small option groups are rendered with mapped controls. |
| Local JSON data; AsyncStorage cart, wallet, orders | Met in source | `src/data/campus.json`; `src/context/AppContext.js`; `src/services/storage.js`. |
| Run on a phone or emulator for demonstration | Not verified | No device/emulator run is documented. |
| Login with university email and password | Changed by user request | Current login uses the registered 9-digit university ID and password. Registration still validates `@ua.edu.lb`. It does not authenticate with a university service. |
| Sign-up fields and validation | Met in source | Name, university email, 9-digit ID, faculty, phone, password; validation errors are shown. |
| Home lists four services with category and preparation time | Met in source | Four stores, category, preparation time, and representative images are shown. |
| Live open/closed status; closed stores cannot accept orders | Met in source | Sample stores have configured opening/closing hours, and closed stores cannot accept orders. |
| Home search and category filter | Met in source | Search screen and Home category chips are implemented. |
| Home banner shows next delivery slot and wallet balance | Met in source | Home shows wallet balance and the next slot eligible for the current cart store or the quickest-prep store. |
| Products grouped by category with image and price | Met in source | Store product lists use category headers and show each product image and price. |
| Product details with size/extras and quantity selector | Met in source | Product modal supports size, applicable food/drink extras, quantity, and calculated price. |
| Out-of-stock restriction, cart badge, one-store cart rule | Met in source | Out-of-stock add is disabled, cart count is shown, and cross-store adds prompt to clear the cart. |
| Printing form, price calculation, page/copy validation and cart add | Met in source | Text or a PDF can be selected; print settings update price; pages are limited to 1-200 and copies must be positive integers. The request is local and is not sent to a print shop. |
| Cart quantities/removal/subtotal/fees/total | Met in source | Cart controls and totals are implemented; all orders must meet the $2 minimum subtotal. |
| Delivery locations from list; room required | Met in source | Checkout offers all six buildings, floors and rooms; room is required. Saved locations may have custom labels. |
| Passed or too-close class slots are disabled | Met in source | Ineligible slots are disabled and eligibility is checked again when submitting. |
| Wallet/cash payment, insufficient-balance rejection, order confirmation | Met in source | Both methods and wallet balance check are implemented as local simulations. |
| Tracking timeline, timer cleanup, courier, ETA, cancellation, rating | Met in source | Status advances on a five-second timer with cleanup; courier/ETA are simulated; cancellation is limited to Received; delivered orders can be rated. |
| Order history with store/status filters and reorder | Met in source | Both filters and reorder are present. |
| Profile and saved delivery locations | Met in source | Profile details and named saved building/floor/room locations are shown. |
| Wallet balance, simulated top-up, transaction list | Met in source | Implemented in Account/Wallet. |
| Presentation and live demonstration | Partial | Oral presentation guide and user guide are included; a live device demonstration remains for the student. |
| Codebase/project documentation and mock data minimums | Met in source | Source and docs are present; JSON has 4 stores, 25 products, 6 buildings, and 5 slots. |
| User guide or instruction manual | Met in source | `docs/USER_GUIDE.md` documents setup, account, shopping, printing, checkout, wallet, orders and prototype limitations. |

The assignment's evaluation rubric (concept understanding, front-end design, presentation, overall functionality) is assessed through the student's implementation and demonstration; it is not a set of additional source-code features.

## Technical foundation

- [x] React Native / Expo application.
- [x] React Navigation stack and bottom-tab navigation.
- [x] Functional components and React Hooks.
- [x] `FlatList` for catalog, order, transaction, and filter lists.
- [x] Local mock JSON: 4 stores, 25 products, 6 buildings, and 5 delivery slots.
- [x] AsyncStorage persistence for the app state on the device.
- [ ] Verify app launch, layout, and flows on a target phone or emulator.

## User and account flows

- [x] Account registration with name, university email, university ID, faculty, phone, and password.
- [x] University email must use the `@ua.edu.lb` domain.
- [x] University ID input accepts digits only and requires exactly 9 digits.
- [x] Sign-in checks a locally registered ID and matching password; unknown IDs and mismatches are rejected.
- [x] Profile view displays the signed-in profile and saved delivery locations.
- [x] Sign-out returns to the authentication flow while retaining locally saved app data.
- [ ] Real university identity authentication and secure server-side credential storage.

## Shopping and ordering

- [x] Store discovery, product search, and category filtering.
- [x] Store open/closed logic using configured hours and `alwaysOpen` flags.
- [x] Product images, stock display, and restriction on adding unavailable products.
- [x] Add products to cart, change quantities, remove items, and clear cart.
- [x] One-store-per-cart rule.
- [x] Minimum subtotal and delivery fee/free-delivery calculations.
- [x] All orders meet the $2 minimum subtotal.
- [x] Product details modal with size, applicable extras, quantity, and live price.
- [x] Printing form accepts text typed/pasted into a text box or a selected local PDF, and configures printed page count, copies, color, single/double-sided output, binding, and optional instructions.
- [x] Print content/reference and settings are saved with the local cart/order and shown in cart and order details.
- [x] Checkout with delivery building, floor/room, saved location selection, payment choice, and order review.
- [x] Delivery slot eligibility considers store hours, preparation time, travel estimate, safety buffer, and break end time.
- [x] Order creation, simulated tracking progression, and cancellation while status is `Received`.
- [x] Order history filters by status and store.
- [x] Rating/comment entry and reorder from order history.
- [x] Wallet balance, simulated top-ups, wallet payment, and transaction history.
- [x] Campus Butler shortcut screen for shopping, printing, cart, wallet, and orders.

## Verification and deliverables

- [x] Node rule tests are included (`npm run check`).
- [ ] Run and document device/emulator testing for registration, sign-in, shopping, printing, checkout, payment choice, order tracking, and persistence.
- [ ] Capture final screenshots from the current build.
- [x] Report, checklist, user guide, and presentation guide reconciled with the source code.
- [ ] Complete the live demonstration on the target phone or emulator.

## Simulation boundaries

The current source is a local prototype. Typed text and selected PDFs are attached locally to the demo order but are not transmitted to a printing office; actual print fulfillment requires a backend. There is no real university authentication, payment processing, courier service, or GPS tracking. Account credentials are stored in local persisted app state and are not suitable for real passwords.
