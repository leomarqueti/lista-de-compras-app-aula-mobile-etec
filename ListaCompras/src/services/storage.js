import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVE_ITENS = "@lista_compras_itens";

export async function salvarItens(itens) {
  try {
    await AsyncStorage.setItem(CHAVE_ITENS, JSON.stringify(itens));
  } catch (error) {
    console.log("Erro ao salvar itens:", error);
  }
}

export async function carregarItens() {
  try {
    const dados = await AsyncStorage.getItem(CHAVE_ITENS);

    if (dados !== null) {
      return JSON.parse(dados);
    }

    return [];
  } catch (error) {
    console.log("Erro ao carregar itens:", error);
    return [];
  }
}
