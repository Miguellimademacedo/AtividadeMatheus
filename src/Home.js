import React from "react"
import { Text, View, Button, Image } from 'react-native';

//IMPORT STYLES
import { styles } from "./src/styles/styles"

// Quando importamos o useNavigation ele nos retorna uma instância de navegação
// Isso nos permite acessar todos os métodos referente a navegação ( navigate, goBack )
import { useNavigation } from "@react-navigation/native";

export default function Home() {
  const navigation = useNavigation()

  return (
    <View style={styles.container}>
      <Text>Página Home</Text>
    </View>
  )
}
