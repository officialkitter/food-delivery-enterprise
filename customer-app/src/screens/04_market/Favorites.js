import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  Dimensions 
} from 'react-native';
import { useThemeStore } from '../../context/ThemeStore';
import { CustomIcon } from '../../components/CustomIcon';
import propTypes from 'prop-types';
import { useApp } from '../../context/AppContext';

Favorites.propTypes = {
  navigation: propTypes.shape({
    navigate: propTypes.func.isRequired
  }).isRequired
};

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 40) / 2; // Mahesabu ya upana wa kadi mbili kwenye mstari

const CATEGORIES = ['All Items', 'Burgers', 'Pizza', 'Salads', 'Sides'];

export default function Favorites({ navigation }) {
  const { currentTheme } = useThemeStore();
  
  // 1. Sasa tunavuta favorites, toggleFavorite na formatPrice kutoka kwenye AppContext yetu ya kimataifa
  const { favorites, toggleFavorite, formatPrice } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All Items');

  // 2. Kichujio sasa kinatumia 'favorites' dynamic data kutoka kwenye Context
  const filteredData = selectedCategory === 'All Items' 
    ? favorites 
    : favorites.filter(item => item.category === selectedCategory);

  // Kadi ya chakula kimoja (Grid Item)
  const renderFoodCard = ({ item }) => (
    <View style={[styles.card, { backgroundColor: currentTheme.cardBackground || '#FFFFFF', borderColor: currentTheme.border }]}>
      
      {/* Picha ya Chakula na Kitufe cha Heart */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.foodImage} />
        
        {/* Lebo ya dharura kama hakuna chakula */}
        {!item.available && (
          <View style={styles.unavailableOverlay}>
            <Text style={styles.unavailableText}>Sold Out</Text>
          </View>
        )}

        {/* 3. REKEBISHHO: Tunapitisha 'item' nzima hapa badala ya item.id pekee */}
        <TouchableOpacity 
          style={styles.favoriteBadge} 
          onPress={() => toggleFavorite(item)}
          activeOpacity={0.7}
        >
          <CustomIcon name="heart-filled" size={18} color={currentTheme.primary} />
        </TouchableOpacity>
      </View>

      {/* Taarifa za Chakula */}
      <View style={styles.cardContent}>
        <Text style={[styles.categoryText, { color: currentTheme.muted }]} numberOfLines={1}>
          {item.category}
        </Text>
        <Text style={[styles.foodName, { color: currentTheme.text }]} numberOfLines={2}>
          {item.name}
        </Text>

        {/* Ukadiriaji na Muda wa Maandalizi */}
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <CustomIcon name="star" size={12} color="#FFB000" />
            <Text style={[styles.metaText, { color: currentTheme.text }]}>{item.rating || '0.0'}</Text>
          </View>
          <View style={styles.metaItem}>
            <CustomIcon name="clock" size={12} color={currentTheme.muted} />
            <Text style={[styles.metaText, { color: currentTheme.muted }]}>{item.prepTime || '-- min'}</Text>
          </View>
        </View>

        {/* Bei na Kitufe cha Kuongeza kwenye Kikapu */}
        <View style={styles.priceRow}>
          {/* 4. Tunasoma bei kwa kutumia mfumo wa formatPrice wa TZS uliopo kwenye AppContext yetu */}
          <Text style={[styles.priceText, { color: currentTheme.primary }]} numberOfLines={1}>
            {typeof item.price === 'number' ? formatPrice(item.price) : item.price}
          </Text>
          <TouchableOpacity 
            style={[
              styles.addTocartButton, 
              { backgroundColor: item.available ? currentTheme.primary : currentTheme.muted + '40' }
            ]}
            disabled={!item.available}
            onPress={() => navigation?.navigate('cart', { item })}
          >
            <CustomIcon name="plus" size={14} color={item.available ? '#FFFFFF' : currentTheme.muted} />
          </TouchableOpacity>
        </View>
      </View>

    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
      
      {/* Sehemu ya Juu (Header) */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: currentTheme.text }]}>Favorites</Text>
        <Text style={[styles.headerSubtitle, { color: currentTheme.muted }]}>
          {favorites.length} {favorites.length === 1 ? 'item' : 'items'} saved
        </Text>
      </View>

      {/* Mstari wa Vichujio (Horizontal Filter Chips) */}
      <View style={styles.filterContainer}>
        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.filterList}
          renderItem={({ item }) => {
            const isActive = selectedCategory === item;
            return (
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  isActive && { backgroundColor: currentTheme.primary }
                ]}
                onPress={() => setSelectedCategory(item)}
              >
                <Text style={[
                  styles.filterChipText,
                  { color: isActive ? '#FFFFFF' : currentTheme.text }
                ]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Orodha Kuu ya Favorites (Grid View) */}
      <FlatList
        data={filteredData}
        renderItem={renderFoodCard}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.mainListContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <CustomIcon name="bookmark-outline" size={48} color={currentTheme.muted} />
            <Text style={[styles.emptyTitle, { color: currentTheme.text }]}>No Bookmarks Yet</Text>
            <Text style={[styles.emptySubtitle, { color: currentTheme.muted }]}>
              Explore the menu and save your preferred professional cuisines here.
            </Text>
          </View>
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  filterContainer: {
    marginBottom: 15,
  },
  filterList: {
    paddingHorizontal: 20,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: '#F5F5F5',
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  mainListContent: {
    paddingHorizontal: 15,
    paddingBottom: 30,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  card: {
    width: COLUMN_WIDTH,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageContainer: {
    width: '100%',
    height: 120,
    position: 'relative',
  },
  foodImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  unavailableOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  unavailableText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  favoriteBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FFFFFF',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  cardContent: {
    padding: 12,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '500',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  foodName: {
    fontSize: 14,
    fontWeight: 'bold',
    height: 40,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  priceText: {
    fontSize: 15,
    fontWeight: 'bold',
    flex: 1,
  },
  addTocartButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },
});