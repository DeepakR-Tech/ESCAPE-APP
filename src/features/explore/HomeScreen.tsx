import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, MapPin, Bell, Star, Heart, ArrowRight, Sparkles, Zap, Users, Camera } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/useAuthStore';
import { 
  CATEGORIES, 
  FEATURED, 
  TRENDING, 
  LUXURY, 
  MOOD_CARDS,
  INFLUENCERS, 
  TOP_RESORTS 
} from './homeData';

const SectionHeader = ({ title, onSeeAll }: { title: string, onSeeAll?: () => void }) => {
  const isDarkMode = useAuthStore((state) => state.isDarkMode);
  return (
    <View style={styles.sectionHeader}>
      <Text style={[styles.sectionTitle, { color: isDarkMode ? '#FFFFFF' : '#111827' }]}>{title}</Text>
      {onSeeAll && (
        <TouchableOpacity style={[styles.seeAllBtn, { backgroundColor: isDarkMode ? '#1F2937' : '#F0F7FF' }]}>
          <Text style={styles.seeAllText}>Explore</Text>
          <ArrowRight size={14} color="#2970FF" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const user = useAuthStore((state) => state.user);
  const isDarkMode = useAuthStore((state) => state.isDarkMode);
  const [searchQuery, setSearchQuery] = React.useState('');

  const theme = {
    background: isDarkMode ? '#111827' : '#FFFFFF',
    text: isDarkMode ? '#F9FAFB' : '#111827',
    subText: isDarkMode ? '#9CA3AF' : '#6B7280',
    cardBg: isDarkMode ? '#1F2937' : '#FFFFFF',
    cardBorder: isDarkMode ? '#374151' : '#F3F4F6',
    border: isDarkMode ? '#374151' : '#F3F4F6',
    inputBg: isDarkMode ? '#1F2937' : '#F9FAFB',
    iconBtnBg: isDarkMode ? '#1F2937' : '#F9FAFB',
    iconBtnBorder: isDarkMode ? '#374151' : '#F3F4F6',
    greeting: isDarkMode ? '#9CA3AF' : '#6B7280',
    aiBannerBg: isDarkMode ? '#1E293B' : '#EEF4FF',
    aiBannerBorder: isDarkMode ? '#334155' : '#D1E0FF',
    aiBadgeBg: isDarkMode ? '#0F172A' : 'white',
    categoryText: isDarkMode ? '#E5E7EB' : '#374151',
    trendingRatingText: isDarkMode ? '#F9FAFB' : '#4B5563',
    resortRatingBg: isDarkMode ? '#78350F30' : '#FFFBEB',
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* 1. Welcome Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: theme.greeting }]}>Good Morning, {user?.name?.split(' ')[0] || 'Traveler'} ✨</Text>
            <Text style={[styles.headerTitle, { color: theme.text }]}>Where would you {'\n'}<Text style={styles.headerTitleAccent}>like to escape?</Text></Text>
          </View>
          <TouchableOpacity style={[styles.iconBtn, { backgroundColor: theme.iconBtnBg, borderColor: theme.iconBtnBorder }]}>
            <Bell size={24} color={isDarkMode ? '#F9FAFB' : '#111827'} />
            <View style={styles.badge} />
          </TouchableOpacity>
        </View>

        {/* 2. Search Bar */}
        <View style={styles.searchSection}>
          <View style={[styles.searchBar, { backgroundColor: theme.inputBg, borderColor: theme.border }]}>
            <Search size={20} color="#9CA3AF" />
            <TextInput 
              placeholder="Search destinations, hotels..." 
              style={[styles.searchInput, { color: theme.text }]}
              placeholderTextColor={isDarkMode ? '#4B5563' : '#9CA3AF'}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <TouchableOpacity style={styles.filterBtn}>
              <Zap size={18} color="white" fill="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 3. AI Trip Planner Section */}
        <TouchableOpacity style={[styles.aiBanner, { backgroundColor: theme.aiBannerBg, borderColor: theme.aiBannerBorder }]}>
          <View style={styles.aiContent}>
            <View style={styles.aiTextContainer}>
              <View style={[styles.aiBadge, { backgroundColor: theme.aiBadgeBg }]}>
                <Sparkles size={12} color="#2970FF" />
                <Text style={styles.aiBadgeText}>AI POWERED</Text>
              </View>
              <Text style={[styles.aiTitle, { color: isDarkMode ? '#93C5FD' : '#1E40AF' }]}>Plan with AI Magic</Text>
              <Text style={[styles.aiSubtitle, { color: isDarkMode ? '#60A5FA' : '#3B82F6' }]}>Personalized itineraries in seconds</Text>
            </View>
            <View style={styles.aiIconCircle}>
              <ArrowRight size={20} color="white" />
            </View>
          </View>
        </TouchableOpacity>

        {/* 4. Categories */}
        <View style={styles.section}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalPadding}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity 
                key={cat.id} 
                style={styles.categoryCard}
                onPress={() => {
                  if (cat.title === 'Hotels') navigation.navigate('Hotels');
                  if (cat.title === 'Flights') navigation.navigate('FlightBooking');
                  if (cat.title === 'Trains') navigation.navigate('TrainSearch');
                  if (cat.title === 'Buses') navigation.navigate('BusBooking');
                  if (cat.title === 'Adventures' || cat.title === 'Experiences') navigation.navigate('InfluencerFeed');
                }}
              >
                <View style={[styles.categoryIcon, { backgroundColor: cat.color }]}>
                  <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
                </View>
                <Text style={[styles.categoryText, { color: theme.categoryText }]}>{cat.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 5. Featured Destinations */}
        <View style={styles.section}>
          <SectionHeader title="Featured Escape" onSeeAll={() => {}} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalPadding}>
            {FEATURED.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.featuredCard}
                onPress={() => navigation.navigate('TripDetail', { trip: item })}
              >
                <Image source={{ uri: item.image }} style={styles.featuredImage} />
                <LinearGradient colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.9)']} style={styles.featuredOverlay}>
                  <View style={styles.featuredTopRow}>
                    <View style={styles.tagBadge}>
                      <Text style={styles.tagText}>{item.tag}</Text>
                    </View>
                    <TouchableOpacity style={styles.favBtn}>
                      <Heart size={18} color="white" />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.featuredBottomInfo}>
                    <Text style={styles.featuredTitle}>{item.title}</Text>
                    <View style={styles.featuredLocationRow}>
                      <MapPin size={12} color="white" />
                      <Text style={styles.featuredLocation}>{item.country}</Text>
                      <View style={styles.dot} />
                      <Star size={12} color="#FBBF24" fill="#FBBF24" />
                      <Text style={styles.featuredRating}>{item.rating}</Text>
                    </View>
                    <Text style={styles.featuredPrice}>₹{item.price.toLocaleString()}<Text style={styles.perPerson}> /person</Text></Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 6. Mood-based Section */}
        <View style={styles.section}>
          <SectionHeader title="Travel by Mood" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalPadding}>
            {MOOD_CARDS.map((mood) => (
              <TouchableOpacity 
                key={mood.id} 
                style={styles.moodCard}
                onPress={() => navigation.navigate('TripDetail', { trip: mood })}
              >
                <Image source={{ uri: mood.image }} style={styles.moodImage} />
                <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={styles.moodOverlay}>
                  <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                  <Text style={styles.moodText}>{mood.mood}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 7. Trending Around the World */}
        <View style={styles.section}>
          <SectionHeader title="Trending Now" onSeeAll={() => {}} />
          <View style={styles.grid}>
            {TRENDING.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={[styles.trendingCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
                onPress={() => navigation.navigate('TripDetail', { trip: item })}
              >
                <Image source={{ uri: item.image }} style={styles.trendingImage} />
                <TouchableOpacity style={styles.trendingFav}>
                  <Heart size={14} color="white" />
                </TouchableOpacity>
                <View style={styles.trendingInfo}>
                  <Text style={[styles.trendingTitle, { color: theme.text }]} numberOfLines={1}>{item.title}</Text>
                  <View style={styles.trendingBottom}>
                    <Text style={styles.trendingPrice}>₹{item.price.toLocaleString()}</Text>
                    <View style={styles.trendingRating}>
                      <Star size={10} color="#FBBF24" fill="#FBBF24" />
                      <Text style={[styles.trendingRatingText, { color: theme.trendingRatingText }]}>{item.rating}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 8. Luxury Experiences */}
        <View style={styles.section}>
          <SectionHeader title="Luxury Collection" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalPadding}>
            {LUXURY.map((item) => (
              <TouchableOpacity key={item.id} style={styles.luxuryCard}>
                <Image source={{ uri: item.image }} style={styles.luxuryImage} />
                <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.luxuryOverlay}>
                  <View style={styles.luxuryBadge}>
                    <Text style={styles.luxuryBadgeText}>{item.badge}</Text>
                  </View>
                  <View>
                    <Text style={styles.luxuryTitle}>{item.title}</Text>
                    <Text style={styles.luxuryLocation}>{item.location}</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 9. Special Offer Banner */}
        <View style={styles.promoContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=1000' }} 
            style={styles.promoImage} 
          />
          <LinearGradient colors={['#F59E0B99', '#D97706']} style={styles.promoOverlayContent}>
            <Text style={styles.promoTag}>SUMMER SALE</Text>
            <Text style={styles.promoTitle}>Unlock 25% Off{'\n'}Your First Escape</Text>
            <TouchableOpacity style={styles.promoBtn}>
              <Text style={styles.promoBtnText}>Claim Offer</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* 10. Influencer Picks */}
        <View style={styles.section}>
          <SectionHeader title="Travel with Influencers" onSeeAll={() => {}} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalPadding}>
            {INFLUENCERS.map((inf) => (
              <TouchableOpacity key={inf.id} style={[styles.infCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                <Image source={{ uri: inf.coverImage }} style={styles.infCover} />
                <View style={styles.infProfile}>
                  <Image source={{ uri: inf.avatar }} style={[styles.infAvatar, { borderColor: theme.cardBg }]} />
                  <View>
                    <Text style={[styles.infName, { color: theme.text }]}>{inf.name}</Text>
                    <Text style={[styles.infHandle, { color: theme.subText }]}>{inf.handle}</Text>
                  </View>
                </View>
                <View style={[styles.infStats, { borderTopColor: theme.border }]}>
                  <View style={styles.infStatItem}>
                    <Camera size={12} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
                    <Text style={[styles.infStatText, { color: theme.subText }]}>{inf.trips} Trips</Text>
                  </View>
                  <View style={styles.infStatItem}>
                    <Users size={12} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
                    <Text style={[styles.infStatText, { color: theme.subText }]}>{inf.followers}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 11. Top Rated Resorts */}
        <View style={styles.section}>
          <SectionHeader title="World Class Resorts" />
          {TOP_RESORTS.map((resort) => (
            <TouchableOpacity 
              key={resort.id} 
              style={[styles.resortCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
              onPress={() => navigation.navigate('HotelDetail', { hotel: resort })}
            >
              <Image source={{ uri: resort.image }} style={styles.resortImage} />
              <View style={styles.resortInfo}>
                <View style={styles.resortHeader}>
                  <Text style={[styles.resortTitle, { color: theme.text }]}>{resort.title}</Text>
                  <View style={[styles.resortRating, { backgroundColor: theme.resortRatingBg }]}>
                    <Star size={14} color="#FBBF24" fill="#FBBF24" />
                    <Text style={styles.resortRatingText}>{resort.rating}</Text>
                  </View>
                </View>
                <View style={styles.resortLocation}>
                  <MapPin size={14} color="#9CA3AF" />
                  <Text style={[styles.resortLocationText, { color: theme.subText }]}>{resort.location}</Text>
                </View>
                <View style={[styles.resortFooter, { borderTopColor: theme.border }]}>
                  <Text style={[styles.resortPrice, { color: theme.text }]}>₹{resort.price.toLocaleString()}<Text style={[styles.perNight, { color: theme.subText }]}>/night</Text></Text>
                  <TouchableOpacity 
                    style={styles.bookBtn}
                    onPress={() => navigation.navigate('HotelDetail', { hotel: resort })}
                  >
                    <Text style={styles.bookBtnText}>Book</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Spacer */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContent: { paddingTop: 10 },
  horizontalPadding: { paddingHorizontal: 20 },
  section: { marginVertical: 16 },
  
  // Header
  header: { paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  greeting: { fontSize: 14, color: '#6B7280', fontWeight: '500', marginBottom: 4 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#111827', lineHeight: 36 },
  headerTitleAccent: { color: '#2970FF' },
  iconBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#F9FAFB', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#F3F4F6' },
  badge: { position: 'absolute', top: 12, right: 14, width: 8, height: 8, backgroundColor: '#EF4444', borderRadius: 4, borderWidth: 1.5, borderColor: 'white' },

  // Search
  searchSection: { paddingHorizontal: 20, marginBottom: 20 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderRadius: 20, paddingHorizontal: 16, height: 60, borderWidth: 1, borderColor: '#F3F4F6' },
  searchInput: { flex: 1, marginLeft: 12, fontSize: 16, color: '#111827' },
  filterBtn: { width: 44, height: 44, borderRadius: 16, backgroundColor: '#2970FF', alignItems: 'center', justifyContent: 'center' },

  // AI Banner
  aiBanner: { marginHorizontal: 20, marginBottom: 24, borderRadius: 24, overflow: 'hidden', backgroundColor: '#EEF4FF', borderWidth: 1, borderColor: '#D1E0FF' },
  aiContent: { padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  aiTextContainer: { flex: 1 },
  aiBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 8 },
  aiBadgeText: { fontSize: 10, fontWeight: 'bold', color: '#2970FF', marginLeft: 4 },
  aiTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E40AF' },
  aiSubtitle: { fontSize: 13, color: '#3B82F6', marginTop: 2 },
  aiIconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#2970FF', alignItems: 'center', justifyContent: 'center' },

  // Categories
  categoryCard: { alignItems: 'center', marginRight: 24 },
  categoryIcon: { width: 64, height: 64, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  categoryEmoji: { fontSize: 24 },
  categoryText: { fontSize: 13, fontWeight: '600', color: '#374151' },

  // Section Header
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  seeAllBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F7FF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  seeAllText: { fontSize: 13, color: '#2970FF', fontWeight: 'bold', marginRight: 4 },

  // Featured
  featuredCard: { width: 280, height: 380, borderRadius: 32, overflow: 'hidden', marginRight: 16, backgroundColor: '#F3F4F6' },
  featuredImage: { width: '100%', height: '100%', position: 'absolute' },
  featuredOverlay: { flex: 1, padding: 20, justifyContent: 'space-between' },
  featuredTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tagBadge: { backgroundColor: 'rgba(255,255,255,0.9)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  tagText: { fontSize: 12, fontWeight: 'bold', color: '#111827' },
  favBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  featuredBottomInfo: { },
  featuredTitle: { fontSize: 24, fontWeight: 'bold', color: 'white', marginBottom: 8 },
  featuredLocationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  featuredLocation: { color: 'white', fontSize: 13, marginLeft: 4, fontWeight: '500' },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.5)', marginHorizontal: 8 },
  featuredRating: { color: 'white', fontSize: 13, marginLeft: 4, fontWeight: 'bold' },
  featuredPrice: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  perPerson: { fontSize: 12, color: 'rgba(255,255,255,0.8)', fontWeight: '400' },

  // Mood
  moodCard: { width: 120, height: 160, borderRadius: 24, overflow: 'hidden', marginRight: 16 },
  moodImage: { width: '100%', height: '100%', position: 'absolute' },
  moodOverlay: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  moodEmoji: { fontSize: 32, marginBottom: 8 },
  moodText: { color: 'white', fontWeight: 'bold', fontSize: 14 },

  // Trending
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 14 },
  trendingCard: { width: '45%', marginHorizontal: '2.5%', marginBottom: 20, backgroundColor: 'white', borderRadius: 24, padding: 8, borderWidth: 1, borderColor: '#F3F4F6' },
  trendingImage: { width: '100%', height: 140, borderRadius: 20 },
  trendingFav: { position: 'absolute', top: 16, right: 16, width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(0,0,0,0.3)', alignItems: 'center', justifyContent: 'center' },
  trendingInfo: { padding: 8 },
  trendingTitle: { fontSize: 15, fontWeight: 'bold', color: '#111827', marginBottom: 6 },
  trendingBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  trendingPrice: { fontSize: 14, fontWeight: 'bold', color: '#2970FF' },
  trendingRating: { flexDirection: 'row', alignItems: 'center' },
  trendingRatingText: { fontSize: 11, fontWeight: 'bold', color: '#4B5563', marginLeft: 2 },

  // Luxury
  luxuryCard: { width: 320, height: 200, borderRadius: 28, overflow: 'hidden', marginRight: 16 },
  luxuryImage: { width: '100%', height: '100%', position: 'absolute' },
  luxuryOverlay: { flex: 1, padding: 24, justifyContent: 'space-between' },
  luxuryBadge: { backgroundColor: '#FBBF24', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, alignSelf: 'flex-start' },
  luxuryBadgeText: { fontSize: 11, fontWeight: 'bold', color: '#78350F' },
  luxuryTitle: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  luxuryLocation: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 4 },

  // Promo
  promoContainer: { marginHorizontal: 20, marginVertical: 16, height: 220, borderRadius: 32, overflow: 'hidden' },
  promoImage: { width: '100%', height: '100%', position: 'absolute' },
  promoOverlayContent: { flex: 1, padding: 30, justifyContent: 'center' },
  promoTag: { color: '#FBBF24', fontSize: 12, fontWeight: '900', letterSpacing: 1.5, marginBottom: 12 },
  promoTitle: { color: 'white', fontSize: 24, fontWeight: 'bold', lineHeight: 32, marginBottom: 20 },
  promoBtn: { backgroundColor: 'white', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 16, alignSelf: 'flex-start' },
  promoBtnText: { color: '#111827', fontWeight: 'bold', fontSize: 15 },

  // Influencers
  infCard: { width: 240, backgroundColor: 'white', borderRadius: 28, overflow: 'hidden', marginRight: 16, borderWidth: 1, borderColor: '#F3F4F6' },
  infCover: { width: '100%', height: 120 },
  infProfile: { flexDirection: 'row', alignItems: 'center', padding: 16, marginTop: -30 },
  infAvatar: { width: 50, height: 50, borderRadius: 25, borderWidth: 3, borderColor: 'white' },
  infName: { fontSize: 15, fontWeight: 'bold', color: '#111827', marginLeft: 12, marginTop: 12 },
  infHandle: { fontSize: 12, color: '#6B7280', marginLeft: 12 },
  infStats: { flexDirection: 'row', padding: 16, borderTopWidth: 1, borderTopColor: '#F9FAFB' },
  infStatItem: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  infStatText: { fontSize: 12, color: '#6B7280', marginLeft: 6, fontWeight: '500' },

  // Resorts
  resortCard: { marginHorizontal: 20, marginBottom: 20, backgroundColor: 'white', borderRadius: 28, overflow: 'hidden', borderWidth: 1, borderColor: '#F3F4F6' },
  resortImage: { width: '100%', height: 200 },
  resortInfo: { padding: 20 },
  resortHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  resortTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  resortRating: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFBEB', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  resortRatingText: { fontSize: 13, fontWeight: 'bold', color: '#D97706', marginLeft: 4 },
  resortLocation: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  resortLocationText: { fontSize: 14, color: '#9CA3AF', marginLeft: 6 },
  resortFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F9FAFB', paddingTop: 16 },
  resortPrice: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  perNight: { fontSize: 12, color: '#9CA3AF', fontWeight: '400' },
  bookBtn: { backgroundColor: '#2970FF', paddingHorizontal: 24, paddingVertical: 10, borderRadius: 14 },
  bookBtnText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
});
