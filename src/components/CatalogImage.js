import React from "react";
import { Image, StyleSheet } from "react-native";

const productImages = {
  "turkey-sandwich": require("../../assets/products/turkey-sandwich.jpg"),
  "chicken-wrap": require("../../assets/products/chicken-wrap.jpg"),
  "cheese-manoushe": require("../../assets/products/cheese-manoushe.jpg"),
  "zaatar-manoushe": require("../../assets/products/zaatar-manoushe.jpg"),
  "caesar-salad": require("../../assets/products/caesar-salad.jpg"),
  "chicken-burger": require("../../assets/products/chicken-burger.jpg"),
  water: require("../../assets/products/water.jpg"),
  espresso: require("../../assets/products/espresso.jpg"),
  americano: require("../../assets/products/americano.jpg"),
  cappuccino: require("../../assets/products/cappuccino.jpg"),
  latte: require("../../assets/products/latte.jpg"),
  "iced-coffee": require("../../assets/products/iced-coffee.jpg"),
  "mint-tea": require("../../assets/products/mint-tea.jpg"),
  brownie: require("../../assets/products/brownie.jpg"),
  croissant: require("../../assets/products/croissant.jpg"),
  "cafe-meals": require("../../assets/products/cafe-meals.jpg"),
  "cafe-snacks": require("../../assets/products/cafe-snacks.jpg"),
  "cafe-drinks": require("../../assets/products/cafe-drinks.jpg"),
  stationery: require("../../assets/products/stationery.jpg"),
  "notebook-a4": require("../../assets/products/notebook-a4.jpg"),
  "notebook-a5": require("../../assets/products/notebook-a5.jpg"),
  "blue-pen": require("../../assets/products/blue-pen.jpg"),
  "black-pen": require("../../assets/products/black-pen.jpg"),
  highlighters: require("../../assets/products/highlighters.jpg"),
  "sticky-notes": require("../../assets/products/sticky-notes.jpg"),
  "graph-paper": require("../../assets/products/graph-paper.jpg"),
  "a4-paper-pack": require("../../assets/products/a4-paper-pack.jpg"),
  "pencil-set": require("../../assets/products/pencil-set.jpg"),
  printing: require("../../assets/products/printing.jpg"),
};

const storeImages = {
  cafeteria: productImages["cafe-meals"],
  coffee: productImages["cafe-drinks"],
  bookstore: productImages.stationery,
  printing: productImages.printing,
};

export function CatalogImage({
  imageName,
  storeId,
  label,
  style,
  variant = "product",
}) {
  const image = productImages[imageName] || storeImages[storeId];

  return (
    <Image
      source={image}
      style={[styles.image, variant === "store" && styles.storeImage, style]}
      resizeMode="cover"
      accessible
      accessibilityLabel={label}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: 68,
    height: 68,
    borderRadius: 12,
    backgroundColor: "#EAF2FF",
  },
  storeImage: {
    width: 54,
    height: 54,
    borderRadius: 13,
  },
});
