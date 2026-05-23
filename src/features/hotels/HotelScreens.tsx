import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity,
  TextInput, StyleSheet, ActivityIndicator, FlatList,
  Modal, SafeAreaView as RNSafeAreaView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Search, MapPin, Star, Wifi, Dumbbell, Coffee,
  Waves, ChevronLeft, X, Check, SlidersHorizontal,
  Building2, ArrowRight,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '../../store/useAuthStore';

const CITIES = ['All', 'Mumbai', 'Delhi', 'Goa', 'Bangalore', 'Chennai', 'Shimla'];

const STAR_FILTERS = [
  { label: 'All', value: null },
  { label: '3 Star', value: 3 },
  { label: '4 Star', value: 4 },
  { label: '5 Star', value: 5 },
];

const AMENITY_ICONS: Record<string, any> = {
  'Free WiFi': Wifi,
  'Gym': Dumbbell,
  'Pool': Waves,
  'Restaurant': Coffee,
};

const AmenityChip = ({ label }: { label: string }) => {
  const Icon = AMENITY_ICONS[label] || Check;
  return (
    <View style={styles.amenityChip}>
      <Icon size={12} color="#0BA5E9" />
      <Text style={styles.amenityText}>{label}</Text>
    </View>
  );
};

const StarRow = ({ count, size = 14 }: { count: number; size?: number }) => (
  <View style={{ flexDirection: 'row' }}>
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={size} color="#F59E0B" fill="#F59E0B" />
    ))}
  </View>
);

export const HotelListScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedStar, setSelectedStar] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchHotels();
  }, [selectedCity, selectedStar]);

  const fetchHotels = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCity !== 'All') params.append('city', selectedCity);
      if (selectedStar) params.append('stars', String(selectedStar));

      const res = await fetch(`${API_URL}/hotels?${params.toString()}`);
      const json = await res.json();
      if (json.success) setHotels(json.data);
    } catch (err) {
      console.error('Error fetching hotels:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredHotels = hotels.filter((h) =>
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderHotelCard = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('HotelDetail', { hotel: item })}
      activeOpacity={0.92}
    >
      <View style={styles.cardImgWrapper}>
        <Image source={{ uri: item.imageUrl }} style={styles.cardImg} />
        <View style={styles.starBadge}>
          <StarRow count={item.starCategory} size={10} />
        </View>
        <View style={styles.ratingBadge}>
          <Star size={10} color="#F59E0B" fill="#F59E0B" />
          <Text style={styles.ratingText}>{item.rating}</Text>
          <Text style={styles.reviewCount}>({item.reviewCount})</Text>
        </View>
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.hotelName} numberOfLines={1}>{item.name}</Text>
        <View style={styles.locationRow}>
          <MapPin size={13} color="#6B7280" />
          <Text style={styles.locationText}>{item.location}, {item.city}</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.amenityRow}
        >
          {item.amenities.slice(0, 4).map((a: string) => (
            <AmenityChip key={a} label={a} />
          ))}
        </ScrollView>

        <View style={styles.cardFooter}>
          <View>
            <Text style={styles.priceLabel}>Starting from</Text>
            <Text style={styles.price}>₹{item.pricePerNight.toLocaleString('en-IN')}</Text>
            <Text style={styles.perNight}>/ night</Text>
          </View>
          <TouchableOpacity
            style={styles.bookBtn}
            onPress={() => navigation.navigate('HotelDetail', { hotel: item })}
          >
            <Text style={styles.bookBtnText}>View</Text>
            <ArrowRight size={14} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color="#111827" />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>Hotels</Text>
          <Text style={styles.headerSub}>Find your perfect stay</Text>
        </View>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setShowFilters(true)}>
          <SlidersHorizontal size={20} color="#0BA5E9" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Search size={18} color="#9CA3AF" />
        <TextInput
          placeholder="Search hotels or cities..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <X size={18} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>

      {/* City Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cityPillsRow}
        style={styles.cityPillsScroll}
      >
        {CITIES.map((city) => (
          <TouchableOpacity
            key={city}
            style={[styles.cityPill, selectedCity === city && styles.cityPillActive]}
            onPress={() => setSelectedCity(city)}
          >
            <Text style={[styles.cityPillText, selectedCity === city && styles.cityPillTextActive]}>
              {city}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results Count */}
      {!loading && (
        <Text style={styles.resultsText}>
          {filteredHotels.length} hotel{filteredHotels.length !== 1 ? 's' : ''} found
        </Text>
      )}

      {/* Hotel List */}
      {loading ? (
        <ActivityIndicator color="#0BA5E9" size="large" style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={filteredHotels}
          renderItem={renderHotelCard}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContent}
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Building2 size={48} color="#D1D5DB" />
              <Text style={styles.emptyTitle}>No hotels found</Text>
              <Text style={styles.emptySubtitle}>Try a different city or clear filters</Text>
            </View>
          }
        />
      )}

      {/* Filter Modal */}
      <Modal visible={showFilters} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Filters</Text>

            <Text style={styles.filterLabel}>Star Category</Text>
            <View style={styles.starFilterRow}>
              {STAR_FILTERS.map((sf) => (
                <TouchableOpacity
                  key={String(sf.value)}
                  style={[styles.starChip, selectedStar === sf.value && styles.starChipActive]}
                  onPress={() => setSelectedStar(sf.value)}
                >
                  <Text style={[styles.starChipText, selectedStar === sf.value && styles.starChipTextActive]}>
                    {sf.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.applyBtn}
              onPress={() => { setShowFilters(false); fetchHotels(); }}
            >
              <Text style={styles.applyBtnText}>Apply Filters</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.resetBtn}
              onPress={() => { setSelectedStar(null); setSelectedCity('All'); setShowFilters(false); }}
            >
              <Text style={styles.resetBtnText}>Reset All</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// ─── Hotel Detail Screen ────────────────────────────────────────────────────
export const HotelDetailScreen: React.FC<{ route: any }> = ({ route }) => {
  const navigation = useNavigation<any>();
  const { hotel } = route.params;
  const hotelData = {
    name: hotel.name || hotel.title || 'Luxury Hotel',
    location: hotel.location || 'Exotic Location',
    city: hotel.city || '',
    image: hotel.imageUrl || hotel.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    rating: hotel.rating || 4.5,
    reviewCount: hotel.reviewCount || 0,
    starCategory: hotel.starCategory || 5,
    description: hotel.description || 'A premium stay experience designed for comfort and luxury.',
    amenities: hotel.amenities || ['Free WiFi', 'Pool', 'Restaurant', 'Gym'],
    price: hotel.pricePerNight || hotel.price || 0,
    roomTypes: hotel.roomTypes || [
      { type: 'Deluxe Room', price: hotel.pricePerNight || hotel.price || 15000, maxGuests: 2 },
      { type: 'Premium Suite', price: (hotel.pricePerNight || hotel.price || 15000) * 1.5, maxGuests: 3 }
    ]
  };

  const [selectedRoom, setSelectedRoom] = useState<any>(hotelData.roomTypes?.[0] || null);
  const [nights, setNights] = useState(2);

  const total = selectedRoom ? selectedRoom.price * nights : 0;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroWrapper}>
          <Image source={{ uri: hotelData.image }} style={styles.heroImg} />
          <TouchableOpacity style={styles.heroBackBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={22} color="white" />
          </TouchableOpacity>
          <View style={styles.heroGradient}>
            <StarRow count={hotelData.starCategory} size={14} />
            <Text style={styles.heroTitle}>{hotelData.name}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <MapPin size={14} color="rgba(255,255,255,0.9)" />
              <Text style={styles.heroLocation}>{hotelData.location}{hotelData.city ? `, ${hotelData.city}` : ''}</Text>
            </View>
          </View>
        </View>

        <View style={styles.detailBody}>
          {/* Rating Row */}
          <View style={styles.ratingRow2}>
            <View style={styles.ratingPill}>
              <Star size={14} color="#F59E0B" fill="#F59E0B" />
              <Text style={styles.ratingBig}>{hotelData.rating}</Text>
            </View>
            <Text style={styles.reviewText}>{hotelData.reviewCount} reviews</Text>
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.description}>{hotelData.description}</Text>

          {/* Amenities */}
          <Text style={styles.sectionTitle}>Amenities</Text>
          <View style={styles.amenitiesGrid}>
            {hotelData.amenities.map((a: string) => (
              <View key={a} style={styles.amenityGridItem}>
                <View style={styles.amenityIconBox}>
                  {React.createElement(AMENITY_ICONS[a] || Check, { size: 18, color: '#0BA5E9' })}
                </View>
                <Text style={styles.amenityGridText}>{a}</Text>
              </View>
            ))}
          </View>

          {/* Room Selection */}
          {hotelData.roomTypes?.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Select Room Type</Text>
              {hotelData.roomTypes.map((room: any) => (
                <TouchableOpacity
                  key={room.type}
                  style={[styles.roomCard, selectedRoom?.type === room.type && styles.roomCardActive]}
                  onPress={() => setSelectedRoom(room)}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.roomType}>{room.type}</Text>
                    <Text style={styles.roomGuests}>Up to {room.maxGuests} guests</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.roomPrice}>₹{room.price.toLocaleString('en-IN')}</Text>
                    <Text style={styles.perNightSmall}>/ night</Text>
                  </View>
                  {selectedRoom?.type === room.type && (
                    <View style={styles.roomCheck}>
                      <Check size={14} color="white" />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </>
          )}

          {/* Nights Selector */}
          <Text style={styles.sectionTitle}>Number of Nights</Text>
          <View style={styles.nightsSelector}>
            <TouchableOpacity
              style={styles.nightsBtn}
              onPress={() => setNights(Math.max(1, nights - 1))}
            >
              <Text style={styles.nightsBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.nightsCount}>{nights}</Text>
            <TouchableOpacity
              style={styles.nightsBtn}
              onPress={() => setNights(nights + 1)}
            >
              <Text style={styles.nightsBtnText}>+</Text>
            </TouchableOpacity>
            <Text style={styles.nightsLabel}>nights</Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Footer */}
      <View style={styles.stickyFooter}>
        <View>
          <Text style={styles.totalLabel}>Total for {nights} night{nights > 1 ? 's' : ''}</Text>
          <Text style={styles.totalPrice}>₹{total.toLocaleString('en-IN')}</Text>
        </View>
        <TouchableOpacity
          style={styles.bookNowBtn}
          onPress={() =>
            alert(`Booking confirmed for ${hotel.name}!\n${nights} night(s) in ${selectedRoom?.type}\nTotal: ₹${total.toLocaleString('en-IN')}`)
          }
        >
          <Text style={styles.bookNowText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#111827' },
  headerSub: { fontSize: 13, color: '#6B7280' },
  filterBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 16, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 12 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: '#111827' },
  cityPillsScroll: { flexGrow: 0, flexShrink: 0 },
  cityPillsRow: { paddingHorizontal: 16, paddingBottom: 12, gap: 8, alignItems: 'center' },
  cityPill: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center' },
  cityPillActive: { backgroundColor: '#0BA5E9', borderColor: '#0BA5E9' },
  cityPillText: { fontSize: 13, fontWeight: '600', color: '#4B5563' },
  cityPillTextActive: { color: 'white' },
  resultsText: { paddingHorizontal: 20, marginBottom: 8, fontSize: 13, color: '#6B7280', fontWeight: '500' },
  listContent: { paddingHorizontal: 16, paddingBottom: 32 },
  card: { backgroundColor: '#fff', borderRadius: 20, marginBottom: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#F3F4F6', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8 },
  cardImgWrapper: { position: 'relative' },
  cardImg: { width: '100%', height: 180 },
  starBadge: { position: 'absolute', top: 12, left: 12, backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, flexDirection: 'row' },
  ratingBadge: { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4, flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontSize: 12, fontWeight: 'bold', color: '#111827', marginLeft: 3 },
  reviewCount: { fontSize: 10, color: '#6B7280', marginLeft: 2 },
  cardBody: { padding: 14 },
  hotelName: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  locationText: { fontSize: 13, color: '#6B7280', marginLeft: 4 },
  amenityRow: { flexDirection: 'row', gap: 6, marginBottom: 12 },
  amenityChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EFF6FF', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  amenityText: { fontSize: 11, color: '#0BA5E9', marginLeft: 4, fontWeight: '600' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  priceLabel: { fontSize: 11, color: '#9CA3AF' },
  price: { fontSize: 20, fontWeight: 'bold', color: '#0BA5E9' },
  perNight: { fontSize: 11, color: '#9CA3AF' },
  bookBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0BA5E9', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, gap: 4 },
  bookBtnText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 80 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: '#374151', marginTop: 16 },
  emptySubtitle: { fontSize: 14, color: '#9CA3AF', marginTop: 4 },
  // Filter Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: 'white', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 40 },
  modalHandle: { width: 40, height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827', marginBottom: 20 },
  filterLabel: { fontSize: 15, fontWeight: '600', color: '#374151', marginBottom: 12 },
  starFilterRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  starChip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 12, backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#E5E7EB' },
  starChipActive: { backgroundColor: '#0BA5E9', borderColor: '#0BA5E9' },
  starChipText: { fontSize: 13, fontWeight: '600', color: '#4B5563' },
  starChipTextActive: { color: 'white' },
  applyBtn: { backgroundColor: '#0BA5E9', paddingVertical: 16, borderRadius: 16, alignItems: 'center', marginBottom: 12 },
  applyBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  resetBtn: { paddingVertical: 12, alignItems: 'center' },
  resetBtnText: { color: '#6B7280', fontWeight: '600', fontSize: 15 },
  // Detail Screen
  heroWrapper: { position: 'relative' },
  heroImg: { width: '100%', height: 300 },
  heroBackBtn: { position: 'absolute', top: 48, left: 16, width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  heroGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.5)', padding: 20, paddingBottom: 24 },
  heroTitle: { fontSize: 24, fontWeight: 'bold', color: 'white', marginVertical: 4 },
  heroLocation: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginLeft: 4 },
  detailBody: { padding: 20 },
  ratingRow2: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  ratingPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF7ED', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, marginRight: 10 },
  ratingBig: { fontSize: 16, fontWeight: 'bold', color: '#111827', marginLeft: 4 },
  reviewText: { fontSize: 14, color: '#6B7280' },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#111827', marginBottom: 12, marginTop: 4 },
  description: { fontSize: 14, color: '#4B5563', lineHeight: 22, marginBottom: 20 },
  amenitiesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 20 },
  amenityGridItem: { alignItems: 'center', width: '22%' },
  amenityIconBox: { width: 44, height: 44, borderRadius: 14, backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  amenityGridText: { fontSize: 11, color: '#4B5563', textAlign: 'center' },
  roomCard: { borderWidth: 1.5, borderColor: '#E5E7EB', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 12, position: 'relative' },
  roomCardActive: { borderColor: '#0BA5E9', backgroundColor: '#EFF6FF' },
  roomType: { fontSize: 15, fontWeight: 'bold', color: '#111827' },
  roomGuests: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  roomPrice: { fontSize: 16, fontWeight: 'bold', color: '#0BA5E9' },
  perNightSmall: { fontSize: 11, color: '#9CA3AF' },
  roomCheck: { position: 'absolute', top: -6, right: -6, width: 22, height: 22, borderRadius: 11, backgroundColor: '#0BA5E9', alignItems: 'center', justifyContent: 'center' },
  nightsSelector: { flexDirection: 'row', alignItems: 'center', marginBottom: 100 },
  nightsBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
  nightsBtnText: { fontSize: 20, fontWeight: 'bold', color: '#0BA5E9' },
  nightsCount: { fontSize: 24, fontWeight: 'bold', color: '#111827', marginHorizontal: 20 },
  nightsLabel: { fontSize: 15, color: '#6B7280' },
  stickyFooter: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 28, borderTopWidth: 1, borderTopColor: '#F3F4F6', elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.08, shadowRadius: 12 },
  totalLabel: { fontSize: 12, color: '#6B7280' },
  totalPrice: { fontSize: 22, fontWeight: 'bold', color: '#0BA5E9' },
  bookNowBtn: { backgroundColor: '#0BA5E9', paddingHorizontal: 28, paddingVertical: 14, borderRadius: 16 },
  bookNowText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
