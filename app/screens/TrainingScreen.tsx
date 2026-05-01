import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TrainingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Training</Text>
      <Text style={styles.note}>Implement TrainingScreen logic using useLocationTracking and timingService.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  note: { color: '#666' },
});
