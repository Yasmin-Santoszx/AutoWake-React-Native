import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, ImageBackground } from "react-native";

export default function ShowRelatorio({ route, navigation }) {
  const { relatorio } = route.params;

  return (
    <ImageBackground source={require("../../assets/fundo1.png")} style={styles.bg}>
      <View style={styles.overlay} />

      <ScrollView contentContainerStyle={styles.container}>
        <Image source={require("../../assets/Lo1.png")} style={styles.imgIcon} />
        <Text style={styles.title}>Detalhes do Relatório</Text>

        {/* Exibição dos detalhes do relatório */}
        <Text style={styles.item}><Text style={styles.label}>Motorista:</Text> {relatorio.motorista}</Text>
        <Text style={styles.item}><Text style={styles.label}>Data:</Text> {relatorio.data}</Text>
        <Text style={styles.item}><Text style={styles.label}>Placa:</Text> {relatorio.placa}</Text>
        <Text style={styles.item}><Text style={styles.label}>Origem:</Text> {relatorio.origem}</Text>
        <Text style={styles.item}><Text style={styles.label}>Destino:</Text> {relatorio.destino}</Text>
        <Text style={styles.item}><Text style={styles.label}>Quilometragem:</Text> {relatorio.km} km</Text>
        <Text style={styles.item}><Text style={styles.label}>Tempo:</Text> {relatorio.tempo}</Text>
        <Text style={styles.item}><Text style={styles.label}>Consumo de combustível:</Text> {relatorio.combustivel}</Text>
        <Text style={styles.item}><Text style={styles.label}>Paradas:</Text> {relatorio.paradas}</Text>
        <Text style={styles.item}><Text style={styles.label}>Eventos:</Text> {relatorio.eventos}</Text>
        <Text style={styles.item}><Text style={styles.label}>Ocorrências:</Text> {relatorio.ocorrencias}</Text>

        {/* Botão para voltar à lista */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Voltar à lista</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  container: {
    flexGrow: 1,
    padding: 20,
  },
  imgIcon: {
    width: 100,
    height: 100,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 20,
  },
  title: { fontSize: 22, color: "#4eaff7", marginBottom: 15, textAlign: "center" },
  label: { fontWeight: "bold", color: "#4eaff7" },
  item: { marginBottom: 10, color: "#dce0e6", fontSize: 16 },
  link: { color: "#4eaff7", marginTop: 20, textAlign: "center", fontWeight: "bold", fontSize: 18 },
});