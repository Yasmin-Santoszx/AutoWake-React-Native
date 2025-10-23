// src/screens/InicialScreen.js

import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function InicialScreen() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require("../../assets/fundo1.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <View style={styles.container}>
        <Image
          source={require("../../assets/Lo1.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.titulo}>AutoWake</Text>
        <Text style={styles.subtitulo}>TECNOLOGIA</Text>

        <Text style={styles.boasVindas}>Bem-vindo(a)!</Text>

        <View style={styles.botoesContainer}>
          <TouchableOpacity
            style={styles.botaoSecundario}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.textoBotaoSecundario}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoPrimario}
            onPress={() => navigation.navigate("Cadastro")}
          >
            <Text style={styles.textoBotaoPrimario}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 1,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  subtitulo: {
    fontSize: 14,
    color: "#ddd",
    marginBottom: 40,
  },
  boasVindas: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  texto: {
    color: "#ccc",
    textAlign: "center",
    marginBottom: 40,
  },
  botoesContainer: {
    flexDirection: "row",
    gap: 15,
  },
  botaoPrimario: {
    backgroundColor: "#0f172a",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  textoBotaoPrimario: {
    color: "#fff",
    fontWeight: "bold",
  },
  botaoSecundario: {
    borderColor: "#fff",
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  textoBotaoSecundario: {
    color: "#fff",
    fontWeight: "bold",
  },
});