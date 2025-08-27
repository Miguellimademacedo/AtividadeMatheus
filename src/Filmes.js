import React, { useState, useEffect } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { styles } from "./styles/styles";
import axios from "axios"; // Para fazer requisições HTTP

export default function Filmes() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Função para pegar filmes da API OMDb
    const fetchFilmes = async () => {
      try {
        // Aqui você deve colocar sua chave de API da OMDb
        const response = await axios.get(
          "https://www.omdbapi.com/?s=batman&apikey="
        );

        if (response.data.Response === "True") {
          setFilmes(response.data.Search); // Armazena os filmes na state
        } else {
          Alert.alert("Erro", "Não foi possível carregar os filmes.");
        }
      } catch (error) {
        Alert.alert("Erro", "Erro ao buscar filmes.");
        console.error(error);
      } finally {
        setLoading(false); // Depois de carregar, desativa o loading
      }
    };

    fetchFilmes();
  }, []);

  // Função para renderizar cada item na FlatList
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <Image source={{ uri: item.Poster }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.movieTitle}>{item.Title}</Text>
        <Text style={styles.movieYear}>Ano: {item.Year}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
          data={filmes}
          renderItem={renderItem}
          keyExtractor={(item) => item.imdbID}
        />
      )}
    </View>
  );
}
