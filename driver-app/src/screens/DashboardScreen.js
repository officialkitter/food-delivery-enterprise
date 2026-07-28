import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

export default function DashboardScreen({ health, queueCount, message }) {
  return (
    <View>
      <View style={styles.card}>
        <Text style={styles.title}>System Health</Text>
        <Text style={styles.meta}>Supabase: {health?.supabase?.mode || 'unknown'}</Text>
        <Text style={styles.meta}>MongoDB: {health?.mongodb?.mode || 'unknown'}</Text>
        <Text style={styles.meta}>Cloudinary: {health?.cloudinary?.mode || 'unknown'}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Today Queue</Text>
        <Text style={styles.meta}>Open assignments: {queueCount}</Text>
        <Text style={styles.meta}>Message: {message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#e3ece8' },
  title: { fontSize: 16, fontWeight: '700', color: '#123' },
  meta: { marginTop: 5, color: '#445' },
});
