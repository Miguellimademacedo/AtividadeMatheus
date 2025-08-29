import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import home
import Home from './src/Home';

// Import Login
import Login from './src/Login';

// Import filmes
import Filmes from './src/Filmes';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Filmes" component={Filmes} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
