import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StyleSheet,
  ImageBackground,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { FontAwesome } from "@expo/vector-icons"; // Adicionado para o ícone do checkbox

function CadastroScreen() {
  const navigation = useNavigation();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [aceitaTermos, setAceitaTermos] = useState(false); // novo estado
  const [isLoading, setIsLoading] = useState(false);

  const handleCadastro = async () => {
    if (!nome.trim() || !email.trim() || !senha.trim() || !confirmarSenha.trim()) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert("Erro", "As senhas não coincidem.");
      return;
    }

    if (!aceitaTermos) {
      Alert.alert("Aviso", "Você deve aceitar os termos para continuar.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://10.0.2.2:8000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nome.trim(),
          email: email.trim(),
          password: senha.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert("Cadastro realizado com sucesso", "Verifique seu e-mail.", [
          {
            text: "OK",
            onPress: () => navigation.navigate("Login"),
          },
        ]);
      } else {
        const errorMessage = data.message || "Erro ao cadastrar.";
        Alert.alert("Erro", errorMessage);
      }
    } catch (error) {
      Alert.alert("Erro", "Erro de conexão. Tente novamente.");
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
        <Image
          source={require("../../assets/Lo1.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.box}>
          <Text style={styles.title}>Cadastro</Text>

          <TextInput
            style={styles.input}
            placeholder="Nome completo"
            placeholderTextColor="#ccc"
            value={nome}
            onChangeText={setNome}
          />

          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#ccc"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#ccc"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />

          <TextInput
            style={styles.input}
            placeholder="Confirmar senha"
            placeholderTextColor="#ccc"
            value={confirmarSenha}
            onChangeText={setConfirmarSenha}
            secureTextEntry
          />

          {/* Checkbox de aceitação dos termos */}
          <TouchableOpacity
            style={styles.termosContainer}
            onPress={() => setAceitaTermos(!aceitaTermos)}
          >
            <FontAwesome
              name={aceitaTermos ? "check-square" : "square-o"}
              size={20}
              color="#00aaff"
            />
            <Text style={styles.termosTexto}>
              Li e aceito os <Text style={styles.linkText}>Termos de Uso</Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botao}
            onPress={handleCadastro}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.textoBotao}>CADASTRAR</Text>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.link}>
            Já tem uma conta? <Text style={styles.linkText}>Faça login</Text>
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
    position: "relative",
  },
  logo: {
    width: 250,
    height: 250,
    position: "absolute",
    top: "9%",
    zIndex: 0,
  },
  box: {
    width: "100%",
    backgroundColor: "black",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 20,
    zIndex: 1,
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
  termosContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    alignSelf: "flex-start",
  },
  termosTexto: {
    color: "#ccc",
    marginLeft: 10,
    fontSize: 14,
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
  link: {
    color: "#ccc",
    textAlign: "center",
    fontSize: 14,
  },
  linkText: {
    color: "#00aaff",
  },
});

export default CadastroScreen;