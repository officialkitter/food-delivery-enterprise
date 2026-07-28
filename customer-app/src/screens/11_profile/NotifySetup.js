import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { AppContext } from '../context/AppContext';


export default function NotifySetup() {
  const { activeTheme } = useContext(AppContext);
  const theme = getThemeTokens(activeTheme?.tier_level || 'BASIC');

  const [toggles, setToggles] = useState({ fudcamp: true, dm: true, logistics: true });

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.panel, { backgroundColor: theme.surface }]}>
        <View style={styles.row}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>FudCamp Mention Alarms</Text>
          <Switch trackColor={{ true: theme.indicatorCapsule }} value={toggles.fudcamp} onValueChange={(v) => setToggles({...toggles, fudcamp: v})} />
        </View>
        <View style={styles.row}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>Direct Chat Rings</Text>
          <Switch trackColor={{ true: theme.indicatorCapsule }} value={toggles.dm} onValueChange={(v) => setToggles({...toggles, dm: v})} />
        </View>
        <View style={styles.row}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>Order Tracking Alerts</Text>
          <Switch trackColor={{ true: theme.indicatorCapsule }} value={toggles.logistics} onValueChange={(v) => setToggles({...toggles, logistics: v})} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  panel: { padding: 20, borderRadius: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: 'rgba(255,255,255,0.05)' }
});
