import React, { useRef, useState } from "react";
import { View, Text, FlatList, Alert } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Title, Button, Field, Card, Price, styles } from "../components/UI";
import { CatalogImage } from "../components/CatalogImage";
import { PrintJobSummary } from "../components/PrintJobSummary";
import { useApp } from "../context/AppContext";
import { colors } from "../constants/theme";
import campus from "../data/campus.json";
import { totals, slotEligibility } from "../utils/rules.cjs";

export function CartScreen({ navigation }) {
  const { state, changeQty, clearCart } = useApp();
  const insets = useSafeAreaInsets();
  const summary = totals(state.cart, campus.delivery);
  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <FlatList
        style={styles.page}
        data={state.cart}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingBottom: Math.max(insets.bottom + 112, 136),
        }}
        ListHeaderComponent={
          <Title subtitle="Only one campus store per order">Your cart</Title>
        }
        ListEmptyComponent={
          <Card>
            <Text allowFontScaling={false} style={styles.muted}>
              Your cart is empty. Explore a store to add items.
            </Text>
          </Card>
        }
        ListFooterComponent={
          <Card style={{ marginBottom: 0 }}>
            <View style={styles.row}>
              <Text allowFontScaling={false}>Subtotal</Text>
              <Price value={summary.subtotal} />
            </View>
            <View style={styles.row}>
              <Text allowFontScaling={false}>Delivery fee</Text>
              <Price value={state.cart.length ? summary.deliveryFee : 0} />
            </View>
            <View style={styles.row}>
              <Text allowFontScaling={false} style={styles.section}>
                Total
              </Text>
              <Price value={state.cart.length ? summary.total : 0} />
            </View>
            {state.cart.length > 0 && !summary.meetsMinimum ? (
              <Text allowFontScaling={false} style={{ color: colors.danger }}>
                Minimum order subtotal: $2.00
              </Text>
            ) : null}
            <Button
              title="Continue to checkout"
              disabled={!state.cart.length || !summary.meetsMinimum}
              onPress={() => navigation.navigate("Checkout")}
            />
            {state.cart.length > 0 ? (
              <Button
                title="Clear cart"
                secondary
                onPress={() =>
                  Alert.alert("Clear cart?", "Remove all items?", [
                    { text: "Keep", style: "cancel" },
                    { text: "Clear", style: "destructive", onPress: clearCart },
                  ])
                }
              />
            ) : null}
          </Card>
        }
        renderItem={({ item }) => (
          <Card>
            <View style={styles.row}>
              <CatalogImage
                imageName={item.imageName}
                storeId={item.storeId}
                label={item.name}
              />
              <Text
                allowFontScaling={false}
                style={[styles.itemTitle, { flex: 1 }]}
              >
                {item.name}
              </Text>
            </View>
            <PrintJobSummary job={item.job} />
            <View style={[styles.row, { marginTop: 6 }]}>
              <Price value={item.unitPrice * item.quantity} />
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <Button
                  title="−"
                  secondary
                  onPress={() => changeQty(item.id, -1)}
                />
                <Text allowFontScaling={false}>{item.quantity}</Text>
                <Button
                  title="+"
                  secondary
                  onPress={() => changeQty(item.id, 1)}
                />
              </View>
            </View>
            <Button
              title="Remove item"
              secondary
              onPress={() => changeQty(item.id, -item.quantity)}
            />
          </Card>
        )}
      />
    </SafeAreaView>
  );
}

export function CheckoutScreen({ navigation }) {
  const { state, checkout, saveLocation, removeLocation } = useApp();
  const saved = state.savedLocations.find((location) =>
    campus.deliveryBuildings.some(
      (building) => building.id === location.building,
    ),
  );
  const initialFloor =
    Number(saved?.floor) || Number(String(saved?.room || "").slice(0, 1)) || 1;
  const [building, setBuilding] = useState(saved?.building || "a");
  const [floor, setFloor] = useState(initialFloor);
  const [room, setRoom] = useState(saved?.room || "");
  const [locationLabel, setLocationLabel] = useState(saved?.label || "");
  const [slot, setSlot] = useState("");
  const [payment, setPayment] = useState("wallet");
  const [roomError, setRoomError] = useState(""),
    [submitError, setSubmitError] = useState(""),
    [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const buildingInfo =
    campus.deliveryBuildings.find((item) => item.id === building) ||
    campus.deliveryBuildings[0];
  const floors = Array.from(
    { length: buildingInfo.floors },
    (_, index) => index + 1,
  );
  const rooms = Array.from({ length: 7 }, (_, index) =>
    String(floor * 100 + index + 1),
  );
  const validSavedLocations = state.savedLocations.filter(
    (location) =>
      campus.deliveryBuildings.some((item) => item.id === location.building) &&
      location.room,
  );
  const cartStore = campus.stores.find(
    (store) => store.id === state.cart[0]?.storeId,
  );
  const summary = totals(state.cart, campus.delivery);
  const slotOptions = campus.deliverySlots.map((item) => ({
    item,
    eligibility: cartStore
      ? slotEligibility(
          item,
          new Date(),
          cartStore.preparationMinutes,
          campus.delivery,
          cartStore,
        )
      : { valid: true, reason: "Store unavailable" },
  }));

  function selectBuilding(id) {
    setBuilding(id);
    setFloor(1);
    setRoom("");
    setRoomError("");
  }
  function selectFloor(value) {
    setFloor(value);
    setRoom("");
    setRoomError("");
  }
  function submit() {
    if (submittingRef.current) return;
    setSubmitError("");
    if (!state.cart.length) {
      setSubmitError(
        "Your cart is empty. Go back and add an item to continue.",
      );
      return;
    }
    if (!cartStore) {
      setSubmitError(
        "The selected store could not be found. Return to the store and try again.",
      );
      return;
    }
    if (!rooms.includes(room)) {
      setRoomError("Choose a classroom from the selected floor.");
      return;
    }
    setRoomError("");
    const selected = campus.deliverySlots.find((item) => item.id === slot);
    if (!selected) {
      setSubmitError("Choose a class break to continue.");
      return;
    }
    const currentEligibility = slotEligibility(
      selected,
      new Date(),
      cartStore.preparationMinutes,
      campus.delivery,
      cartStore,
    );
    if (!currentEligibility.valid) {
      setSlot("");
      setSubmitError(`${currentEligibility.reason}. Choose another break.`);
      return;
    }
    submittingRef.current = true;
    setSubmitting(true);
    const result = checkout({ building, floor, room, slot: selected, payment });
    if (result.error) {
      setSubmitError(
        result.error === "Insufficient wallet balance."
          ? "Wallet balance is too low. Choose cash or add funds in your wallet."
          : result.error,
      );
      submittingRef.current = false;
      setSubmitting(false);
      return;
    }
    saveLocation({ building, floor, room, label: locationLabel.trim() });
    Alert.alert("Order confirmed", `Order ${result.order.id} was placed.`, [
      {
        text: "View orders",
        onPress: () =>
          navigation
            .getParent()
            ?.getParent()
            ?.navigate("Main", {
              screen: "Orders",
              params: { screen: "Orders" },
            }),
      },
    ]);
  }
  const sections = [{ key: "form" }];
  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <FlatList
        style={styles.page}
        contentContainerStyle={{ paddingBottom: 176 }}
        keyboardShouldPersistTaps="handled"
        data={sections}
        keyExtractor={(item) => item.key}
        renderItem={() => (
          <View>
            <Title subtitle="Choose where and when to receive your order">
              Checkout
            </Title>
            <Text style={styles.section}>Delivery building</Text>
            <View style={styles.choiceGrid}>
              {campus.deliveryBuildings.map((item) => (
                <View key={item.id} style={styles.choiceCell}>
                  <Button
                    accessibilityState={{ selected: building === item.id }}
                    title={`${building === item.id ? "✓ " : ""}${item.name}`}
                    secondary={building !== item.id}
                    onPress={() => selectBuilding(item.id)}
                  />
                </View>
              ))}
            </View>
            <Text style={styles.section}>Floor</Text>
            <View style={styles.choiceGrid}>
              {floors.map((value) => (
                <View key={value} style={styles.choiceCell}>
                  <Button
                    accessibilityState={{ selected: floor === value }}
                    title={`${floor === value ? "✓ " : ""}Floor ${value}`}
                    secondary={floor !== value}
                    onPress={() => selectFloor(value)}
                  />
                </View>
              ))}
            </View>
            <Text style={styles.section}>Classroom</Text>
            <Text style={[styles.muted, { marginBottom: 5 }]}>
              Choose one of the seven rooms on Floor {floor}.
            </Text>
            <View style={styles.choiceGrid}>
              {rooms.map((value) => (
                <View key={value} style={styles.choiceCell}>
                  <Button
                    accessibilityState={{ selected: room === value }}
                    title={`${room === value ? "✓ " : ""}${value}`}
                    secondary={room !== value}
                    onPress={() => {
                      setRoom(value);
                      setRoomError("");
                    }}
                  />
                </View>
              ))}
            </View>
            {roomError ? (
              <Text
                accessibilityRole="alert"
                style={{ color: colors.danger, marginBottom: 6 }}
              >
                {roomError}
              </Text>
            ) : null}
            {validSavedLocations.length > 0 ? (
              <>
                <Text style={styles.section}>Saved locations</Text>
                <View style={styles.choiceGrid}>
                  {validSavedLocations.map((location, index) => (
                    <View
                      key={`${location.building}-${location.room}-${index}`}
                      style={styles.choiceCell}
                    >
                      <View>
                        <Button
                          title={`${location.label ? `${location.label} · ` : ""}${campus.deliveryBuildings.find((item) => item.id === location.building)?.name} · Floor ${location.floor || String(location.room).slice(0, 1)} · Room ${location.room}`}
                          secondary
                          onPress={() => {
                            setBuilding(location.building);
                            setFloor(
                              Number(location.floor) ||
                                Number(String(location.room).slice(0, 1)) ||
                                1,
                            );
                            setRoom(location.room);
                            setLocationLabel(location.label || "");
                            setRoomError("");
                          }}
                        />
                        <Button
                          title="Remove saved location"
                          secondary
                          onPress={() => removeLocation(location)}
                        />
                      </View>
                    </View>
                  ))}
                </View>
              </>
            ) : null}
            <Field
              label="Name this saved location (optional)"
              value={locationLabel}
              onChangeText={setLocationLabel}
              placeholder="e.g. My Lab"
            />
            <Text style={[styles.section, { marginTop: 10 }]}>
              Class break delivery window
            </Text>
            <Text style={[styles.muted, { marginBottom: 6 }]}>
              Choose a class break. Delivery times are simulated for this demo.
            </Text>
            <View style={styles.choiceGrid}>
              {slotOptions.map(({ item, eligibility }) => (
                <View key={item.id} style={styles.choiceCell}>
                  <Button
                    accessibilityState={{
                      selected: slot === item.id,
                    }}
                    title={`${slot === item.id ? "✓ " : ""}${item.start}–${item.end}`}
                    secondary={slot !== item.id}
                    disabled={!eligibility.valid}
                    onPress={() => setSlot(item.id)}
                  />
                  {!eligibility.valid ? (
                    <Text style={[styles.muted, { fontSize: 11 }]}>
                      {eligibility.reason}
                    </Text>
                  ) : null}
                </View>
              ))}
            </View>
            {slotOptions.some((option) => !option.eligibility.valid) ? (
              <Text style={[styles.muted, { marginBottom: 6 }]}>
                Breaks that have passed or leave too little preparation and
                delivery time are disabled.
              </Text>
            ) : null}
            <Text style={styles.section}>Payment</Text>
            <View style={styles.choiceGrid}>
              <View style={styles.choiceCell}>
                <Button
                  accessibilityState={{ selected: payment === "wallet" }}
                  title={`${payment === "wallet" ? "✓ " : ""}Wallet · $${state.wallet.toFixed(2)}`}
                  secondary={payment !== "wallet"}
                  onPress={() => setPayment("wallet")}
                />
              </View>
              <View style={styles.choiceCell}>
                <Button
                  accessibilityState={{ selected: payment === "cash" }}
                  title={`${payment === "cash" ? "✓ " : ""}Cash on delivery`}
                  secondary={payment !== "cash"}
                  onPress={() => setPayment("cash")}
                />
              </View>
            </View>
            <Card style={{ marginTop: 10, marginBottom: 5 }}>
              <Text style={styles.itemTitle}>Order review</Text>
              <Text style={[styles.muted, { marginTop: 5 }]}>
                {cartStore?.name || "Store"} ·{" "}
                {state.cart.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                item(s)
              </Text>
              <Text style={styles.muted}>
                {buildingInfo.name} · Floor {floor}
                {room ? ` · Room ${room}` : ""}
              </Text>
              <Text style={styles.muted}>
                {campus.deliverySlots.find((item) => item.id === slot)
                  ? `${campus.deliverySlots.find((item) => item.id === slot).start}–${campus.deliverySlots.find((item) => item.id === slot).end}`
                  : "Choose a delivery break"}{" "}
                · {payment === "wallet" ? "Campus Wallet" : "Cash on delivery"}
              </Text>
              <View style={[styles.row, { marginTop: 8 }]}>
                <Text>Subtotal</Text>
                <Price value={summary.subtotal} />
              </View>
              <View style={styles.row}>
                <Text>Delivery</Text>
                <Price value={state.cart.length ? summary.deliveryFee : 0} />
              </View>
              <View style={styles.row}>
                <Text style={styles.section}>Payable total</Text>
                <Price value={state.cart.length ? summary.total : 0} />
              </View>
              {submitError ? (
                <Text
                  accessibilityRole="alert"
                  style={{ color: colors.danger, marginTop: 5 }}
                >
                  {submitError}
                </Text>
              ) : null}
              <Button
                title={
                  submitting
                    ? "Placing order…"
                    : `Place order · $${summary.total.toFixed(2)}`
                }
                disabled={
                  submitting ||
                  !slotOptions.find((option) => option.item.id === slot)
                    ?.eligibility.valid ||
                  !room ||
                  !summary.meetsMinimum
                }
                onPress={submit}
              />
            </Card>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
