import React, { useContext, useMemo, useState } from 'react';
import { StyleSheet, View, Text, StatusBar, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import propTypes from 'prop-types';
ScheduleWheel.propTypes = {
  navigation: propTypes.object.isRequired,
  route: propTypes.object
};

const { width } = Dimensions.get('window');

const GENERATED_DAYS = [
  { id: 'd1', label: 'Today', date: 'June 11' },
  { id: 'd2', label: 'Tomorrow', date: 'June 12' },
  { id: 'd3', label: 'Saturday', date: 'June 13' },
  { id: 'd4', label: 'Sunday', date: 'June 14' },
  { id: 'd5', label: 'Monday', date: 'June 15' },
  { id: 'd6', label: 'Tuesday', date: 'June 16' },
  { id: 'd7', label: 'Wednesday', date: 'June 17' },
];

const TIME_SLOTS = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', 
  '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', 
  '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'
];

export default function ScheduleWheel({ navigation, route }) {
  const { state, dispatch } = useContext(AppContext);
  const { activeTheme } = state;

  const [selectedDay, setSelectedDay] = useState('d1');
  const [selectedTime, setSelectedTime] = useState('12:00 PM');

  const theme = useMemo(() => {
    switch (activeTheme?.tier_level) {
      case 'PRESIDENTIAL':
        return {
          bg: '#000000',
          cardBg: 'rgba(20, 20, 20, 0.96)',
          textMain: '#FFFFFF',
          textMuted: '#A0A0A0',
          accent: '#D4AF37',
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
          textMuted: '#66FCF1',
          accent: '#E50914',
          border: '#45A29E',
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
          border: '#E0E0E0',
          barStyle: 'dark-content'
        };
    }
  }, [activeTheme]);

  const activeDayObject = useMemo(() => {
    return GENERATED_DAYS.find(d => d.id === selectedDay);
  }, [selectedDay]);

  const handleCommitSchedule = () => {
    const payload = {
      dayId: selectedDay,
      dateString: activeDayObject?.date,
      dayLabel: activeDayObject?.label,
      timeSlot: selectedTime,
    };
    
    dispatch({
      type: 'CONFIRM_SCHEDULE_PARAMETERS',
      payload: payload
    });

    // Map intent straight to unified baseline cart context
    navigation.navigate('Unifiedcart');
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.barStyle} />
      
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={[styles.backBtnText, { color: theme.accent }]}>Cancel</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textMain }]}>Temporal Precision</Text>
        <View style={styles.spacer} />
      </View>

      <View style={styles.container}>
        <Text style={[styles.sectionTitle, { color: theme.textMain }]}>Select Target Delivery Horizon</Text>
        
        <View style={styles.horizonListWrapper}>
          <FlatList
            horizontal
            data={GENERATED_DAYS}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = selectedDay === item.id;
              return (
                <TouchableOpacity
                  onPress={() => setSelectedDay(item.id)}
                  style={[
                    styles.dayCard,
                    { backgroundColor: theme.cardBg, borderColor: theme.border },
                    isSelected && { borderColor: theme.accent, borderWidth: 2 }
                  ]}
                >
                  <Text style={[styles.dayLabel, { color: isSelected ? theme.accent : theme.textMain }]}>
                    {item.label}
                  </Text>
                  <Text style={[styles.dayDate, { color: theme.textMuted }]}>
                    {item.date}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        <Text style={[styles.sectionTitle, { color: theme.textMain, marginTop: 24 }]}>
          Precision Hour Sequence Matrix
        </Text>

        <View style={styles.wheelFrame}>
          <FlatList
            data={TIME_SLOTS}
            keyExtractor={(item) => item}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = selectedTime === item;
              return (
                <TouchableOpacity
                  onPress={() => setSelectedTime(item)}
                  style={[
                    styles.timeRow,
                    { borderBottomColor: theme.border },
                    isSelected && { backgroundColor: theme.border }
                  ]}
                >
                  <Text style={[
                    styles.timeText, 
                    { color: isSelected ? theme.accent : theme.textMain },
                    isSelected && { fontWeight: '800' }
                  ]}>
                    {item}
                  </Text>
                  {isSelected && <View style={[styles.dotMarker, { backgroundColor: theme.accent }]} />}
                </TouchableOpacity>
              );
            }}
          />
        </View>

        <View style={[styles.summaryBlock, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <Text style={[styles.summaryLabel, { color: theme.textMuted }]}>Staged Distribution Pipeline Window</Text>
          <Text style={[styles.summaryValue, { color: theme.textMain }]}>
            {activeDayObject?.label} ({activeDayObject?.date}) @ {selectedTime}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.commitBtn, { backgroundColor: theme.accent }]}
          onPress={handleCommitSchedule}
        >
          <Text style={styles.commitBtnText}>Secure Distribution Window</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 60,
  },
  backBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  spacer: {
    width: 60,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  horizonListWrapper: {
    height: 74,
  },
  dayCard: {
    width: 90,
    height: 64,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  dayLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  dayDate: {
    fontSize: 11,
    marginTop: 2,
  },
  wheelFrame: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  timeRow: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
  },
  timeText: {
    fontSize: 15,
    fontWeight: '500',
  },
  dotMarker: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  summaryBlock: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginVertical: 16,
  },
  summaryLabel: {
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 4,
  },
  commitBtn: {
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  commitBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
