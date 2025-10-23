import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ImageBackground,
  TouchableOpacity,
  Modal,
  Animated,
  Easing,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Audio } from 'expo-audio'; // 👈 Importa o módulo de áudio

const audioFile = require("../../assets/som.mp3"); // 👈 Caminho para o arquivo de som

export default function HomeScreen() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [modalAnimation] = useState(new Animated.Value(0));
  const [sound, setSound] = useState(); // 👈 Estado do som
  const navigation = useNavigation();

  // 👇 Função para tocar o som
  async function playSound() {
    console.log('Carregando som...');
    const { sound } = await Audio.Sound.createAsync(audioFile);
    setSound(sound);
    console.log('Tocando som...');
    await sound.playAsync();
  }

  // 👇 Limpeza do som ao desmontar
  useEffect(() => {
    return sound
      ? () => {
          console.log('Descarregando som...');
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  // Abre o modal e toca som
  const openModal = (content) => {
    playSound(); // 👈 Toca o som ao abrir modal
    setModalContent(content);
    setIsModalVisible(true);
    Animated.timing(modalAnimation, {
      toValue: 1,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };

  const closeModal = () => {
    Animated.timing(modalAnimation, {
      toValue: 0,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start(() => {
      setIsModalVisible(false);
      setModalContent(null);
    });
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('authToken');
      navigation.reset({
        index: 0,
        routes: [{ name: 'Inicial' }],
      });
    } catch (error) {
      console.log('Erro ao fazer logout:', error);
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/fundo1.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.topRow}>
            <TouchableOpacity onPress={() => openModal("Detalhes sobre o clima...")}>
              <Image
                source={require("../../assets/fundo1.png")}
                style={styles.topImage}
              />
            </TouchableOpacity>
            <View style={styles.card}>
              <TouchableOpacity onPress={() => openModal("Detalhes sobre o clima...")}>
                <Text style={styles.cardTitle}>Clima</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Avisos rápidos</Text>
              <TouchableOpacity onPress={() => openModal("Pico de tráfego na Av. Paulista")}>
                <View style={styles.smallCard}>
                  <Text style={styles.smallCardText}>Pico de tráfego na Av. Paulista</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => openModal("Radar na Rua 25 de Março")}>
                <View style={styles.smallCard}>
                  <Text style={styles.smallCardText}>Fique atento ao radar na Rua 25 de Março</Text>
                </View>
              </TouchableOpacity>
            </View>
            <View style={styles.cardLarge}>
              <TouchableOpacity onPress={() => openModal("Gráfico de desempenho em breve.")}>
                <Text style={styles.cardTitle}>Gráfico de desempenho</Text>
                <Text style={styles.cardDescription}>Em breve, visualize o gráfico completo de desempenho.</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.section}>
  <Text style={styles.sectionTitle}>🏆 Ranking de Motoristas</Text>
  {[...Array(5)].map((_, i) => (
    <TouchableOpacity 
      key={i} 
      onPress={() => openModal(`Motorista ${i + 1} - ${500 - i} pontos`)}>
      <View style={styles.rankItem}>
        <Text style={styles.rankItemText}>
          Motorista {i + 1} - {500 - i} pontos
        </Text>
      </View>
    </TouchableOpacity>
  ))}
</View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Atividades recentes</Text>
              <TouchableOpacity onPress={() => openModal("Entrega realizada para João - 12:30")}>
                <View style={styles.smallCard}>
                  <Text style={styles.smallCardText}>Entrega realizada para João - 12:30</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => openModal("Recebimento de pagamento - 11:00")}>
                <View style={styles.smallCard}>
                  <Text style={styles.smallCardText}>Recebimento de pagamento - 11:00</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Seus destaques</Text>
              <TouchableOpacity onPress={() => openModal("Você completou 200 entregas hoje!")}>
                <View style={styles.smallCard}>
                  <Text style={styles.smallCardText}>Você completou 200 entregas hoje!</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => openModal("Parabéns, você é o motorista do mês!")}>
                <View style={styles.smallCard}>
                  <Text style={styles.smallCardText}>Parabéns, você é o motorista do mês!</Text>
                </View>
              </TouchableOpacity>
            </View>
            <Image
              source={require("../../assets/fundo1.png")}
              style={styles.thumbImage}
            />
            <View style={styles.cardLarge}>
              <TouchableOpacity onPress={() => openModal("Gasolina: R$ 5,89/l | Álcool: R$ 4,39/l")}>
                <Text style={styles.cardTitle}>⛽ Cotação do Combustível</Text>
                <Text style={styles.cardDescription}>Gasolina: R$ 5,89/l</Text>
                <Text style={styles.cardDescription}>Álcool: R$ 4,39/l</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.rowButtons}>
            <TouchableOpacity
              style={styles.botaoUsuarios}
              onPress={() => navigation.navigate("Perfil")}
            >
              <Text style={styles.botaoTexto}>Perfil</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.botaoUsuarios}
              onPress={() => navigation.navigate("Relatorios")}
            >
              <Text style={styles.botaoTexto}>Relatório</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.botaoUsuarios}
              onPress={() => navigation.navigate("Funcionarios")}
            >
              <Text style={styles.botaoTexto}>Funcionários</Text>
            </TouchableOpacity>
          </View>


          <View style={{ width: '100%', alignItems: 'center', marginTop: 20 }}>
            <TouchableOpacity
              style={[styles.botaoUsuarios, { backgroundColor: '#ff4444', width: '95%' }]}
              onPress={handleLogout}
            >
              <Text style={styles.botaoTexto}>Sair</Text>
            </TouchableOpacity>
          </View>

        
        </ScrollView>
      </View>

      <Modal
        transparent={true}
        visible={isModalVisible}
        animationType="fade"
        onRequestClose={closeModal}
      >
        <Animated.View
          style={[
            styles.modalOverlay,
            { opacity: modalAnimation }
          ]}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalMessage}>{modalContent}</Text>
            <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Voltar</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </Modal>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  container: {
    padding: 16,
    alignItems: "center",
  },
  topRow: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  topImage: {
    width: "60%",
    height: 100,
    borderRadius: 12,
  },
  card: {
    backgroundColor: "#333",
    borderRadius: 12,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
    width: "35%",
    height: 100,
  },
  cardTitle: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  cardDescription: {
    color: "#fff",
    textAlign: "center",
    fontSize: 12,
    marginTop: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 16,
  },
  section: {
    flex: 1,
    marginRight: 8,
    backgroundColor: "#111",
    borderRadius: 12,
    padding: 10,
  },
  sectionTitle: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 8,
  },
  smallCard: {
    backgroundColor: "#294a78",
    borderRadius: 8,
    height: 40,
    marginBottom: 8,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  smallCardText: {
    color: "#fff",
    fontSize: 10,
  },
  cardLarge: {
    backgroundColor: "#294a78",
    flex: 1,
    borderRadius: 12,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  rankItem: {
    backgroundColor: "#294a78",
    borderRadius: 8,
    height: 30,
    marginBottom: 8,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  rankItemText: {
    color: "#fff",
    fontSize: 12,
  },
  thumbImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginHorizontal: 8,
  },

  botaoUsuarios: {
    backgroundColor: "#1e90ff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 10,
    marginHorizontal: 10,
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  rowButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "95%",
    marginTop: 20,
    alignSelf: "center",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  modalContent: {
    width: 300,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 12,
    alignItems: "center",
  },
  modalMessage: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
  },
  closeButton: {
    backgroundColor: "#1e90ff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});