import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, Text, View } from "react-native";
import { Button, Card, Title, styles } from "../components/UI";
import { useApp } from "../context/AppContext";

export function ButlerScreen({ navigation }) {
  const { state } = useApp();
  const tabNavigation = navigation;
  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <ScrollView
        style={styles.page}
        contentContainerStyle={{ paddingBottom: 150 }}
      >
        <Title subtitle="Quick access to the services you use on campus">
          Campus Butler
        </Title>
        <Card style={styles.butlerHero}>
          <Text style={styles.butlerKicker}>YOUR CAMPUS SERVICES</Text>
          <Text style={styles.butlerTitle}>A hand with your campus day.</Text>
          <Text style={styles.butlerCopy}>
            Browse, print, or pick up an order between classes.
          </Text>
        </Card>
        <Text style={styles.section}>Quick actions</Text>
        <Card>
          <Text style={styles.itemTitle}>Browse stores</Text>
          <Text style={[styles.muted, { marginTop: 4 }]}>
            Food, coffee, stationery, and printing
          </Text>
          <Button
            title="Explore campus stores"
            onPress={() => tabNavigation?.navigate("Explore")}
          />
        </Card>
        <Card>
          <Text style={styles.itemTitle}>Printing Office</Text>
          <Text style={[styles.muted, { marginTop: 4 }]}>
            Prepare a print job and see its price before adding it.
          </Text>
          <Button
            title="Start a print job"
            onPress={() =>
              tabNavigation?.navigate("Explore", { screen: "Printing" })
            }
          />
        </Card>
        <Card>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>Your cart</Text>
              <Text style={[styles.muted, { marginTop: 4 }]}>
                {state.cart.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                item(s) · $
                {state.cart
                  .reduce(
                    (sum, item) => sum + item.unitPrice * item.quantity,
                    0,
                  )
                  .toFixed(2)}{" "}
                subtotal
              </Text>
            </View>
          </View>
          <Button
            title="Review cart"
            disabled={!state.cart.length}
            onPress={() => tabNavigation?.navigate("Cart")}
          />
        </Card>
        <Card>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>Campus wallet</Text>
              <Text style={[styles.muted, { marginTop: 4 }]}>
                Current balance · ${state.wallet.toFixed(2)}
              </Text>
            </View>
          </View>
          <Button
            title="Wallet and transactions"
            onPress={() =>
              tabNavigation?.navigate("Account", { screen: "Wallet" })
            }
          />
        </Card>
        <Card>
          <Text style={styles.itemTitle}>Order help</Text>
          <Text style={[styles.muted, { marginTop: 4 }]}>
            {state.orders.length
              ? `Latest order: ${state.orders[0].status}. Open Orders to track its progress.`
              : "Your order updates will appear in Orders after checkout."}
          </Text>
          <Button
            title="View orders"
            secondary
            onPress={() => tabNavigation?.navigate("Orders")}
          />
        </Card>
        <Text style={[styles.muted, { fontSize: 11, marginTop: 4 }]}>
          Campus Butler is a shortcut page. Ordering, wallet, and tracking are
          simulated in this demo.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
