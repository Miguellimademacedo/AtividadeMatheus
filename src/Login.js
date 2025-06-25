import React, { useState } from "react"
import { Text, View, Button, Image, TextInput, TouchableOpacity } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

//IMPORT STYLES
import { styles } from "./styles/styles";


export default function Login({ navigation }) {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const login = () => {
    if (email === 'miguellima@gmail.com' && password === 'mnnao') {
      navigation.navigate('Home')
    } else {
      alert("Email ou senha incorretos, tente novamente")
    }
  };

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 30, marginBottom: 25, color: '#b87d2d' }}>Login</Text>
      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry={true}
      />
      <View>
        <TouchableOpacity style={styles.button} onPress={login}>
          <Text style={styles.buttonText}>Entrar </Text>
          <MaterialIcons name="login" size={30} color="#925222" />

        </TouchableOpacity>
      </View>
    </View>
  )
}
