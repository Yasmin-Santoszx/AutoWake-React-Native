import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Image, ImageBackground, Alert } from "react-native";
import axios from "axios";

const api = axios.create({
  baseURL: 'http://10.0.2.2:8000/api', // ajuste para seu IP/localhost
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export default function EditRelatorio({ route, navigation }) {
  const { relatorio } = route.params;

  const [motorista, setMotorista] = useState(relatorio.motorista);
  const [data, setData] = useState(relatorio.data);
  const [placa, setPlaca] = useState(relatorio.placa);
  const [origem, setOrigem] = useState(relatorio.origem);
  const [destino, setDestino] = useState(relatorio.destino);
  const [km, setKm] = useState(String(relatorio.km));
  const [tempo, setTempo] = useState(relatorio.tempo);
  const [combustivel, setCombustivel] = useState(relatorio.combustivel);
  const [paradas, setParadas] = useState(relatorio.paradas);
  const [eventos, setEventos] = useState(relatorio.eventos);
  const [ocorrencias, setOcorrencias] = useState(relatorio.ocorrencias);

  const handleUpdate = async () => {
    try {
      await api.put(`/relatorios/${relatorio.id}`, {
        motorista,
        data,
        placa,
        origem,
        destino,
        km: Number(km),
        tempo,
        combustivel,
        paradas,
        eventos,
        ocorrencias,
      });
      Alert.alert('Sucesso', 'Relatório atualizado com sucesso!');
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Falha ao atualizar o relatório.');
    }
  };

  return (
    <ImageBackground source={require("../../assets/fundo1.png")} style={styles.bg}>
      {/* overlay escurecido */}
      <View style={styles.overlay} />

      <ScrollView contentContainerStyle={styles.container}>
        <Image source={require("../../assets/Lo1.png")} style={styles.imgIcon} />
        <Text style={styles.title}>Editar Relatório</Text>

        <Text style={styles.label}>Motorista:</Text>
        <TextInput style={styles.input} value={motorista} onChangeText={setMotorista} />

        <Text style={styles.label}>Data:</Text>
        <TextInput style={styles.input} value={data} onChangeText={setData} />

        <Text style={styles.label}>Placa:</Text>
        <TextInput style={styles.input} value={placa} onChangeText={setPlaca} />

        <Text style={styles.label}>Origem:</Text>
        <TextInput style={styles.input} value={origem} onChangeText={setOrigem} />

        <Text style={styles.label}>Destino:</Text>
        <TextInput style={styles.input} value={destino} onChangeText={setDestino} />

        <Text style={styles.label}>Quilometragem:</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={km} onChangeText={setKm} />

        <Text style={styles.label}>Tempo de Viagem:</Text>
        <TextInput style={styles.input} value={tempo} onChangeText={setTempo} />

        <Text style={styles.label}>Combustível:</Text>
        <TextInput style={styles.input} value={combustivel} onChangeText={setCombustivel} />

        <Text style={styles.label}>Paradas:</Text>
        <TextInput style={styles.input} value={paradas} onChangeText={setParadas} />

        <Text style={styles.label}>Eventos Críticos:</Text>
        <TextInput style={styles.textarea} value={eventos} onChangeText={setEventos} multiline />

        <Text style={styles.label}>Ocorrências:</Text>
        <TextInput style={styles.textarea} value={ocorrencias} onChangeText={setOcorrencias} multiline />

        <TouchableOpacity style={styles.button} onPress={handleUpdate}>
          <Text style={styles.buttonText}>Atualizar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Cancelar</Text>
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
  label: { marginTop: 10, fontWeight: "bold", color: "#dce0e6" },
  input: { backgroundColor: "#fff", padding: 8, borderRadius: 6, marginTop: 5 },
  textarea: { backgroundColor: "#fff", padding: 8, borderRadius: 6, marginTop: 5, minHeight: 80 },
  button: { backgroundColor: "#4eaff7", padding: 12, borderRadius: 6, marginTop: 20 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  link: { color: "#4eaff7", marginTop: 15, textAlign: "center", fontWeight: "bold" },
});