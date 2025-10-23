import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ImageBackground } from 'react-native';

const ShowFuncionarioScreen = ({ route, navigation }) => {
  const { funcionario } = route.params;

  return (
    <ImageBackground source={require('../../assets/fundo1.png')} style={styles.bg}>
      <View style={styles.overlay} />
      <View style={styles.container}>
        <Text style={styles.title}>Detalhes do Funcionário</Text>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Nome:</Text>
          <Text style={styles.value}>{funcionario.nome}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{funcionario.email}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Cargo:</Text>
          <Text style={styles.value}>{funcionario.cargo}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Salário:</Text>
          <Text style={styles.value}>
            R$ {Number(funcionario.salario || 0).toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity style={styles.buttonBack} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 24, color: '#5783C0', marginBottom: 20, textAlign: 'center' },
  detailRow: { marginBottom: 15 },
  label: { color: '#D9DEE5', fontWeight: 'bold', fontSize: 16 },
  value: { color: '#FFFFFF', fontSize: 16 },
  buttonBack: { backgroundColor: '#5783C0', padding: 15, borderRadius: 6, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#D9DEE5', fontWeight: 'bold' }
});

export default ShowFuncionarioScreen;