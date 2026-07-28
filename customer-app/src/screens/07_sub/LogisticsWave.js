import React, { useContext, useMemo, useState } from 'react';
import { StyleSheet, View, Text, StatusBar, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// Mock data matrix representing days of current operational month
const GENERATED_MONTH_DAYS = Array.from({ length: 30 }, (_, i) => {
  const dayNum = i + 1;
  // Intermittent logic mapping targeted delivery drops across specific indexes
  let deliveries = [];
  if (dayNum % 3 === 0) deliveries.push({ id: `f1_${dayNum}`, item: 'Corporate Nutrition Suite', time: '12:30 PM' });
  if (dayNum % 7 === 0) deliveries.push({ id: `f2_${dayNum}`, item: 'Macro Protein Matrix Pack', time: '06:00 PM' });
  
  return {
    dayNumber: dayNum,
    weekday: ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'][i % 7],
    deliveries
  };
});

export default function LogisticsWave({ navigation }) {
  const { state } = useContext(AppContext);
  const { activeTheme } = state;
  const [selectedDayNumber, setSelectedDayNumber] = useState(11); // Standard anchor index initialization

  const theme = useMemo(() => {
    switch (activeTheme?.tier_level) {
      case 'PRESIDENTIAL':
        return {
          bg: '#000000',
          cardBg: 'rgba(20, 20, 20, 0.96)',
          textMain: '#FFFFFF',
          textMuted: '#A0A0A0',
          accent: '#D4AF37',
          accentGlow: 'rgba(212, 175, 55, 0.12)',
          border: '#2C2C2C',
          barStyle: 'light-content'
        };
      case 'PREMIUM':
      case 'ELITE':
      case 'GOLD':
        return {
          bg: '#0B0C10',
          cardBg: 'rgba(31, 40, 51, 0.94)',
          textMain: '#C5C6C7',
          textMuted: '#45A29E',
          accent: '#E50914',
          accentGlow: 'rgba(229, 9, 20, 0.12)',
          border: '#1F2833',
          barStyle: 'light-content'
        };
      case 'BASIC':
      default:
        return {
          bg: '#FFFFFF',
          cardBg: 'rgba(255, 255, 255, 0.94)',
          textMain: '#1A1A1A',
          textMuted: '#666666',
          accent: '#FF6B00',
          accentGlow: 'rgba(255, 107, 0, 0.08)',
          border: '#E0E0E0',
          barStyle: 'dark-content'
        };
    }
  }, [activeTheme]);

  const activeDayNode = useMemo(() => {
    return GENERATED_MONTH_DAYS.find(d => d.dayNumber === selectedDayNumber);
  }, [selectedDayNumber]);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.barStyle} />
      
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.headerTitle, { color: theme.textMain }]}>Logistics Wave</Text>
        <Text style={[styles.headerSubtitle, { color: theme.textMuted }]}>
          Monthly subscription mapping matrix and fulfillment array telemetry
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Text style={[styles.monthLabel, { color: theme.textMain }]}>June 2026</Text>
        
        {/* Spatial Grid Matrix Layout Container */}
        <View style={styles.gridContainer}>
          {GENERATED_MONTH_DAYS.map((day) => {
            const isSelected = day.dayNumber === selectedDayNumber;
            const hasDeliveries = day.deliveries.length > 0;
            
            return (
              <TouchableOpacity
                key={day.dayNumber}
                onPress={() => setSelectedDayNumber(day.dayNumber)}
                style={[
                  styles.gridItem,
                  { backgroundColor: theme.cardBg, borderColor: theme.border },
                  isSelected && { borderColor: theme.accent, borderWidth: 1.5 },
                ]}
              >
                <Text style={[styles.gridDayText, { color: theme.textMuted }]}>{day.weekday}</Text>
                <Text style={[styles.gridNumberText, { color: theme.textMain }]}>{day.dayNumber}</Text>
                
                {hasDeliveries && (
                  <View style={[styles.indicatorDot, { backgroundColor: theme.accent }]} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Selected Horizon Context Sheet */}
        <View style={[styles.detailsCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <Text style={[styles.detailsTitle, { color: theme.textMain }]}>
            Fulfillment Itinerary: June {selectedDayNumber}
          </Text>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          {activeDayNode?.deliveries.length === 0 ? (
            <Text style={[styles.emptyDetails, { color: theme.textMuted }]}>
              No programmatic distribution events mapped for this terminal calculation node.
            </Text>
          ) : (
            activeDayNode?.deliveries.map((deliv) => (
              <View key={deliv.id} style={styles.deliveryRow}>
                <View style={[styles.bullet, { backgroundColor: theme.accent }]} />
                <View style={styles.deliveryMeta}>
                  <Text style={[styles.deliveryItemText, { color: theme.textMain }]}>{deliv.item}</Text>
                  <Text style={[styles.deliveryTimeText, { color: theme.textMuted }]}>
                    Dispatched Window Target: {deliv.time}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  scrollContainer: {
    padding: 16,
  },
  monthLabel: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  gridItem: {
    width: (width - 32) / 5 - 6,
    height: 60,
    borderRadius: 8,
    borderWidth: 1,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  gridDayText: {
    fontSize: 9,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  gridNumberText: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  indicatorDot: {
    position: 'absolute',
    bottom: 6,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  detailsCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
  },
  detailsTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  emptyDetails: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    paddingVertical: 12,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    marginRight: 10,
  },
  deliveryMeta: {
    flex: 1,
  },
  deliveryItemText: {
    fontSize: 14,
    fontWeight: '600',
  },
  deliveryTimeText: {
    fontSize: 12,
    marginTop: 2,
  },
});
