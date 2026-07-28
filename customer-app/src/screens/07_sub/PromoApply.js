import React, { useContext, useState, useMemo, useRef } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, StatusBar, Animated, Keyboard, ActivityIndicator } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PromoApply({ navigation }) {
  const { state, dispatch } = useContext(AppContext);
  const { activeTheme } = state;

  const [inputCode, setInputCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const confettiAnim = useRef(new Animated.Value(0)).current;

  const theme = useMemo(() => {
    switch (activeTheme?.tier_level) {
      case 'PRESIDENTIAL':
        return {
          bg: '#000000',
          inputBg: '#121212',
          textMain: '#FFFFFF',
          accent: '#D4AF37',
          border: '#2C2C2C',
          barStyle: 'light-content'
        };
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          bg: '#0B0C10',
          inputBg: '#1F2833',
          textMain: '#C5C6C7',
          accent: '#E50914',
          border: '#45A29E',
          barStyle: 'light-content'
        };
      case 'BASIC':
      default:
        return {
          bg: '#FFFFFF',
          inputBg: '#F5F5F5',
          textMain: '#1A1A1A',
          accent: '#FF6B00',
          border: '#E0E0E0',
          barStyle: 'dark-content'
        };
    }
  }, [activeTheme]);

  const triggerConfettiPipeline = () => {
    confettiAnim.setValue(0);
    Animated.timing(confettiAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true
    }).start(() => {
      setTimeout(() => {
        navigation.goBack();
      }, 800);
    });
  };

  const handleVerifyVoucher = () => {
    Keyboard.dismiss();
    setErrorMessage('');
    setSuccessMessage('');
    
    if (!inputCode.trim()) {
      setErrorMessage('Please introduce a functional tracking identifier.');
      return;
    }

    setIsVerifying(true);

    // Mock analytical ledger checking loop
    setTimeout(() => {
      setIsVerifying(false);
      const normalized = inputCode.toUpperCase().trim();

      if (normalized === 'FUDCAMP20') {
        setSuccessMessage('Promo code validated successfully.');
        dispatch({
          type: 'SET_APPLIED_PROMO',
          payload: {
            code: 'FUDCAMP20',
            type: 'PERCENT',
            value: 20
          }
        });
        triggerConfettiPipeline();
      } else if (normalized === 'FIXED5') {
        setSuccessMessage('Fixed absolute discount accepted.');
        dispatch({
          type: 'SET_APPLIED_PROMO',
          payload: {
            code: 'FIXED5',
            type: 'ABSOLUTE',
            value: 5.00
          }
        });
        triggerConfettiPipeline();
      } else {
        setErrorMessage('Specified token code not registered within analytical schema.');
      }
    }, 1500);
  };

  const confettiTranslateY = confettiAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 600]
  });

  const confettiOpacity = confettiAnim.interpolate({
    inputRange: [0, 0.8, 1],
    outputRange: [1, 1, 0]
  });

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.barStyle} />
      
      {/* Structural Confetti Simulation Elements */}
      <Animated.View 
        style={[
          styles.confettiOverlay, 
          { 
            opacity: confettiOpacity,
            transform: [{ translateY: confettiTranslateY }] 
          }
        ]}
        pointerEvents="none"
      >
        <View style={[styles.particle, { left: '15%', backgroundColor: theme.accent }]} />
        <View style={[styles.particle, { left: '35%', backgroundColor: '#3498db' }]} />
        <View style={[styles.particle, { left: '55%', backgroundColor: '#2ecc71' }]} />
        <View style={[styles.particle, { left: '75%', backgroundColor: '#9b59b6' }]} />
        <View style={[styles.particle, { left: '90%', backgroundColor: theme.accent }]} />
      </Animated.View>

      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.textMain }]}>Voucher Entry</Text>
        <Text style={[styles.subtitle, { color: theme.textMain }]}>
          Enter an operational marketplace validation code below to apply dynamic balancing metrics to your current order stack.
        </Text>

        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBg, color: theme.textMain, borderColor: theme.border }]}
          placeholder="ENTER PROMO CODE (e.g. FUDCAMP20)"
          placeholderTextColor="#777777"
          autoCapitalize="characters"
          value={inputCode}
          onChangeText={setInputCode}
          editable={!isVerifying}
        />

        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
        {successMessage ? <Text style={styles.successText}>{successMessage}</Text> : null}

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.accent }]}
          onPress={handleVerifyVoucher}
          disabled={isVerifying}
        >
          {isVerifying ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.actionButtonText}>Verify Token Ledger</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
          disabled={isVerifying}
        >
          <Text style={[styles.cancelButtonText, { color: theme.textMain }]}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  input: {
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: 16,
  },
  errorText: {
    color: '#e74c3c',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
  },
  successText: {
    color: '#2ecc71',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
  },
  actionButton: {
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    opacity: 0.8,
  },
  confettiOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    flexDirection: 'row',
  },
  particle: {
    position: 'absolute',
    top: 0,
    width: 12,
    height: 24,
    borderRadius: 4,
    opacity: 0.8,
  },
});
