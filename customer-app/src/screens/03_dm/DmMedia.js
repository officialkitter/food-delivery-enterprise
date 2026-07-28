import React, { useContext, useState } from 'react';
import propTypes from 'prop-types';
import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { THEMES } from './theme';

export default function DmMedia({ navigation }) {
  const { activeTheme } = useContext(AppContext);
  const theme = THEMES[activeTheme?.tier_level] || THEMES.BASIC;
  const [isViewed, setIsViewed] = useState(false);

  const simulateCaptureAndSend = () => {
    Alert.alert(
      "Ephemeral Core Action",
      "Media structural binary captured. Asset allocation expires from bucket completely upon target layout frame rendering.",
      [
        { 
          text: "Dispatch Stream", 
          onPress: () => {
            setIsViewed(true);
            setTimeout(() => {
              // Forced backend extraction execution trigger simulations
              navigation.goBack();
            }, 1000);
          } 
        }
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: '#000000' }]}>
      <View style={styles.cameraViewport}>
        {isViewed ? (
          <Text style={styles.purgeNotice}>EXECUTING STORAGE PURGE PIPELINE...</Text>
        ) : (
          <Text style={[styles.placeholderText, { color: theme.subText }]}>
            [ Viewport Active: Single View Cryptographic Mode ]
          </Text>
        )}
      </View>
      
      <View style={styles.controlPanel}>
        <TouchableOpacity 
          style={[styles.shutterButton, { borderColor: theme.accent }]}
          onPress={simulateCaptureAndSend}
          disabled={isViewed}
        >
          <View style={[styles.innerShutter, { backgroundColor: theme.accent }]} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelText} onPress={() => navigation.goBack()}>
          <Text style={{ color: '#FFFFFF' }}>Abandone</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

DmMedia.propTypes = {
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between' },
  cameraViewport: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  placeholderText: { fontSize: 14, letterSpacing: 1 },
  purgeNotice: { color: '#E50914', fontSize: 16, fontWeight: '700', letterSpacing: 2 },
  controlPanel: { height: 140, alignItems: 'center', justifyContent: 'center', paddingBottom: 24 },
  shutterButton: { width: 72, height: 72, borderRadius: 36, borderWidth: 4, justifyContent: 'center', alignItems: 'center' },
  innerShutter: { width: 56, height: 56, borderRadius: 28 },
  cancelText: { marginTop: 16 },
});
