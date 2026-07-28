import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppStore } from './AppContext';
import { useNavigation } from '@react-navigation/native';

export const SmartAiReview = () => {
  const { activeTheme } = useAppStore();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRecommendations([
        {
          dishId: 'd-902',
          dishName: 'Smoked Garlic Ribeye Platter',
          vendorId: 'v-77',
          vendorName: 'Forge & Fire Kitchens',
          confidenceScore: 94.6,
          sentimentVector: 'Highly Positive / Crispy Texture Focus',
          chatterVolume: 412,
        },
        {
          dishId: 'd-104',
          dishName: 'Artisan Sourdough Breakfast Bun',
          vendorId: 'v-12',
          vendorName: 'Rise & Grind Bakery Collective',
          confidenceScore: 88.1,
          sentimentVector: 'Consistent / Structural Crust Praise',
          chatterVolume: 189,
        }
      ]);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: activeTheme.backgroundColor,
      paddingHorizontal: 16,
      paddingTop: 16,
    },
    headerText: {
      fontSize: 12,
      fontWeight: '700',
      color: activeTheme.textColor,
      letterSpacing: 1.5,
      marginBottom: 4,
      textTransform: 'uppercase',
    },
    subHeader: {
      fontSize: 14,
      color: activeTheme.subTextColor,
      marginBottom: 20,
      lineHeight: 20,
    },
    loaderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    card: {
      backgroundColor: activeTheme.surfaceColor,
      borderColor: activeTheme.borderColor,
      borderWidth: 1,
      borderRadius: 12,
      padding: 16,
      marginBottom: 14,
    },
    glowBadge: {
      backgroundColor: activeTheme.accentGlow,
      alignSelf: 'flex-start',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 4,
      marginBottom: 12,
    },
    badgeText: {
      fontSize: 10,
      fontWeight: '700',
      color: activeTheme.textColor,
      letterSpacing: 1,
    },
    dishTitle: {
      fontSize: 18,
      fontWeight: '800',
      color: activeTheme.textColor,
      marginBottom: 4,
    },
    vendorLink: {
      fontSize: 14,
      fontWeight: '600',
      color: activeTheme.textColor,
      textDecorationLine: 'underline',
      marginBottom: 12,
    },
    metricRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: activeTheme.borderColor,
      paddingTop: 10,
      marginTop: 4,
    },
    metricLabel: {
      fontSize: 12,
      color: activeTheme.subTextColor,
    },
    metricValue: {
      fontSize: 12,
      fontWeight: '700',
      color: activeTheme.textColor,
    },
    actionButton: {
      backgroundColor: activeTheme.activeCapsule,
      borderRadius: 8,
      paddingVertical: 10,
      alignItems: 'center',
      marginTop: 12,
    },
    actionButtonText: {
      fontSize: 12,
      fontWeight: '700',
      color: activeTheme.textColor,
      letterSpacing: 0.5,
    }
  });

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="small" color={activeTheme.textColor} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.headerText}>Real-Time Crowd Intelligence Engine</Text>
      <Text style={styles.subHeader}>
        Extracted directly from FudCamp chat stream structures over the last 24 hours.
      </Text>

      {recommendations.map((item) => (
        <View key={item.dishId} style={styles.card}>
          <View style={styles.glowBadge}>
            <Text style={styles.badgeText}>AI CONFIDENCE MATCH: {item.confidenceScore}%</Text>
          </View>
          <Text style={styles.dishTitle}>{item.dishName}</Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate('VendorEvaluate', { merchantId: item.vendorId, merchantName: item.vendorName })}
          >
            <Text style={styles.vendorLink}>{item.vendorName}</Text>
          </TouchableOpacity>

          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Sentiment Vector</Text>
            <Text style={styles.metricValue}>{item.sentimentVector}</Text>
          </View>
          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Sample Density Cluster</Text>
            <Text style={styles.metricValue}>{item.chatterVolume} Active Threads</Text>
          </View>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('IntegratedForm', { prefilledContext: `Analysis prompt for ${item.dishName}` })}
          >
            <Text style={styles.actionButtonText}>PUBLISH SYSTEM REVIEW TO FEED</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
};

export default SmartAiReview;
