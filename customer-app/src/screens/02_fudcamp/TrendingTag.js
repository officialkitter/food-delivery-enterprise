import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ActivityIndicator
} from 'react-native';
import propTypes from 'prop-types';
import { useThemeStore } from '../../context/ThemeStore';

const { width } = Dimensions.get('window');

const FIXED_TAGS = [
  { id: 't1', slug: 'Homemade', label: '#Homemade', description: 'Artisanal kitchen drops' },
  { id: 't2', slug: 'StreetFood', label: '#StreetFood', description: 'Real-time curb markets' },
  { id: 't3', slug: 'FineDining', label: '#FineDining', description: 'Luxury gastronomic curation' },
  { id: 't4', slug: 'MidnightSnack', label: '#MidnightSnack', description: 'Late night ephemeral runs' },
  { id: 't5', slug: 'VeganVibes', label: '#VeganVibes', description: 'Plant-based spatial metrics' },
  { id: 't6', slug: 'CheatDay', label: '#CheatDay', description: 'High-density caloric indexes' }
];

export default function TrendingTag({ navigation }) {
  const { currentTheme } = useThemeStore();
  const [selectedTag, setSelectedTag] = useState(null);
  const [associatedPosts, setAssociatedPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedTag) {
      fetchTaggedPosts(selectedTag);
    }
  }, [selectedTag]);

  const fetchTaggedPosts = (tagSlug) => {
    setLoading(true);

    const samplePosts = [
      {
        id: `${tagSlug}-1`,
        micro_review: `Trending ${tagSlug} post discovered in the live feed.`,
        expires_at: new Date(Date.now() + 3600000).toISOString(),
        rating_stars: 4,
      },
      {
        id: `${tagSlug}-2`,
        micro_review: `Another ${tagSlug} post ready for the discussion hub.`,
        expires_at: new Date(Date.now() + 7200000).toISOString(),
        rating_stars: 5,
      },
    ];

    setAssociatedPosts(samplePosts);
    setLoading(false);
  };

  const renderTagItem = ({ item }) => {
    const isSelected = selectedTag === item.slug;
    return (
      <TouchableOpacity
        style={[
          styles.tagCard,
          {
            backgroundColor: currentTheme.surface,
            borderColor: isSelected ? currentTheme.primary : 'transparent'
          }
        ]}
        activeOpacity={0.8}
        onPress={() => setSelectedTag(item.slug)}
      >
        <Text style={[styles.tagLabel, { color: currentTheme.text }]}>
          {item.label}
        </Text>
        <Text style={[styles.tagDesc, { color: currentTheme.text, opacity: 0.6 }]}>
          {item.description}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderPostPreview = ({ item }) => (
    <TouchableOpacity
      style={[styles.postRow, { backgroundColor: currentTheme.surface }]}
      onPress={() => navigation.navigate('FudCampFeed', { screen: 'FudCampFeed', params: { initialFocusId: item.id } })}
    >
      <View style={styles.postMeta}>
        <Text style={[styles.postText, { color: currentTheme.text }]} numberOfLines={1}>
          {item.micro_review}
        </Text>
        <Text style={[styles.postTime, { color: currentTheme.text, opacity: 0.4 }]}>
          Expires: {new Date(item.expires_at).toLocaleTimeString()}
        </Text>
      </View>
      <View style={[styles.ratingBadge, { backgroundColor: currentTheme.primary }]}>
        <Text style={[styles.ratingText, { color: currentTheme.text }]}>
          {item.rating_stars} ★
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: currentTheme.text }]}>
          Taxonomy Core
        </Text>
        <Text style={[styles.headerSubtitle, { color: currentTheme.text, opacity: 0.5 }]}>
          Volatile trend classifications
        </Text>
      </View>

      <View style={styles.matrixWrapper}>
        <FlatList
          data={FIXED_TAGS}
          renderItem={renderTagItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={styles.columnWrapper}
        />
      </View>

      <View style={[styles.resultsContainer, { borderTopColor: currentTheme.primary }]}>
        <Text style={[styles.sectionTitle, { color: currentTheme.text }]}>
          Active Feeds under #{selectedTag || 'None Selected'}
        </Text>
        
        {loading ? (
          <ActivityIndicator size="small" color={currentTheme.text} style={styles.loader} />
        ) : (
          <FlatList
            data={associatedPosts}
            renderItem={renderPostPreview}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.resultsList}
            ListEmptyComponent={
              <Text style={[styles.emptyText, { color: currentTheme.text, opacity: 0.4 }]}>
                No active real-time records discovered for this metric.
              </Text>
            }
          />
        )}
      </View>
    </View>
  );
}

TrendingTag.propTypes = {
  navigation: propTypes.object.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 60
  },
  header: {
    marginBottom: 24
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5
  },
  headerSubtitle: {
    fontSize: 13,
    marginTop: 4
  },
  matrixWrapper: {
    marginBottom: 16
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12
  },
  tagCard: {
    width: (width - 44) / 2,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center'
  },
  tagLabel: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.2
  },
  tagDesc: {
    fontSize: 11,
    marginTop: 4
  },
  resultsContainer: {
    flex: 1,
    borderTopWidth: 1,
    marginTop: 12,
    paddingTop: 16
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  resultsList: {
    paddingBottom: 100
  },
  postRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8
  },
  postMeta: {
    flex: 1,
    marginRight: 16
  },
  postText: {
    fontSize: 14,
    fontWeight: '500'
  },
  postTime: {
    fontSize: 11,
    marginTop: 2
  },
  ratingBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700'
  },
  loader: {
    marginTop: 32
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 32,
    fontSize: 13
  }
});
