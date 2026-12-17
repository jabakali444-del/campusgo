# CampusGo Mobile Application Project Report

## 1. Introduction

CampusGo is a mobile app prototype made with React Native and Expo. It is designed for students and staff at UniversitA Antonine. Users can order food and drinks, buy stationery, and request printing. In this report, I explain the main features and how the app is organized. Some services, such as payment, printing, and delivery tracking, are only simulations.

## 2. Project objectives

The main goal of CampusGo is to make it easier to order items on campus. A user can create an account, find a store or product, add items to a cart, choose a delivery location and class break, and follow the order status.

This project also helped me practice mobile app development. It uses navigation, reusable components, React Hooks, local data, device storage, and input validation.

## 3. Main features

| Feature | What the app does | Status |
|---|---|---|
| App navigation | Uses React Navigation for the Home, Butler, Cart, Orders, and Account sections. | Implemented; device check is still needed. |
| Campus data | Includes 4 stores, 25 products, 6 buildings, and 5 delivery breaks in a local JSON file. | Implemented. |
| Account registration | Collects name, university email, 9-digit ID, faculty, phone number, and password. The email must end with `@ua.edu.lb`. | Implemented locally. |
| Sign-in | Users sign in with an ID and password for an account registered on the same device. | Simulated; not connected to university accounts. |
| Store browsing | Users can search and filter stores and products. Store hours, product photos, and stock status are shown. | Implemented. |
| Product options | Food and drink items can have size and extra options. Users can choose a quantity and see the updated price. | Implemented. |
| Cart and prices | Users can update quantities, remove items, and order from one store at a time. The subtotal must be at least $2. Delivery fees are also calculated. | Implemented. |
| Printing | Users can type text or select a PDF, then choose pages, copies, color, sides, binding, and optional instructions. | Implemented as a local demo; no job is sent to a print shop. |
| Checkout | Users select one of six buildings, a floor, a room, an available delivery break, and wallet or cash payment. | Implemented as a simulation. |
| Saved locations | Users can save a delivery location and give it a name, such as aMy Lab.a | Implemented. |
| Orders | Users can view and filter orders, track simulated progress, cancel eligible orders, rate delivered orders, and reorder available items. | Implemented locally. |
| Wallet | Shows a demo balance, supports simulated top-ups, and lists transactions. | Implemented as a simulation. |
| Campus Butler | Provides shortcuts to shopping, printing, the cart, wallet, and orders. | Implemented. |

## 4. How the app works

The app is divided into screens, shared components, app state, local data, storage, and rule helpers. `src/navigation/AppNavigator.js` controls movement between sign-in, the main tabs, and other screens. The screens in `src/screens/` handle registration, shopping, printing, checkout, orders, profile, wallet, and Butler.

The store catalog, products, buildings, delivery breaks, and prices are stored in `src/data/campus.json`. Shared data such as the current user, cart, wallet, orders, and saved locations is managed in `src/context/AppContext.js`. The app uses AsyncStorage through `src/services/storage.js` to save its demo data on the device. The functions in `src/utils/rules.cjs` check prices, email addresses, delivery timing, and order cancellation.

The university ID must have exactly 9 digits. Sign-in checks the ID and password against an account registered in the app on that device. This is only a project demonstration. The app does not contact a university login system, and passwords are not hashed. For this reason, only demo account details should be used.

## 5. Example user journey

1. Create an account with the required details, or sign in using an account already registered on the device.
2. Browse stores or search for a product. Products that are out of stock cannot be added.
3. Open a product to choose its available options and quantity. Add products from one store to the cart.
4. To request printing, type the text or attach a PDF and select the print settings.
5. Make sure the cart subtotal is at least $2. Choose a building, floor, room, and an available class break.
6. Choose the wallet or cash demo payment and place the order.
7. Open Orders to see the order details and simulated tracking. Depending on its status, the user can cancel, rate, or reorder.

## 6. Screenshots

Screenshots are not included in this version of the report. If screenshots are required, capture these screens from the current app:

- Home page with stores and the wallet balance.
- Product details showing options and quantity.
- Printing form showing text or PDF choice and print settings.
- Cart showing items and the order total.
- Checkout or order tracking.

## 7. Testing and verification

The project includes Node.js checks for email format, delivery fees, print pricing, delivery timing, cancellation rules, and sample data counts. These checks were not run while preparing this report. They also do not check the full app on a phone. The app still needs to be opened on a phone or emulator to review the screens and try the complete ordering process.

## 8. Limitations

- Sign-in is local and is not connected to a university identity service.
- Account details and passwords are stored locally for demonstration purposes.
- Wallet payments, cash payments, printing, courier details, and delivery tracking are simulated.
- Printing requests stay on the device and are not sent to a print shop.
- The app does not have a backend or GPS tracking.

## 9. Conclusion

CampusGo brings the main steps of campus ordering into one mobile app: browsing stores, choosing products, requesting printing, paying in a simulated way, and following an order. The project includes the main screens and rules in its source code. Before final submission, I still need to try the app on a phone or emulator and add current screenshots if they are required.

## Appendix: Important project files

- `src/screens/` - app screens for sign-in, shopping, checkout, orders, profile, wallet, and Butler.
- `src/components/` - shared interface components and catalog images.
- `src/context/AppContext.js` - shared account, cart, wallet, and order state.
- `src/data/campus.json` - sample stores, products, buildings, delivery breaks, and prices.
- `src/services/storage.js` - local storage with AsyncStorage.
- `src/utils/rules.cjs` - pricing and validation rules.
- `tests/rules.test.js` - automated checks for selected rules.

