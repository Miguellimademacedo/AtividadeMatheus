import React from "react";
import { Text, View, Alert, TouchableOpacity } from "react-native";
import { styles } from "./styles/styles";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { useNavigation } from "@react-navigation/native";
import Ionicons from '@expo/vector-icons/Ionicons';
import Entypo from '@expo/vector-icons/Entypo';

export default function Home() {
  const navigation = useNavigation();

  // Função de logout
  const botaosair = async () => {
    try {
      await AsyncStorage.clear(); // Limpa todos os dados salvos
      Alert.alert("Você saiu da sua conta.");
      navigation.reset({
        index: 0,
        routes: [{ name: "Login" }], // Faz com que o usuário não volte com o botão "voltar"
      });
    } catch (error) {
      console.error("Erro ao sair:", error);
    }
  };

  // Função para navegar para a galeria de filmes
  const verfilmes = () => {
    navigation.navigate("Filmes"); // Navega para a tela de Filmes
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo à nossa aplicação!</Text>

      <TouchableOpacity style={styles.button} onPress={verfilmes}>
        <Text style={styles.buttonText}>Ver Galeria de Filmes</Text>
        <Entypo name="clapperboard" size={24} color="#925222" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={botaosair}>
        <Text style={styles.buttonText}>Sair</Text>
        <Ionicons name="exit" size={30} color="#925222" />
      </TouchableOpacity>
    </View>
  );
}
