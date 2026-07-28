// src/screens/04_market/StoreStatus.js [PART 1 OF 2]
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useThemeStore } from '../../context/ThemeStore';
import { AlertTriangle, Clock } from 'lucide-react-native';
import propTypes from 'prop-types';

const statusTranslations = {
  en: {
    title: 'Merchant Notice Pipeline',
    body: 'The targeted kitchen entity has temporarily paused checkout pipelines to adjust local multi-vendor inventory balances or observe systemic operational cycles.',
    eta: 'Expected Operational Return: Within 45 Minutes',
    dismiss: 'Return to Discovery Tracker'
  },
  sw: {
    title: 'Taarifa Maalum ya Jiko',
    body: 'Jiko hili limesitisha kupokea oda kwa muda mfupi ili kurekebisha idadi ya viungo vilivyobaki au kupisha mabadiliko ya zamu ya wafanyakazi.',
    eta: 'Muda wa Kurejea Kazini: Ndani ya Dakika 45',
    dismiss: 'Rudi Kwenye Ukurasa Mkuu'
  }
};

export default function StoreStatus({ navigation }) {
  const insets = useSafeAreaInsets();
  const appCtx = useApp() || {};
  const language = appCtx.language || 'en';

  const themeStore = useThemeStore() || {};
  const currentTheme = themeStore.currentTheme || {
    surface: '#FFFFFF',
    border: '#E2E8F0',
    text: '#000000',
    muted: '#64748B',
    primary: '#D62246',
    background: '#FFFFFF'
  };

  const lang = language === 'sw' ? 'sw' : 'en';
  const t = statusTranslations[lang];
// src/screens/04_market/StoreStatus.js [PART 2 OF 2]
  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background, paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={[styles.noticeCentralWrapper, { borderColor: currentTheme.border, backgroundColor: currentTheme.surface }]}>
        <View style={[styles.alertIconFrame, { backgroundColor: 'rgba(214, 34, 70, 0.12)' }]}>
          <AlertTriangle size={24} color={currentTheme.primary} strokeWidth={2} />
        </View>

        <Text style={[styles.noticeTitle, { color: currentTheme.text }]}>{t.title}</Text>
        <Text style={[styles.noticeBody, { color: currentTheme.muted }]}>{t.body}</Text>

        <View style={styles.logisticsBlockInfo}>
          <Clock size={12} color={currentTheme.muted} />
          <Text style={[styles.expectedTimeText, { color: currentTheme.muted }]}>{t.eta}</Text>
        </View>

        <TouchableOpacity 
          style={[styles.dismissActionBtn, { backgroundColor: currentTheme.primary }]} 
          onPress={() => navigation.goBack()}
          activeOpacity={0.85}
        >
          <Text style={[styles.dismissBtnText, { color: currentTheme.background }]}>{t.dismiss}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

StoreStatus.propTypes = {
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
  noticeCentralWrapper: { width: '100%', padding: 24, borderRadius: 8, borderWidth: 1, alignItems: 'center' },
  alertIconFrame: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  noticeTitle: { fontSize: 14, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  noticeBody: { fontSize: 13, textAlign: 'center', lineHeight: 18, marginTop: 10, marginBottom: 20, fontWeight: '400' },
  logisticsBlockInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  expectedTimeText: { fontSize: 11, marginLeft: 6, fontWeight: '600' },
  dismissActionBtn: { height: 44, width: '100%', borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  dismissBtnText: { fontSize: 13, fontWeight: '700' }
});
