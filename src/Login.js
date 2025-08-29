import React, { useState } from "react";  // Importa o React e o hook useState para gerenciar o estado da tela.
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";  // Importa os componentes do React Native para a interface do usuário.
import AsyncStorage from "@react-native-async-storage/async-storage";  // Importa o AsyncStorage, que permite salvar dados localmente no dispositivo.
import { useNavigation } from "@react-navigation/native";  // Importa o hook useNavigation para navegação entre telas no React Navigation.
import { styles } from "./styles/styles";  // Importa os estilos definidos em um arquivo externo (styles.js).

export default function Login() {
  const navigation = useNavigation();  // Cria uma variável 'navigation' para controlar a navegação entre as telas.
  const [email, setEmail] = useState("");  // Estado para armazenar o valor do campo de e-mail.
  const [senha, setSenha] = useState("");  // Estado para armazenar o valor do campo de senha.

  // Função para realizar o login
  const fazerLogin = async () => {
    // Verifica se os campos de e-mail ou senha estão vazios
    if (email.trim() === "" || senha.trim() === "") {
      // Se algum campo estiver vazio, exibe um alerta para o usuário preencher os dados.
      Alert.alert("Digite o email e a senha para continuar.");
      return;  // Interrompe a execução da função se algum campo estiver vazio.
    }

    try {
      // Tenta salvar o e-mail no AsyncStorage com a chave 'usuario'
      await AsyncStorage.setItem("usuario", email);

      // Se tudo correr bem, navega para a tela "Home" (tela principal).
      navigation.reset({
        index: 0,  // Reseta a pilha de navegação (garante que a tela de login não ficará na pilha).
        routes: [{ name: "Home" }],  // Define que a primeira tela da pilha será a "Home".
      });

      // Limpa os campos de e-mail e senha após o login
      setEmail("");
      setSenha("");
    } catch (error) {
      // Se ocorrer algum erro ao salvar os dados ou ao fazer login, exibe um alerta de erro.
      console.error("Erro ao fazer login:", error);  // Exibe o erro no console para depuração.
      Alert.alert("Erro ao fazer login.");  // Exibe um alerta informando que houve um erro no login.
    }
  };

  return (
    // Componente principal que contém a estrutura da tela de login
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>  {/* Título da tela de login */}

      {/* Campo de entrada para o e-mail */}
      <TextInput
        style={styles.input}  // Aplica o estilo do campo de entrada (input).
        placeholder="Digite seu e-mail"  // Texto exibido como placeholder (dica) no campo.
        value={email}  // O valor do campo de e-mail é controlado pelo estado 'email'.
        onChangeText={setEmail}  // Atualiza o estado 'email' quando o texto é alterado.
        keyboardType="email-address"  // Define o tipo de teclado para e-mail (inclui o símbolo '@').
        autoCapitalize="none"  // Desativa a capitalização automática no campo de e-mail.
      />

      {/* Campo de entrada para a senha */}
      <TextInput
        style={styles.input}  // Aplica o estilo do campo de entrada (input).
        placeholder="Digite sua senha"  // Texto exibido como placeholder (dica) no campo.
        value={senha}  // O valor do campo de senha é controlado pelo estado 'senha'.
        onChangeText={setSenha}  // Atualiza o estado 'senha' quando o texto é alterado.
        secureTextEntry  // Torna o campo de senha seguro (esconde o texto digitado).
      />

      {/* Botão para realizar o login */}
      <TouchableOpacity style={styles.button} onPress={fazerLogin}>
        <Text style={styles.buttonText}>Entrar</Text>  {/* Texto dentro do botão */}
      </TouchableOpacity>
    </View>
  );
}
