import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { CustomIcon } from '../../components/CustomIcon';
import propTypes from 'prop-types';

EmailCheck.propTypes = {
  navigation: propTypes.object.isRequired
};

export default function EmailCheck({ navigation }) {
  const { theme } = useApp();
  
  // 1. INSETS VARIABLES: Used alongside Math.max() to simplify dynamic padding logic
  const { top, bottom, left, right } = useSafeAreaInsets();

  // 2. STATE VARIABLE: Tracks local validation input fallback values
  const [fallbackKey, setFallbackKey] = useState('');
  
  // 3. STATE VARIABLE: Toggles fallback form layout visibility
  const [showInput, setShowInput] = useState(false);

  const handleManualVerification = () => {
    if (showInput && fallbackKey.trim() !== '') {
      navigation.navigate('AccRecover', { key: fallbackKey });
    } else {
      setShowInput(true);
    }
  };

  return (
    <ScrollView 
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistHandled="handled"
      style={{ backgroundColor: theme.bg }}
    >
      <View style={[
        styles.container, 
        { 
          // 4. MATH.MAX APPLICATION: Cleans up ternary structures into concise numeric floors
          paddingTop: Math.max(32, top),
          paddingBottom: Math.max(32, bottom),
          paddingLeft: Math.max(32, left),
          paddingRight: Math.max(32, right)
        }
      ]}>
        {/* 5. CUSTOMICON COMPONENT: Replaced the visual emoji for professional string standard compliance */}
        <View style={[styles.iconContainer, { backgroundColor: theme.glow }]}>
          <CustomIcon name="mail" size={40} color={theme.text} />
        </View>

        <Text style={[styles.title, { color: theme.text }]}>Check Crypto Mailbox</Text>
        
        <Text style={[styles.desc, { color: theme.text }]}>
          We distributed a decentralized access cryptographic token link. Tap it inside your native device interface to continue.
        </Text>

        {/* 6. TEXTINPUT COMPONENT: Rendered contextually upon activation of manual verification state */}
        {showInput && (
          <TextInput
            style={[styles.input, { color: theme.text, borderColor: theme.text, backgroundColor: theme.glow }]}
            placeholder="Enter fallback key sequence"
            placeholderTextColor={`${theme.text}80`}
            value={fallbackKey}
            onChangeText={setFallbackKey}
            autoCapitalize="none"
            autoCorrect={false}
          />
        )}

        <TouchableOpacity style={[styles.btn, { borderColor: theme.text }]} onPress={handleManualVerification}>
          <Text style={[styles.btnTxt, { color: theme.text }]}>
            {showInput ? 'CONFIRM SECURITY ACCESS KEY' : 'MANUALLY ENTER FALLBACK KEY'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  iconContainer: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 32 },
  title: { fontSize: 22, fontWeight: '800', marginBottom: 16 },
  desc: { fontSize: 14, textAlign: 'center', opacity: 0.7, lineHeight: 22, marginBottom: 40 },
  input: { width: '100%', height: 50, borderWidth: 1, borderRadius: 12, paddingHorizontal: 16, marginBottom: 20, fontSize: 14 },
  btn: { height: 50, paddingHorizontal: 24, borderWidth: 1, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  btnTxt: { fontWeight: '700', fontSize: 11, letterSpacing: 0.5 }
});
