// Importa o método `StyleSheet` do React Native, que é usado para criar estilos em componentes
import { StyleSheet } from "react-native";

// Define os estilos para os componentes da interface
export const styles = StyleSheet.create({
  // Estilo para o container principal da tela
  container: {
    flex: 1, // O componente vai ocupar todo o espaço disponível
    backgroundColor: 'black', // Define a cor de fundo como preta
    justifyContent: 'center', // Alinha os itens verticalmente no centro
    alignItems: 'center', // Alinha os itens horizontalmente no centro
    paddingHorizontal: 30, // Adiciona um padding (espaço) de 30 pixels nas laterais esquerda e direita
    justifyContent: "center" // Reafirma o alinhamento centralizado verticalmente (duplicado, não necessário)
  },

  // Estilo para o segundo container, provavelmente uma seção secundária na tela
  container2: {
    flex: 1, // Ocupa todo o espaço disponível
    backgroundColor: '#4C2B08', // Define a cor de fundo para um tom de marrom escuro
    justifyContent: 'center', // Centraliza o conteúdo verticalmente
    alignItems: 'center', // Centraliza o conteúdo horizontalmente
    padding: 20, // Define padding de 20 pixels em todos os lados
  },

  // Estilo para o campo de entrada (input) de texto
  input: {
    width: '100%', // O campo ocupa toda a largura disponível
    height: 50, // A altura do campo é definida como 50 pixels
    backgroundColor: '#ab7743', // Define a cor de fundo como um tom de marrom claro
    borderColor: '#84593d', // Define a cor da borda do campo
    borderWidth: 1, // Define a espessura da borda como 1 pixel
    borderRadius: 20, // Arredonda os cantos da borda com raio de 20 pixels
    paddingHorizontal: 15, // Adiciona 15 pixels de padding nas laterais do campo
    marginBottom: 15, // Adiciona 15 pixels de espaço abaixo do campo
    fontSize: 16, // Define o tamanho da fonte para 16 pixels
    color: '#000', // Define a cor da fonte como preta
    fontFamily: 'System', // Define a fonte padrão do sistema
    elevation: 2, // Adiciona uma sombra sutil ao campo (no Android)
  },

  // Estilo para o título de um componente, como um cabeçalho
  title: {
    fontSize: 28, // Define o tamanho da fonte como 28 pixels
    color: '#b87d2d', // Define a cor do título como um tom de dourado
    fontWeight: '600', // Define a espessura da fonte como "semibold"
    letterSpacing: 1, // Adiciona um pequeno espaçamento entre as letras
    fontFamily: 'System', // Usa a fonte padrão do sistema
  },

  // Estilo para os botões na interface
  button: {
    backgroundColor: '#ab7743', // Define a cor de fundo do botão como marrom claro
    paddingVertical: 12, // Adiciona 12 pixels de padding na direção vertical (acima e abaixo)
    paddingHorizontal: 30, // Adiciona 30 pixels de padding na direção horizontal (esquerda e direita)
    borderColor: '#84593d', // Define a cor da borda do botão
    borderRadius: 8, // Arredonda os cantos do botão com raio de 8 pixels
    marginTop: 10, // Adiciona 10 pixels de espaço acima do botão
    justifyContent: "center", // Alinha os itens do botão verticalmente no centro
    alignItems: "center", // Alinha os itens do botão horizontalmente no centro
    flexDirection: "row" // Define que o conteúdo dentro do botão deve ser alinhado na horizontal
  },

  // Estilo para o texto dentro do botão
  buttonText: {
    color: '#925222', // Define a cor do texto do botão como um tom de marrom escuro
    fontSize: 25, // Define o tamanho da fonte como 25 pixels
    fontWeight: 'bold', // Define a espessura da fonte como "negrito"
  },
});
