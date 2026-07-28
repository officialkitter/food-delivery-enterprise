import React, { useState, useMemo, useCallback } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import propTypes from 'prop-types';
import { useThemeStore } from '../../context/ThemeStore';

export default function FudCampPost({ navigation }) {
  const activeTier = useThemeStore((state) => state.activeTier);
  const theme = { tier_level: activeTier || 'BASIC' };
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(3);
  const [selectedMedia, setSelectedMedia] = useState(null); // Structural configuration matching { uri, type, duration }

  const styles = useMemo(() => createDynamicStyles(theme), [theme]);

  const captureMediaAsset = useCallback((type) => {
    // In production execution, this hooks straight into native device camera/gallery buffers.
    // Simulating hardware constraints: 1 photo max or exactly a 6-second loop max.
    if (type === 'video') {
      setSelectedMedia({
        uri: 'https://mixkit.co',
        type: 'video',
        duration: 6,
      });
    } else {
      setSelectedMedia({
        uri: 'https://unsplash.com',
        type: 'image',
        duration: null,
      });
    }
  }, []);

  const proceedToFlavors = useCallback(() => {
    if (!selectedMedia) {
      Alert.alert('Validation Error', 'Ephemeral assets require exactly one photo or a 6-second video loop.');
      return;
    }
    if (review.length === 0 || review.length > 150) {
      Alert.alert('Boundary Failure', 'Micro-reviews must range strictly between 1 and 150 characters.');
      return;
    }

    navigation.navigate('FlavorSlider', {
      submissionPayload: {
        media: selectedMedia,
        micro_review: review,
        rating: rating,
        geo_tag: { latitude: -1.286389, longitude: 36.817223 } // Coordinates initialized locally
      }
    });
  }, [selectedMedia, review, rating, navigation]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
      <View style={styles.mediaContainer}>
        {selectedMedia ? (
          <View style={styles.mediaWrapper}>
            <Image source={{ uri: selectedMedia.uri }} style={styles.mediaPreview} />
            <Text style={styles.mediaLabel}>
              {selectedMedia.type === 'video' ? `Loop Initialized: ${selectedMedia.duration}s` : 'Static Frame Loaded'}
            </Text>
          </View>
        ) : (
          <View style={styles.placeholderBox}>
            <Text style={styles.placeholderText}>Hardware Asset Pipeline Unloaded</Text>
            <View style={styles.mediaActionRow}>
              <TouchableOpacity style={styles.assetButton} onPress={() => captureMediaAsset('image')}>
                <Text style={styles.assetButtonText}>Inject Photo</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.assetButton} onPress={() => captureMediaAsset('video')}>
                <Text style={styles.assetButtonText}>Inject 6s Video</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      <Text style={styles.inputTitle}>Micro-Review Matrix ({review.length}/150)</Text>
      <TextInput
        style={styles.textInput}
        multiline
        numberOfLines={3}
        maxLength={150}
        placeholder="Document the culinary payload configuration..."
        placeholderTextColor={theme.tier_level === 'BASIC' ? '#999999' : '#666666'}
        value={review}
        onChangeText={setReview}
      />

      <Text style={styles.inputTitle}>Primary Metric Rank ({rating}/5)</Text>
      <View style={styles.starCluster}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity 
            key={star} 
            style={[styles.starElement, rating >= star && styles.starActive]} 
            onPress={() => setRating(star)}
          >
            <Text style={[styles.starText, rating >= star && styles.starTextActive]}>{star}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={proceedToFlavors}>
        <Text style={styles.submitButtonText}>Initialize Flavor Map Engine</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

FudCampPost.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired,
  }).isRequired,
};

function createDynamicStyles(theme) {
  const isDark = theme.tier_level !== 'BASIC';
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.tier_level === 'PRESIDENTIAL' ? '#000000' : isDark ? '#0B0C10' : '#FAFAFA',
    },
    scrollContent: {
      padding: 16,
    },
    mediaContainer: {
      width: '100%',
      height: 220,
      borderRadius: 12,
      backgroundColor: theme.tier_level === 'PRESIDENTIAL' ? '#0B0C10' : isDark ? '#1F2833' : '#F0F0F0',
      borderWidth: 1,
      borderColor: theme.tier_level === 'PRESIDENTIAL' ? '#D4AF37' : isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 20,
      overflow: 'hidden',
    },
    placeholderBox: {
      alignItems: 'center',
      width: '100%',
      padding: 20,
    },
    placeholderText: {
      fontSize: 13,
      color: isDark ? '#C5C6C7' : '#666666',
      marginBottom: 16,
    },
    mediaActionRow: {
      flexDirection: 'row',
      gap: 12,
    },
    assetButton: {
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 8,
      backgroundColor: isDark ? '#151C24' : '#E8E8E8',
      borderWidth: 1,
      borderColor: theme.tier_level === 'PRESIDENTIAL' ? '#D4AF37' : 'transparent',
    },
    assetButtonText: {
      fontSize: 12,
      fontWeight: '600',
      color: theme.tier_level === 'PRESIDENTIAL' ? '#D4AF37' : isDark ? '#FFFFFF' : '#333333',
    },
    mediaWrapper: {
      width: '100%',
      height: '100%',
    },
    mediaPreview: {
      width: '100%',
      height: '100%',
    },
    mediaLabel: {
      position: 'absolute',
      bottom: 12,
      left: 12,
      backgroundColor: 'rgba(0,0,0,0.75)',
      color: '#FFFFFF',
      fontSize: 11,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 4,
    },
    inputTitle: {
      fontSize: 14,
      fontWeight: '700',
      color: theme.tier_level === 'PRESIDENTIAL' ? '#D4AF37' : isDark ? '#FFFFFF' : '#000000',
      marginBottom: 8,
      marginTop: 12,
    },
    textInput: {
      width: '100%',
      height: 80,
      borderRadius: 8,
      padding: 12,
      textAlignVertical: 'top',
      backgroundColor: theme.tier_level === 'PRESIDENTIAL' ? '#0B0C10' : isDark ? '#1F2833' : '#FFFFFF',
      color: isDark ? '#FFFFFF' : '#000000',
      borderWidth: 1,
      borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
      marginBottom: 16,
    },
    starCluster: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 24,
    },
    starElement: {
      flex: 1,
      height: 40,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: isDark ? '#1F2833' : '#E8E8E8',
    },
    starActive: {
      backgroundColor: theme.tier_level === 'PRESIDENTIAL'
        ? 'rgba(212, 175, 55, 0.2)'
        : theme.tier_level === 'PREMIUM' ? 'rgba(229, 9, 20, 0.2)' : 'rgba(255, 107, 0, 0.15)',
      borderWidth: 1,
      borderColor: theme.tier_level === 'PRESIDENTIAL'
        ? '#D4AF37'
        : theme.tier_level === 'PREMIUM' ? '#E50914' : '#FF6B00',
    },
    starText: {
      fontSize: 14,
      fontWeight: '700',
      color: isDark ? '#959697' : '#666666',
    },
    starTextActive: {
      color: theme.tier_level === 'PRESIDENTIAL'
        ? '#D4AF37'
        : theme.tier_level === 'PREMIUM' ? '#E50914' : '#FF6B00',
    },
    submitButton: {
      width: '100%',
      height: 50,
      borderRadius: 25,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.tier_level === 'PRESIDENTIAL'
        ? '#D4AF37'
        : theme.tier_level === 'PREMIUM' ? '#E50914' : '#FF6B00',
      marginTop: 12,
    },
    submitButtonText: {
      fontSize: 14,
      fontWeight: '700',
      color: theme.tier_level === 'PRESIDENTIAL' ? '#000000' : '#FFFFFF',
    },
  });
}
