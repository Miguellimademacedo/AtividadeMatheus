// Home.js
import React from "react";
import { Text, View, TouchableOpacity } from 'react-native';
import { styles } from "./styles/styles";

export default function Home({ navigation }) {
  return (
    <View style={styles.container2}>
      <Text style={styles.title}>Página Home</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Galeria")}
      >
        <Text style={styles.buttonText}>Ir para Galeria</Text>
      </TouchableOpacity>
    </View>
  );
}
