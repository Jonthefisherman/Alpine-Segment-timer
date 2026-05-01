import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CourseSetupScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Course Setup</Text>
      <Text style={styles.note}>Implementer skjerm for å sette start og målpunkt.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  note: { color: '#666' },
});
