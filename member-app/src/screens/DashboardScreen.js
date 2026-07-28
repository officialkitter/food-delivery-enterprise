import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function DashboardScreen({ profile }) {
  return (
    <View>
      <View style={styles.card}>
        <Text style={styles.title}>Member Dashboard</Text>
        <Text style={styles.meta}>Name: {profile?.name || 'Member'}</Text>
        <Text style={styles.meta}>Tier: {profile?.tier || 'BASIC'}</Text>
        <Text style={styles.meta}>Language: {profile?.language || 'en'}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Launch-Ready Features</Text>
        <Text style={styles.meta}>Profile, benefits, support are active now.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#fde68a' },
  title: { fontSize: 16, fontWeight: '700', color: '#78350f' },
  meta: { marginTop: 5, color: '#57534e' },
});
