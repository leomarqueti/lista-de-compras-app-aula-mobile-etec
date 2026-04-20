import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { carregarItens, salvarItens } from "../services/storage";

export default function AddItemScreen({ navigation }) {
  const [nome, setNome] = useState("");

  async function adicionarItem() {
    if (nome.trim() === "") {
      Alert.alert("Atenção", "Digite o nome de um item.");
      return;
    }

    const itensAtuais = await carregarItens();

    const novoItem = {
      id: Date.now(),
      nome: nome,
      comprado: false,
    };

    const novaLista = [...itensAtuais, novoItem];

    await salvarItens(novaLista);

    setNome("");
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome do item</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: Arroz"
        value={nome}
        onChangeText={setNome}
      />

      <TouchableOpacity style={styles.botao} onPress={adicionarItem}>
        <Text style={styles.textoBotao}>Salvar Item</Text>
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
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  botao: {
    backgroundColor: "#28a745",
    padding: 15,
    borderRadius: 8,
  },
  textoBotao: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
}); 
