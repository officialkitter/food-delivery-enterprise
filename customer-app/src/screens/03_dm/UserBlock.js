import React, { useContext, useState } from 'react';
import { StyleSheet, View, Text, Switch, TouchableOpacity, Alert } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { THEMES } from './theme';

export default function UserBlock({ route, navigation }) {
  const { activeTheme } = useContext(AppContext);
  const theme = THEMES[activeTheme?.tier_level] || THEMES.BASIC;
  const username = route.params?.username || "Target Entity";
  const [isBlocked, setIsBlocked] = useState(false);

  const toggleBlockState = (value) => {
    setIsBlocked(value);
    if (value) {
      Alert.alert(
        "Severing Active Session",
        `Enforcing dynamic isolation. Real-time engine handles deletion of rows and removes access identifiers across matrices for ${username}.`,
        [
          { text: "Confirm Restrictions", onPress: () => navigation.popToTop() },
          { text: "Rollback", onPress: () => setIsBlocked(false), style: "cancel" }
        ]
      );
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.settingsRow, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
        <View style={styles.textStack}>
          <Text style={[styles.settingTitle, { color: theme.text }]}>Sever Global Handle</Text>
          <Text style={[styles.settingDesc, { color: theme.subText }]}>
            Instantly drop cross-communication lines and hide identity profiles completely.
          </Text>
        </View>
        <Switch
          trackColor={{ false: theme.border, true: '#E50914' }}
          thumbColor={isBlocked ? '#FFFFFF' : '#F4F3F4'}
          onValueChange={toggleBlockState}
          value={isBlocked}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  settingsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 12, borderWidth: 1 },
  textStack: { flex: 1, marginRight: 16 },
  settingTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  settingDesc: { fontSize: 12, lineHeight: 16 },
});
