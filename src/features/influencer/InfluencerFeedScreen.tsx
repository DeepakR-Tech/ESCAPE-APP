import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Users, Calendar, ArrowRight, Star } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { API_URL, useAuthStore } from '../../store/useAuthStore';
import axios from 'axios';

const CREATORS = [
  { id: '1', name: 'Emma Watson', followers: '1.2M', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
  { id: '2', name: 'Jack Forester', followers: '850K', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
  { id: '3', name: 'Sarah Chen', followers: '2.4M', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200' },
];

export const InfluencerFeedScreen = () => {
  const navigation = useNavigation<any>();
  const [trips, setTrips] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const isDarkMode = useAuthStore((state) => state.isDarkMode);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const response = await axios.get(`${API_URL}/trips`);
      setTrips(response.data.data);
    } catch (error) {
      console.error('Error fetching trips:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const theme = {
    background: isDarkMode ? '#111827' : '#FFFFFF',
    text: isDarkMode ? '#F9FAFB' : '#111827',
    subText: isDarkMode ? '#9CA3AF' : '#6B7280',
    cardBg: isDarkMode ? '#1F2937' : '#FFFFFF',
    cardBorder: isDarkMode ? '#374151' : '#F3F4F6',
    border: isDarkMode ? '#374151' : '#F3F4F6',
    bannerBg: isDarkMode ? '#2D0A22' : '#FDF2FA',
    bannerBorder: isDarkMode ? '#D62F7F40' : '#D62F7F20',
    bannerTitle: isDarkMode ? '#F472B6' : '#D62F7F',
    bannerSubtitle: isDarkMode ? '#F472B6A0' : '#D62F7F80',
    bannerIconBg: isDarkMode ? '#111827' : '#FFFFFF',
    creatorName: isDarkMode ? '#E5E7EB' : '#111827',
    itineraryCardBg: isDarkMode ? '#1F2937' : '#FFFFFF',
    viewDetailsBtnBg: isDarkMode ? '#FFFFFF' : '#111827',
    viewDetailsText: isDarkMode ? '#111827' : '#FFFFFF',
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Influencer Mode</Text>
        </View>

        {/* Host Banner */}
        <View style={styles.bannerContainer}>
          <TouchableOpacity 
            style={[styles.banner, { backgroundColor: theme.bannerBg, borderColor: theme.bannerBorder }]}
            onPress={() => navigation.navigate('GuideMain')}
          >
            <View style={styles.bannerContent}>
              <View style={[styles.plusIconCircle, { backgroundColor: theme.bannerIconBg }]}>
                <Plus size={24} color="#D62F7F" />
              </View>
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text style={[styles.bannerTitle, { color: theme.bannerTitle }]}>Host Your Own Trip</Text>
                <Text style={[styles.bannerSubtitle, { color: theme.bannerSubtitle }]}>Share your itineraries and travel with your followers.</Text>
              </View>
            </View>
            <View style={styles.getStartedBtn}>
              <Text style={styles.getStartedText}>Get Started</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Featured Creators */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: isDarkMode ? '#FFFFFF' : '#111827' }]}>Featured Creators</Text>
          <TouchableOpacity style={styles.seeAllBtn}>
            <Text style={[styles.seeAllText, { color: theme.subText }]}>See all</Text>
            <ArrowRight size={14} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 24, paddingRight: 8 }}>
          {CREATORS.map((creator) => (
            <TouchableOpacity key={creator.id} style={styles.creatorCard}>
              <View style={styles.avatarContainer}>
                <Image source={{ uri: creator.avatar }} style={styles.avatar} />
                <View style={[styles.badge, { borderColor: theme.background }]}>
                  <Star size={10} color="white" fill="white" />
                </View>
              </View>
              <Text style={[styles.creatorName, { color: theme.creatorName }]} numberOfLines={1}>{creator.name}</Text>
              <Text style={[styles.followerCount, { color: theme.subText }]}>{creator.followers}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Live Itineraries */}
        <View style={[styles.sectionHeader, { marginTop: 32 }]}>
          <Text style={[styles.sectionTitle, { color: isDarkMode ? '#FFFFFF' : '#111827' }]}>Live Itineraries</Text>
        </View>

        <View style={styles.itinerariesList}>
          {isLoading ? (
            <ActivityIndicator size="large" color="#2970FF" style={{ marginTop: 20 }} />
          ) : trips.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No trips available yet.</Text>
            </View>
          ) : (
            trips.map((item) => (
              <View key={item._id} style={[styles.itineraryCard, { backgroundColor: theme.itineraryCardBg, borderColor: theme.border }]}>
                <Image 
                  source={{ uri: item.imageUrl || 'https://images.unsplash.com/photo-1516422741124-97eb73f3a175?auto=format&fit=crop&q=80&w=800' }} 
                  style={styles.itineraryImg} 
                />
                <View style={styles.itineraryPriceBadge}>
                  <Text style={styles.itineraryPriceText}>₹{item.price.toLocaleString('en-IN')}</Text>
                </View>
                
                <View style={styles.itineraryInfo}>
                  <Text style={[styles.itineraryTitle, { color: theme.text }]}>{item.title}</Text>
                  <Text style={[styles.itineraryCreator, { color: theme.subText }]}>by {item.guide?.name || 'Local Guide'}</Text>
                  
                  <View style={styles.itineraryMetaRow}>
                    <View style={styles.metaItem}>
                      <Calendar size={14} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
                      <Text style={[styles.metaText, { color: theme.subText }]}>{item.location}</Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Users size={14} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
                      <Text style={[styles.metaText, { color: theme.subText }]}>{item.bookings?.length || 0} joined</Text>
                    </View>
                  </View>

                  <TouchableOpacity 
                    style={[styles.viewDetailsBtn, { backgroundColor: theme.viewDetailsBtnBg }]}
                    onPress={() => navigation.navigate('TripDetail', { trip: item })}
                  >
                    <Text style={[styles.viewDetailsText, { color: theme.viewDetailsText }]}>View Details</Text>
                    <ArrowRight size={16} color={isDarkMode ? '#111827' : 'white'} />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { paddingHorizontal: 24, paddingVertical: 16 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#111827' },
  bannerContainer: { paddingHorizontal: 24, marginBottom: 32 },
  banner: { 
    backgroundColor: '#FDF2FA', 
    borderRadius: 28, 
    padding: 24,
    borderWidth: 1,
    borderColor: '#D62F7F20'
  },
  bannerContent: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  plusIconCircle: { backgroundColor: '#FFFFFF', padding: 12, borderRadius: 16 },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#D62F7F' },
  bannerSubtitle: { fontSize: 13, color: '#D62F7F80', marginTop: 4, lineHeight: 18 },
  getStartedBtn: { 
    backgroundColor: '#D62F7F', 
    paddingHorizontal: 20, 
    paddingVertical: 14, 
    borderRadius: 16, 
    alignSelf: 'flex-start' 
  },
  getStartedText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  seeAllBtn: { flexDirection: 'row', alignItems: 'center' },
  seeAllText: { color: '#6B7280', fontSize: 14, marginRight: 4 },
  creatorCard: { alignItems: 'center', marginRight: 24, width: 90 },
  avatarContainer: { width: 80, height: 80, marginBottom: 8 },
  avatar: { width: '100%', height: '100%', borderRadius: 28 },
  badge: { 
    position: 'absolute', 
    bottom: 0, 
    right: 0, 
    width: 24, 
    height: 24, 
    backgroundColor: '#F59E0B', 
    borderRadius: 12, 
    alignItems: 'center', 
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'white'
  },
  creatorName: { fontSize: 13, fontWeight: 'bold', color: '#111827' },
  followerCount: { fontSize: 11, color: '#9CA3AF' },
  itinerariesList: { paddingHorizontal: 24, paddingBottom: 40 },
  itineraryCard: { 
    backgroundColor: '#FFFFFF', 
    borderRadius: 28, 
    marginBottom: 24, 
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3
  },
  itineraryImg: { width: '100%', height: 200 },
  itineraryPriceBadge: { 
    position: 'absolute', 
    top: 16, 
    right: 16, 
    backgroundColor: 'rgba(0,0,0,0.6)', 
    paddingHorizontal: 16, 
    paddingVertical: 8, 
    borderRadius: 30 
  },
  itineraryPriceText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  itineraryInfo: { padding: 24 },
  itineraryTitle: { fontSize: 22, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
  itineraryCreator: { fontSize: 14, color: '#6B7280', marginBottom: 16 },
  itineraryMetaRow: { flexDirection: 'row', marginBottom: 20 },
  metaItem: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  metaText: { fontSize: 12, color: '#6B7280', marginLeft: 6 },
  viewDetailsBtn: { 
    backgroundColor: '#111827', 
    paddingVertical: 16, 
    borderRadius: 16, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  viewDetailsText: { color: 'white', fontWeight: 'bold', fontSize: 16, marginRight: 8 },
  emptyState: { padding: 40, alignItems: 'center' },
  emptyStateText: { color: '#9CA3AF', fontSize: 16 }
});
