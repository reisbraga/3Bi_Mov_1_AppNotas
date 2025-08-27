import React, { useState, useEffect} from 'react';
import { StyleSheet, Text, View, Switch, TextInput, Button, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {

  const [temaDark, setTemaDark] = useState(false);
  const [nome, setNome] = useState('');

  //hook chamado quando abre o app ou temaDark sofre alterações
  useEffect(() => {
    carregarTema();
  }, []);

  useEffect(() => {
    carregarNome();
  }, []);

  const trocarTema = () => {
    setTemaDark(!temaDark);
    salvarTema(!temaDark);
  };

  const sobreNome = () => {
    setNome(nome);
    salvarNome(nome);
  };

  const salvarTema = async (isDark: boolean) => {
    try {
      await AsyncStorage.setItem('@tema', JSON.stringify(isDark));
    } catch (error) {
      console.log('Erro ao salvar o tema: ', error);
    }
  };

  const carregarTema = async () => {
    try {
      const stored = await AsyncStorage.getItem('@theme');
      if (stored !== null) {
        setTemaDark(JSON.parse(stored));
      }
    } catch (error) {
      console.log('Erro ao carregar o tema:', error);
    }
  };


  const salvarNome = async (textoNome: string) => {
    try {
      await AsyncStorage.setItem('@nome', JSON.stringify(textoNome));
    } catch (error) {
      console.log('Erro ao salvar o nome: ', error);
    }
  };

  const carregarNome = async () => {
    try {
      const stored = await AsyncStorage.getItem('@nome');
      if (stored !== null) {
        setNome(JSON.parse(stored));
      }
    } catch (error) {
      console.log('Erro ao carregar o nome:', error);
    }
  };



  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 10,
      marginTop: 15,
      marginBottom: 20,
      backgroundColor: temaDark ? '#22294a' : '#f2ecd3',
    },
    temaContainer: {
      flexDirection: 'row',
      alignContent: 'center',
      margin: 10,
    },
    temaText: {
      fontSize: 15,
      marginRight: 20,
      color: temaDark ? '#f2ecd3' : '#22294a',
    },
    temaTitulo: {
      fontSize: 25,
      color: temaDark ? '#f2ecd3' : '#22294a',
    },
    input: {
      color: temaDark ? '#f2ecd3' : '#22294a',
    },

  });
  

  return (
    <View style={styles.container}>
      <View style={styles.temaContainer}>
        <Text style={styles.temaText}>{temaDark ? "Modo Dark" : "Modo Claro"}</Text>
        <Switch value={temaDark} onValueChange={trocarTema} />
      </View>

      <TextInput
        style={styles.input}
        onChangeText={setNome}
        onChange={sobreNome}
        value={nome}
        placeholder="Qual o seu nome? ..."
      />
      <Text>Você digitou: {nome}</Text>

      <Text style={styles.temaTitulo}>Anotações Gerais</Text>

    </View>
  );
}
