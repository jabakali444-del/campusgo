import React, { useEffect, useRef } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { Animated, Platform, StyleSheet, Text, View } from "react-native";
import { createNativeBottomTabNavigator } from "@react-navigation/bottom-tabs/unstable";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { colors } from "../constants/theme";
import { useApp } from "../context/AppContext";
import { LoginScreen, SignupScreen } from "../screens/Auth";
import {
  HomeScreen,
  SearchScreen,
  StoreScreen,
  PrintingScreen,
} from "../screens/Shop";
import { ButlerScreen } from "../screens/Butler";
import { CartScreen, CheckoutScreen } from "../screens/Checkout";
import { OrdersScreen, TrackingScreen } from "../screens/Orders";
import { ProfileScreen, WalletScreen } from "../screens/Profile";

const Tab = createBottomTabNavigator();
const NativeTab = createNativeBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ShopStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: colors.navy,
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Store" component={StoreScreen} />
      <Stack.Screen
        name="Printing"
        component={PrintingScreen}
        options={{ title: "Printing service" }}
      />
    </Stack.Navigator>
  );
}

function CartStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
    </Stack.Navigator>
  );
}

function OrderStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Orders"
        component={OrdersScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Tracking"
        component={TrackingScreen}
        options={{ title: "Track order" }}
      />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Wallet" component={WalletScreen} />
    </Stack.Navigator>
  );
}

function TabGlyph({ name, color, focused }) {
  const scale = useRef(new Animated.Value(focused ? 1.07 : 1)).current;
  const opacity = useRef(new Animated.Value(focused ? 1 : 0.78)).current;
  useEffect(() => {
    const animation = Animated.parallel([
      Animated.spring(scale, {
        toValue: focused ? 1.07 : 1,
        speed: 22,
        bounciness: 5,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: focused ? 1 : 0.78,
        duration: 180,
        useNativeDriver: true,
      }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [focused, opacity, scale]);
  const line = { backgroundColor: color };
  let glyph;
  if (name === "Home")
    glyph = (
      <View
        style={{
          width: 24,
          height: 23,
          alignItems: "center",
          justifyContent: "flex-end",
        }}
      >
        <View
          style={{
            width: 0,
            height: 0,
            borderLeftWidth: 11,
            borderRightWidth: 11,
            borderBottomWidth: 10,
            borderLeftColor: "transparent",
            borderRightColor: "transparent",
            borderBottomColor: color,
          }}
        />
        <View
          style={{
            width: 17,
            height: 12,
            backgroundColor: color,
            borderTopLeftRadius: 2,
            borderTopRightRadius: 2,
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <View
            style={{
              width: 5,
              height: 7,
              backgroundColor: colors.white,
              borderTopLeftRadius: 2,
              borderTopRightRadius: 2,
            }}
          />
        </View>
      </View>
    );
  else if (name === "Cart")
    glyph = (
      <View
        style={{
          width: 24,
          height: 20,
          borderWidth: 2,
          borderColor: color,
          borderTopWidth: 0,
          borderLeftWidth: 2,
          borderRightWidth: 2,
          borderBottomLeftRadius: 5,
          borderBottomRightRadius: 5,
          transform: [{ skewX: "-8deg" }],
          marginTop: 1,
        }}
      >
        <View
          style={{
            position: "absolute",
            width: 7,
            height: 7,
            borderRadius: 4,
            backgroundColor: color,
            bottom: -8,
            left: 2,
          }}
        />
        <View
          style={{
            position: "absolute",
            width: 7,
            height: 7,
            borderRadius: 4,
            backgroundColor: color,
            bottom: -8,
            right: 1,
          }}
        />
      </View>
    );
  else if (name === "Butler")
    glyph = (
      <Text
        style={{ color, fontSize: 27, lineHeight: 28, fontFamily: "Georgia" }}
      >
        ⋈
      </Text>
    );
  else if (name === "Orders")
    glyph = (
      <View style={{ width: 22, height: 23, justifyContent: "space-between" }}>
        {[0, 1, 2].map((index) => (
          <View
            key={index}
            style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
          >
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 3,
                borderWidth: 1.8,
                borderColor: color,
              }}
            />
            <View style={{ width: 13, height: 2, ...line, borderRadius: 2 }} />
          </View>
        ))}
      </View>
    );
  else
    glyph = (
      <View style={{ width: 24, height: 24, alignItems: "center" }}>
        <View
          style={{
            width: 9,
            height: 9,
            borderRadius: 5,
            borderWidth: 2,
            borderColor: color,
          }}
        />
        <View
          style={{
            width: 19,
            height: 9,
            borderTopLeftRadius: 11,
            borderTopRightRadius: 11,
            borderWidth: 2,
            borderColor: color,
            borderBottomWidth: 0,
            marginTop: 2,
          }}
        />
      </View>
    );
  return (
    <Animated.View
      accessibilityElementsHidden
      style={{
        width: 28,
        height: 28,
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: [{ scale }],
      }}
    >
      {glyph}
    </Animated.View>
  );
}

function Tabs() {
  const { state } = useApp();
  const cartCount = state.cart.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0,
  );
  if (Platform.OS === "ios") {
    return (
      <NativeTab.Navigator
        screenOptions={{
          tabBarActiveTintColor: colors.blue,
          tabBarInactiveTintColor: colors.muted,
          tabBarBlurEffect: "systemMaterial",
          tabBarLabelVisibilityMode: "labeled",
          tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
          tabBarIconSize: 22,
        }}
      >
        <NativeTab.Screen
          name="Explore"
          component={ShopStack}
          options={{
            title: "Home",
            tabBarLabel: "Home",
            tabBarIcon: ({ focused }) => ({
              type: "sfSymbol",
              name: focused ? "house.fill" : "house",
            }),
          }}
        />
        <NativeTab.Screen
          name="Butler"
          component={ButlerScreen}
          options={{
            title: "Butler",
            tabBarLabel: "Butler",
            tabBarIcon: ({ focused }) => ({
              type: "sfSymbol",
              name: focused ? "sparkles" : "sparkle",
            }),
          }}
        />
        <NativeTab.Screen
          name="Cart"
          component={CartStack}
          options={{
            title: "Cart",
            tabBarLabel: "Cart",
            tabBarBadge: cartCount > 0 ? cartCount : undefined,
            tabBarIcon: ({ focused }) => ({
              type: "sfSymbol",
              name: focused ? "cart.fill" : "cart",
            }),
          }}
        />
        <NativeTab.Screen
          name="Orders"
          component={OrderStack}
          options={{
            title: "Orders",
            tabBarLabel: "Orders",
            tabBarIcon: ({ focused }) => ({
              type: "sfSymbol",
              name: focused
                ? "list.bullet.rectangle.fill"
                : "list.bullet.rectangle",
            }),
          }}
        />
        <NativeTab.Screen
          name="Account"
          component={ProfileStack}
          options={{
            title: "Account",
            tabBarLabel: "Account",
            tabBarIcon: ({ focused }) => ({
              type: "sfSymbol",
              name: focused ? "person.crop.circle.fill" : "person.crop.circle",
            }),
          }}
        />
      </NativeTab.Navigator>
    );
  }
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.navy,
        tabBarInactiveTintColor: colors.muted,
        tabBarHideOnKeyboard: true,
        animation: "fade",
        transitionSpec: { animation: "timing", config: { duration: 200 } },
        tabBarTransparent: true,
        tabBarAccessibilityLabel: `${route.name} tab`,
        tabBarStyle: {
          position: "absolute",
          left: Math.max(insets.left, 18),
          right: Math.max(insets.right, 18),
          bottom: Math.max(insets.bottom, 10),
          height: 58,
          paddingHorizontal: 4,
          paddingTop: 3,
          paddingBottom: 4,
          borderRadius: 22,
          backgroundColor: "transparent",
          borderWidth: 0,
          shadowOpacity: 0,
          elevation: 0,
        },
        tabBarBackground: () => (
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFillObject,
              {
                backgroundColor: "rgba(250,252,255,0.94)",
                borderWidth: 1,
                borderColor: "rgba(209,220,235,0.92)",
                borderRadius: 22,
                shadowColor: "#1C3554",
                shadowOpacity: 0.16,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 4 },
                elevation: 8,
              },
            ]}
          />
        ),
        tabBarItemStyle: {
          borderRadius: 14,
          marginHorizontal: 0,
          marginVertical: 0,
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: "600", marginBottom: 1 },
        tabBarIconStyle: { marginTop: 1 },
        tabBarBadge:
          route.name === "Cart" && cartCount > 0 ? cartCount : undefined,
        tabBarBadgeStyle: {
          backgroundColor: colors.coral,
          color: colors.white,
          fontSize: 10,
          fontWeight: "800",
        },
        tabBarIcon: ({ color, focused }) => (
          <TabGlyph
            name={route.name === "Explore" ? "Home" : route.name}
            color={color}
            focused={focused}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Explore"
        component={ShopStack}
        options={{ title: "Home" }}
      />
      <Tab.Screen name="Butler" component={ButlerScreen} />
      <Tab.Screen name="Cart" component={CartStack} />
      <Tab.Screen name="Orders" component={OrderStack} />
      <Tab.Screen
        name="Account"
        component={ProfileStack}
        options={{ title: "Account" }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { state, ready } = useApp();
  if (!ready)
    return (
      <SafeAreaView
        edges={["top", "bottom"]}
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.background,
        }}
      >
        <Text style={{ color: colors.navy }}>Loading CampusGo…</Text>
      </SafeAreaView>
    );
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        {state.user ? (
          <Stack.Screen name="Main" component={Tabs} />
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
