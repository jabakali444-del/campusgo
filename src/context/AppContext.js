import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import { Alert } from "react-native";
import { loadState, saveState } from "../services/storage";
import { totals, canCancel } from "../utils/rules.cjs";
import campus from "../data/campus.json";
const Context = createContext(null);
const initialState = {
  user: null,
  cart: [],
  wallet: 20,
  transactions: [],
  orders: [],
  savedLocations: [],
};
export function AppProvider({ children }) {
  const [state, setState] = useState(initialState);
  const [ready, setReady] = useState(false);
  // Keep the newest state available to actions that may run after a dialog opens.
  const latestStateRef = useRef(state);
  latestStateRef.current = state;
  useEffect(() => {
    let active = true;
    loadState().then((currentState) => {
      if (active) {
        if (currentState && typeof currentState === "object") {
          setState({ ...initialState, ...currentState });
        }
        setReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (ready) saveState(state);
  }, [state, ready]);
  const update = (updateAppState) => setState(updateAppState);
  // Demo sign-in only checks the account saved on this device.
  const login = (universityId, password) => {
    const normalizedId = universityId.trim().toLowerCase();
    const account = latestStateRef.current.accounts?.[normalizedId];
    if (!account || account.password !== password) return false;
    update((currentState) => ({ ...currentState, user: account.profile }));
    return true;
  };
  const register = (user, password) => {
    const normalizedId = user.id.trim().toLowerCase();
    if (latestStateRef.current.accounts?.[normalizedId]) return false;
    const profile = {
      ...user,
      email: user.email.trim().toLowerCase(),
      name: user.name.trim(),
      id: user.id.trim(),
      faculty: user.faculty.trim(),
      phone: user.phone.trim(),
    };
    update((currentState) => ({
      ...currentState,
      accounts: {
        ...(currentState.accounts || {}),
        [normalizedId]: { profile, password },
      },
      user: profile,
    }));
    return true;
  };
  const logout = () =>
    update((currentState) => ({ ...currentState, user: null, cart: [] }));
  const addItem = (item, onAdded) => {
    const unitPrice = Number(item?.unitPrice);
    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      Alert.alert(
        "Price unavailable",
        "This item does not have a valid price. Please choose another item or try again later.",
      );
      return;
    }
    const cartItem = { ...item, unitPrice };
    const quantityToAdd = Math.max(1, Math.floor(Number(item.quantity) || 1));
    const currentCart = latestStateRef.current.cart;
    if (currentCart.length && currentCart[0].storeId !== cartItem.storeId) {
      Alert.alert(
        "One store per order",
        "Clear your existing cart to shop from another store.",
        [
          { text: "Keep cart", style: "cancel" },
          {
            text: "Clear and add",
            style: "destructive",
            onPress: () => {
              update((currentState) => ({
                ...currentState,
                cart: [{ ...cartItem, quantity: quantityToAdd }],
              }));
              onAdded?.();
            },
          },
        ],
      );
      return;
    }
    update((currentState) => {
      const existing = currentState.cart.find(
        (item) => item.id === cartItem.id,
      );
      return {
        ...currentState,
        cart: existing
          ? currentState.cart.map((item) =>
              item.id === cartItem.id
                ? { ...item, quantity: item.quantity + quantityToAdd }
                : item,
            )
          : [...currentState.cart, { ...cartItem, quantity: quantityToAdd }],
      };
    });
    onAdded?.();
  };
  const changeQty = (itemId, quantityChange) =>
    update((currentState) => ({
      ...currentState,
      cart: currentState.cart
        .map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantityChange }
            : item,
        )
        .filter((item) => item.quantity > 0),
    }));
  const clearCart = () =>
    update((currentState) => ({ ...currentState, cart: [] }));
  const topup = (amount) =>
    update((currentState) => ({
      ...currentState,
      wallet: Math.round((currentState.wallet + amount) * 100) / 100,
      transactions: [
        {
          id: Date.now().toString(),
          type: "Top-up",
          amount,
          date: new Date().toISOString(),
        },
        ...currentState.transactions,
      ],
    }));
  const checkout = ({ building, floor, room, slot, payment }) => {
    const checkoutState = latestStateRef.current;
    const orderTotals = totals(checkoutState.cart, campus.delivery);
    if (!checkoutState.cart.length || !orderTotals.meetsMinimum)
      return { error: "A minimum $2 subtotal is required." };
    if (payment === "wallet" && checkoutState.wallet < orderTotals.total)
      return { error: "Insufficient wallet balance." };
    const orderId = `CG-${Date.now().toString().slice(-8)}`;
    const order = {
      id: orderId,
      items: checkoutState.cart.map((item) => ({ ...item })),
      storeId: checkoutState.cart[0].storeId,
      building,
      floor,
      room,
      slot,
      payment,
      total: orderTotals.total,
      status: "Received",
      createdAt: new Date().toISOString(),
      rating: null,
    };
    update((currentState) => ({
      ...currentState,
      cart: [],
      wallet:
        payment === "wallet"
          ? Math.round((currentState.wallet - orderTotals.total) * 100) / 100
          : currentState.wallet,
      orders: [order, ...currentState.orders],
      transactions:
        payment === "wallet"
          ? [
              {
                id: `pay-${orderId}`,
                type: `Order ${orderId}`,
                amount: -orderTotals.total,
                date: order.createdAt,
              },
              ...currentState.transactions,
            ]
          : currentState.transactions,
    }));
    return { order };
  };
  const updateOrder = (orderId, orderChanges) =>
    update((currentState) => ({
      ...currentState,
      orders: currentState.orders.map((currentOrder) =>
        currentOrder.id === orderId
          ? { ...currentOrder, ...orderChanges }
          : currentOrder,
      ),
    }));
  const cancelOrder = (orderId) => {
    let didCancel = false;
    update((currentState) => {
      const order = currentState.orders.find(
        (currentOrder) => currentOrder.id === orderId,
      );
      if (!order || !canCancel(order.status)) return currentState;
      didCancel = true;
      return {
        ...currentState,
        orders: currentState.orders.map((currentOrder) =>
          currentOrder.id === orderId
            ? { ...currentOrder, status: "Cancelled" }
            : currentOrder,
        ),
        wallet:
          order.payment === "wallet"
            ? Math.round((currentState.wallet + order.total) * 100) / 100
            : currentState.wallet,
        transactions:
          order.payment === "wallet"
            ? [
                {
                  id: `refund-${orderId}`,
                  type: `Refund ${orderId}`,
                  amount: order.total,
                  date: new Date().toISOString(),
                },
                ...currentState.transactions,
              ]
            : currentState.transactions,
      };
    });
    return didCancel;
  };
  const reorder = (order) => {
    // Print jobs are kept with their original order; catalog items must still be in stock.
    const available = order.items.every(
      (item) =>
        item.isPrint ||
        campus.products.find((product) => product.id === item.productId)
          ?.inStock,
    );
    if (!available) return { error: "Some items are no longer available." };
    update((currentState) => ({
      ...currentState,
      cart: order.items.map((item) => ({ ...item })),
    }));
    return { ok: true };
  };
  const saveLocation = (location) =>
    update((currentState) => ({
      ...currentState,
      savedLocations: [
        ...currentState.savedLocations.filter(
          (savedLocation) =>
            !(
              savedLocation.building === location.building &&
              savedLocation.room === location.room
            ),
        ),
        location,
      ],
    }));
  const removeLocation = (location) =>
    update((currentState) => ({
      ...currentState,
      savedLocations: currentState.savedLocations.filter(
        (savedLocation) =>
          !(
            savedLocation.building === location.building &&
            savedLocation.room === location.room
          ),
      ),
    }));
  return (
    <Context.Provider
      value={{
        state,
        ready,
        login,
        register,
        logout,
        addItem,
        changeQty,
        clearCart,
        topup,
        checkout,
        updateOrder,
        cancelOrder,
        reorder,
        saveLocation,
        removeLocation,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useApp() {
  const appContext = useContext(Context);
  if (!appContext) throw Error("useApp must be used inside AppProvider");
  return appContext;
}
