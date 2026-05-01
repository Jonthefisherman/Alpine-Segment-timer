import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alpin Tidtaker</Text>
      <TouchableOpacity style={styles.button} onPress={() => console.log('Start new session')}>
        <Text style={styles.buttonText}>Start ny økt</Text>
      </TouchableOpacity>
      <Text style={styles.note}>Denne scaffolden inneholder grunnleggende filer. Legg til navigasjon og funksjonalitet videre.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 24 },
  button: { backgroundColor: '#0066FF', paddingVertical: 14, paddingHorizontal: 24, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  note: { marginTop: 20, color: '#666', textAlign: 'center' },
});
