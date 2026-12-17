import React, { useEffect, useState } from "react";
import { Alert, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Title, Button, Field, Card, Price, styles } from "../components/UI";
import { CatalogImage } from "../components/CatalogImage";
import { PrintJobSummary } from "../components/PrintJobSummary";
import { useApp } from "../context/AppContext";
import { colors } from "../constants/theme";
import campus from "../data/campus.json";

const timeline = ["Received", "Preparing", "On the way", "Delivered"];
const BOTTOM_SPACE = 150;
const storeOptions = [
  { id: "All stores", label: "All stores" },
  ...campus.stores.map((store) => ({ id: store.id, label: store.name })),
];

export function OrdersScreen({ navigation }) {
  const { state, reorder } = useApp();
  const [filter, setFilter] = useState("All");
  const [storeFilter, setStoreFilter] = useState("All stores");
  const filters = ["All", ...timeline, "Cancelled"];
  const orders = state.orders.filter(
    (order) =>
      (filter === "All" || order.status === filter) &&
      (storeFilter === "All stores" || order.storeId === storeFilter),
  );
  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <View style={styles.page}>
        <Title subtitle="Track, review and reorder">Order history</Title>
        <FlatList
          horizontal
          style={styles.horizontalList}
          contentContainerStyle={{ paddingBottom: 5 }}
          data={filters}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableFilter
              item={item}
              selected={filter === item}
              onPress={() => setFilter(item)}
            />
          )}
        />
        <FlatList
          horizontal
          style={styles.horizontalList}
          contentContainerStyle={{ paddingBottom: 5 }}
          data={storeOptions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableFilter
              item={item.label}
              selected={storeFilter === item.id}
              onPress={() => setStoreFilter(item.id)}
            />
          )}
        />
        <FlatList
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: BOTTOM_SPACE }}
          data={orders}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Card>
              <Text style={styles.muted}>No orders in this category.</Text>
            </Card>
          }
          renderItem={({ item }) => (
            <Card>
              {item.items?.[0] ? (
                <View style={[styles.row, { justifyContent: "flex-start" }]}>
                  <CatalogImage
                    imageName={item.items[0].imageName}
                    storeId={item.storeId}
                    label={item.items[0].name}
                  />
                  <Text style={styles.itemTitle} numberOfLines={2}>
                    {item.items[0].name}
                  </Text>
                </View>
              ) : null}
              <View style={styles.row}>
                <Text style={styles.itemTitle}>{item.id}</Text>
                <Text
                  style={{
                    color:
                      item.status === "Delivered"
                        ? colors.success
                        : colors.coral,
                    fontWeight: "700",
                  }}
                >
                  {item.status}
                </Text>
              </View>
              <Text style={styles.muted}>
                {campus.stores.find((store) => store.id === item.storeId)?.name}{" "}
                · {new Date(item.createdAt).toLocaleString()}
              </Text>
              {item.items
                ?.filter((orderItem) => orderItem.isPrint)
                .map((orderItem) => (
                  <PrintJobSummary key={orderItem.id} job={orderItem.job} />
                ))}
              <View style={styles.row}>
                <Price value={item.total} />
                <Button
                  title="View tracking"
                  accessibilityLabel={`View tracking for order ${item.id}`}
                  onPress={() =>
                    navigation.navigate("Tracking", { orderId: item.id })
                  }
                />
              </View>
              <Button
                title="Reorder"
                secondary
                onPress={() => {
                  const outcome = reorder(item);
                  if (outcome.error)
                    Alert.alert("Cannot reorder", outcome.error);
                  else
                    Alert.alert(
                      "Items copied",
                      "The items were placed in your cart.",
                    );
                }}
              />
            </Card>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

function TouchableFilter({ item, selected, onPress }) {
  return (
    <View style={{ marginRight: 6 }}>
      <Button
        title={item}
        selected={selected}
        secondary={!selected}
        onPress={onPress}
        style={{
          marginTop: 0,
          minHeight: 38,
          borderRadius: 18,
          paddingVertical: 7,
          paddingHorizontal: 11,
        }}
        textStyle={{ fontSize: 11 }}
      />
    </View>
  );
}

export function TrackingScreen({ route }) {
  const { state, updateOrder, cancelOrder } = useApp();
  const order = state.orders.find((item) => item.id === route.params.orderId);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  useEffect(() => {
    if (
      !order ||
      !timeline.includes(order.status) ||
      order.status === "Delivered"
    )
      return undefined;
    const timer = setTimeout(() => {
      const index = timeline.indexOf(order.status);
      if (index >= 0 && index < timeline.length - 1)
        updateOrder(order.id, { status: timeline[index + 1] });
    }, 5000);
    return () => clearTimeout(timer);
  }, [order?.id, order?.status]);
  if (!order)
    return (
      <SafeAreaView edges={["top"]} style={styles.screen}>
        <View style={styles.page}>
          <Text>Order not found.</Text>
        </View>
      </SafeAreaView>
    );
  const building =
    campus.deliveryBuildings.find((item) => item.id === order.building)?.name ||
    order.building;
  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <FlatList
        style={styles.page}
        contentContainerStyle={{ paddingBottom: BOTTOM_SPACE }}
        data={timeline}
        keyExtractor={(item) => item}
        ListHeaderComponent={
          <>
            <Title subtitle={`Order #${order.id}`}>Order tracking</Title>
            <Card>
              {order.items?.[0] ? (
                <CatalogImage
                  imageName={order.items[0].imageName}
                  storeId={order.storeId}
                  label={order.items[0].name}
                  style={{ width: "100%", height: 150, marginBottom: 10 }}
                />
              ) : null}
              <Text style={styles.itemTitle}>{order.status}</Text>
              <Text style={styles.muted}>
                Deliver to {building}, Floor{" "}
                {order.floor || String(order.room).slice(0, 1)}, Room{" "}
                {order.room}
              </Text>
              {order.items
                ?.filter((orderItem) => orderItem.isPrint)
                .map((orderItem) => (
                  <PrintJobSummary key={orderItem.id} job={orderItem.job} />
                ))}
              <Text style={styles.muted}>
                Selected break: {order.slot.start}–{order.slot.end}
              </Text>
              <Text style={styles.muted}>Courier: CampusGo Demo Courier</Text>
              <Text style={styles.muted}>
                Estimated arrival: before {order.slot.end} (simulated)
              </Text>
            </Card>
            <Text style={styles.section}>Delivery progress</Text>
          </>
        }
        renderItem={({ item, index }) => (
          <Card>
            <Text
              style={{
                color:
                  timeline.indexOf(order.status) >= index
                    ? colors.success
                    : colors.muted,
                fontWeight: "700",
              }}
            >
              {timeline.indexOf(order.status) >= index ? "✓" : "○"} {item}
              {item === "Delivered"
                ? ` to ${building}, Floor ${order.floor || String(order.room).slice(0, 1)}, Room ${order.room}`
                : ""}
            </Text>
          </Card>
        )}
        ListFooterComponent={
          <View style={{ paddingBottom: 15 }}>
            {order.status === "Received" ? (
              <Button
                title="Cancel order"
                secondary
                onPress={() =>
                  Alert.alert(
                    "Cancel this order?",
                    "Wallet payments will be refunded.",
                    [
                      { text: "Keep", style: "cancel" },
                      {
                        text: "Cancel order",
                        style: "destructive",
                        onPress: () => cancelOrder(order.id),
                      },
                    ],
                  )
                }
              />
            ) : null}
            {order.status === "Cancelled" ? (
              <Text style={{ color: colors.danger }}>
                This order was cancelled.
              </Text>
            ) : null}
            {order.status === "Delivered" ? (
              <Card>
                <Text style={styles.section}>
                  {order.rating ? "Your rating" : "Rate this order"}
                </Text>
                {order.rating ? (
                  <Text>
                    {"★".repeat(order.rating.stars)} —{" "}
                    {order.rating.comment || "No comment"}
                  </Text>
                ) : (
                  <>
                    <View style={styles.row}>
                      {[1, 2, 3, 4, 5].map((number) => (
                        <View key={number} style={{ flex: 1 }}>
                          <Button
                            title={String(number)}
                            secondary={rating !== number}
                            onPress={() => setRating(number)}
                          />
                        </View>
                      ))}
                    </View>
                    <Field
                      label="Your comment (optional)"
                      value={comment}
                      onChangeText={setComment}
                      placeholder="Tell us about your experience"
                    />
                    <Button
                      title="Submit rating"
                      onPress={() =>
                        updateOrder(order.id, {
                          rating: { stars: rating, comment: comment.trim() },
                        })
                      }
                    />
                  </>
                )}
              </Card>
            ) : null}
          </View>
        }
      />
    </SafeAreaView>
  );
}
