import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import Item from "../components/Item";
import { carregarItens, salvarItens } from "../services/storage";

export default function HomeScreen({ navigation }) {
  const [itens, setItens] = useState([]);

  useFocusEffect(
    useCallback(() => {
      async function buscarItens() {
        const listaSalva = await carregarItens();
        setItens(listaSalva);
      }

      buscarItens();
    }, []),
  );

  async function marcarComoComprado(id) {
    const novaLista = itens.map((item) =>
      item.id === id ? { ...item, comprado: !item.comprado } : item,
    );

    setItens(novaLista);
    await salvarItens(novaLista);
  }

  async function removerItem(id) {
    const novaLista = itens.filter((item) => item.id !== id);
    setItens(novaLista);
    await salvarItens(novaLista);
  }

  function renderItem({ item }) {
    return (
      <Item item={item} onToggle={marcarComoComprado} onRemove={removerItem} />
    );
  }

  const quantidadeRestante = itens.filter((item) => !item.comprado).length;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minha Lista</Text>
      <Text style={styles.subtitulo}>Faltam {quantidadeRestante} item(ns)</Text>

      <FlatList
        data={itens}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum item na lista.</Text>
        }
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("AddItem")}
      >
        <Text style={styles.textoBotao}>Adicionar Item</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
  },
  subtitulo: {
    fontSize: 16,
    marginBottom: 20,
    color: "#555",
  },
  vazio: {
    textAlign: "center",
    marginTop: 30,
    color: "gray",
  },
  botao: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  textoBotao: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
