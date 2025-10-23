import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
  StyleSheet,
  ImageBackground,
  ActivityIndicator,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

function LoginScreen() {
  const navigation = useNavigation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://10.0.2.2:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: username,
          password: password,
        }),
      });

      const data = await response.json();
      console.log("Resposta da API:", data);

      if (response.ok && !data.message) {
        await AsyncStorage.setItem("authToken", data.access_token ?? "");
        await AsyncStorage.setItem("userId", String(data.userId ?? ""));
        await AsyncStorage.setItem("userName", data.name ?? "");
        await AsyncStorage.setItem("userEmail", data.email ?? "");

        Alert.alert("Sucesso", "Login realizado com sucesso!", [
          { text: "OK", onPress: () => navigation.navigate("Home") },
        ]);
      } else {
        const errorMessage = data.message || "Usuário ou senha inválidos.";
        Alert.alert("Erro", errorMessage);
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
      Alert.alert("Erro", "Erro ao tentar fazer login. Verifique sua conexão.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/fundo1.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <TouchableOpacity
        onPress={() => navigation.navigate("Inicial")}
        style={styles.voltar}
      >
        <Text style={styles.voltarText}>← Voltar</Text>
      </TouchableOpacity>

      <View style={styles.container}>
        {/* Logo como fundo, aparecendo parcialmente */}
        <Image
          source={require("../../assets/Lo1.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.box}>
          <Text style={styles.title}>Login</Text>

          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#ccc"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#ccc"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.botao}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.textoBotao}>LOGIN</Text>
            )}
          </TouchableOpacity>

          <Text style={styles.ouText}>Ou entre com</Text>

          <View style={styles.socialContainer}>
            <TouchableOpacity
              style={[styles.socialButton, { backgroundColor: "#3b5998" }]}
              onPress={() =>
                Alert.alert("Aviso", "Login com Facebook ainda não implementado.")
              }
            >
              <FontAwesome name="facebook" size={20} color="#fff" />
              <Text style={styles.socialText}>Facebook</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.socialButton, { backgroundColor: "#087214" }]}
              onPress={() =>
                Alert.alert("Aviso", "Login com Google ainda não implementado.")
              }
            >
              <FontAwesome name="google" size={20} color="#fff" />
              <Text style={styles.socialText}>Google</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate("Cadastro")}>
          <Text style={styles.link}>
            Não tem conta? <Text style={styles.linkText}>Crie uma conta</Text>
          </Text>
        </TouchableOpacity>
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
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  voltar: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 2,
  },
  voltarText: {
    color: "#fff",
    fontSize: 16,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
    position: "relative", // Permite posicionar logo como absoluta
  },
  logo: {
    width: 250,
    height: 250,
    position: "absolute",
    top: "13%", // ajusta para mais/menos exposição da logo
    zIndex: 0,
  },
  box: {
    width: "100%",
    backgroundColor: "black",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 20,
    zIndex: 1, // Garante que fique acima da logo
  },
  title: {
    fontSize: 24,
    color: "#00aaff",
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    backgroundColor: "#000000aa",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    color: "#fff",
  },
  botao: {
    width: "100%",
    backgroundColor: "#1f2937",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },
  ouText: {
    color: "#ccc",
    marginVertical: 10,
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginTop: 5,
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  socialText: {
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 10,
  },
  link: {
    color: "#ccc",
    textAlign: "center",
    fontSize: 14,
  },
  linkText: {
    color: "#00aaff",
  },
});

export default LoginScreen;