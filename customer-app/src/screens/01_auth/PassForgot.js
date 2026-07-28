import React, { useState } from 'react'; // Imetumika useState
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'; // Zimeongezwa zilizokosekana
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // Imetumika
import { useThemeStore } from '../../context/ThemeStore'; // Imetumika
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';
import propTypes from 'prop-types'; // Imetumika

PassForgot.propTypes = {
  navigation: propTypes.object.isRequired
};

export default function PassForgot({ navigation }) {
  const { theme } = useApp();
  const insets = useSafeAreaInsets(); // Imetumika kuweka nafasi salama juu/chini
  const { currentTheme } = useThemeStore(); // Imetumika kubadili staili ya kibodi
  const [contact, setContact] = useState(''); // Imetumika kuhifadhi data ya TextInput

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView 
        contentContainerStyle={[
          styles.container, 
          { 
            backgroundColor: theme.bg,
            paddingTop: insets.top || 32,
            paddingBottom: insets.bottom || 32 
          }
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <CustomIcon name="mail" size={40} color={theme.text} />
          <Text style={[styles.title, { color: theme.text }]}>Credential Restoration</Text>
        </View>

        <Text style={[styles.info, { color: theme.text }]}>
          Supply verified profile handles, phone data loops, or system mail vectors.
        </Text>

        <TextInput 
          style={[styles.input, { borderColor: theme.text, color: theme.text, backgroundColor: theme.glow }]} 
          placeholder="Email or Phone connection node" 
          placeholderTextColor="rgba(128,128,128,0.5)" 
          value={contact}
          onChangeText={setContact}
          keyboardAppearance={currentTheme === 'dark' ? 'dark' : 'light'}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity 
          style={[styles.btn, { backgroundColor: theme.text }]} 
          onPress={() => navigation.navigate('AccRecover')}
        >
          <Text style={[styles.btnText, { color: theme.bg }]}>DISPATCH ARCHIVE TOKENS</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 32, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '800', marginTop: 12, textAlign: 'center' },
  info: { fontSize: 14, opacity: 0.6, marginBottom: 32, lineHeight: 20, textAlign: 'center' },
  input: { height: 56, borderWidth: 1, borderRadius: 12, paddingHorizontal: 16, marginBottom: 24, fontSize: 16 },
  btn: { height: 56, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  btnText: { fontWeight: '700' }
});
