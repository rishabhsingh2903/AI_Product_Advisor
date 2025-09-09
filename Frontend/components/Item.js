import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";

const Item = ({ item, onPress, backgroundColor, color, expand }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={onPress}
      style={[styles.item, { backgroundColor, height: expand ? 200 : 100 }]}
    >
      <View style={{ alignItems: "center" }}>
        <Text style={[styles.productName, { color }]}>{item.product_name}</Text>
      </View>
      <View style={styles.seperator}></View>
      <View style={styles.itemContent}>
        <View>
          <Text style={[styles.brand, { color }]}>{item.brand}</Text>
          <Text style={[styles.category, { color }]}>{item.category}</Text>
        </View>
        <View>
          <Text style={[styles.price, { color, fontSize: 25 }]}>
            ₹{item.price}
          </Text>
        </View>
      </View>
      {expand && (
        <View style={{ flex: 1 }}>
          <Text style={[styles.description, { color, fontSize: 15 }]}>
            {item.description}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  productName: {
    fontFamily: "American Typewriter",
    fontWeight: "700",
    fontSize: 18,
    marginBottom: 4,
  },
  brand: {
    fontFamily: "American Typewriter",
    fontWeight: "500",
    fontSize: 15,
    opacity: 0.8,
  },
  category: {
    fontFamily: "American Typewriter",
    fontStyle: "italic",
    fontSize: 14,
    color: "#666",
  },
  price: {
    fontFamily: "American Typewriter",
    fontWeight: "700",
    fontSize: 22,
    color: "#2a9d8f",
  },
  description: {
    fontFamily: "American Typewriter",
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
    color: "#444",
  },
  item: {
    marginTop: 10,
    padding: 5,
    height: 100,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 3.84,
    width: "90%",
    backgroundColor: "#eff0ea",
  },
  text: {
    fontFamily: "American Typewriter",
    fontWeight: "500",
    fontSize: 17,
  },
  seperator: {
    alignItems: "center",
    borderColor: "rgba(0, 0, 0, 0.2)",
    borderTopWidth: 1,
  },
  itemContent: {
    flex: 1,
    justifyContent: "space-between",
    flexDirection: "row",
    width: "100%",
  },
});
export default Item;
