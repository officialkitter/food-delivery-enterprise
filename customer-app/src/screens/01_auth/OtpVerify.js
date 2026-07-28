import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { useApp } from '../../context/AppContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../context/ThemeStore';
import { CustomIcon } from '../../components/CustomIcon';
import propTypes from 'prop-types';

OtpVerify.propTypes = {
  navigation: propTypes.object.isRequired
};

export default function OtpVerify({ navigation }) {
  const { theme } = useApp();
  const { top, bottom, left, right } = useSafeAreaInsets();
  const { currentTheme } = useThemeStore();
  
  const [timer, setTimer] = useState(59);
  const [otp, setOtp] = useState(['', '', '', '']);

  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const interval = setInterval(() => setTimer((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleTextChange = (val, i) => {
    const nextOtp = [...otp];
    nextOtp[i] = val;
    setOtp(nextOtp);

    if (val && i < 3) {
      inputRefs[i + 1].current?.focus();
    }
  };

  const handleKeyPress = (e, i) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[i] && i > 0) {
      inputRefs[i - 1].current?.focus();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: theme.bg }}
    >
      <View style={[
        styles.container, 
        { 
          paddingTop: Math.max(32, top),
          paddingBottom: Math.max(32, bottom),
          paddingLeft: Math.max(32, left),
          paddingRight: Math.max(32, right)
        }
      ]}>
        
        <View style={styles.iconWrapper}>
          <CustomIcon name="lock" size={48} color={theme.text} />
        </View>

        <Text style={[styles.title, { color: theme.text }]}>Verify Phone Token</Text>
        
        <View style={styles.boxGrid}>
          {[0, 1, 2, 3].map((i) => (
            <View 
              key={i} 
              style={[
                styles.box, 
                { 
                  backgroundColor: theme.glow,
                  borderColor: currentTheme?.border || theme.text 
                }
              ]}
            >
              <TextInput 
                ref={inputRefs[i]}
                style={[styles.boxInput, { color: theme.text }]} 
                keyboardType="number-pad" 
                maxLength={1} 
                value={otp[i]} 
                onChangeText={(val) => handleTextChange(val, i)}
                onKeyPress={(e) => handleKeyPress(e, i)}
                autoFocus={i === 0}
              />
            </View>
          ))}
        </View>

        <View style={styles.footerRow}>
          <Text style={[styles.timer, { color: theme.text }]}>00:{timer < 10 ? `0${timer}` : timer}</Text>
          <TouchableOpacity disabled={timer > 0} onPress={() => setTimer(59)}>
            <Text style={[styles.retry, { color: theme.text, opacity: timer === 0 ? 1 : 0.4 }]}>Resend Node</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={[styles.submit, { backgroundColor: theme.text }]} onPress={() => navigation.navigate('PassCreate')}>
          <Text style={[styles.subText, { color: theme.bg }]}>VERIFY KEY</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  iconWrapper: { alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 24, fontWeight: '800', marginBottom: 32, textAlign: 'center' },
  boxGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32 },
  box: { width: 64, height: 64, borderWidth: 1, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  boxInput: { fontSize: 24, fontWeight: '700', textAlign: 'center', width: '100%' },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32 },
  timer: { fontWeight: '700' },
  retry: { textDecorationLine: 'underline', fontWeight: '600' },
  submit: { height: 56, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  subText: { fontWeight: '700' }
});