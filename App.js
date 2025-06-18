import React from "react"
import { Text, View } from 'react-native';

//IMPORT PAGES
import Home from "./src/Home";

import Login from ".src/Login";

//IMPORT STYLES
import { styles } from "./src/styles/styles"


// Fornece o componente que vai envolver nossa navegação!
import { NavigationContainer } from "@react-navigation/native";
// Importando as funções da Rota Stack
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Importa os Ícones
import FontAwesome from "@expo/vector-icons/FontAwesome";
import Feather from '@expo/vector-icons/Feather';

// Cria uma instância para ultilizar as funções importadas
const Stack = createNativeStackNavigator();

// Importação do React e das bibliotecas necessárias
export default function App() {
  return (
    // Container de navegação
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name='Login' component={Login} />
        <Stack.Screen name='Home' component={Home} />
      </Stack.Navigator>

    </NavigationContainer>
  );
}
