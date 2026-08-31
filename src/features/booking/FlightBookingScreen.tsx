import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions, ActivityIndicator, Modal, Pressable, TextInput, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Plane, ArrowLeftRight, ChevronLeft, Plus, Minus, X, 
  Clock, Star as StarIcon, MapPin, Calendar, CheckCircle, 
  ShieldCheck, ArrowRight, Check, CreditCard 
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const POPULAR_CITIES = [
  { code: 'BOM', city: 'Mumbai', country: 'India', airport: 'Chhatrapati Shivaji International Airport', dist: 100 },
  { code: 'DEL', city: 'New Delhi', country: 'India', airport: 'Indira Gandhi International Airport', dist: 200 },
  { code: 'BLR', city: 'Bengaluru', country: 'India', airport: 'Bengaluru International Airport', dist: 150 },
  { code: 'BKK', city: 'Bangkok', country: 'Thailand', airport: 'Suvarnabhumi Airport', dist: 500 },
  { code: 'DXB', city: 'Dubai', country: 'UAE', airport: 'Dubai International Airport', dist: 450 },
  { code: 'LHR', city: 'London', country: 'UK', airport: 'Heathrow Airport', dist: 1200 },
  { code: 'JFK', city: 'New York', country: 'USA', airport: 'John F. Kennedy International Airport', dist: 2000 },
  { code: 'SIN', city: 'Singapore', country: 'Singapore', airport: 'Changi Airport', dist: 600 },
  { code: 'GOI', city: 'Goa', country: 'India', airport: 'Dabolim International Airport', dist: 80 },
];

const MOCK_DATES = [
  '14 May, 2026', '15 May, 2026', '16 May, 2026', '17 May, 2026',
  '18 May, 2026', '19 May, 2026', '20 May, 2026', '21 May, 2026',
  '22 May, 2026', '23 May, 2026', '24 May, 2026', '25 May, 2026'
];

type TripType = 'oneway' | 'roundtrip' | 'multicity';

export const FlightBookingScreen = () => {
  const navigation = useNavigation<any>();
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [tripType, setTripType] = useState<TripType>('oneway');
  
  // Search State
  const [from, setFrom] = useState(POPULAR_CITIES[1]); // Delhi
  const [to, setTo] = useState(POPULAR_CITIES[0]); // Mumbai
  const [departureDate, setDepartureDate] = useState(MOCK_DATES[1]);
  const [returnDate, setReturnDate] = useState(MOCK_DATES[5]);

  // Multi-city legs
  const [multiCityLegs, setMultiCityLegs] = useState([
    { from: POPULAR_CITIES[1], to: POPULAR_CITIES[0], date: '15 May' },
    { from: POPULAR_CITIES[0], to: POPULAR_CITIES[2], date: '20 May' }
  ]);
  
  // Modals
  const [isPassengerModalVisible, setPassengerModalVisible] = useState(false);
  const [isCityModalVisible, setCityModalVisible] = useState(false);
  const [isDateModalVisible, setDateModalVisible] = useState(false);
  const [selectingFor, setSelectingFor] = useState<{ type: 'from' | 'to' | 'departure' | 'return', legIndex?: number } | null>(null);
  
  // Payment States
  const [selectedFlight, setSelectedFlight] = useState<any>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'summary' | 'processing' | 'success'>('summary');
  
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0,
    class: 'Economy'
  });

  const [flights, setFlights] = useState<any[]>([]);

  const calculatePrice = (cityA: any, cityB: any) => {
    const distance = Math.abs(cityA.dist - cityB.dist);
    return 3500 + (distance * 45) + 1200;
  };

  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const handleSearch = () => {
    setSearching(true);
    const results = [
      {
        id: '1',
        airline: 'IndiGo',
        logo: '✈️',
        departure: '06:30 AM',
        arrival: '08:45 AM',
        duration: '2h 15m',
        price: calculatePrice(from, to),
        type: 'Non-stop'
      },
      {
        id: '2',
        airline: 'Air India',
        logo: '🇮🇳',
        departure: '09:15 AM',
        arrival: '11:30 AM',
        duration: '2h 15m',
        price: calculatePrice(from, to) * 1.2,
        type: 'Non-stop'
      },
      {
        id: '3',
        airline: 'Vistara',
        logo: '🌟',
        departure: '01:40 PM',
        arrival: '03:55 PM',
        duration: '2h 15m',
        price: calculatePrice(from, to) * 1.15,
        type: 'Non-stop'
      }
    ];

    setTimeout(() => {
      setFlights(results);
      setSearching(false);
      setShowResults(true);
    }, 1200);
  };

  const handleSelectFlight = (flight: any) => {
    setSelectedFlight(flight);
    setPaymentStep('summary');
    setShowPayment(true);
  };

  const selectCity = (city: typeof POPULAR_CITIES[0]) => {
    if (selectingFor?.legIndex !== undefined) {
      const newLegs = [...multiCityLegs];
      newLegs[selectingFor.legIndex] = { ...newLegs[selectingFor.legIndex], [selectingFor.type]: city };
      setMultiCityLegs(newLegs);
    } else {
      if (selectingFor?.type === 'from') setFrom(city);
      else if (selectingFor?.type === 'to') setTo(city);
    }
    setCityModalVisible(false);
  };

  const selectDate = (date: string) => {
    if (selectingFor?.type === 'departure') setDepartureDate(date);
    else if (selectingFor?.type === 'return') setReturnDate(date);
    setDateModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Flight Search</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.tripTypeContainer}>
            {(['oneway', 'roundtrip', 'multicity'] as TripType[]).map((type) => (
              <TouchableOpacity 
                key={type}
                style={[styles.tripTypeBtn, tripType === type && styles.tripTypeActive]}
                onPress={() => setTripType(type)}
              >
                <Text style={[styles.tripTypeText, tripType === type && styles.tripTypeTextActive]}>
                  {type === 'oneway' ? 'One Way' : type === 'roundtrip' ? 'Round Trip' : 'Multi-City'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.searchCard}>
            {tripType !== 'multicity' ? (
              <>
                <View style={styles.locationContainer}>
                  <TouchableOpacity style={styles.locationItem} onPress={() => { setSelectingFor({type: 'from'}); setCityModalVisible(true); }}>
                    <Text style={styles.label}>FROM</Text>
                    <Text style={styles.locationMain}>{from.city}</Text>
                    <Text style={styles.airportText}>{from.code}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.swapBtn} onPress={handleSwap}><ArrowLeftRight size={18} color="#2970FF" /></TouchableOpacity>
                  <TouchableOpacity style={styles.locationItem} onPress={() => { setSelectingFor({type: 'to'}); setCityModalVisible(true); }}>
                    <Text style={styles.label}>TO</Text>
                    <Text style={styles.locationMain}>{to.city}</Text>
                    <Text style={styles.airportText}>{to.code}</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.divider} />
                <View style={styles.row}>
                  <TouchableOpacity style={styles.infoBox} onPress={() => { setSelectingFor({type: 'departure'}); setDateModalVisible(true); }}>
                    <Text style={styles.label}>DEPARTURE</Text>
                    <Text style={styles.infoMain}>{departureDate}</Text>
                  </TouchableOpacity>
                  {tripType === 'roundtrip' && (
                    <TouchableOpacity style={[styles.infoBox, { borderLeftWidth: 1, borderLeftColor: '#F1F5F9' }]} onPress={() => { setSelectingFor({type: 'return'}); setDateModalVisible(true); }}>
                      <Text style={styles.label}>RETURN</Text>
                      <Text style={styles.infoMain}>{returnDate}</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </>
            ) : (
              <View style={{ padding: 16 }}>
                {multiCityLegs.map((leg, index) => (
                  <View key={index} style={styles.legCard}>
                    <View style={styles.legRow}>
                      <TouchableOpacity style={styles.legCity} onPress={() => { setSelectingFor({type: 'from', legIndex: index}); setCityModalVisible(true); }}>
                        <Text style={styles.legCityText}>{leg.from.code}</Text>
                      </TouchableOpacity>
                      <Plane size={16} color="#9CA3AF" />
                      <TouchableOpacity style={styles.legCity} onPress={() => { setSelectingFor({type: 'to', legIndex: index}); setCityModalVisible(true); }}>
                        <Text style={styles.legCityText}>{leg.to.code}</Text>
                      </TouchableOpacity>
                      <Text style={styles.legDateText}>{leg.date}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
            <View style={styles.divider} />
            <TouchableOpacity style={styles.passengerBox} onPress={() => setPassengerModalVisible(true)}>
              <Text style={styles.label}>TRAVELLERS & CLASS</Text>
              <Text style={styles.infoMain}>{passengers.adults + passengers.children} Travellers, {passengers.class}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.searchBtn} onPress={handleSearch} disabled={searching}>
              {searching ? <ActivityIndicator color="white" /> : <Text style={styles.searchBtnText}>SEARCH FLIGHTS</Text>}
            </TouchableOpacity>
          </View>

          {showResults && (
            <View style={styles.resultsContainer}>
              <Text style={styles.resultsTitle}>Available Flights</Text>
              {flights.map((f) => (
                <TouchableOpacity key={f.id} style={styles.flightCard} onPress={() => handleSelectFlight(f)} activeOpacity={0.7}>
                  <View style={styles.airlineRow}>
                    <View style={styles.airlineInfo}>
                      <View style={styles.logoCircle}><Text style={{ fontSize: 18 }}>{f.logo}</Text></View>
                      <Text style={styles.airlineName}>{f.airline}</Text>
                    </View>
                    <Text style={styles.priceTag}>₹{f.price.toLocaleString('en-IN')}</Text>
                  </View>
                  <View style={styles.routeRow}>
                    <View><Text style={styles.cityCodeLabel}>{from.code}</Text><Text style={styles.timeText}>{f.departure}</Text></View>
                    <View style={styles.durationSection}>
                      <Text style={styles.durationText}>{f.duration}</Text>
                      <View style={styles.lineWrapper}><View style={styles.dottedLine} /><Plane size={14} color="#2970FF" style={styles.planeIcon} /></View>
                      <Text style={styles.typeText}>{f.type}</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}><Text style={styles.cityCodeLabel}>{to.code}</Text><Text style={styles.timeText}>{f.arrival}</Text></View>
                  </View>
                  <View style={styles.selectBadge}><Text style={styles.selectText}>Tap to Select</Text></View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Date Modal */}
      <Modal visible={isDateModalVisible} animationType="slide">
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
          <View style={styles.modalHeaderBasic}>
            <TouchableOpacity onPress={() => setDateModalVisible(false)}><ChevronLeft size={24} color="black" /></TouchableOpacity>
            <Text style={styles.modalTitleBasic}>Select Date</Text>
            <View style={{ width: 24 }} />
          </View>
          <FlatList 
            data={MOCK_DATES}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.cityItem} onPress={() => selectDate(item)}>
                <Calendar size={18} color="#9CA3AF" style={{ marginRight: 16 }} />
                <Text style={styles.cityName}>{item}</Text>
                <View style={{ flex: 1 }} />
                {((selectingFor?.type === 'departure' && item === departureDate) || (selectingFor?.type === 'return' && item === returnDate)) && (
                   <CheckCircle size={20} color="#10B981" />
                )}
              </TouchableOpacity>
            )}
          />
        </SafeAreaView>
      </Modal>

      {/* Payment/Checkout Modal */}
      <Modal visible={showPayment} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {paymentStep === 'summary' && (
              <View>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Confirm Ticket</Text>
                  <TouchableOpacity onPress={() => setShowPayment(false)}><X size={24} color="#9CA3AF" /></TouchableOpacity>
                </View>
                <View style={styles.summaryCard}>
                  <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Flight</Text><Text style={styles.summaryValue}>{selectedFlight?.airline}</Text></View>
                  <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Route</Text><Text style={styles.summaryValue}>{from.code} → {to.code}</Text></View>
                  <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Travelers</Text><Text style={styles.summaryValue}>{passengers.adults + passengers.children}</Text></View>
                  <View style={[styles.summaryRow, styles.totalRow]}><Text style={styles.totalLabel}>Total Price</Text><Text style={styles.totalValue}>₹{(selectedFlight?.price * (passengers.adults + passengers.children)).toLocaleString('en-IN')}</Text></View>
                </View>
                <TouchableOpacity style={styles.payBtn} onPress={() => { setPaymentStep('processing'); setTimeout(() => setPaymentStep('success'), 2500); }}>
                  <ShieldCheck size={20} color="white" />
                  <Text style={styles.payBtnText}>Pay & Book Now</Text>
                </TouchableOpacity>
              </View>
            )}
            {paymentStep === 'processing' && (
              <View style={styles.processingContainer}>
                <ActivityIndicator size="large" color="#2970FF" />
                <Text style={styles.processingTitle}>Verifying with Bank...</Text>
                <Text style={styles.processingSub}>Securing your seat, please wait.</Text>
              </View>
            )}
            {paymentStep === 'success' && (
              <View style={styles.successContainer}>
                <View style={styles.successIcon}><Check size={40} color="white" /></View>
                <Text style={styles.successTitle}>Ticket Booked!</Text>
                <Text style={styles.successSub}>E-Ticket sent to your email.</Text>
                <TouchableOpacity style={styles.doneBtn} onPress={() => { setShowPayment(false); navigation.navigate('Main', { screen: 'MyTrips' }); }}>
                  <Text style={styles.doneBtnText}>Back to Home</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>

      {/* City Modal */}
      <Modal visible={isCityModalVisible} animationType="slide">
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
          <View style={styles.modalHeaderBasic}>
            <TouchableOpacity onPress={() => setCityModalVisible(false)}><ChevronLeft size={24} color="black" /></TouchableOpacity>
            <Text style={styles.modalTitleBasic}>Select City</Text>
            <View style={{ width: 24 }} />
          </View>
          <FlatList 
            data={POPULAR_CITIES}
            keyExtractor={item => item.code}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.cityItem} onPress={() => selectCity(item)}>
                <View><Text style={styles.cityName}>{item.city}</Text><Text style={styles.cityAirport}>{item.airport}</Text></View>
                <Text style={styles.cityCode}>{item.code}</Text>
              </TouchableOpacity>
            )}
          />
        </SafeAreaView>
      </Modal>

      {/* Passenger Modal */}
      <Modal visible={isPassengerModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContentSmall}>
            <Text style={styles.modalTitle}>Travellers</Text>
            <View style={styles.counterRow}>
              <Text>Adults</Text>
              <View style={styles.counter}>
                <TouchableOpacity onPress={() => setPassengers(p => ({ ...p, adults: Math.max(1, p.adults - 1) }))}><Minus size={16} /></TouchableOpacity>
                <Text style={styles.counterText}>{passengers.adults}</Text>
                <TouchableOpacity onPress={() => setPassengers(p => ({ ...p, adults: p.adults + 1 }))}><Plus size={16} /></TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity style={styles.doneBtnSmall} onPress={() => setPassengerModalVisible(false)}>
              <Text style={{ color: 'white', fontWeight: 'bold' }}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: 'white' },
  backBtn: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  scrollView: { flex: 1 },
  content: { padding: 16 },
  tripTypeContainer: { flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 12, padding: 4, marginBottom: 16 },
  tripTypeBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 8 },
  tripTypeActive: { backgroundColor: 'white', elevation: 2 },
  tripTypeText: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  tripTypeTextActive: { color: '#2970FF', fontWeight: 'bold' },
  searchCard: { backgroundColor: 'white', borderRadius: 20, elevation: 4, marginBottom: 24 },
  locationContainer: { flexDirection: 'row', padding: 20, alignItems: 'center' },
  locationItem: { flex: 1 },
  label: { fontSize: 11, color: '#94A3B8', fontWeight: 'bold', marginBottom: 4 },
  locationMain: { fontSize: 20, fontWeight: 'bold', color: '#1E293B' },
  airportText: { fontSize: 13, color: '#94A3B8', marginTop: 2 },
  swapBtn: { width: 40, height: 40, backgroundColor: 'white', borderRadius: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#F1F5F9', marginHorizontal: -12, zIndex: 10 },
  divider: { height: 1, backgroundColor: '#F1F5F9' },
  row: { flexDirection: 'row' },
  infoBox: { flex: 1, padding: 20 },
  infoMain: { fontSize: 16, fontWeight: 'bold', color: '#1E293B' },
  passengerBox: { padding: 20 },
  searchBtn: { backgroundColor: '#1E293B', margin: 20, paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  searchBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  resultsContainer: { marginTop: 8 },
  resultsTitle: { fontSize: 20, fontWeight: 'bold', color: '#1E293B', marginBottom: 16 },
  flightCard: { backgroundColor: 'white', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#F1F5F9', elevation: 2 },
  airlineRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  airlineInfo: { flexDirection: 'row', alignItems: 'center' },
  logoCircle: { width: 36, height: 36, backgroundColor: '#F1F5F9', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  airlineName: { marginLeft: 12, fontSize: 15, fontWeight: 'bold' },
  priceTag: { color: '#1E293B', fontWeight: '900', fontSize: 18 },
  routeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cityCodeLabel: { fontSize: 20, fontWeight: 'bold' },
  timeText: { fontSize: 12, color: '#64748B', marginTop: 2 },
  durationSection: { flex: 1, alignItems: 'center' },
  durationText: { fontSize: 11, color: '#94A3B8' },
  lineWrapper: { width: '80%', height: 20, justifyContent: 'center', alignItems: 'center' },
  dottedLine: { width: '100%', height: 1, borderStyle: 'dashed', borderWidth: 1, borderColor: '#CBD5E1' },
  planeIcon: { position: 'absolute', backgroundColor: 'white', paddingHorizontal: 4 },
  typeText: { fontSize: 11, color: '#64748B' },
  selectBadge: { alignSelf: 'flex-end', marginTop: 12, backgroundColor: '#EBF5FF', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  selectText: { color: '#2970FF', fontSize: 10, fontWeight: 'bold' },
  
  // Leg styles
  legCard: { marginBottom: 12 },
  legRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  legCity: { flex: 1, padding: 12, backgroundColor: '#F8FAFC', borderRadius: 8 },
  legCityText: { fontWeight: 'bold' },
  legDateText: { color: '#2970FF', fontWeight: 'bold' },

  // Modal styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: 'white', borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 24, paddingBottom: 40 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 22, fontWeight: 'bold' },
  summaryCard: { backgroundColor: '#F9FAFB', padding: 20, borderRadius: 20, marginBottom: 24 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryLabel: { fontSize: 14, color: '#6B7280' },
  summaryValue: { fontSize: 14, fontWeight: '600' },
  totalRow: { borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingTop: 12 },
  totalLabel: { fontSize: 16, fontWeight: 'bold' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: '#2970FF' },
  payBtn: { backgroundColor: '#2970FF', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 20, gap: 10 },
  payBtnText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  processingContainer: { alignItems: 'center', paddingVertical: 40 },
  processingTitle: { fontSize: 20, fontWeight: 'bold', marginTop: 20 },
  processingSub: { fontSize: 14, color: '#6B7280', marginTop: 8 },
  successContainer: { alignItems: 'center', paddingVertical: 20 },
  successIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#10B981', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  successTitle: { fontSize: 24, fontWeight: 'bold' },
  successSub: { fontSize: 15, color: '#6B7280', marginTop: 8, marginBottom: 32 },
  doneBtn: { width: '100%', backgroundColor: '#111827', paddingVertical: 18, borderRadius: 20, alignItems: 'center' },
  doneBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  modalHeaderBasic: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  modalTitleBasic: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: 'bold' },
  cityItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#F8FAFC' },
  cityName: { fontSize: 16, fontWeight: 'bold' },
  cityAirport: { fontSize: 12, color: '#94A3B8' },
  cityCode: { fontWeight: 'bold', color: '#64748B' },
  modalContentSmall: { width: '80%', backgroundColor: 'white', borderRadius: 20, padding: 24 },
  counterRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 16, borderWidth: 1, borderColor: '#F1F5F9', padding: 8, borderRadius: 12 },
  counterText: { fontWeight: 'bold', fontSize: 16 },
  doneBtnSmall: { backgroundColor: '#1E293B', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 10 },
});
