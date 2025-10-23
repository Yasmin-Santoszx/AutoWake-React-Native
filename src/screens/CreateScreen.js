import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Alert, ImageBackground
} from 'react-native';
import axios from 'axios';

const CreateRelatorioScreen = ({ navigation }) => {
  const [motorista, setMotorista] = useState('');
  const [data, setData] = useState('');
  const [placa, setPlaca] = useState('');
  const [origem, setOrigem] = useState('');
  const [destino, setDestino] = useState('');
  const [km, setKm] = useState('');
  const [tempo, setTempo] = useState('');
  const [combustivel, setCombustivel] = useState('');
  const [paradas, setParadas] = useState('');
  const [eventos, setEventos] = useState('');
  const [ocorrencias, setOcorrencias] = useState('');

  const handleSubmit = async () => {
    const relatorio = {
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
    };

    try {
      const response = await axios.post(
        'http://10.0.2.2:8000/api/relatorio/salvar',
        relatorio,
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.status === 200 || response.status === 201) {
        Alert.alert('Sucesso', 'Relatório salvo com sucesso');
        navigation.navigate('Relatorios');
      } else {
        Alert.alert('Erro', 'Erro ao salvar relatório');
      }
    } catch (error) {
      console.error('Erro ao salvar:', error.message);
      Alert.alert('Erro', 'Erro de rede ou servidor');
    }
  };

  return (
    <ImageBackground source={require("../../assets/fundo1.png")} style={styles.bg}>
      <View style={styles.overlay} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Novo Relatório</Text>

        <TextInput style={styles.input} placeholder="Motorista" value={motorista} onChangeText={setMotorista} />
        <TextInput style={styles.input} placeholder="Data (YYYY-MM-DD)" value={data} onChangeText={setData} />
        <TextInput style={styles.input} placeholder="Placa" value={placa} onChangeText={setPlaca} />
        <TextInput style={styles.input} placeholder="Origem" value={origem} onChangeText={setOrigem} />
        <TextInput style={styles.input} placeholder="Destino" value={destino} onChangeText={setDestino} />
        <TextInput style={styles.input} placeholder="KM" value={km} onChangeText={setKm} keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="Tempo" value={tempo} onChangeText={setTempo} />
        <TextInput style={styles.input} placeholder="Combustível" value={combustivel} onChangeText={setCombustivel} />
        <TextInput style={styles.input} placeholder="Paradas" value={paradas} onChangeText={setParadas} />
        <TextInput style={styles.input} placeholder="Eventos" value={eventos} onChangeText={setEventos} />
        <TextInput style={styles.input} placeholder="Ocorrências" value={ocorrencias} onChangeText={setOcorrencias} />

        <TouchableOpacity style={styles.buttonSave} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Salvar Relatório</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonCancel} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Cancelar</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.6)" },
  container: {
    padding: 20,
    paddingTop: 60, // ⬅️ Corrigido aqui
  },
  title: {
    fontSize: 24,
    color: '#5783C0', // Azul médio
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#264576',
    color: '#FFFFFF',
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  buttonSave: {
    backgroundColor: '#5783C0',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonCancel: {
    backgroundColor: '#202020',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#D9DEE5',
    fontWeight: 'bold',
  },
});

export default CreateRelatorioScreen;