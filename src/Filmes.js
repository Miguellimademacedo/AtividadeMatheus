import React, { useState, useEffect } from "react";  // Importa React e hooks necessários: useState e useEffect.
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, Alert } from "react-native";  // Importa os componentes essenciais do React Native.
import { styles } from "./styles/styles";  // Importa os estilos definidos em um arquivo separado (styles.js).
import axios from "axios";  // Importa a biblioteca axios para fazer requisições HTTP.
import { Dimensions } from "react-native";  // Importa Dimensions para obter as dimensões da tela do dispositivo (usado para carrossel).

// Carrossel: Definir a largura da tela para calcular a largura de cada item no carrossel.
const { width } = Dimensions.get("window");  // Obtém a largura da tela do dispositivo.

export default function Filmes() {
  const [filmes, setFilmes] = useState([]);  // Estado que guarda a lista de filmes.
  const [loading, setLoading] = useState(true);  // Estado que controla a exibição de um indicador de carregamento.

  // O useEffect é utilizado para rodar uma vez quando o componente é montado.
  useEffect(() => {
    // Função assíncrona que busca os filmes na API OMDb
    const fetchFilmes = async () => {
      try {
        // Requisição GET para buscar filmes usando a API OMDb, com uma chave de API.
        const response = await axios.get(
          "http://www.omdbapi.com/?s=movie&page=2&apikey=d7d5d43"
        );

        // Verifica se a resposta da API foi positiva (Response === "True").
        if (response.data.Response === "True") {
          const dataWithDetails = response.data.Search;  // Pega a lista de filmes retornada pela API.
          console.log(dataWithDetails);  // Exibe a lista de filmes no console (para debug).
          setFilmes(dataWithDetails);  // Atualiza o estado de filmes com os dados recebidos.
        } else {
          // Caso a resposta da API não seja positiva, exibe um alerta de erro.
          Alert.alert("Erro", "Não foi possível carregar os filmes.");
        }
      } catch (error) {
        // Se ocorrer algum erro durante a requisição (ex: erro de rede), exibe um alerta de erro.
        Alert.alert("Erro", "Erro ao buscar filmes.");
        console.error(error);  // Exibe o erro no console para depuração.
      } finally {
        setLoading(false);  // Após a requisição (bem-sucedida ou não), desativa o indicador de carregamento.
      }
    };

    fetchFilmes();  // Chama a função para buscar os filmes ao carregar o componente.
  }, []);  // O array vazio [] garante que o useEffect seja chamado apenas uma vez, quando o componente for montado.

  // Função que renderiza cada item na FlatList (item = cada filme do array 'filmes').
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      {/* Exibe a imagem do filme, com tamanho ajustado para a largura da tela */}
      <Image source={{ uri: item.Poster }} style={[styles.image, { width: width * 0.6, height: 300 }]} />
      {/* Exibe o título e ano do filme */}
      <View style={styles.textContainer}>
        <Text style={styles.movieTitle}>{item.Title}</Text>  {/* Exibe o título do filme */}
        <Text style={styles.movieYear}>Ano: {item.Year}</Text>  {/* Exibe o ano de lançamento do filme */}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Se estiver carregando os dados, exibe um indicador de carregamento */}
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />  // Exibe o indicador de carregamento (spinner).
      ) : (
        // Quando o carregamento terminar, exibe a FlatList com os filmes.
        <FlatList
          data={filmes}  // Passa os dados dos filmes para a FlatList.
          renderItem={renderItem}  // Função para renderizar cada item na lista.
          keyExtractor={(item) => item.imdbID}  // Cada item precisa de uma chave única (usamos o 'imdbID' como chave).
          horizontal  // Define que a FlatList será horizontal (carrossel).
          showsHorizontalScrollIndicator={false}  // Desabilita a linha do indicador de scroll horizontal.
          contentContainerStyle={{ paddingHorizontal: 15 }}  // Adiciona padding nas extremidades da FlatList.
        />
      )}
    </View>
  );
}
