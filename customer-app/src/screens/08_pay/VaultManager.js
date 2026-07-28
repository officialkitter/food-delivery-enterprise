import React, { useState } from 'react';
import propTypes from 'prop-types';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useAppConstants } from '../../context/AppContext';

export default function VaultManager({ navigation }) {
  const { activeTheme } = useAppConstants();
  const [tokens] = useState([
    { id: 'tok_1', brand: 'Visa', masked: '•••• •••• •••• 4821', holder: 'A. RUGAMBWA', exp: '12/28' },
    { id: 'tok_2', brand: 'Mastercard', masked: '•••• •••• •••• 9014', holder: 'A. RUGAMBWA', exp: '05/29' },
  ]);

  const cardBackground = activeTheme.id === 'BASIC' ? '#111111' : '#1C1D21';

  const renderTokenCard = ({ item }) => (
    <View style={[styles.cardWrapper, { backgroundColor: cardBackground, borderColor: activeTheme.primaryAccent }]}>
      <View style={styles.cardHeader}>
        <Text style={styles.brandText}>{item.brand.toUpperCase()}</Text>
        <View style={[styles.chip, { backgroundColor: activeTheme.accentGlow }]} />
      </View>
      <Text style={styles.maskedNumber}>{item.masked}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.cardHolder}>{item.holder}</Text>
        <Text style={styles.cardExp}>{item.exp}</Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.backgroundColor }]}>
      <Text style={[styles.subtitle, { color: activeTheme.textColor }]}>Saved Operational Tokenized Cards</Text>
      
      <FlatList
        data={tokens}
        keyExtractor={(item) => item.id}
        renderItem={renderTokenCard}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate('CardTokenize')}
        style={[styles.addBtn, { borderColor: activeTheme.primaryAccent, backgroundColor: activeTheme.accentGlow }]}
      >
        <Text style={[styles.addBtnText, { color: activeTheme.textColor }]}>+ Tokenize New Card Asset</Text>
      </TouchableOpacity>
    </View>
  );
}

VaultManager.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  subtitle: { fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 16, opacity: 0.7 },
  cardWrapper: { padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 16, minHeight: 140, justifyContent: 'space-between' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brandText: { color: '#FFFFFF', fontWeight: '800', fontSize: 16, letterSpacing: 1 },
  chip: { width: 32, height: 22, borderRadius: 4 },
  maskedNumber: { color: '#FFFFFF', fontSize: 18, fontWeight: '600', letterSpacing: 2, marginVertical: 12 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  cardHolder: { color: '#AAAAAA', fontSize: 11, letterSpacing: 0.5 },
  cardExp: { color: '#FFFFFF', fontSize: 12 },
  addBtn: { height: 50, borderRadius: 25, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  addBtnText: { fontSize: 14, fontWeight: '600' },
});
