import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ImageBackground } from 'react-native';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://10.0.2.2:8000/api',
  headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
});

const EditFuncionarioScreen = ({ route, navigation }) => {
  const { funcionario } = route.params;
  const [nome, setNome] = useState(funcionario.nome);
  const [email, setEmail] = useState(funcionario.email);
  const [cargo, setCargo] = useState(funcionario.cargo);
  const [salario, setSalario] = useState(funcionario.salario.toString());

  const handleSubmit = async () => {
    const updated = { nome, email, cargo, salario: Number(salario) };
    try {
      const resp = await api.put(`/funcionarios/${funcionario.id}`, updated);
      if (resp.status === 200) {
        Alert.alert('Sucesso', 'Atualizado com sucesso');
        navigation.goBack();
      } else {
        Alert.alert('Erro', 'Não foi possível atualizar');
      }
    } catch (err) {
      Alert.alert('Erro', 'Erro de rede ou servidor');
    }
  };

  return (
    <ImageBackground source={require('../../assets/fundo1.png')} style={styles.bg}>
      <View style={styles.overlay} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Editar Funcionário</Text>

        <TextInput style={styles.input} placeholder="Nome" placeholderTextColor={styles.placeholderColor.color} value={nome} onChangeText={setNome} />
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor={styles.placeholderColor.color} value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Cargo" placeholderTextColor={styles.placeholderColor.color} value={cargo} onChangeText={setCargo} />
        <TextInput style={styles.input} placeholder="Salário" placeholderTextColor={styles.placeholderColor.color} value={salario} onChangeText={setSalario} keyboardType="numeric" />

        <TouchableOpacity style={styles.buttonSave} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Atualizar</Text>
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
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  container: { padding: 20, paddingTop: 60 },
  title: { fontSize: 24, color: '#5783C0', textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: '#264576', color: '#FFFFFF', padding: 10, marginBottom: 10, borderRadius: 6 },
  placeholderColor: { color: '#D9DEE5' },
  buttonSave: { backgroundColor: '#5783C0', padding: 15, borderRadius: 6, alignItems: 'center', marginTop: 20 },
  buttonCancel: { backgroundColor: '#202020', padding: 15, borderRadius: 6, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#D9DEE5', fontWeight: 'bold' }
});

export default EditFuncionarioScreen;