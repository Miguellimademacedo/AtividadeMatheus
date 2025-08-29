import React from "react"; // Importa a biblioteca React para criar o componente.
import { Text, View, Alert, TouchableOpacity } from "react-native"; // Importa componentes essenciais do React Native para interface de usuário.
import { styles } from "./styles/styles"; // Importa os estilos que são definidos em um arquivo separado (styles.js).
import AsyncStorage from "@react-native-async-storage/async-storage"; // Importa a biblioteca AsyncStorage para armazenar dados localmente no dispositivo.

import { useNavigation } from "@react-navigation/native"; // Importa o hook 'useNavigation' para navegar entre as telas do app.
import Ionicons from '@expo/vector-icons/Ionicons'; // Importa ícones do Ionicons para usar no layout.
import Entypo from '@expo/vector-icons/Entypo'; // Importa ícones do Entypo para usar no layout.

export default function Home() {
  const navigation = useNavigation(); // Hook para navegação entre telas.

  // Função que será chamada ao pressionar o botão de logout
  const botaosair = async () => {
    try {
      await AsyncStorage.clear(); // Limpa todos os dados salvos no AsyncStorage (como tokens ou informações de sessão).

      // Exibe um alerta informando que o usuário fez logout com sucesso.
      Alert.alert("Logout", "Você saiu da sua conta.", [
        {
          text: "OK", // Botão de confirmação do alerta.
          onPress: () => {
            // Quando o usuário clicar em "OK", reinicia a navegação, redirecionando para a tela "Login".
            navigation.reset({
              index: 0, // Define o índice para 0 (primeira tela da pilha).
              routes: [{ name: "Login" }], // Navega para a tela de login.
            });
          },
        },
      ]);
    } catch (error) {
      // Em caso de erro durante o logout (por exemplo, falha ao limpar o AsyncStorage), é exibido um erro no console.
      console.error("Erro ao sair:", error);
    }
  };

  // Função para navegar para a tela de galeria de filmes
  const verfilmes = () => {
    // Navega para a tela chamada "Filmes".
    navigation.navigate("Filmes");
  };

  return (
    // Componente principal que irá conter a interface visual da tela inicial.
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo à nossa aplicação!</Text>

      {/* Botão que, quando pressionado, leva o usuário para a galeria de filmes */}
      <TouchableOpacity style={styles.button} onPress={verfilmes}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={styles.buttonText}>Ver Galeria de Filmes</Text>
          <Entypo name="clapperboard" size={24} color="#925222" style={{ marginLeft: 8 }} />
        </View>
      </TouchableOpacity>

      {/* Botão que, quando pressionado, realiza o logout */}
      <TouchableOpacity style={styles.button} onPress={botaosair}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={styles.buttonText}>Sair</Text>
          <Ionicons name="exit" size={30} color="#925222" style={{ marginLeft: 8 }} />
        </View>
      </TouchableOpacity>
    </View>
  );
}
