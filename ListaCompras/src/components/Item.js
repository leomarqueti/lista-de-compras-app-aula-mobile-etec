import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Item({ item, onToggle, onRemove }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.info} onPress={() => onToggle(item.id)}>
        <Text style={[styles.texto, item.comprado && styles.comprado]}>
          {item.nome}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoRemover}
        onPress={() => onRemove(item.id)}
      >
        <Text style={styles.textoBotao}>Remover</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#f2f2f2",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  info: {
    flex: 1,
  },
  texto: {
    fontSize: 16,
  },
  comprado: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  botaoRemover: {
    backgroundColor: "#d9534f",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },
});
