import React, { useContext, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';


export default function ProfileEdit() {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');
  
  const [profile, setProfile] = useState({ name: 'Alexander Sterling', email: 'a.sterling@presidential.io' });

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.surface }]}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>Verified Identity Name</Text>
        <TextInput 
          style={[styles.input, { color: theme.textPrimary, borderColor: theme.accentGlow }]} 
          value={profile.name} 
          onChangeText={(txt) => setProfile({...profile, name: txt})}
        />

        <Text style={[styles.label, { color: theme.textSecondary, marginTop: 16 }]}>Verified Core Email Path</Text>
        <TextInput 
          style={[styles.input, { color: theme.textPrimary, borderColor: theme.accentGlow }]} 
          value={profile.email}
          editable={false}
        />

        <TouchableOpacity style={[styles.saveBtn, { backgroundColor: theme.indicatorCapsule }]}>
          <Text style={styles.saveBtnText}>Commit Changes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 24, borderRadius: 16 },
  label: { fontSize: 12, fontWeight: '600', uppercase: true, letterSpacing: 1 },
  input: { height: 48, borderWidth: 1, borderRadius: 8, marginTop: 8, paddingHorizontal: 12, fontSize: 15 },
  saveBtn: { height: 50, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 24 },
  saveBtnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 }
});
