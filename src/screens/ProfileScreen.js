import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Button, ScrollView, StyleSheet, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Perfil = () => {
  const [theme, setTheme] = useState('dark');
  const [activeTab, setActiveTab] = useState('tab1');
  const navigation = useNavigation();

  const applyTheme = (theme) => {
    if (theme === 'light') {
      return styles.light;
    } else if (theme === 'dark') {
      return styles.dark;
    }
    return styles.auto;
  };

  return (
    <ScrollView style={[styles.container, applyTheme(theme)]}>
      {/* Header */}
      <View style={styles.topo}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
        <View style={styles.textinhoDeCima}>
          <Image source={require('../../assets/escudo.png')} style={styles.escudo} />
          <Text style={styles.textHeader}>
            <Text style={styles.boldText}>TECNOLOGIA PARA SEGURANÇA</Text>
          </Text>
        </View>
      </View>

      {/* Profile Info */}
      <View style={styles.profile}>
        <Image source={require('../../assets/cat.jpg')} style={styles.profileImage} />
        <TouchableOpacity style={styles.editarBtn}>
          <Text style={styles.icon}>✏️</Text>
        </TouchableOpacity>

        <View style={styles.iniciar}>
          <Button title="Iniciar rota segura" onPress={() => {}} />
        </View>

        <View style={[styles.card, { alignItems: 'center', marginTop: 20 }]}>
          <Text style={styles.profileName}>Nick_kk</Text>
          <Text style={styles.profileEmail}>nickkk@gmail.com</Text>
          <Text style={styles.profileId}>
            <Text style={styles.boldText}>ID</Text>: 1wt57h
          </Text>

          <View style={styles.maisInfo}>
            <Text style={styles.infoText}>
              <Text style={styles.boldText}>Motorista desde</Text>: 2023
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.boldText}>Base</Text>: Boituva-SP
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.boldText}>Última sincronização</Text>: hoje, 21:05
            </Text>
          </View>
        </View>
      </View>

      {/* Score Cards */}
      <View style={styles.cards}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Score de Segurança</Text>
          <Text style={styles.cardScore}>94/100</Text>
          <Text style={styles.cardText}>Baixo risco</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Rotas monitoradas</Text>
          <Text style={styles.cardScore}>128</Text>
          <Text style={styles.cardText}>Nesta semana: 4</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Alertas evitados</Text>
          <Text style={styles.cardScore}>36</Text>
          <Text style={styles.cardText}>Últimos 30 dias</Text>
        </View>
      </View>

      {/* Tabs Section */}
      <View style={styles.tabsFullContainer}>
        <View style={styles.tabsRow}>
          <TouchableOpacity style={styles.tabBtn} onPress={() => setActiveTab('tab1')}>
            <Text style={activeTab === 'tab1' ? styles.activeTabText : styles.tabText}>Sobre</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabBtn} onPress={() => setActiveTab('tab2')}>
            <Text style={activeTab === 'tab2' ? styles.activeTabText : styles.tabText}>Veículo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabBtn} onPress={() => setActiveTab('tab3')}>
            <Text style={activeTab === 'tab3' ? styles.activeTabText : styles.tabText}>Atividade</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabBtn} onPress={() => setActiveTab('tab4')}>
            <Text style={activeTab === 'tab4' ? styles.activeTabText : styles.tabText}>Configurações</Text>
          </TouchableOpacity>
        </View>

        {/* Aba ativa renderiza conteúdo abaixo */}
        <View style={styles.tabContent}>
          {activeTab === 'tab1' && (
            <View style={styles.card}>
              <Text style={styles.tabContentText}>
                Bio: Motorista autônomo com foco em rotas de longa distância (SP → PR → SC)...
              </Text>
              <Text style={styles.tabContentText}>Conquistas: 🏅🏅🏅</Text>
            </View>
          )}
          {activeTab === 'tab2' && (
            <View style={styles.card}>
              <Text style={styles.tabContentText}>Modelo: Volvo FH 540</Text>
              <Text style={styles.tabContentText}>Placa: ABC-1234</Text>
              <Text style={styles.tabContentText}>Ano: 2021</Text>
            </View>
          )}
          {activeTab === 'tab3' && (
            <View style={styles.card}>
              <Text style={styles.tabContentText}>Atividade recente:</Text>
              <Text style={styles.tabContentText}>• 23/09 - Boituva → Londrina</Text>
              <Text style={styles.tabContentText}>• 20/09 - Curitiba → São Paulo</Text>
            </View>
          )}
          {activeTab === 'tab4' && (
            <View style={styles.card}>
              <Text style={styles.tabContentText}>Preferências</Text>
              <Text style={styles.tabContentText}>Tema</Text>
              <Switch
                value={theme === 'dark'}
                onValueChange={(value) => setTheme(value ? 'dark' : 'light')}
              />
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  light: { backgroundColor: '#eceff1' },
  dark: { backgroundColor: '#000' },

  topo: {
    height: 150,
    backgroundColor: '#0496ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textinhoDeCima: { flexDirection: 'row', alignItems: 'center' },
  escudo: { width: 40, height: 40 },
  textHeader: { color: '#fff', fontSize: 15 },
  boldText: { fontWeight: 'bold' },

  profile: { alignItems: 'center', marginTop: 20 },
  profileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 20 },
  editarBtn: { position: 'absolute', bottom: 8, right: 5 },
  icon: { fontSize: 30, color: '#0496ff' },
  iniciar: { marginTop: 15 },

  profileName: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  profileEmail: { color: '#0496ff' },
  profileId: { color: '#0496ff' },
  maisInfo: { marginTop: 20 },
  infoText: { color: '#ccc' },

  cards: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
    paddingHorizontal: 10,
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: '#111',
    width: '100%',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  cardTitle: { color: '#dce0e6', fontSize: 12 },
  cardScore: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  cardText: { marginTop: 5, color: '#0496ff', fontSize: 12 },

  tabsFullContainer: { marginTop: 30, paddingHorizontal: 10 },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  tabBtn: { paddingVertical: 8, paddingHorizontal: 12 },
  tabText: { color: '#ccc' },
  activeTabText: {
    color: '#fff',
    fontWeight: 'bold',
    borderBottomWidth: 2,
    borderBottomColor: '#0496ff',
  },
  tabContent: {
    paddingVertical: 10,
  },
  tabContentText: {
    color: '#fff',
    marginBottom: 8,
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

export default Perfil;