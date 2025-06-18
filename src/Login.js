import React, { useState } from "react"
import { Text, View, Button, Image } from 'react-native';

//IMPORT STYLES
import { styles } from "./src/styles/styles"


export default function Sobre() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const login = () => {
    if (email === 'miguelLima@gmail.com' && password === 'mnfodenao') {
      navigation.navigate('Home')
    } else {
      alert("Email ou senha incorretos, tente novamente")
    }
  };

  return (

  )
}
