import React, { useMemo, useState, useEffect } from "react";
import { Modal, ScrollView, Text, View } from "react-native";
import { Button, Price, Title, styles } from "./UI";
import { CatalogImage } from "./CatalogImage";
import { colors } from "../constants/theme";

function getOptions(product, store) {
  const drink =
    store.category === "Drinks" ||
    product.category.toLowerCase().includes("drink");
  if (drink) {
    return {
      sizes: [
        { name: "Regular", price: 0 },
        { name: "Large", price: 0.75 },
      ],
      extras: [
        { name: "Extra espresso shot", price: 0.75 },
        { name: "Oat milk", price: 0.5 },
      ],
    };
  }
  if (store.category === "Food") {
    return {
      sizes: [
        { name: "Regular", price: 0 },
        { name: "Large", price: 1 },
      ],
      extras: [
        { name: "Extra cheese", price: 0.75 },
        { name: "Extra sauce", price: 0.25 },
      ],
    };
  }
  return { sizes: [{ name: "Standard", price: 0 }], extras: [] };
}

export function ProductDetailsModal({
  visible,
  product,
  store,
  onClose,
  onAdd,
}) {
  const options = useMemo(
    () =>
      product && store ? getOptions(product, store) : { sizes: [], extras: [] },
    [product, store],
  );
  const [size, setSize] = useState("Regular");
  const [extras, setExtras] = useState([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSize(options.sizes[0]?.name || "Standard");
    setExtras([]);
    setQuantity(1);
  }, [product, options]);

  if (!product || !store) return null;
  const chosenSize =
    options.sizes.find((item) => item.name === size) || options.sizes[0];
  const chosenExtras = options.extras.filter((item) =>
    extras.includes(item.name),
  );
  const unitPrice =
    product.price +
    (chosenSize?.price || 0) +
    chosenExtras.reduce((sum, item) => sum + item.price, 0);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "flex-end",
          backgroundColor: "rgba(15,29,49,0.42)",
        }}
      >
        <View
          style={{
            maxHeight: "92%",
            backgroundColor: colors.background,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            padding: 18,
          }}
        >
          <ScrollView keyboardShouldPersistTaps="handled">
            <Title subtitle={product.category}>{product.name}</Title>
            <CatalogImage
              imageName={product.image}
              storeId={store.id}
              label={product.name}
              style={{ width: "100%", height: 170, marginBottom: 8 }}
            />
            {options.sizes.length > 1 ? (
              <>
                <Text style={styles.section}>Size</Text>
                <View style={styles.choiceGrid}>
                  {options.sizes.map((item) => (
                    <View key={item.name} style={styles.choiceCell}>
                      <Button
                        title={`${size === item.name ? "✓ " : ""}${item.name}${item.price ? ` (+$${item.price.toFixed(2)})` : ""}`}
                        secondary={size !== item.name}
                        onPress={() => setSize(item.name)}
                      />
                    </View>
                  ))}
                </View>
              </>
            ) : null}
            {options.extras.length ? (
              <>
                <Text style={styles.section}>Extras</Text>
                <View style={styles.choiceGrid}>
                  {options.extras.map((item) => {
                    const checked = extras.includes(item.name);
                    return (
                      <View key={item.name} style={styles.choiceCell}>
                        <Button
                          title={`${checked ? "✓ " : ""}${item.name} (+$${item.price.toFixed(2)})`}
                          secondary={!checked}
                          onPress={() =>
                            setExtras((current) =>
                              checked
                                ? current.filter((name) => name !== item.name)
                                : [...current, item.name],
                            )
                          }
                        />
                      </View>
                    );
                  })}
                </View>
              </>
            ) : (
              <Text style={styles.muted}>
                Standard item; no options available.
              </Text>
            )}
            <Text style={styles.section}>Quantity</Text>
            <View style={[styles.row, { justifyContent: "flex-start" }]}>
              <Button
                title="−"
                secondary
                disabled={quantity <= 1}
                onPress={() => setQuantity((value) => Math.max(1, value - 1))}
              />
              <Text style={styles.itemTitle}>{quantity}</Text>
              <Button
                title="+"
                secondary
                onPress={() => setQuantity((value) => value + 1)}
              />
              <View style={{ flex: 1, alignItems: "flex-end" }}>
                <Price value={unitPrice * quantity} />
              </View>
            </View>
            <Button
              title="Add to cart"
              onPress={() =>
                onAdd({
                  product,
                  size: chosenSize?.name || "Standard",
                  extras: chosenExtras,
                  unitPrice,
                  quantity,
                })
              }
            />
            <Button title="Cancel" secondary onPress={onClose} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
