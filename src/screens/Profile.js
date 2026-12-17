import React from "react";
import { Alert, FlatList, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, Title, styles } from "../components/UI";
import { colors } from "../constants/theme";
import { useApp } from "../context/AppContext";
import campus from "../data/campus.json";

export function ProfileScreen({ navigation }) {
  const { state, logout, removeLocation } = useApp();
  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <ScrollView
        style={styles.page}
        contentContainerStyle={{ paddingBottom: 150 }}
      >
        <Title subtitle="Your personal campus account">My profile</Title>
        <Card>
          <Text style={{ fontSize: 19, fontWeight: "800", color: colors.navy }}>
            {state.user?.name || "Student"}
          </Text>
          <Text style={styles.muted}>{state.user?.email}</Text>
          <Text style={[styles.muted, { marginTop: 8 }]}>
            ID: {state.user?.id || "Not provided"}
          </Text>
          <Text style={styles.muted}>
            Faculty: {state.user?.faculty || "Not provided"}
          </Text>
          <Text style={styles.muted}>
            Phone: {state.user?.phone || "Not provided"}
          </Text>
        </Card>
        <Card>
          <Text style={styles.section}>Campus wallet</Text>
          <Text style={{ fontSize: 26, fontWeight: "900", color: colors.navy }}>
            ${state.wallet.toFixed(2)}
          </Text>
          <Button
            title="Wallet and transactions"
            onPress={() => navigation.navigate("Wallet")}
          />
        </Card>
        <Text style={styles.section}>Saved delivery locations</Text>
        {state.savedLocations.length ? (
          state.savedLocations.map((location, index) => (
            <Card key={`${location.building}-${location.room}-${index}`}>
              <View style={styles.row}>
                <Text style={{ flex: 1 }}>
                  {location.label ? `${location.label} · ` : ""}
                  {
                    campus.deliveryBuildings.find(
                      (building) => building.id === location.building,
                    )?.name
                  }{" "}
                  · Floor {location.floor || String(location.room).slice(0, 1)}{" "}
                  · Room {location.room}
                </Text>
                <Button
                  title="Remove"
                  secondary
                  onPress={() => removeLocation(location)}
                />
              </View>
            </Card>
          ))
        ) : (
          <Card>
            <Text style={styles.muted}>
              Locations are saved when you complete checkout.
            </Text>
          </Card>
        )}
        <Button
          title="Sign out"
          secondary
          onPress={() =>
            Alert.alert(
              "Sign out?",
              "Your orders and wallet will remain saved on this device.",
              [
                { text: "Stay", style: "cancel" },
                { text: "Sign out", onPress: logout },
              ],
            )
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

export function WalletScreen() {
  const { state, topup } = useApp();
  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <View style={styles.page}>
        <Title subtitle="Simulated campus balance only">Campus wallet</Title>
        <Card>
          <Text style={styles.muted}>Current balance</Text>
          <Text style={{ fontSize: 28, fontWeight: "900", color: colors.navy }}>
            ${state.wallet.toFixed(2)}
          </Text>
          <View style={styles.row}>
            {[5, 10, 20].map((amount) => (
              <View key={amount} style={{ flex: 1 }}>
                <Button title={`+$${amount}`} onPress={() => topup(amount)} />
              </View>
            ))}
          </View>
        </Card>
        <Text style={styles.section}>Transaction history</Text>
        <FlatList
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 150 }}
          data={state.transactions}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.muted}>No transactions yet.</Text>
          }
          renderItem={({ item }) => (
            <Card>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: "700", color: colors.navy }}>
                    {item.type}
                  </Text>
                  <Text style={styles.muted}>
                    {new Date(item.date).toLocaleString()}
                  </Text>
                </View>
                <Text
                  style={{
                    fontWeight: "800",
                    color: item.amount >= 0 ? colors.success : colors.danger,
                  }}
                >
                  {item.amount >= 0 ? "+" : ""}${item.amount.toFixed(2)}
                </Text>
              </View>
            </Card>
          )}
        />
      </View>
    </SafeAreaView>
  );
}
