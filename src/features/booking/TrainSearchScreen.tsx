import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, SafeAreaView, Modal, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Train, Plane, Bus, Building2, Calendar, Shield, Activity, Ticket, Utensils, Search, Armchair, MapPin, ChevronRight, Check, X } from 'lucide-react-native';

const TopTab = ({ icon: Icon, label, isActive, onPress }: any) => (
  <TouchableOpacity 
    style={[styles.topTab, isActive && styles.topTabActive]} 
    onPress={onPress}
  >
    <View style={styles.iconCircle}>
      <Icon size={24} color={isActive ? '#2970FF' : '#6B7280'} />
    </View>
    <Text style={[styles.topTabText, isActive && styles.topTabTextActive]}>{label}</Text>
    {isActive && <View style={styles.activeIndicator} />}
  </TouchableOpacity>
);

const QuickActionCard = ({ icon: Icon, label, badge, badgeColor = '#EF4444' }: any) => (
  <TouchableOpacity style={styles.actionCard}>
    {badge && (
      <View style={[styles.badge, { backgroundColor: badgeColor }]}>
        <Text style={styles.badgeText}>{badge}</Text>
      </View>
    )}
    <View style={styles.actionIconWrapper}>
      <Icon size={24} color="#2970FF" />
    </View>
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

const STATIONS = [
  { code: 'NDLS', name: 'New Delhi', city: 'Delhi' },
  { code: 'MMCT', name: 'Mumbai Central', city: 'Mumbai' },
  { code: 'CSMT', name: 'Chhatrapati Shivaji Maharaj T', city: 'Mumbai' },
  { code: 'LTT', name: 'Lokmanyatilak T', city: 'Mumbai' },
  { code: 'SBC', name: 'KSR Bengaluru', city: 'Bengaluru' },
  { code: 'MAS', name: 'Chennai Central', city: 'Chennai' },
  { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata' },
  { code: 'PNBE', name: 'Patna Junction', city: 'Patna' },
  { code: 'PPTA', name: 'Patliputra', city: 'Patna' },
  { code: 'NZM', name: 'H Nizamuddin', city: 'Delhi' },
  { code: 'BDTS', name: 'Bandra Terminus', city: 'Mumbai' },
];

export const TrainSearchScreen = () => {
  const navigation = useNavigation<any>();
  const [from, setFrom] = useState({ code: 'NDLS', name: 'New Delhi' });
  const [to, setTo] = useState({ code: 'MMCT', name: 'Mumbai Central' });
  const [isRefundChecked, setIsRefundChecked] = useState(false);

  // Station Search Modal State
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [searchType, setSearchType] = useState<'from' | 'to'>('from');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStations = STATIONS.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openSearch = (type: 'from' | 'to') => {
    setSearchType(type);
    setSearchQuery('');
    setIsSearchVisible(true);
  };

  const selectStation = (station: typeof STATIONS[0]) => {
    if (searchType === 'from') {
      setFrom({ code: station.code, name: station.name });
    } else {
      setTo({ code: station.code, name: station.name });
    }
    setIsSearchVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Top Navigation Tabs */}
        <View style={styles.tabsContainer}>
          <TopTab icon={Train} label="Trains" isActive={true} />
        </View>

        {/* Main Search Card */}
        <View style={styles.searchCard}>
          {/* From Input */}
          <TouchableOpacity style={styles.inputRow} onPress={() => openSearch('from')}>
            <Train size={20} color="#9CA3AF" />
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>From</Text>
              <Text style={styles.textInput}>{from.name} ({from.code})</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* To Input */}
          <TouchableOpacity style={styles.inputRow} onPress={() => openSearch('to')}>
            <MapPin size={20} color="#9CA3AF" />
            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>To</Text>
              <Text style={styles.textInput}>{to.name} ({to.code})</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Date Selection */}
          <View style={styles.dateRow}>
            <View style={styles.dateLeft}>
              <Calendar size={20} color="#111827" />
              <Text style={styles.dateText}>Fri, 22 May</Text>
            </View>
            <View style={styles.dateShortcuts}>
              <TouchableOpacity style={styles.dateShortcutBtn}>
                <Text style={styles.shortcutText}>Tomorrow</Text>
                <View style={styles.tatkalBadge}><Text style={styles.tatkalText}>Tatkal open</Text></View>
              </TouchableOpacity>
              <TouchableOpacity style={styles.dateShortcutBtn}>
                <Text style={styles.shortcutText}>Day After</Text>
                <View style={styles.tatkalBadge}><Text style={styles.tatkalText}>Tatkal open</Text></View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Refund Checkbox */}
          <TouchableOpacity 
            style={styles.refundRow} 
            activeOpacity={0.8}
            onPress={() => setIsRefundChecked(!isRefundChecked)}
          >
            <View style={[styles.checkbox, isRefundChecked && styles.checkboxChecked]}>
              {isRefundChecked && <Check size={14} color="white" />}
            </View>
            <View style={styles.refundTexts}>
              <Text style={styles.refundTitle}>Get a full train fare refund</Text>
              <Text style={styles.refundSub}>₹0 cancellation fee</Text>
            </View>
            <Shield size={28} color="#D97706" fill="#FDE68A" />
          </TouchableOpacity>

          {/* Book Button */}
          <TouchableOpacity 
            style={styles.bookBtn}
            onPress={() => navigation.navigate('TrainList', { from: from.code, to: to.code, date: '22 May' })}
          >
            <Text style={styles.bookBtnText}>Book Train Tickets</Text>
            <ChevronRight size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.quickActionsGrid}>
          <QuickActionCard icon={Activity} label={'RUNNING\nSTATUS'} badge="LIVE" />
          <QuickActionCard icon={Ticket} label={'PNR\nSTATUS'} />
          <QuickActionCard icon={Utensils} label={'FOOD ON\nTRAINS'} badge="Flat ₹50 Off*" badgeColor="#7C3AED" />
        </View>

        {/* Secondary Links Grid */}
        <View style={styles.secondaryLinksGrid}>
          <TouchableOpacity style={styles.secondaryItem}>
            <Search size={24} color="#3B82F6" />
            <Text style={styles.secondaryLabel}>Trains By{'\n'}Name/No.</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryItem}>
            <View style={styles.newBadge}><Text style={styles.newBadgeText}>New</Text></View>
            <Train size={24} color="#8B5CF6" />
            <Text style={styles.secondaryLabel}>Metro{'\n'}Ticket</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryItem}>
            <Armchair size={24} color="#0EA5E9" />
            <Text style={styles.secondaryLabel}>Seat{'\n'}Availability</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryItem}>
            <MapPin size={24} color="#64748B" />
            <Text style={styles.secondaryLabel}>Station{'\n'}Status</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* Station Search Modal */}
      <Modal visible={isSearchVisible} animationType="slide">
        <SafeAreaView style={styles.searchModalContainer}>
          <View style={styles.searchModalHeader}>
            <TouchableOpacity onPress={() => setIsSearchVisible(false)} style={styles.closeBtn}>
              <X size={24} color="#111827" />
            </TouchableOpacity>
            <Text style={styles.searchModalTitle}>
              {searchType === 'from' ? 'Leaving from' : 'Going to'}
            </Text>
          </View>
          
          <View style={styles.searchBarContainer}>
            <Search size={20} color="#9CA3AF" style={styles.searchIcon} />
            <TextInput 
              style={styles.modalSearchInput}
              placeholder="Search by Station Name or Code"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
          </View>

          <FlatList 
            data={filteredStations}
            keyExtractor={(item) => item.code}
            keyboardShouldPersistTaps="handled"
            renderItem={({item}) => (
              <TouchableOpacity style={styles.stationRow} onPress={() => selectStation(item)}>
                <View style={styles.stationIconCircle}>
                  <Train size={20} color="#6B7280" />
                </View>
                <View style={styles.stationInfo}>
                  <Text style={styles.stationName}>{item.name}</Text>
                  <Text style={styles.stationCity}>{item.city}</Text>
                </View>
                <Text style={styles.stationCode}>{item.code}</Text>
              </TouchableOpacity>
            )}
          />
        </SafeAreaView>
      </Modal>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingTop: 16,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  topTab: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 12,
  },
  topTabActive: {
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  topTabText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  topTabTextActive: {
    color: '#111827',
    fontWeight: 'bold',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: '60%',
    height: 3,
    backgroundColor: '#2970FF',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  searchCard: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  inputWrapper: {
    marginLeft: 16,
    flex: 1,
  },
  inputLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  textInput: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginLeft: 56,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dateLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginLeft: 12,
  },
  dateShortcuts: {
    flexDirection: 'row',
    gap: 8,
  },
  dateShortcutBtn: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  shortcutText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
  },
  tatkalBadge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
  },
  tatkalText: {
    fontSize: 9,
    color: 'white',
    fontWeight: 'bold',
  },
  refundRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#F8FAFC',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#2970FF',
    borderColor: '#2970FF',
  },
  refundTexts: {
    flex: 1,
    marginLeft: 12,
  },
  refundTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
  },
  refundSub: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  bookBtn: {
    backgroundColor: '#2970FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  bookBtnText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  badge: {
    position: 'absolute',
    top: -8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 10,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  actionIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4B5563',
    textAlign: 'center',
    lineHeight: 16,
  },
  secondaryLinksGrid: {
    flexDirection: 'row',
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  secondaryItem: {
    alignItems: 'center',
    flex: 1,
    position: 'relative',
  },
  newBadge: {
    position: 'absolute',
    top: -12,
    backgroundColor: '#7C3AED',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    zIndex: 10,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
  },
  secondaryLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#4B5563',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 14,
  },

  // Modal Styles
  searchModalContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  searchModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  closeBtn: {
    padding: 4,
  },
  searchModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 16,
    color: '#111827',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    margin: 16,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  modalSearchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
  },
  stationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  stationIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  stationInfo: {
    flex: 1,
  },
  stationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  stationCity: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  stationCode: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2970FF',
  },
});
