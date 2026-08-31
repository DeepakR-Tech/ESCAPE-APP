import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Modal, TextInput, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ArrowLeft, Check, CheckSquare, Square, X, Plus, UtensilsCrossed } from 'lucide-react-native';

interface Passenger {
  id: string;
  name: string;
  age: string;
  gender: string;
  seatPref: string;
  foodPref: string;
  idType?: string;
  idNumber?: string;
}

export const TrainPassengerScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation();
  
  // These would typically come from route params based on what was selected in TrainListScreen
  const { 
    trainNumber = '20627',
    trainName = 'Ms Ncj Vb Exp',
    trainClassCode = 'CC',
    date = '25 May',
    fromStation = 'MS-Chennai Egmore',
    toStation = 'VM-Villupuram Junction',
    availability = 'GNWL232/WL115'
  } = route.params || {};

  const [savedPassengers, setSavedPassengers] = useState<Passenger[]>([
    { id: '1', name: 'Raje B', age: '52', gender: 'Male', seatPref: 'Window Side', foodPref: 'Tea/Coffee' },
    { id: '2', name: 'R Deepak', age: '22', gender: 'Male', seatPref: 'Window Side', foodPref: 'Tea/Coffee' },
  ]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isVegDefault, setIsVegDefault] = useState(true);
  
  // Modal State
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isAddPassengerVisible, setIsAddPassengerVisible] = useState(false);
  
  // New Passenger Form State
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('');
  const [newGender, setNewGender] = useState('');
  const [newSeatPref, setNewSeatPref] = useState('No Preference');
  const [newIdType, setNewIdType] = useState('Aadhar Card');
  const [newIdNumber, setNewIdNumber] = useState('');

  const togglePassengerSelection = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]);
  };

  const handleAddNewPassenger = () => {
    if (!newName || !newAge || !newIdNumber) return;
    
    const newPassenger: Passenger = {
      id: Date.now().toString(),
      name: newName,
      age: newAge,
      gender: newGender || 'Male',
      seatPref: newSeatPref,
      foodPref: isVegDefault ? 'Veg' : 'Non-Veg',
      idType: newIdType,
      idNumber: newIdNumber
    };
    
    setSavedPassengers([...savedPassengers, newPassenger]);
    setSelectedIds([...selectedIds, newPassenger.id]);
    setIsAddPassengerVisible(false);
    
    // Clear form
    setNewName(''); setNewAge(''); setNewIdNumber('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft size={24} color="#111827" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{trainNumber} {trainName}</Text>
          <Text style={styles.headerSubtitle}>{trainClassCode} • GN • {date}</Text>
        </View>
      </View>
      
      <View style={styles.availabilityBanner}>
        <Text style={styles.availabilityText}>Current Availability - <Text style={styles.wlText}>{availability}</Text></Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Boarding Station */}
        <Text style={styles.sectionTitle}>Boarding Station</Text>
        <View style={styles.boardingCard}>
          <View style={styles.boardingDetailsHeader}>
            <Text style={styles.boardingLabel}>Boarding Details</Text>
          </View>
          <View style={styles.boardingRow}>
            <Text style={styles.boardingStationText}>{fromStation} ({date})</Text>
            <TouchableOpacity>
              <Text style={styles.changeText}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.routeBanner}>
          <Text style={styles.routeBannerText}>
            You are booking this train between <Text style={{fontWeight:'bold'}}>({fromStation})</Text> to <Text style={{fontWeight:'bold'}}>({toStation})</Text>
          </Text>
        </View>

        {/* Select Passengers */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Select Passengers</Text>
          <Text style={styles.selectionCount}>{selectedIds.length}/6 Selected</Text>
        </View>

        {/* Food Preference Banner */}
        <TouchableOpacity 
          style={styles.foodBanner} 
          activeOpacity={0.8}
          onPress={() => setIsVegDefault(!isVegDefault)}
        >
          <UtensilsCrossed size={20} color="#4B5563" style={{marginTop: 4}} />
          <Text style={styles.foodBannerText}>
            As per IRCTC, veg food is opted by default. You can unselect it if not required.
          </Text>
          <View style={[styles.checkbox, isVegDefault && styles.checkboxChecked]}>
            {isVegDefault && <Check size={14} color="white" />}
          </View>
        </TouchableOpacity>

        {/* Display Currently Selected Passengers (Preview) */}
        {savedPassengers.filter(p => selectedIds.includes(p.id)).map(p => (
          <View key={p.id} style={styles.passengerPreviewCard}>
            <View style={styles.passengerPreviewLeft}>
              <Text style={styles.passengerName}>{p.name}</Text>
              <Text style={styles.passengerDetails}>{p.gender} • {p.age} • {p.seatPref}</Text>
              {p.idNumber && <Text style={styles.passengerDetailsId}>ID: {p.idType} ({p.idNumber})</Text>}
            </View>
            <TouchableOpacity onPress={() => setIsModalVisible(true)}>
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity style={styles.addPassengerBtn} onPress={() => setIsModalVisible(true)}>
          <Plus size={20} color="#2970FF" />
          <Text style={styles.addPassengerText}>Select / Add New Passenger</Text>
        </TouchableOpacity>

      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.continueBtn} 
          onPress={() => {
            if (selectedIds.length === 0) {
              Alert.alert('Error', 'Please select at least one passenger');
              return;
            }
            Alert.alert('Success', `Redirecting to payment for ${selectedIds.length} passenger(s)...`, [
              { text: 'OK', onPress: () => navigation.navigate('Main') }
            ]);
          }}
        >
          <Text style={styles.continueBtnText}>Continue to Payment</Text>
        </TouchableOpacity>
      </View>

      {/* Saved Passengers Modal */}
      <Modal visible={isModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalTitle}>Saved Passengers</Text>
              <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                <X size={24} color="#111827" />
              </TouchableOpacity>
            </View>
            <View style={styles.modalDivider} />
            
            <ScrollView style={{maxHeight: 400}}>
              {savedPassengers.map(p => {
                const isSelected = selectedIds.includes(p.id);
                return (
                  <TouchableOpacity 
                    key={p.id} 
                    style={styles.modalPassengerRow}
                    onPress={() => togglePassengerSelection(p.id)}
                  >
                    <TouchableOpacity onPress={() => togglePassengerSelection(p.id)}>
                      {isSelected ? <CheckSquare size={24} color="#2970FF" /> : <Square size={24} color="#9CA3AF" />}
                    </TouchableOpacity>
                    <View style={styles.modalPassengerInfo}>
                      <Text style={styles.passengerName}>{p.name}</Text>
                      <Text style={styles.passengerDetails}>{p.gender} • {p.age} • {p.seatPref} • {p.foodPref}</Text>
                    </View>
                    <TouchableOpacity>
                      <Text style={styles.editText}>Edit</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                );
              })}
              
              <TouchableOpacity style={styles.modalAddNewBtn} onPress={() => setIsAddPassengerVisible(true)}>
                <Plus size={18} color="#2970FF" />
                <Text style={styles.addPassengerText}>Add New Passenger</Text>
              </TouchableOpacity>
            </ScrollView>

            <TouchableOpacity style={styles.modalSelectBtn} onPress={() => setIsModalVisible(false)}>
              <Text style={styles.modalSelectBtnText}>Select Passengers</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Add New Passenger Modal */}
      <Modal visible={isAddPassengerVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalTitle}>Add New Passenger</Text>
              <TouchableOpacity onPress={() => setIsAddPassengerVisible(false)}>
                <X size={24} color="#111827" />
              </TouchableOpacity>
            </View>
            <View style={styles.modalDivider} />
            
            <ScrollView style={{maxHeight: 500}}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <TextInput style={styles.input} value={newName} onChangeText={setNewName} placeholder="Enter full name" />
              </View>
              
              <View style={{flexDirection: 'row', gap: 16}}>
                <View style={[styles.inputGroup, {flex: 1}]}>
                  <Text style={styles.inputLabel}>Age</Text>
                  <TextInput style={styles.input} value={newAge} onChangeText={setNewAge} keyboardType="numeric" placeholder="e.g. 25" />
                </View>
                <View style={[styles.inputGroup, {flex: 1}]}>
                  <Text style={styles.inputLabel}>Gender</Text>
                  <TextInput style={styles.input} value={newGender} onChangeText={setNewGender} placeholder="Male/Female" />
                </View>
              </View>

              {/* ID Proof Section */}
              <View style={styles.idProofContainer}>
                <Text style={styles.idProofTitle}>ID Verification</Text>
                <Text style={styles.idProofSub}>Required for confirmation</Text>
                
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>ID Type</Text>
                  <TextInput style={styles.input} value={newIdType} onChangeText={setNewIdType} placeholder="Aadhar Card, PAN, etc." />
                </View>
                
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>ID Number</Text>
                  <TextInput style={styles.input} value={newIdNumber} onChangeText={setNewIdNumber} placeholder="Enter ID number" />
                </View>
              </View>
              
              <TouchableOpacity style={styles.modalSelectBtn} onPress={handleAddNewPassenger}>
                <Text style={styles.modalSelectBtnText}>Save & Add Passenger</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', paddingHorizontal: 16, paddingVertical: 16, paddingTop: 48 },
  backBtn: { marginRight: 16 },
  headerInfo: { flex: 1, alignItems: 'center' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  headerSubtitle: { fontSize: 13, color: '#4B5563', marginTop: 2 },
  availabilityBanner: { backgroundColor: '#ECFDF5', paddingVertical: 10, alignItems: 'center' },
  availabilityText: { color: '#059669', fontSize: 14, fontWeight: '500' },
  wlText: { fontWeight: 'bold' },
  content: { padding: 16, paddingBottom: 100 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  selectionCount: { fontSize: 13, color: '#6B7280', fontWeight: '500' },
  boardingCard: { backgroundColor: 'white', borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', padding: 16, marginTop: 12 },
  boardingDetailsHeader: { position: 'absolute', top: -10, left: 16, backgroundColor: '#F9FAFB', paddingHorizontal: 4 },
  boardingLabel: { fontSize: 12, color: '#6B7280' },
  boardingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  boardingStationText: { fontSize: 16, color: '#111827', fontWeight: '500' },
  changeText: { color: '#2970FF', fontSize: 15, fontWeight: '600' },
  routeBanner: { backgroundColor: '#FEF3C7', padding: 16, borderRadius: 12, marginTop: 12 },
  routeBannerText: { color: '#92400E', fontSize: 13, lineHeight: 20 },
  foodBanner: { flexDirection: 'row', backgroundColor: '#E5E7EB', padding: 16, borderRadius: 12, marginBottom: 16, alignItems: 'flex-start' },
  foodBannerText: { flex: 1, marginLeft: 12, fontSize: 13, color: '#374151', lineHeight: 20 },
  checkbox: { width: 20, height: 20, borderRadius: 4, borderWidth: 2, borderColor: '#9CA3AF', alignItems: 'center', justifyContent: 'center', marginLeft: 12, marginTop: 2 },
  checkboxChecked: { backgroundColor: '#2970FF', borderColor: '#2970FF' },
  addPassengerBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, backgroundColor: 'white', borderRadius: 12, borderWidth: 1, borderColor: '#D1D5DB', borderStyle: 'dashed' },
  addPassengerText: { color: '#2970FF', fontSize: 15, fontWeight: '600', marginLeft: 8 },
  passengerPreviewCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 12 },
  passengerPreviewLeft: { flex: 1 },
  passengerName: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  passengerDetails: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  passengerDetailsId: { fontSize: 12, color: '#10B981', marginTop: 4, fontWeight: '500' },
  editText: { color: '#2970FF', fontSize: 14, fontWeight: '600' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', padding: 16, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  continueBtn: { backgroundColor: '#2970FF', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  continueBtnText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: 'white', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40 },
  modalHeaderRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', position: 'relative' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  modalDivider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 16 },
  modalPassengerRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  modalPassengerInfo: { flex: 1, marginLeft: 16 },
  modalAddNewBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 20 },
  modalSelectBtn: { backgroundColor: '#2970FF', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 24 },
  modalSelectBtnText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  inputGroup: { marginBottom: 16 },
  inputLabel: { fontSize: 13, color: '#4B5563', marginBottom: 8, fontWeight: '500' },
  input: { backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: '#111827' },
  idProofContainer: { backgroundColor: '#F3F4F6', padding: 16, borderRadius: 12, marginTop: 8 },
  idProofTitle: { fontSize: 15, fontWeight: 'bold', color: '#111827' },
  idProofSub: { fontSize: 12, color: '#6B7280', marginBottom: 16 },
});
