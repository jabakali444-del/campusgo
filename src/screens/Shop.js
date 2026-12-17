import React, { useEffect, useMemo, useState } from "react";
import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CatalogImage } from "../components/CatalogImage";
import { ProductDetailsModal } from "../components/ProductDetailsModal";
import * as DocumentPicker from "expo-document-picker";
import {
  BrandLockup,
  Button,
  Card,
  Field,
  Price,
  Title,
  styles,
} from "../components/UI";
import { colors } from "../constants/theme";
import { useApp } from "../context/AppContext";
import campus from "../data/campus.json";
import {
  isStoreOpen,
  printingPrice,
  slotEligibility,
} from "../utils/rules.cjs";

const BOTTOM_SPACE = 150;

function confirmAdded(navigation, itemName) {
  Alert.alert("Added to cart", `${itemName} was added successfully.`, [
    { text: "Keep shopping", style: "cancel" },
    {
      text: "View cart",
      onPress: () =>
        navigation
          .getParent()
          ?.getParent()
          ?.navigate("Main", { screen: "Cart", params: { screen: "Cart" } }),
    },
  ]);
}

function StoreCard({ store, onPress }) {
  const open = isStoreOpen(store);
  return (
    <TouchableOpacity
      activeOpacity={0.84}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${store.name}, ${store.category}, ${open ? "open" : "closed"}, ${store.preparationMinutes} minutes preparation`}
    >
      <Card>
        <View style={styles.row}>
          <CatalogImage
            storeId={store.id}
            variant="store"
            label={`${store.name} photo`}
          />
          <View style={{ flex: 1 }}>
            <Text
              allowFontScaling={false}
              adjustsFontSizeToFit
              numberOfLines={1}
              style={{ fontWeight: "800", fontSize: 16, color: colors.navy }}
            >
              {store.name}
            </Text>
            <Text style={styles.muted}>
              {store.category} · {store.preparationMinutes} min prep
            </Text>
            <Text
              style={{
                color: open ? colors.success : colors.danger,
                fontWeight: "700",
                marginTop: 5,
                fontSize: 12,
              }}
            >
              {open ? "● Open" : `● Closed · opens ${store.open}`}
            </Text>
          </View>
          <Text style={{ color: colors.coral, fontSize: 22 }}>›</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

function CategoryChip({ item, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
        {item}
      </Text>
    </TouchableOpacity>
  );
}

export function HomeScreen({ navigation }) {
  const { state, reorder } = useApp();
  const [clock, setClock] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  const openCart = () =>
    navigation
      .getParent()
      ?.getParent()
      ?.navigate("Main", { screen: "Cart", params: { screen: "Cart" } });
  const [category, setCategory] = useState("All");
  const categories = [
    "All",
    "Open now",
    "Food",
    "Drinks",
    "Stationery",
    "Printing",
  ];
  const latestOrder = state.orders[0];
  const cartStore = campus.stores.find(
    (store) => store.id === state.cart[0]?.storeId,
  );
  const candidateStores = cartStore
    ? [cartStore]
    : [...campus.stores].sort(
        (left, right) => left.preparationMinutes - right.preparationMinutes,
      );
  const nextDeliveryBreak = campus.deliverySlots
    .map((slot) => ({
      slot,
      store: candidateStores.find(
        (store) =>
          slotEligibility(
            slot,
            clock,
            store.preparationMinutes,
            campus.delivery,
            store,
          ).valid,
      ),
    }))
    .find((option) => option.store);
  const stores = useMemo(() => {
    return campus.stores.filter(
      (store) =>
        category === "All" ||
        (category === "Open now"
          ? isStoreOpen(store)
          : store.category === category),
    );
  }, [category]);

  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <FlatList
        style={styles.page}
        data={stores}
        keyExtractor={(store) => store.id}
        contentContainerStyle={{ paddingBottom: BOTTOM_SPACE }}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <View style={styles.homeTopline}>
              <BrandLockup />
              <Text style={styles.campusLocation}>⌖ Campus delivery</Text>
            </View>
            <Title
              subtitle={`Good to see you, ${state.user?.name?.trim().split(/\s+/)[0] || "student"}.`}
            >
              What are you looking for?
            </Title>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Search campus stores and products"
              activeOpacity={0.84}
              onPress={() => navigation.navigate("Search")}
              style={styles.homeSearch}
            >
              <Text style={styles.searchGlyph}>⌕</Text>
              <Text style={styles.searchPlaceholder}>
                Search food, coffee, stationery…
              </Text>
              <Text style={styles.searchArrow}>›</Text>
            </TouchableOpacity>
            <Card style={styles.homeWidget}>
              <View style={styles.widgetHeading}>
                <Text style={styles.itemTitle}>Your campus, at a glance</Text>
                <Text style={styles.widgetMark}>UA</Text>
              </View>
              <View style={styles.widgetStats}>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel={`Campus wallet balance ${state.wallet.toFixed(2)} dollars`}
                  onPress={() =>
                    navigation
                      .getParent()
                      ?.navigate("Account", { screen: "Wallet" })
                  }
                  style={styles.widgetStat}
                >
                  <Text style={styles.widgetLabel}>WALLET</Text>
                  <Text style={styles.widgetValue}>
                    ${state.wallet.toFixed(2)}
                  </Text>
                </TouchableOpacity>
                <View style={styles.widgetDivider} />
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel={`Cart, ${state.cart.reduce((sum, item) => sum + item.quantity, 0)} items`}
                  onPress={openCart}
                  style={styles.widgetStat}
                >
                  <Text style={styles.widgetLabel}>CART</Text>
                  <Text style={styles.widgetValue}>
                    {state.cart.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                    items ›
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.widgetHint}>
                {latestOrder
                  ? `Latest order · ${latestOrder.status}`
                  : "Choose a store and order for your next class break"}
              </Text>
              <Text style={[styles.muted, { marginTop: 5 }]}>
                Next available break:{" "}
                {nextDeliveryBreak
                  ? `${nextDeliveryBreak.slot.start}–${nextDeliveryBreak.slot.end}`
                  : "No eligible breaks remain today"}
              </Text>
              {latestOrder ? (
                <View style={styles.homeOrderLink}>
                  <Text style={styles.muted} numberOfLines={1}>
                    {campus.stores.find(
                      (store) => store.id === latestOrder.storeId,
                    )?.name || "Campus order"}
                  </Text>
                  <TouchableOpacity
                    accessibilityRole="button"
                    onPress={() =>
                      navigation.getParent()?.navigate("Orders", {
                        screen: "Tracking",
                        params: { orderId: latestOrder.id },
                      })
                    }
                  >
                    <Text style={styles.homeLinkText}>Track ›</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    accessibilityRole="button"
                    onPress={() => {
                      const result = reorder(latestOrder);
                      Alert.alert(
                        result.error ? "Cannot reorder" : "Added to cart",
                        result.error ||
                          "Your previous items are ready in your cart.",
                      );
                    }}
                  >
                    <Text style={styles.homeLinkText}>Order again</Text>
                  </TouchableOpacity>
                </View>
              ) : null}
            </Card>
            <View style={styles.sectionHeading}>
              <Text style={styles.section}>Browse by service</Text>
              <Text style={styles.muted}>For your campus break</Text>
            </View>
            <FlatList
              horizontal
              data={categories}
              keyExtractor={(item) => item}
              showsHorizontalScrollIndicator={false}
              style={styles.horizontalList}
              contentContainerStyle={{ paddingBottom: 8 }}
              renderItem={({ item }) => (
                <CategoryChip
                  item={item}
                  selected={category === item}
                  onPress={() => setCategory(item)}
                />
              )}
            />
            <View style={styles.sectionHeading}>
              <Text style={styles.section}>Campus stores</Text>
              <Text style={styles.muted}>{stores.length} places</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <Card>
            <Text style={styles.itemTitle}>No stores in this filter</Text>
            <Text style={[styles.muted, { marginTop: 4 }]}>
              Try “All” or another campus service.
            </Text>
          </Card>
        }
        renderItem={({ item }) => (
          <StoreCard
            store={item}
            onPress={() =>
              navigation.navigate(
                item.id === "printing" ? "Printing" : "Store",
                { storeId: item.id },
              )
            }
          />
        )}
      />
    </SafeAreaView>
  );
}

export function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const stores = search
    ? campus.stores.filter((store) =>
        `${store.name} ${store.category} ${store.description}`
          .toLowerCase()
          .includes(search),
      )
    : [];
  const products = search
    ? campus.products.filter((product) =>
        `${product.name} ${product.category} ${campus.stores.find((store) => store.id === product.storeId)?.name || ""}`
          .toLowerCase()
          .includes(search),
      )
    : [];
  const results = [
    ...stores.map((store) => ({
      type: "store",
      id: `store-${store.id}`,
      store,
    })),
    ...products.map((product) => ({
      type: "product",
      id: `product-${product.id}`,
      product,
    })),
  ];
  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <View style={styles.page}>
        <Title subtitle="Search all campus stores and products">
          Search campus
        </Title>
        <Field
          label="Stores and products"
          value={query}
          onChangeText={setQuery}
          placeholder="Coffee, notebook, printing…"
          returnKeyType="search"
        />
        {!search ? (
          <Card>
            <Text style={styles.itemTitle}>Find what you need</Text>
            <Text style={[styles.muted, { marginTop: 5 }]}>
              Try a store, service, product, or category such as coffee,
              printing, or stationery.
            </Text>
          </Card>
        ) : null}
        <FlatList
          style={{ flex: 1 }}
          data={results}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: BOTTOM_SPACE }}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            search ? (
              <Text style={styles.muted}>
                No matches. Try another store or product name.
              </Text>
            ) : null
          }
          renderItem={({ item }) =>
            item.type === "store" ? (
              <StoreCard
                store={item.store}
                onPress={() =>
                  navigation.getParent()?.navigate("Explore", {
                    screen: item.store.id === "printing" ? "Printing" : "Store",
                    params: { storeId: item.store.id },
                  })
                }
              />
            ) : (
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel={`${item.product.name}, ${item.product.price} dollars`}
                onPress={() =>
                  navigation.getParent()?.navigate("Explore", {
                    screen: "Store",
                    params: { storeId: item.product.storeId },
                  })
                }
              >
                <Card>
                  <View style={styles.row}>
                    <CatalogImage
                      imageName={item.product.image}
                      storeId={item.product.storeId}
                      label={item.product.name}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.itemTitle}>{item.product.name}</Text>
                      <Text style={styles.muted}>
                        {
                          campus.stores.find(
                            (store) => store.id === item.product.storeId,
                          )?.name
                        }{" "}
                        · {item.product.category} ·{" "}
                        {item.product.inStock ? "Available" : "Out of stock"}
                      </Text>
                    </View>
                    <Price value={item.product.price} />
                  </View>
                </Card>
              </TouchableOpacity>
            )
          }
        />
      </View>
    </SafeAreaView>
  );
}

export function StoreScreen({ route, navigation }) {
  const { addItem } = useApp();
  const store = campus.stores.find((item) => item.id === route.params.storeId);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const products = useMemo(
    () =>
      campus.products.filter(
        (product) =>
          product.storeId === store?.id &&
          `${product.name} ${product.category}`
            .toLowerCase()
            .includes(search.trim().toLowerCase()),
      ),
    [search, store?.id],
  );
  const groupedProducts = useMemo(() => {
    const rows = [];
    let category = "";
    for (const product of products) {
      if (product.category !== category) {
        rows.push({
          id: `category-${product.category}`,
          type: "category",
          label: product.category,
        });
        category = product.category;
      }
      rows.push({ id: product.id, type: "product", product });
    }
    return rows;
  }, [products]);
  if (!store)
    return (
      <SafeAreaView edges={["top"]} style={styles.screen}>
        <View style={styles.page}>
          <Text style={styles.muted}>Store not found.</Text>
        </View>
      </SafeAreaView>
    );
  const open = isStoreOpen(store);
  function renderStoreRow({ item }) {
    if (item.type === "category")
      return <Text style={styles.section}>{item.label}</Text>;
    const product = item.product;
    return (
      <Card>
        <View style={styles.row}>
          <CatalogImage
            imageName={product.image}
            storeId={product.storeId}
            label={product.name}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.itemTitle}>{product.name}</Text>
            <Text style={styles.muted}>
              {product.inStock ? "Available" : "Out of stock"}
            </Text>
          </View>
          <Price value={product.price} />
        </View>
        <Button
          title="Details and customize"
          disabled={!open || !product.inStock}
          onPress={() => setSelectedProduct(product)}
        />
      </Card>
    );
  }
  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <View style={styles.page}>
        <Title
          subtitle={`${store.description} · ${store.preparationMinutes} min preparation`}
        >
          {store.name}
        </Title>
        <Text
          style={{
            color: open ? colors.success : colors.danger,
            marginBottom: 10,
            fontWeight: "700",
          }}
        >
          {open ? "Open for orders" : "Currently closed — ordering disabled"}
        </Text>
        <Field
          label="Search products"
          value={search}
          onChangeText={setSearch}
          placeholder="Search products"
        />
        <FlatList
          style={{ flex: 1 }}
          data={groupedProducts}
          keyExtractor={(row) => row.id}
          contentContainerStyle={{ paddingBottom: BOTTOM_SPACE }}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text style={styles.muted}>No matching products.</Text>
          }
          renderItem={renderStoreRow}
        />
        <ProductDetailsModal
          visible={!!selectedProduct}
          product={selectedProduct}
          store={store}
          onClose={() => setSelectedProduct(null)}
          onAdd={({ product, size, extras, unitPrice, quantity }) => {
            const customizations = [
              size !== "Standard" ? size : "",
              ...extras.map((option) => option.name),
            ].filter(Boolean);
            const name = [product.name, ...customizations].join(" · ");
            const id = `product-${product.id}-${size}-${extras
              .map((option) => option.name)
              .sort()
              .join("-")}`;
            addItem(
              {
                id,
                productId: product.id,
                imageName: product.image,
                storeId: store.id,
                name,
                unitPrice,
                quantity,
                isPrint: false,
              },
              () => confirmAdded(navigation, name),
            );
            setSelectedProduct(null);
          }}
        />
      </View>
    </SafeAreaView>
  );
}

export function PrintingScreen({ navigation }) {
  const { addItem } = useApp();
  const store = campus.stores.find((item) => item.id === "printing");
  const [sourceType, setSourceType] = useState("text");
  const [printText, setPrintText] = useState("");
  const [documentTitle, setDocumentTitle] = useState("");
  const [document, setDocument] = useState(null);
  const [instructions, setInstructions] = useState("");
  const [pages, setPages] = useState("1");
  const [copies, setCopies] = useState("1");
  const [color, setColor] = useState(false);
  const [doubleSided, setDoubleSided] = useState(false);
  const [binding, setBinding] = useState("none");
  const job = {
    sourceType,
    documentTitle: sourceType === "text" ? "Typed text" : documentTitle.trim(),
    text: sourceType === "text" ? printText.trim() : "",
    fileName: sourceType === "pdf" ? document?.name || "" : "",
    fileUri: sourceType === "pdf" ? document?.uri || "" : "",
    fileSize: sourceType === "pdf" ? document?.size || null : null,
    instructions: instructions.trim(),
    pages: Number(pages),
    copies: Number(copies),
    color,
    doubleSided,
    binding,
  };
  let price = null;
  try {
    price = printingPrice(job, campus.printingPrices);
  } catch {
    /* Invalid values are shown as unavailable. */
  }
  const open = isStoreOpen(store);
  const hasPrintContent =
    sourceType === "text"
      ? !!printText.trim()
      : !!document && !!documentTitle.trim();

  async function chooseDocument() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
        multiple: false,
        base64: false,
      });
      if (result.canceled) return;
      const selected = result.assets[0];
      setDocument(selected);
      if (!documentTitle.trim())
        setDocumentTitle(selected.name.replace(/\.pdf$/i, ""));
    } catch {
      Alert.alert("Could not open files", "Please try choosing the PDF again.");
    }
  }

  function add() {
    if (sourceType === "text" && !printText.trim())
      return Alert.alert("Text required", "Type the text you want printed.");
    if (sourceType === "pdf" && !document)
      return Alert.alert(
        "PDF required",
        "Choose the PDF file you want printed.",
      );
    if (sourceType === "pdf" && !documentTitle.trim())
      return Alert.alert(
        "Document title required",
        "Tell us what the PDF is for.",
      );
    if (price === null)
      return Alert.alert(
        "Invalid print job",
        "Pages must be 1–200 and copies must be positive integers.",
      );
    addItem(
      {
        id: `print-${Date.now()}`,
        storeId: "printing",
        name: `Print: ${job.documentTitle} (${pages}p × ${copies})`,
        unitPrice: price,
        isPrint: true,
        job,
      },
      () => confirmAdded(navigation, "Print job"),
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      <FlatList
        style={styles.page}
        data={[{ id: "form" }]}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: BOTTOM_SPACE }}
        keyboardShouldPersistTaps="handled"
        renderItem={() => (
          <View>
            <Title subtitle="Type your text or attach a PDF, then choose print settings">
              Printing service 🖨️
            </Title>
            <CatalogImage
              storeId="printing"
              variant="store"
              label="Sample printed notes and bound report"
              style={{ width: "100%", height: 150, marginBottom: 12 }}
            />
            <Text style={styles.section}>What would you like to print?</Text>
            <View style={styles.formRow}>
              <View style={{ flex: 1 }}>
                <Button
                  title={sourceType === "text" ? "✓ Type text" : "Type text"}
                  secondary={sourceType !== "text"}
                  onPress={() => setSourceType("text")}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Button
                  title={sourceType === "pdf" ? "✓ Attach PDF" : "Attach PDF"}
                  secondary={sourceType !== "pdf"}
                  onPress={() => setSourceType("pdf")}
                />
              </View>
            </View>
            {sourceType === "text" ? (
              <>
                <Field
                  label="Text to print"
                  value={printText}
                  onChangeText={setPrintText}
                  placeholder="Type or paste the text you want printed"
                  multiline
                  maxLength={5000}
                  style={{ minHeight: 150, textAlignVertical: "top" }}
                />
                <Text style={[styles.muted, { marginBottom: 8 }]}>
                  {printText.length}/5000 characters
                </Text>
              </>
            ) : (
              <>
                <Field
                  label="What is the document about?"
                  value={documentTitle}
                  onChangeText={setDocumentTitle}
                  placeholder="e.g. Biology lecture notes"
                />
                <Button
                  title={document ? "Replace PDF file" : "Choose PDF file"}
                  secondary={!document}
                  onPress={chooseDocument}
                />
                {document ? (
                  <Card style={{ marginTop: 4 }}>
                    <Text style={styles.itemTitle}>Attached PDF</Text>
                    <Text style={styles.muted}>{document.name}</Text>
                    {document.size ? (
                      <Text style={styles.muted}>
                        {(document.size / (1024 * 1024)).toFixed(2)} MB
                      </Text>
                    ) : null}
                    <Button
                      title="Remove PDF"
                      secondary
                      onPress={() => setDocument(null)}
                    />
                  </Card>
                ) : (
                  <Text style={[styles.muted, { marginBottom: 8 }]}>
                    Choose a PDF to continue.
                  </Text>
                )}
              </>
            )}
            <View style={styles.formRow}>
              <View style={{ flex: 1 }}>
                <Field
                  label="Pages to print (max 200)"
                  value={pages}
                  onChangeText={setPages}
                  keyboardType="number-pad"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Field
                  label="Copies"
                  value={copies}
                  onChangeText={setCopies}
                  keyboardType="number-pad"
                />
              </View>
            </View>
            <Text style={styles.section}>Print color</Text>
            <View style={styles.formRow}>
              <View style={{ flex: 1 }}>
                <Button
                  title={color ? "✓ Color" : "Color"}
                  secondary={!color}
                  onPress={() => setColor(true)}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Button
                  title={!color ? "✓ B&W" : "Black & white"}
                  secondary={color}
                  onPress={() => setColor(false)}
                />
              </View>
            </View>
            <Text style={styles.section}>Paper sides</Text>
            <View style={styles.formRow}>
              <View style={{ flex: 1 }}>
                <Button
                  title={doubleSided ? "✓ Double" : "Double-sided"}
                  secondary={!doubleSided}
                  onPress={() => setDoubleSided(true)}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Button
                  title={!doubleSided ? "✓ Single" : "Single-sided"}
                  secondary={doubleSided}
                  onPress={() => setDoubleSided(false)}
                />
              </View>
            </View>
            <Text style={styles.section}>Binding</Text>
            <View style={styles.formRow}>
              {["none", "staple", "spiral"].map((value) => (
                <View key={value} style={{ flex: 1 }}>
                  <Button
                    title={`${binding === value ? "✓ " : ""}${value[0].toUpperCase()}${value.slice(1)}`}
                    secondary={binding !== value}
                    onPress={() => setBinding(value)}
                  />
                </View>
              ))}
            </View>
            <Field
              label="Print instructions (optional)"
              value={instructions}
              onChangeText={setInstructions}
              placeholder="Specific page range, staple position, or other request"
              multiline
              style={{ minHeight: 76, textAlignVertical: "top" }}
            />
            <Text style={[styles.muted, { marginTop: 2 }]}>
              Your text or PDF and print settings are saved with this demo order
              on your device. They are not sent to a printer.
            </Text>
            <Card style={{ marginTop: 14 }}>
              <View style={styles.row}>
                <Text style={styles.itemTitle}>Calculated price</Text>
                <Price value={price ?? 0} />
              </View>
              <Text style={styles.muted}>
                Based on page sides, copies and binding.
              </Text>
              {price === null ? (
                <Text style={{ color: colors.danger, marginTop: 5 }}>
                  Check the page count (1–200) and enter a positive whole number
                  of copies.
                </Text>
              ) : null}
            </Card>
            <Button
              title="Add print job to cart"
              disabled={!open || price === null || !hasPrintContent}
              onPress={add}
            />
            {!open ? (
              <Text style={{ color: colors.danger, marginTop: 8 }}>
                Printing Office is closed.
              </Text>
            ) : null}
          </View>
        )}
      />
    </SafeAreaView>
  );
}
