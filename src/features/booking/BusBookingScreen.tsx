import * as React from 'react';
import { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  TextInput, 
  SafeAreaView, 
  Modal, 
  FlatList, 
  Dimensions, 
  Image, 
  ActivityIndicator,
  Switch
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { 
  Navigation as NavigationIcon, 
  MapPin, 
  Calendar, 
  ChevronLeft, 
  ArrowUpDown, 
  User, 
  Wallet, 
  Briefcase, 
  Headphones, 
  Percent, 
  ChevronRight, 
  Search, 
  X, 
  Star, 
  Armchair, 
  Check, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const CITIES = [
  { id: '1', name: 'Bengaluru', state: 'Karnataka' },
  { id: '2', name: 'Chennai', state: 'Tamil Nadu' },
  { id: '3', name: 'Hyderabad', state: 'Telangana' },
  { id: '4', name: 'Mumbai', state: 'Maharashtra' },
  { id: '5', name: 'Pune', state: 'Maharashtra' },
  { id: '6', name: 'New Delhi', state: 'Delhi' },
  { id: '7', name: 'Kochi', state: 'Kerala' },
  { id: '8', name: 'Coimbatore', state: 'Tamil Nadu' },
  { id: '9', name: 'Goa', state: 'Goa' },
  { id: '10', name: 'Vijayawada', state: 'Andhra Pradesh' },
];

const OFFERS = [
  { id: 'o1', code: 'BUS500', title: 'Save up to ₹500', desc: 'Get 10% instant discount on your first booking', color: '#EFF6FF', borderColor: '#BFDBFE' },
  { id: 'o2', code: 'ABHINEW', title: 'Flat 15% Off', desc: 'Use AbhiCash + extra instant discount', color: '#ECFDF5', borderColor: '#A7F3D0' },
  { id: 'o3', code: 'SUPERBUS', title: '₹150 Cashback', desc: 'Assured cashback on bookings above ₹1000', color: '#FFF7ED', borderColor: '#FED7AA' }
];

const MOCK_BUSES = [
  {
    id: 'b1',
    travels: 'Intercity SmartBus',
    type: 'A/C Sleeper (2+1)',
    departure: '09:30 PM',
    arrival: '06:15 AM',
    duration: '8h 45m',
    rating: 4.8,
    reviews: 1240,
    price: 650,
    seatsLeft: 12,
    features: ['WiFi', 'Water', 'Charging Point']
  },
  {
    id: 'b2',
    travels: 'GreenLine Travels',
    type: 'Volvo Multi-Axle A/C Semi-Sleeper',
    departure: '10:00 PM',
    arrival: '06:45 AM',
    duration: '8h 45m',
    rating: 4.5,
    reviews: 843,
    price: 650,
    seatsLeft: 14,
    features: ['Blanket', 'Water', 'Charging Point']
  },
  {
    id: 'b3',
    travels: 'KPN Travels',
    type: 'Non-A/C Sleeper (2+1)',
    departure: '08:45 PM',
    arrival: '05:30 AM',
    duration: '8h 45m',
    rating: 4.2,
    reviews: 512,
    price: 600,
    seatsLeft: 15,
    features: ['Charging Point']
  },
  {
    id: 'b4',
    travels: 'VRL Travels',
    type: 'Volvo Multi-Axle A/C Sleeper (2+1)',
    departure: '06:30 AM',
    arrival: '03:15 PM',
    duration: '8h 45m',
    rating: 4.6,
    reviews: 1930,
    price: 650,
    seatsLeft: 9,
    features: ['WiFi', 'Blanket', 'Charging Point', 'Snacks']
  },
  {
    id: 'b5',
    travels: 'SRS Travels',
    type: 'A/C Seater (2+2)',
    departure: '08:15 AM',
    arrival: '05:00 PM',
    duration: '8h 45m',
    rating: 4.1,
    reviews: 2110,
    price: 550,
    seatsLeft: 22,
    features: ['Water', 'Charging Point']
  },
  {
    id: 'b6',
    travels: 'Orange Travels',
    type: 'Scania Multi-Axle Semi-Sleeper',
    departure: '01:45 PM',
    arrival: '10:30 PM',
    duration: '8h 45m',
    rating: 4.7,
    reviews: 1435,
    price: 700,
    seatsLeft: 16,
    features: ['WiFi', 'Water', 'Snacks']
  },
  {
    id: 'b7',
    travels: 'National Travels',
    type: 'Premium A/C Sleeper (2+1)',
    departure: '03:00 PM',
    arrival: '11:45 PM',
    duration: '8h 45m',
    rating: 4.4,
    reviews: 980,
    price: 650,
    seatsLeft: 10,
    features: ['Blanket', 'Charging Point']
  },
  {
    id: 'b8',
    travels: 'Morning Star Travels',
    type: 'Volvo A/C Sleeper (2+1)',
    departure: '07:30 PM',
    arrival: '04:15 AM',
    duration: '8h 45m',
    rating: 4.6,
    reviews: 730,
    price: 650,
    seatsLeft: 8,
    features: ['WiFi', 'Blanket', 'Water']
  },
  {
    id: 'b9',
    travels: 'Sharma Transports',
    type: 'Volvo Multi-Axle A/C Sleeper',
    departure: '11:30 PM',
    arrival: '08:15 AM',
    duration: '8h 45m',
    rating: 4.8,
    reviews: 1540,
    price: 700,
    seatsLeft: 11,
    features: ['WiFi', 'Water', 'Charging Point', 'Blanket']
  }
];

interface Seat {
  id: string;
  deck: 'lower' | 'upper';
  type: 'double_window' | 'double_aisle' | 'single';
  pairId?: string;
  price: number;
  status: 'available' | 'booked_male' | 'booked_female';
}

const INITIAL_SEATS: Seat[] = [
  // LOWER DECK (Lower Class - ₹650 / ₹600)
  // Row 1
  { id: 'L1', deck: 'lower', type: 'double_window', pairId: 'L2', price: 650, status: 'booked_female' },
  { id: 'L2', deck: 'lower', type: 'double_aisle', pairId: 'L1', price: 650, status: 'available' },
  { id: 'S1', deck: 'lower', type: 'single', price: 650, status: 'available' },
  
  // Row 2
  { id: 'L3', deck: 'lower', type: 'double_window', pairId: 'L4', price: 650, status: 'booked_male' },
  { id: 'L4', deck: 'lower', type: 'double_aisle', pairId: 'L3', price: 650, status: 'available' },
  { id: 'S2', deck: 'lower', type: 'single', price: 650, status: 'booked_female' },
  
  // Row 3
  { id: 'L5', deck: 'lower', type: 'double_window', pairId: 'L6', price: 650, status: 'available' },
  { id: 'L6', deck: 'lower', type: 'double_aisle', pairId: 'L5', price: 650, status: 'available' },
  { id: 'S3', deck: 'lower', type: 'single', price: 650, status: 'available' },

  // Row 4
  { id: 'L7', deck: 'lower', type: 'double_window', pairId: 'L8', price: 650, status: 'available' },
  { id: 'L8', deck: 'lower', type: 'double_aisle', pairId: 'L7', price: 650, status: 'available' },
  { id: 'S4', deck: 'lower', type: 'single', price: 650, status: 'available' },

  // UPPER DECK (Upper Class - ₹800 / ₹900)
  // Row 1
  { id: 'U1', deck: 'upper', type: 'double_window', pairId: 'U2', price: 800, status: 'available' },
  { id: 'U2', deck: 'upper', type: 'double_aisle', pairId: 'U1', price: 800, status: 'available' },
  { id: 'US1', deck: 'upper', type: 'single', price: 800, status: 'available' },

  // Row 2
  { id: 'U3', deck: 'upper', type: 'double_window', pairId: 'U4', price: 900, status: 'booked_female' },
  { id: 'U4', deck: 'upper', type: 'double_aisle', pairId: 'U3', price: 900, status: 'available' },
  { id: 'US2', deck: 'upper', type: 'single', price: 900, status: 'available' },

  // Row 3
  { id: 'U5', deck: 'upper', type: 'double_window', pairId: 'U6', price: 900, status: 'booked_male' },
  { id: 'U6', deck: 'upper', type: 'double_aisle', pairId: 'U5', price: 900, status: 'available' },
  { id: 'US3', deck: 'upper', type: 'single', price: 900, status: 'available' },

  // Row 4
  { id: 'U7', deck: 'upper', type: 'double_window', pairId: 'U8', price: 900, status: 'available' },
  { id: 'U8', deck: 'upper', type: 'double_aisle', pairId: 'U7', price: 900, status: 'available' },
  { id: 'US4', deck: 'upper', type: 'single', price: 900, status: 'booked_male' },
];

export const BusBookingScreen = () => {
  const navigation = useNavigation<any>();
  const [fromCity, setFromCity] = useState({ name: 'Bengaluru', state: 'Karnataka' });
  const [toCity, setToCity] = useState({ name: 'Chennai', state: 'Tamil Nadu' });
  
  // Modals & loading states
  const [isCityModalVisible, setIsCityModalVisible] = useState(false);
  const [selectingFor, setSelectingFor] = useState<'from' | 'to'>('from');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Selected Date state
  const [selectedDay, setSelectedDay] = useState(1); // 1 = Mon 01

  // Seat Selector States
  const [selectedBus, setSelectedBus] = useState<any>(null);
  const [isSeatSelectorVisible, setIsSeatSelectorVisible] = useState(false);
  const [activeDeck, setActiveDeck] = useState<'lower' | 'upper'>('lower');
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  
  // Rules Settings State
  const [passengerGender, setPassengerGender] = useState<'male' | 'female'>('male');
  const [familyBooking, setFamilyBooking] = useState(false);

  // Rules Alert State
  const [ruleAlertMessage, setRuleAlertMessage] = useState<string | null>(null);

  // Checkout Sheet States
  const [isCheckoutVisible, setIsCheckoutVisible] = useState(false);
  const [bookingStep, setBookingStep] = useState<'details' | 'processing' | 'success'>('details');

  const handleSwap = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const handleCitySelect = (city: typeof CITIES[0]) => {
    if (selectingFor === 'from') {
      setFromCity(city);
    } else {
      setToCity(city);
    }
    setIsCityModalVisible(false);
    setSearchQuery('');
  };

  const filteredCities = CITIES.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setShowResults(true);
    }, 1500);
  };

  const handleOpenSeatSelector = (bus: any) => {
    setSelectedBus(bus);
    setSelectedSeats([]);
    setFamilyBooking(false);
    setPassengerGender('male');
    setActiveDeck('lower');
    setIsSeatSelectorVisible(true);
  };

  const handleSeatPress = (seat: Seat) => {
    if (seat.status !== 'available') return;

    const isAlreadySelected = selectedSeats.includes(seat.id);
    if (isAlreadySelected) {
      setSelectedSeats(selectedSeats.filter(id => id !== seat.id));
      return;
    }

    // Gender Rule Verification: Check adjacent seat in the pair
    if (seat.pairId && !familyBooking) {
      const adjacentSeat = INITIAL_SEATS.find(s => s.id === seat.pairId);
      if (adjacentSeat) {
        if (adjacentSeat.status === 'booked_female' && passengerGender === 'male') {
          setRuleAlertMessage(
            `This seat is adjacent to a Female passenger. You can only book this seat for a Female, or toggle "Family Booking" if you are traveling together.`
          );
          return;
        }
        if (adjacentSeat.status === 'booked_male' && passengerGender === 'female') {
          setRuleAlertMessage(
            `This seat is adjacent to a Male passenger. You can only book this seat for a Male, or toggle "Family Booking" if you are traveling together.`
          );
          return;
        }
      }
    }

    setSelectedSeats([...selectedSeats, seat.id]);
  };

  const calculateTotalAmount = () => {
    return selectedSeats.reduce((sum, seatId) => {
      const seat = INITIAL_SEATS.find(s => s.id === seatId);
      return sum + (seat ? seat.price : 0);
    }, 0);
  };

  const handleProceedToCheckout = () => {
    setIsSeatSelectorVisible(false);
    setBookingStep('details');
    setIsCheckoutVisible(true);
  };

  const executeBooking = () => {
    setBookingStep('processing');
    setTimeout(() => {
      setBookingStep('success');
    }, 2000);
  };

  // Static list of dates representing JUN 2026
  const dateList = [
    { key: 31, label: '31', dayName: 'Sun', badge: 'Today' },
    { key: 1, label: '01', dayName: 'Mon' },
    { key: 2, label: '02', dayName: 'Tue' },
    { key: 3, label: '03', dayName: 'Wed' },
    { key: 4, label: '04', dayName: 'Thu' }
  ];

  const lowerDeckSeats = INITIAL_SEATS.filter(s => s.deck === 'lower');
  const upperDeckSeats = INITIAL_SEATS.filter(s => s.deck === 'upper');

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bus Booking</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Top Promo Banner */}
        <View style={styles.promoHeader}>
          <View style={styles.percentBadge}>
            <Percent size={14} color="#006FF2" strokeWidth={3} />
          </View>
          <Text style={styles.promoHeaderText}>Save upto ₹500* on Bus Bookings</Text>
        </View>

        {/* Main Search Card */}
        <View style={styles.searchCard}>
          {/* Leaving From Input */}
          <TouchableOpacity 
            style={styles.inputField} 
            activeOpacity={0.8}
            onPress={() => { setSelectingFor('from'); setIsCityModalVisible(true); }}
          >
            <View style={styles.inputIconCircle}>
              <NavigationIcon size={20} color="#006FF2" fill="#006FF2" style={{ transform: [{ rotate: '45deg' }] }} />
            </View>
            <View style={styles.inputTexts}>
              <Text style={styles.inputPlaceholder}>Leaving From</Text>
              <Text style={styles.inputValue}>{fromCity.name}</Text>
            </View>
          </TouchableOpacity>

          {/* Floating Swap Button */}
          <View style={styles.swapBtnWrapper}>
            <TouchableOpacity style={styles.swapBtn} activeOpacity={0.9} onPress={handleSwap}>
              <ArrowUpDown size={18} color="#006FF2" strokeWidth={2.5} />
            </TouchableOpacity>
          </View>

          <View style={styles.fieldDivider} />

          {/* Going To Input */}
          <TouchableOpacity 
            style={styles.inputField} 
            activeOpacity={0.8}
            onPress={() => { setSelectingFor('to'); setIsCityModalVisible(true); }}
          >
            <View style={styles.inputIconCircle}>
              <MapPin size={20} color="#64748B" fill="#94A3B8" />
            </View>
            <View style={styles.inputTexts}>
              <Text style={styles.inputPlaceholder}>Going To</Text>
              <Text style={styles.inputValue}>{toCity.name}</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.fieldDivider} />

          {/* Journey Date Picker Section */}
          <View style={styles.datePickerContainer}>
            <Text style={styles.dateLabel}>Journey Date</Text>
            <View style={styles.dateRow}>
              {/* Left Calendar trigger */}
              <TouchableOpacity style={styles.calendarTrigger}>
                <Calendar size={20} color="#1E293B" />
                <Text style={styles.calendarMonthText}>JUN{'\n'}2026</Text>
              </TouchableOpacity>

              <View style={styles.verticalDivider} />

              {/* Horizontal dates scroll view */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.datesList}>
                {dateList.map((date) => {
                  const isSelected = selectedDay === date.key;
                  return (
                    <TouchableOpacity
                      key={date.key}
                      style={[styles.dateCard, isSelected ? styles.dateCardActive : null]}
                      onPress={() => setSelectedDay(date.key)}
                      activeOpacity={0.8}
                    >
                      <Text style={[styles.dateDayName, isSelected ? styles.dateDayNameActive : null]}>
                        {date.badge ? date.badge : date.dayName}
                      </Text>
                      <Text style={[styles.dateLabelNum, isSelected ? styles.dateLabelNumActive : null]}>
                        {date.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          </View>

          {/* Search Button */}
          <TouchableOpacity 
            style={styles.searchBtn} 
            onPress={handleSearch}
            activeOpacity={0.9}
            disabled={isSearching}
          >
            {isSearching ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <Text style={styles.searchBtnText}>Search Buses</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Quick Action Category Grid */}
        <View style={styles.featuresRow}>
          <TouchableOpacity style={styles.featureItem} activeOpacity={0.7}>
            <View style={[styles.featureIconBg, { backgroundColor: '#F0F9FF' }]}>
              <Briefcase size={22} color="#0284C7" />
            </View>
            <Text style={styles.featureText}>Bookings</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.featureItem} activeOpacity={0.7}>
            <View style={[styles.featureIconBg, { backgroundColor: '#FEF2F2' }]}>
              <Wallet size={22} color="#DC2626" />
            </View>
            <Text style={styles.featureText}>AbhiCash</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.featureItem} activeOpacity={0.7}>
            <View style={[styles.featureIconBg, { backgroundColor: '#F0FDF4' }]}>
              <Headphones size={22} color="#16A34A" />
            </View>
            <Text style={styles.featureText}>Help</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.featureItem} activeOpacity={0.7}>
            <View style={[styles.featureIconBg, { backgroundColor: '#FAF5FF' }]}>
              <User size={22} color="#9333EA" />
            </View>
            <Text style={styles.featureText}>Account</Text>
          </TouchableOpacity>
        </View>

        {/* Promotion Login Offer Banner */}
        <View style={styles.loginBanner}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&auto=format&fit=crop' }} 
            style={styles.loginBannerImage} 
          />
          <View style={styles.loginBannerContent}>
            <Text style={styles.loginBannerTitle}>Login & Get up to ₹500* off</Text>
            <Text style={styles.loginBannerSub}>on your Bus Booking !</Text>
            <TouchableOpacity style={styles.loginBtn} activeOpacity={0.8}>
              <Text style={styles.loginBtnText}>Login Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Discount Offers Section */}
        <View style={styles.offersSection}>
          <View style={styles.offersHeader}>
            <Text style={styles.offersTitle}>Bus Booking Discount Offers</Text>
            <TouchableOpacity style={styles.viewAllBtn}>
              <Text style={styles.viewAllText}>View All</Text>
              <ChevronRight size={16} color="#006FF2" />
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.offersScroll}>
            {OFFERS.map((offer) => (
              <View 
                key={offer.id} 
                style={[styles.offerCard, { backgroundColor: offer.color, borderColor: offer.borderColor } as any]}
              >
                <View style={styles.offerBadge}>
                  <Text style={styles.offerBadgeText}>{offer.code}</Text>
                </View>
                <Text style={styles.offerTitle}>{offer.title}</Text>
                <Text style={styles.offerDesc}>{offer.desc}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Search Results rendering */}
        {showResults && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsHeaderTitle}>Available Buses</Text>
            {MOCK_BUSES.map((bus) => (
              <TouchableOpacity 
                key={bus.id} 
                style={styles.busCard} 
                activeOpacity={0.9}
                onPress={() => handleOpenSeatSelector(bus)}
              >
                <View style={styles.busTopRow}>
                  <View>
                    <Text style={styles.travelsName}>{bus.travels}</Text>
                    <Text style={styles.busType}>{bus.type}</Text>
                  </View>
                  <View style={styles.ratingBadge}>
                    <Star size={12} color="white" fill="white" />
                    <Text style={styles.ratingText}>{bus.rating}</Text>
                  </View>
                </View>

                <View style={styles.busTimeRow}>
                  <View>
                    <Text style={styles.busTimeText}>{bus.departure}</Text>
                    <Text style={styles.cityText}>{fromCity.name}</Text>
                  </View>
                  <View style={styles.busDurationWrapper}>
                    <Text style={styles.durationText}>{bus.duration}</Text>
                    <View style={styles.arrowLine} />
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.busTimeText}>{bus.arrival}</Text>
                    <Text style={styles.cityText}>{toCity.name}</Text>
                  </View>
                </View>

                <View style={styles.busFooterRow}>
                  <View style={styles.seatsLeftBadge}>
                    <Armchair size={12} color="#006FF2" />
                    <Text style={[styles.seatsLeftText, { color: '#006FF2' }]}>Tap to Select Seats</Text>
                  </View>
                  <View style={styles.priceContainer}>
                    <Text style={styles.priceLabel}>Starting from</Text>
                    <Text style={styles.priceValue}>₹{bus.price}</Text>
                  </View>
                </View>

                <View style={styles.featuresBadgeContainer}>
                  {bus.features.map((f, i) => (
                    <Text key={i} style={styles.featureBadgeText}>{f}</Text>
                  ))}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={{ height: 60 }} />
      </ScrollView>

      {/* City Station Search Modal */}
      <Modal visible={isCityModalVisible} animationType="slide">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setIsCityModalVisible(false)} style={styles.modalCloseBtn}>
              <X size={24} color="#1E293B" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>
              {selectingFor === 'from' ? 'Select Departure City' : 'Select Destination City'}
            </Text>
          </View>
          
          <View style={styles.searchBarWrapper}>
            <Search size={20} color="#94A3B8" style={{ marginRight: 8 }} />
            <TextInput 
              style={styles.modalSearchInput}
              placeholder="Search city..."
              placeholderTextColor="#94A3B8"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
          </View>

          <FlatList 
            data={filteredCities}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <TouchableOpacity 
                style={styles.cityRowItem} 
                onPress={() => handleCitySelect(item)}
              >
                <MapPin size={18} color="#64748B" style={{ marginRight: 16 }} />
                <View>
                  <Text style={styles.cityRowName}>{item.name}</Text>
                  <Text style={styles.cityRowState}>{item.state}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </SafeAreaView>
      </Modal>

      {/* Seat Layout Selector Modal */}
      <Modal visible={isSeatSelectorVisible} animationType="slide">
        <SafeAreaView style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setIsSeatSelectorVisible(false)} style={styles.modalCloseBtn}>
              <ChevronLeft size={24} color="#1E293B" />
            </TouchableOpacity>
            <View style={{ marginLeft: 16 }}>
              <Text style={styles.modalTitleText}>Select Seats</Text>
              <Text style={styles.modalSubtitleText}>{selectedBus?.travels} • {fromCity.name} → {toCity.name}</Text>
            </View>
          </View>

          <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
            {/* Rules Toggles Container */}
            <View style={styles.rulesConfigCard}>
              <Text style={styles.configHeader}>Booking Information & Rules</Text>
              
              {/* Gender selector */}
              <View style={styles.genderSelectRow}>
                <Text style={styles.configLabel}>Your Gender:</Text>
                <View style={styles.genderOptions}>
                  <TouchableOpacity 
                    style={[styles.genderBtn, passengerGender === 'male' && styles.genderBtnActive]}
                    onPress={() => {
                      setPassengerGender('male');
                      setSelectedSeats([]); // clear selections to avoid violating rules
                    }}
                  >
                    <Text style={[styles.genderBtnText, passengerGender === 'male' && styles.genderBtnTextActive]}>Male</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.genderBtn, passengerGender === 'female' && styles.genderBtnActiveFemale]}
                    onPress={() => {
                      setPassengerGender('female');
                      setSelectedSeats([]); // clear selections to avoid violating rules
                    }}
                  >
                    <Text style={[styles.genderBtnText, passengerGender === 'female' && styles.genderBtnTextActive]}>Female</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Family booking toggle */}
              <View style={styles.familyBookingRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.configLabel}>Family/Co-travelers Booking</Text>
                  <Text style={styles.configSubLabel}>Allows mixed-gender adjacent seating together.</Text>
                </View>
                <Switch 
                  value={familyBooking} 
                  onValueChange={(val) => {
                    setFamilyBooking(val);
                    setSelectedSeats([]); // clear on toggle change to keep state consistent
                  }} 
                  trackColor={{ false: '#CBD5E1', true: '#BFDBFE' }}
                  thumbColor={familyBooking ? '#006FF2' : '#94A3B8'}
                />
              </View>
            </View>

            {/* Deck Selector Tabs */}
            <View style={styles.deckTabContainer}>
              <TouchableOpacity 
                style={[styles.deckTab, activeDeck === 'lower' && styles.deckTabActive]}
                onPress={() => setActiveDeck('lower')}
              >
                <Text style={[styles.deckTabText, activeDeck === 'lower' && styles.deckTabTextActive]}>
                  Lower Deck (Lower Class - ₹650)
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.deckTab, activeDeck === 'upper' && styles.deckTabActive]}
                onPress={() => setActiveDeck('upper')}
              >
                <Text style={[styles.deckTabText, activeDeck === 'upper' && styles.deckTabTextActive]}>
                  Upper Deck (Upper Class - ₹800/₹900)
                </Text>
              </TouchableOpacity>
            </View>

            {/* Visual seat layout grid */}
            <View style={styles.busLayoutBox}>
              <View style={styles.busFrontIndicator}>
                <Text style={styles.frontText}>FRONT OF BUS (DRIVER)</Text>
              </View>

              <View style={styles.seatsContainer}>
                {/* Loop through rows of deck */}
                {(activeDeck === 'lower' ? lowerDeckSeats : upperDeckSeats).reduce((acc: any[], cur, index, array) => {
                  // Group into rows of 3 seats (2 left + 1 right)
                  if (cur.type === 'double_window') {
                    const row: any = { window: cur, aisle: null, single: null };
                    // Find aisle sibling (pairId matches window id)
                    row.aisle = array.find(s => s.id === cur.pairId) || null;
                    // Find corresponding single seat in this row index range
                    const rowIndex = Math.floor(index / 3);
                    const singleSeats = array.filter(s => s.type === 'single');
                    row.single = singleSeats[rowIndex] || null;
                    acc.push(row);
                  }
                  return acc;
                }, []).map((row, idx) => (
                  <View key={idx} style={styles.seatRow}>
                    {/* Double Left Pair */}
                    <View style={styles.doubleSeatPair}>
                      {/* Window Left */}
                      {row.window && (
                        <TouchableOpacity
                          style={[
                            styles.seatberth,
                            row.window.status === 'booked_male' && styles.seatBookedMale,
                            row.window.status === 'booked_female' && styles.seatBookedFemale,
                            selectedSeats.includes(row.window.id) && styles.seatSelected,
                          ]}
                          onPress={() => handleSeatPress(row.window)}
                          activeOpacity={0.8}
                          disabled={row.window.status !== 'available'}
                        >
                          <Text style={[
                            styles.seatText,
                            row.window.status === 'booked_male' && styles.textBookedMale,
                            row.window.status === 'booked_female' && styles.textBookedFemale,
                            selectedSeats.includes(row.window.id) && styles.textSelected,
                          ]}>{row.window.id}</Text>
                          <Text style={styles.seatPriceMini}>₹{row.window.price}</Text>
                        </TouchableOpacity>
                      )}

                      {/* Aisle Left */}
                      {row.aisle && (
                        <TouchableOpacity
                          style={[
                            styles.seatberth,
                            row.aisle.status === 'booked_male' && styles.seatBookedMale,
                            row.aisle.status === 'booked_female' && styles.seatBookedFemale,
                            selectedSeats.includes(row.aisle.id) && styles.seatSelected,
                          ]}
                          onPress={() => handleSeatPress(row.aisle)}
                          activeOpacity={0.8}
                          disabled={row.aisle.status !== 'available'}
                        >
                          <Text style={[
                            styles.seatText,
                            row.aisle.status === 'booked_male' && styles.textBookedMale,
                            row.aisle.status === 'booked_female' && styles.textBookedFemale,
                            selectedSeats.includes(row.aisle.id) && styles.textSelected,
                          ]}>{row.aisle.id}</Text>
                          <Text style={styles.seatPriceMini}>₹{row.aisle.price}</Text>
                        </TouchableOpacity>
                      )}
                    </View>

                    {/* Aisle Path Spacer */}
                    <View style={styles.aisleSpace} />

                    {/* Single Right seat */}
                    <View style={styles.singleSeatCol}>
                      {row.single && (
                        <TouchableOpacity
                          style={[
                            styles.seatberth,
                            row.single.status === 'booked_male' && styles.seatBookedMale,
                            row.single.status === 'booked_female' && styles.seatBookedFemale,
                            selectedSeats.includes(row.single.id) && styles.seatSelected,
                          ]}
                          onPress={() => handleSeatPress(row.single)}
                          activeOpacity={0.8}
                          disabled={row.single.status !== 'available'}
                        >
                          <Text style={[
                            styles.seatText,
                            row.single.status === 'booked_male' && styles.textBookedMale,
                            row.single.status === 'booked_female' && styles.textBookedFemale,
                            selectedSeats.includes(row.single.id) && styles.textSelected,
                          ]}>{row.single.id}</Text>
                          <Text style={styles.seatPriceMini}>₹{row.single.price}</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            </View>

            {/* Legend */}
            <View style={styles.legendContainer}>
              <View style={styles.legendItem}>
                <View style={styles.legendColorBox} />
                <Text style={styles.legendText}>Available</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColorBox, { backgroundColor: '#006FF2' }]} />
                <Text style={styles.legendText}>Selected</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColorBox, { backgroundColor: '#EFF6FF', borderColor: '#93C5FD' }]} />
                <Text style={styles.legendText}>Booked (M)</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColorBox, { backgroundColor: '#FFF1F2', borderColor: '#FDA4AF' }]} />
                <Text style={styles.legendText}>Booked (F)</Text>
              </View>
            </View>

            <View style={{ height: 40 }} />
          </ScrollView>

          {/* Seat Selector Bottom checkout actions */}
          <View style={styles.selectorBottomBar}>
            <View style={{ flex: 1 }}>
              <Text style={styles.selectedSeatsText}>
                Seats: {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
              </Text>
              <Text style={styles.selectedTotalPrice}>
                Total: ₹{calculateTotalAmount().toLocaleString('en-IN')}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.checkoutBtnNext, selectedSeats.length === 0 && styles.checkoutBtnDisabled]}
              disabled={selectedSeats.length === 0}
              onPress={handleProceedToCheckout}
            >
              <Text style={styles.checkoutBtnNextText}>Proceed</Text>
              <ChevronRight size={18} color="white" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>

      {/* Rules Alert Modal */}
      <Modal visible={ruleAlertMessage !== null} transparent animationType="fade">
        <View style={styles.rulesAlertOverlay}>
          <View style={styles.rulesAlertCard}>
            <AlertCircle size={40} color="#DC2626" style={{ marginBottom: 12 }} />
            <Text style={styles.alertTitle}>Co-passenger Rule Warning</Text>
            <Text style={styles.alertMessage}>{ruleAlertMessage}</Text>
            <TouchableOpacity 
              style={styles.alertDismissBtn}
              onPress={() => setRuleAlertMessage(null)}
            >
              <Text style={styles.alertDismissText}>Got it</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Ticket Checkout / Final Summary Modal */}
      <Modal visible={isCheckoutVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.checkoutSheet}>
            {bookingStep === 'details' && (
              <View>
                <View style={styles.checkoutHeader}>
                  <Text style={styles.checkoutSheetTitle}>Confirm Booking</Text>
                  <TouchableOpacity onPress={() => setIsCheckoutVisible(false)}>
                    <X size={24} color="#64748B" />
                  </TouchableOpacity>
                </View>

                <View style={styles.checkoutDetailCard}>
                  <Text style={styles.checkoutTravels}>{selectedBus?.travels}</Text>
                  <Text style={styles.checkoutBusType}>{selectedBus?.type}</Text>
                  <View style={styles.checkoutDivider} />
                  <View style={styles.checkoutRow}>
                    <Text style={styles.checkoutLabel}>From - To</Text>
                    <Text style={styles.checkoutValue}>{fromCity.name} → {toCity.name}</Text>
                  </View>
                  <View style={styles.checkoutRow}>
                    <Text style={styles.checkoutLabel}>Journey Date</Text>
                    <Text style={styles.checkoutValue}>
                      {selectedDay === 31 ? '31 Sun' : `0${selectedDay} ${selectedDay === 1 ? 'Mon' : selectedDay === 2 ? 'Tue' : selectedDay === 3 ? 'Wed' : 'Thu'}`} JUN 2026
                    </Text>
                  </View>
                  <View style={styles.checkoutRow}>
                    <Text style={styles.checkoutLabel}>Departure Time</Text>
                    <Text style={styles.checkoutValue}>{selectedBus?.departure}</Text>
                  </View>
                  <View style={styles.checkoutDivider} />
                  <View style={styles.checkoutRow}>
                    <Text style={styles.checkoutLabel}>Selected Seats</Text>
                    <Text style={styles.checkoutValue}>{selectedSeats.join(', ')}</Text>
                  </View>
                  <View style={styles.checkoutRow}>
                    <Text style={styles.checkoutLabel}>Booking Type</Text>
                    <Text style={styles.checkoutValue}>{familyBooking ? 'Family Booking 👨‍👩‍👧‍👦' : 'Individual Booking'}</Text>
                  </View>
                  <View style={styles.checkoutDivider} />
                  <View style={styles.checkoutRow}>
                    <Text style={styles.checkoutTotalLabel}>Total Amount</Text>
                    <Text style={styles.checkoutTotalValue}>₹{calculateTotalAmount().toLocaleString('en-IN')}</Text>
                  </View>
                </View>

                <TouchableOpacity 
                  style={styles.checkoutBtn} 
                  activeOpacity={0.9}
                  onPress={executeBooking}
                >
                  <ShieldCheck size={20} color="white" />
                  <Text style={styles.checkoutBtnText}>Secure Payment & Book</Text>
                </TouchableOpacity>
              </View>
            )}

            {bookingStep === 'processing' && (
              <View style={styles.modalFeedbackContainer}>
                <ActivityIndicator size="large" color="#006FF2" />
                <Text style={styles.feedbackTitle}>Processing payment...</Text>
                <Text style={styles.feedbackSubtitle}>Confirming your seats with the operator</Text>
              </View>
            )}

            {bookingStep === 'success' && (
              <View style={styles.modalFeedbackContainer}>
                <View style={styles.successIconCircle}>
                  <Check size={36} color="white" strokeWidth={3} />
                </View>
                <Text style={styles.feedbackTitle}>Booking Confirmed!</Text>
                <Text style={styles.feedbackSubtitle}>Your e-ticket has been sent via SMS/Email.</Text>
                
                <TouchableOpacity 
                  style={styles.doneBtn}
                  onPress={() => {
                    setIsCheckoutVisible(false);
                    navigation.navigate('Main');
                  }}
                >
                  <Text style={styles.doneBtnText}>Go to Home</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  promoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginVertical: 10,
    marginHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  percentBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  promoHeaderText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  searchCard: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 6,
    position: 'relative',
    marginBottom: 20,
  },
  inputField: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  inputIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  inputTexts: {
    flex: 1,
  },
  inputPlaceholder: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: 4,
  },
  inputValue: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  swapBtnWrapper: {
    position: 'absolute',
    right: 24,
    top: 58,
    zIndex: 99,
  },
  swapBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 4,
  },
  fieldDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginLeft: 66,
  },
  datePickerContainer: {
    marginTop: 14,
    paddingHorizontal: 8,
  },
  dateLabel: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: 10,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 12,
  },
  calendarMonthText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0F172A',
    marginLeft: 6,
    lineHeight: 12,
  },
  verticalDivider: {
    width: 1,
    height: 36,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 12,
  },
  datesList: {
    paddingRight: 10,
  },
  dateCard: {
    width: 52,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  dateCardActive: {
    backgroundColor: '#006FF2',
    borderColor: '#006FF2',
  },
  dateDayName: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 4,
  },
  dateDayNameActive: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '700',
  },
  dateLabelNum: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  dateLabelNumActive: {
    color: 'white',
  },
  searchBtn: {
    backgroundColor: '#006FF2',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    shadowColor: '#006FF2',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  searchBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '800',
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  featureItem: {
    flex: 1,
    backgroundColor: 'white',
    marginHorizontal: 4,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 2,
  },
  featureIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B',
  },
  loginBanner: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    marginBottom: 24,
  },
  loginBannerImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginRight: 16,
    borderWidth: 2,
    borderColor: 'white',
  },
  loginBannerContent: {
    flex: 1,
  },
  loginBannerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E293B',
  },
  loginBannerSub: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
    marginBottom: 10,
  },
  loginBtn: {
    backgroundColor: '#006FF2',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  loginBtnText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  offersSection: {
    marginBottom: 24,
  },
  offersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  offersTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 12,
    color: '#006FF2',
    fontWeight: '700',
    marginRight: 2,
  },
  offersScroll: {
    paddingLeft: 20,
    paddingRight: 10,
  },
  offerCard: {
    width: 240,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginRight: 12,
  },
  offerBadge: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  offerBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0F172A',
  },
  offerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  offerDesc: {
    fontSize: 11,
    color: '#64748B',
    lineHeight: 14,
  },
  resultsContainer: {
    paddingHorizontal: 16,
    marginTop: 8,
  },
  resultsHeaderTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 16,
  },
  busCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginBottom: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 2,
  },
  busTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  travelsName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  busType: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 4,
  },
  busTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 12,
  },
  busTimeText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  cityText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  busDurationWrapper: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 12,
  },
  durationText: {
    fontSize: 11,
    color: '#94A3B8',
    marginBottom: 2,
  },
  arrowLine: {
    height: 1,
    backgroundColor: '#CBD5E1',
    width: '80%',
  },
  busFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 12,
    marginBottom: 10,
  },
  seatsLeftBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seatsLeftText: {
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 6,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceLabel: {
    fontSize: 10,
    color: '#64748B',
  },
  priceValue: {
    fontSize: 17,
    fontWeight: '800',
    color: '#006FF2',
  },
  featuresBadgeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  featureBadgeText: {
    fontSize: 10,
    color: '#475569',
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    fontWeight: '600',
  },

  // Modal styling
  modalContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalCloseBtn: {
    padding: 4,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginLeft: 16,
  },
  modalTitleText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  modalSubtitleText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  searchBarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  modalSearchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0F172A',
  },
  cityRowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  cityRowName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  cityRowState: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },

  // Seat layout selectors styles
  rulesConfigCard: {
    backgroundColor: '#F8FAFC',
    margin: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  configHeader: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingBottom: 8,
  },
  genderSelectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  configLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
  configSubLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  genderOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  genderBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
  },
  genderBtnActive: {
    backgroundColor: '#DBEAFE',
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  genderBtnActiveFemale: {
    backgroundColor: '#FFE4E6',
    borderWidth: 1,
    borderColor: '#F43F5E',
  },
  genderBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  genderBtnTextActive: {
    color: '#1E293B',
  },
  familyBookingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deckTabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  deckTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  deckTabActive: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  deckTabText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  deckTabTextActive: {
    color: '#006FF2',
    fontWeight: '800',
  },
  busLayoutBox: {
    backgroundColor: 'white',
    marginHorizontal: 40,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    padding: 16,
    alignItems: 'center',
  },
  busFrontIndicator: {
    backgroundColor: '#E2E8F0',
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
  },
  frontText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 1.5,
  },
  seatsContainer: {
    width: '100%',
  },
  seatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
    width: '100%',
  },
  doubleSeatPair: {
    flexDirection: 'row',
    gap: 8,
    flex: 2,
  },
  aisleSpace: {
    flex: 1,
  },
  singleSeatCol: {
    flex: 1,
    alignItems: 'flex-end',
  },
  seatberth: {
    width: 48,
    height: 48,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  seatSelected: {
    backgroundColor: '#006FF2',
    borderColor: '#006FF2',
  },
  seatBookedMale: {
    backgroundColor: '#EFF6FF',
    borderColor: '#93C5FD',
  },
  seatBookedFemale: {
    backgroundColor: '#FFF1F2',
    borderColor: '#FDA4AF',
  },
  seatText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  seatPriceMini: {
    fontSize: 8,
    color: '#94A3B8',
    fontWeight: '600',
    marginTop: 2,
  },
  textSelected: {
    color: 'white',
  },
  textBookedMale: {
    color: '#2563EB',
  },
  textBookedFemale: {
    color: '#E11D48',
  },
  legendContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginTop: 20,
    paddingHorizontal: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendColorBox: {
    width: 14,
    height: 14,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
  },
  legendText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  selectorBottomBar: {
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedSeatsText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  selectedTotalPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 4,
  },
  checkoutBtnNext: {
    backgroundColor: '#006FF2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 4,
  },
  checkoutBtnDisabled: {
    backgroundColor: '#94A3B8',
  },
  checkoutBtnNextText: {
    color: 'white',
    fontWeight: '800',
    fontSize: 14,
  },

  // Co-passenger warning modal styles
  rulesAlertOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  rulesAlertCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  alertMessage: {
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
  },
  alertDismissBtn: {
    backgroundColor: '#006FF2',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  alertDismissText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
  },

  // Checkout style
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  checkoutSheet: {
    backgroundColor: 'white',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  checkoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkoutSheetTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  checkoutDetailCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  checkoutTravels: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  checkoutBusType: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 12,
  },
  checkoutDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },
  checkoutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  checkoutLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  checkoutValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  checkoutTotalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  checkoutTotalValue: {
    fontSize: 20,
    fontWeight: '900',
    color: '#006FF2',
  },
  checkoutBtn: {
    backgroundColor: '#006FF2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    shadowColor: '#006FF2',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  checkoutBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '800',
  },
  modalFeedbackContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  feedbackTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 16,
  },
  feedbackSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 20,
  },
  successIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  doneBtn: {
    backgroundColor: '#0F172A',
    width: '100%',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 28,
  },
  doneBtnText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
  },
});
