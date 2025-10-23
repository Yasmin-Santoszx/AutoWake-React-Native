import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  FlatList, Alert, ImageBackground, ActivityIndicator
} from 'react-native';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';  // Importa o hook

const api = axios.create({
  baseURL: 'http://10.0.2.2:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

const FuncionariosScreen = ({ navigation }) => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cargo, setCargo] = useState('');
  const [salario, setSalario] = useState('');
  const [funcionarios, setFuncionarios] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFuncionarios = async () => {
    setLoading(true);
    try {
      const response = await api.get('/funcionarios', {
        params: { nome, email, cargo },
      });

      if (Array.isArray(response.data)) {
        setFuncionarios(response.data);
      } else {
        setFuncionarios([]);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os funcionários');
      setFuncionarios([]);
    } finally {
      setLoading(false);
    }
  };

  // Substitui o useEffect pelo useFocusEffect para atualizar quando a tela ganhar foco
  useFocusEffect(
    React.useCallback(() => {
      fetchFuncionarios();
    }, [nome, email, cargo])
  );

  const handleEdit = (funcionario) => {
    navigation.navigate('EditFuncionario', { funcionario });
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja excluir este funcionário?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Deletar', style: 'destructive', onPress: () => deleteFuncionario(id) },
      ],
      { cancelable: true }
    );
  };

  const deleteFuncionario = async (id) => {
    try {
      await api.delete(`/funcionarios/${id}`);
      Alert.alert('Sucesso', 'Funcionário deletado com sucesso');
      fetchFuncionarios();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao tentar deletar funcionário');
    }
  };

  const handleView = (funcionario) => {
    navigation.navigate('ShowFuncionario', { funcionario });
  };

  const clearFilters = () => {
    setNome('');
    setEmail('');
    setCargo('');
    setSalario('');
  };

  return (
    <ImageBackground source={require("../../assets/fundo1.png")} style={styles.bg}>
      <View style={styles.overlay} />
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Funcionários</Text>

        <TextInput
          style={styles.input}
          placeholder="Nome"
          placeholderTextColor="#AAA"
          value={nome}
          onChangeText={setNome}
          autoCapitalize="words"
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#AAA"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Cargo"
          placeholderTextColor="#AAA"
          value={cargo}
          onChangeText={setCargo}
          autoCapitalize="words"
        />
        <TextInput
          style={styles.input}
          placeholder="Salário"
          placeholderTextColor="#AAA"
          value={salario}
          onChangeText={setSalario}
          keyboardType="numeric"
        />

        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.buttonPrimary} onPress={fetchFuncionarios}>
            <Text style={styles.buttonText}>Filtrar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.buttonPrimary, styles.buttonSecondary]}
            onPress={() => {
              clearFilters();
              fetchFuncionarios();
            }}
          >
            <Text style={styles.buttonText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#5783C0" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={funcionarios}
            keyExtractor={(item) => item.id.toString()}
            style={styles.table}
            ListEmptyComponent={<Text style={styles.emptyText}>Nenhum funcionário encontrado.</Text>}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <View style={styles.rowTop}>
                  <Text style={styles.cellId}>{item.id}</Text>
                  <Text style={styles.cellLeft}>{item.nome}</Text>
                  <Text style={styles.cellLeft}>{item.email}</Text>
                  <Text style={styles.cellLeft}>{item.cargo}</Text>
                  <Text style={styles.cellLeft}>R$ {Number(item.salario || 0).toFixed(2)}</Text>
                </View>

                <View style={styles.buttonsContainer}>
                  <TouchableOpacity onPress={() => handleView(item)} style={styles.actionButton}>
                    <Text style={styles.actionButtonText}>Ver</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => handleEdit(item)} style={styles.actionButton}>
                    <Text style={styles.actionButtonText}>Editar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.actionButton}>
                    <Text style={styles.actionButtonText}>Deletar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}

        <TouchableOpacity
          style={styles.newReportButton}
          onPress={() => navigation.navigate('CreateFuncionario')}
        >
          <Text style={styles.buttonText}>+ Novo Funcionário</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  container: {
    flex: 1,
    padding: 25,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    color: '#5783C0',
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#264576',
    color: '#D9DEE5',
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  buttonPrimary: {
    backgroundColor: '#5783C0',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 6,
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  buttonSecondary: {
    backgroundColor: '#415a85',
    marginRight: 0,
  },
  buttonText: {
    color: '#D9DEE5',
    fontWeight: '600',
  },
  table: {
    marginTop: 20,
  },
  row: {
    marginBottom: 15,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#5A6A7E',
  },
  rowTop: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center',
  },
  cellId: {
    flex: 0.3,
    color: '#D9DEE5',
  },
  cellLeft: {
    flex: 1.2,
    color: '#D9DEE5',
    paddingHorizontal: 5,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 10,
  },
  actionButton: {
    backgroundColor: '#264576',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    minWidth: 50,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#D9DEE5',
    fontSize: 12,
  },
  newReportButton: {
    backgroundColor: '#5783C0',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 20,
  },
  emptyText: {
    color: '#D9DEE5',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
  backButton: {
    backgroundColor: '#5783C0',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
    marginTop: 20,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default FuncionariosScreen;