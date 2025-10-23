import React, { useState, useCallback } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, 
  FlatList, Alert, ImageBackground, ActivityIndicator
} from 'react-native';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native'; // import do useFocusEffect

const api = axios.create({
  baseURL: 'http://10.0.2.2:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

const RelatoriosScreen = ({ navigation }) => {
  const [motorista, setMotorista] = useState('');
  const [placa, setPlaca] = useState('');
  const [data, setData] = useState('');

  const [relatorios, setRelatorios] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchRelatorios = async () => {
    setLoading(true);
    try {
      const response = await api.get('/relatorios', {
        params: { motorista, placa, data }
      });
      if (Array.isArray(response.data)) {
        setRelatorios(response.data);
      } else if (response.data.data) {
        setRelatorios(response.data.data);
      } else {
        setRelatorios([]);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os relatórios');
      setRelatorios([]);
    } finally {
      setLoading(false);
    }
  };

  // UseFocusEffect para atualizar ao ganhar foco
  useFocusEffect(
    useCallback(() => {
      fetchRelatorios();
    }, [motorista, placa, data])
  );

  const handleEdit = (relatorio) => {
    navigation.navigate('Edit', { relatorio });
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja excluir este relatório?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Deletar', style: 'destructive', onPress: () => deleteRelatorio(id) },
      ],
      { cancelable: true }
    );
  };

  const deleteRelatorio = async (id) => {
    try {
      await api.delete(`/relatorios/${id}`);
      Alert.alert('Sucesso', 'Relatório deletado com sucesso');
      fetchRelatorios();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao tentar deletar relatório');
    }
  };

  const handleView = (relatorio) => {
    navigation.navigate('Show', { relatorio });
  };

  const clearFilters = () => {
    setMotorista('');
    setPlaca('');
    setData('');
  };

  return (
    <ImageBackground source={require("../../assets/fundo1.png")} style={styles.bg}>
      <View style={styles.overlay} />
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Relatórios</Text>

        <TextInput
          style={styles.input}
          placeholder="Motorista"
          placeholderTextColor="#AAA"
          value={motorista}
          onChangeText={setMotorista}
        />
        <TextInput
          style={styles.input}
          placeholder="Placa"
          placeholderTextColor="#AAA"
          value={placa}
          onChangeText={setPlaca}
          autoCapitalize="characters"
        />
        <TextInput
          style={styles.input}
          placeholder="Data (YYYY-MM-DD)"
          placeholderTextColor="#AAA"
          value={data}
          onChangeText={setData}
        />

        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.buttonPrimary} onPress={fetchRelatorios}>
            <Text style={styles.buttonText}>Filtrar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.buttonPrimary, styles.buttonSecondary]}
            onPress={() => {
              clearFilters();
              fetchRelatorios();
            }}
          >
            <Text style={styles.buttonText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#5783C0" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={relatorios}
            keyExtractor={(item) => item.id.toString()}
            style={styles.table}
            ListEmptyComponent={<Text style={styles.emptyText}>Nenhum relatório encontrado.</Text>}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <View style={styles.rowTop}>
                  <Text style={styles.cellId}>{item.id}</Text>
                  <Text style={styles.cellLeft}>{item.motorista}</Text>
                  <Text style={styles.cellLeft}>{item.placa}</Text>
                  <Text style={styles.cellLeft}>{item.data}</Text>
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
          onPress={() => navigation.navigate('CreateRelatorio')}
        >
          <Text style={styles.buttonText}>+ Novo Relatório</Text>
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

export default RelatoriosScreen;