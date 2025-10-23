import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus Apps</Text>
      <Link href="/sqlite" asChild>
        <Button title="Meus filmes" />
      </Link>
      <Text></Text>
      <Link href="/APIs" asChild>
        <Button title="Testes de APIs" />
      </Link>
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});