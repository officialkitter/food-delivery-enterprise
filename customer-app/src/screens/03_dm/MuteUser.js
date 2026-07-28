import React, { useContext, useState } from 'react';
import propTypes from 'prop-types';
import { StyleSheet, View, Text, Switch, TouchableOpacity } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { THEMES } from './theme';

export default function MuteUser({ route, navigation }) {
  const { activeTheme } = useContext(AppContext);
  const theme = THEMES[activeTheme?.tier_level] || THEMES.BASIC;
  const username = route.params?.username || "Target Entity";
  const [muteNotifications, setMuteNotifications] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.settingsRow, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
        <View style={styles.textStack}>
          <Text style={[styles.settingTitle, { color: theme.text }]}>Suppress Device Alerts</Text>
          <Text style={[styles.settingDesc, { color: theme.subText }]}>
            Deactivate system sound markers for {username} while maintaining background stream processes.
          </Text>
        </View>
        <Switch
          trackColor={{ false: theme.border, true: theme.accent }}
          thumbColor={muteNotifications ? '#FFFFFF' : '#F4F3F4'}
          onValueChange={setMuteNotifications}
          value={muteNotifications}
        />
      </View>

      <TouchableOpacity 
        style={[styles.saveButton, { backgroundColor: theme.accent }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.saveButtonText}>Commit Preference Parameters</Text>
      </TouchableOpacity>
    </View>
  );
}

MuteUser.propTypes = {
  route: propTypes.shape({
    params: propTypes.shape({
      username: propTypes.string,
    }),
  }),
  navigation: propTypes.shape({
    goBack: propTypes.func.isRequired,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  settingsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 24 },
  textStack: { flex: 1, marginRight: 16 },
  settingTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  settingDesc: { fontSize: 12, lineHeight: 16 },
  saveButton: { height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  saveButtonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
});
