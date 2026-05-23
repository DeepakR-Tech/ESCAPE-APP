import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Dimensions, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Users, CheckCircle, ArrowLeft, Share2, MapPin } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuthStore, API_URL } from '../../store/useAuthStore';
import axios from 'axios';

const { width } = Dimensions.get('window');

const ITINERARY_DAYS = [
  { day: 1, title: 'Arrival & Welcome', desc: 'Settle into your premium accommodation and meet your guide.' },
  { day: 2, title: 'Local Exploration', desc: 'Discover hidden gems and local culture with expert insights.' },
  { day: 3, title: 'Adventure & Experiences', desc: 'Immerse yourself in unique activities curated just for you.' },
];

export const TripDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { trip } = route.params || {};
  const { user, token } = useAuthStore();
  const [isBooking, setIsBooking] = useState(false);

  const handleBookTrip = async () => {
    if (!user || !token) {
      Alert.alert('Login Required', 'Please log in to book this trip.', [
        { text: 'Cancel' },
        { text: 'Login', onPress: () => navigation.navigate('Login') }
      ]);
      return;
    }

    if (user.role !== 'USER') {
      Alert.alert('Restricted', 'Only travelers can book trips.');
      return;
    }

    // Navigate to BookingDetails screen to collect more information
    navigation.navigate('BookingDetails', { trip });
  };

  if (!trip) {
    return (
      <View style={styles.container}>
        <Text>No trip data found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        
        {/* Hero Image */}
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: trip.imageUrl || trip.image || 'https://images.unsplash.com/photo-1516422741124-97eb73f3a175?auto=format&fit=crop&q=80&w=800' }} 
            style={styles.heroImg} 
          />
          <SafeAreaView style={styles.headerOverlay} edges={['top']}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
              <ArrowLeft size={24} color="#111827" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Share2 size={24} color="#111827" />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        <View style={styles.content}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{trip.location}</Text>
          </View>
          
          <Text style={styles.title}>{trip.title}</Text>
          
          <View style={styles.hostRow}>
            <View style={[styles.hostAvatar, { backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' }]}>
               <Users size={24} color="#9CA3AF" />
            </View>
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.hostedBy}>Hosted by</Text>
              <Text style={styles.hostName}>{trip.guide?.name || 'Local Guide'}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={styles.statIconCircle}>
                <MapPin size={20} color="#2970FF" />
              </View>
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.statLabel}>Location</Text>
                <Text style={styles.statValue}>{trip.location}</Text>
              </View>
            </View>
            <View style={styles.statItem}>
              <View style={styles.statIconCircle}>
                <Users size={20} color="#10B981" />
              </View>
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.statLabel}>Status</Text>
                <Text style={styles.statValue}>{trip.bookings?.length || 0} joined</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />
          
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{trip.description || trip.desc || 'No description available for this destination.'}</Text>

          <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Itinerary</Text>
          {ITINERARY_DAYS.map((item, index) => (
            <View key={index} style={styles.itineraryItem}>
              <View style={styles.dayCircle}>
                <Text style={styles.dayText}>{item.day}</Text>
              </View>
              <View style={styles.itineraryContent}>
                <Text style={styles.itineraryDayTitle}>{item.title}</Text>
                <Text style={styles.itineraryDayDesc}>{item.desc}</Text>
              </View>
              {index < ITINERARY_DAYS.length - 1 && <View style={styles.dayLine} />}
            </View>
          ))}

          <Text style={[styles.sectionTitle, { marginTop: 32 }]}>What's included</Text>
          <View style={styles.includedList}>
            {['Expert Guide', 'Local Experiences', 'Safety & Support', 'Curated Itinerary'].map((item, i) => (
              <View key={i} style={styles.includedItem}>
                <CheckCircle size={20} color="#10B981" />
                <Text style={styles.includedText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.totalPriceLabel}>Total Price</Text>
          <Text style={styles.priceValue}>₹{trip.price.toLocaleString('en-IN')}</Text>
        </View>
        <TouchableOpacity 
          style={styles.joinBtn}
          onPress={handleBookTrip}
          disabled={isBooking}
        >
          {isBooking ? (
             <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.joinBtnText}>Book Now</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  imageContainer: { width: width, height: 400 },
  heroImg: { width: '100%', height: '100%' },
  headerOverlay: { 
    position: 'absolute', 
    top: 0, 
    left: 0, 
    right: 0, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20,
    paddingTop: 10
  },
  iconBtn: { 
    backgroundColor: 'rgba(255,255,255,0.9)', 
    padding: 10, 
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10
  },
  content: { 
    flex: 1, 
    backgroundColor: '#FFFFFF', 
    marginTop: -30, 
    borderTopLeftRadius: 40, 
    borderTopRightRadius: 40, 
    padding: 30,
    paddingBottom: 150
  },
  tag: { 
    backgroundColor: '#EEF4FF', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 8, 
    alignSelf: 'flex-start',
    marginBottom: 16
  },
  tagText: { color: '#2970FF', fontWeight: 'bold', fontSize: 12 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#111827', marginBottom: 24 },
  hostRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  hostAvatar: { width: 50, height: 50, borderRadius: 25 },
  hostedBy: { fontSize: 12, color: '#6B7280' },
  hostName: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  statItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F9FAFB', 
    padding: 16, 
    borderRadius: 20,
    width: '48%'
  },
  statIconCircle: { backgroundColor: '#FFFFFF', padding: 8, borderRadius: 12 },
  statLabel: { fontSize: 10, color: '#6B7280', fontWeight: 'bold' },
  statValue: { fontSize: 13, fontWeight: 'bold', color: '#111827' },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginBottom: 30 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#111827', marginBottom: 20 },
  description: { fontSize: 16, color: '#4B5563', lineHeight: 26, marginBottom: 32 },
  itineraryItem: { flexDirection: 'row', marginBottom: 30, position: 'relative' },
  dayCircle: { 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    backgroundColor: '#111827', 
    alignItems: 'center', 
    justifyContent: 'center',
    zIndex: 2
  },
  dayText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  dayLine: { 
    position: 'absolute', 
    top: 32, 
    left: 15, 
    width: 2, 
    height: '100%', 
    backgroundColor: '#F3F4F6',
    zIndex: 1
  },
  itineraryContent: { marginLeft: 20, flex: 1 },
  itineraryDayTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
  itineraryDayDesc: { fontSize: 14, color: '#6B7280', lineHeight: 22 },
  includedList: { gap: 16 },
  includedItem: { flexDirection: 'row', alignItems: 'center' },
  includedText: { marginLeft: 12, fontSize: 16, color: '#4B5563' },
  bottomBar: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    backgroundColor: 'white', 
    padding: 24, 
    paddingBottom: 40,
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 20
  },
  totalPriceLabel: { fontSize: 12, color: '#6B7280', fontWeight: 'bold' },
  priceValue: { fontSize: 28, fontWeight: '900', color: '#111827' },
  joinBtn: { 
    backgroundColor: '#2970FF', 
    paddingHorizontal: 40, 
    paddingVertical: 18, 
    borderRadius: 20 
  },
  joinBtnText: { color: 'white', fontWeight: 'bold', fontSize: 18 }
});
