import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Alert, ImageBackground
} from 'react-native';
import axios from 'axios';

const CreateFuncionariosScreen = ({ navigation }) => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cargo, setCargo] = useState('');
  const [salario, setSalario] = useState('');

  const api = axios.create({
    baseURL: 'http://10.0.2.2:8000/api',
    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
  });

  const handleSubmit = async () => {
    const funcionario = {
      nome,
      email,
      cargo,
      salario: Number(salario)
    };

    try {
  const response = await api.post('/funcionario/salvar', funcionario);
  if (response.status === 200 || response.status === 201) {
    Alert.alert('Sucesso', `Funcionário ${response.data.nome} salvo com sucesso`);
    navigation.navigate('Funcionarios');
  } else {
    Alert.alert('Erro', 'Erro ao salvar funcionário');
  }
} catch (error) {
  console.error('Erro ao salvar:', error.response?.data || error.message);
  Alert.alert('Erro', 'Erro de rede ou servidor');
}

  };

  return (
    <ImageBackground source={require('../../assets/fundo1.png')} style={styles.bg}>
      <View style={styles.overlay} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Novo Funcionário</Text>

        <TextInput
          style={styles.input}
          placeholder="Nome"
          placeholderTextColor={styles.placeholderColor.color}
          value={nome}
          onChangeText={setNome}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={styles.placeholderColor.color}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Cargo"
          placeholderTextColor={styles.placeholderColor.color}
          value={cargo}
          onChangeText={setCargo}
        />
        <TextInput
          style={styles.input}
          placeholder="Salário"
          placeholderTextColor={styles.placeholderColor.color}
          value={salario}
          onChangeText={setSalario}
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.buttonSave} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Salvar</Text>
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
  input: {
    backgroundColor: '#264576',
    color: '#FFFFFF',
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  placeholderColor: { color: '#D9DEE5' },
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
  buttonText: { color: '#D9DEE5', fontWeight: 'bold' },
});

export default CreateFuncionariosScreen;