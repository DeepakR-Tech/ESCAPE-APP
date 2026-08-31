import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Alert, ActivityIndicator, Modal, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ChevronLeft, User, Phone, Mail, MapPin, CreditCard, 
  CheckCircle, Plus, Minus, Trash2, ShieldCheck, 
  Clock, Ticket, ArrowRight, Check
} from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuthStore, API_URL } from '../../store/useAuthStore';
import axios from 'axios';

const PROOF_ID_CONFIG: Record<string, { label: string, pattern: RegExp, maxLength: number, placeholder: string, errorMsg: string }> = {
  'Aadhar': { 
    label: 'Aadhar Number', 
    pattern: /^\d{12}$/, 
    maxLength: 12, 
    placeholder: '12-digit Aadhar number',
    errorMsg: 'Aadhar must be exactly 12 digits'
  },
  'Passport': { 
    label: 'Passport Number', 
    pattern: /^[A-Z][0-9]{7}$/, 
    maxLength: 8, 
    placeholder: 'Letter followed by 7 digits',
    errorMsg: 'Invalid Passport format (e.g. A1234567)'
  },
  'Driving License': { 
    label: 'DL Number', 
    pattern: /^[A-Z0-9]{15}$/, 
    maxLength: 15, 
    placeholder: '15-character DL number',
    errorMsg: 'DL must be 15 alphanumeric characters'
  },
  'Voter ID': { 
    label: 'Voter ID', 
    pattern: /^[A-Z]{3}[0-9]{7}$/, 
    maxLength: 10, 
    placeholder: '3 letters followed by 7 digits',
    errorMsg: 'Invalid Voter ID format (e.g. ABC1234567)'
  }
};

export const BookingDetailsScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { trip } = route.params || {};
  const { user, token } = useAuthStore();

  const [contactData, setContactData] = useState({
    phoneNumber: '',
    email: user?.email || '',
    address: '',
  });

  const [travelers, setTravelers] = useState([
    { fullName: user?.name || '', proofIdType: 'Aadhar', proofIdNumber: '', age: '' }
  ]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Payment States
  const [showPayment, setShowPayment] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'summary' | 'processing' | 'success'>('summary');
  const [bookingId, setBookingId] = useState('');

  const totalPrice = (trip?.price || 0) * travelers.length;

  const addTraveler = () => {
    if (travelers.length < 5) {
      setTravelers([...travelers, { fullName: '', proofIdType: 'Aadhar', proofIdNumber: '', age: '' }]);
    }
  };

  const removeTraveler = (index: number) => {
    if (travelers.length > 1) {
      const newTravelers = [...travelers];
      newTravelers.splice(index, 1);
      setTravelers(newTravelers);
    }
  };

  const handleTravelerChange = (index: number, field: string, value: string) => {
    const newTravelers = [...travelers];
    let processedValue = value;
    
    if (field === 'proofIdNumber' && newTravelers[index].proofIdType !== 'Aadhar') {
      processedValue = value.toUpperCase();
    }
    
    newTravelers[index] = { ...newTravelers[index], [field]: processedValue };
    setTravelers(newTravelers);
    
    const errorKey = `traveler_${index}_${field}`;
    if (errors[errorKey]) {
      const newErrors = { ...errors };
      delete newErrors[errorKey];
      setErrors(newErrors);
    }
  };

  const validateTraveler = (index: number) => {
    const t = travelers[index];
    const newErrors: any = {};
    const config = PROOF_ID_CONFIG[t.proofIdType];

    if (!t.fullName || t.fullName.length < 2) {
      newErrors[`traveler_${index}_fullName`] = 'Name is too short';
    }
    if (!config.pattern.test(t.proofIdNumber)) {
      newErrors[`traveler_${index}_proofIdNumber`] = config.errorMsg;
    }

    setErrors(prev => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const handleInitiatePayment = () => {
    let isValid = true;
    const contactErrors: any = {};

    if (!/^\d{10}$/.test(contactData.phoneNumber)) {
      contactErrors['phoneNumber'] = 'Enter 10-digit mobile number';
      isValid = false;
    }
    if (!/\S+@\S+\.\S+/.test(contactData.email)) {
      contactErrors['email'] = 'Enter valid email';
      isValid = false;
    }

    travelers.forEach((_, index) => {
      if (!validateTraveler(index)) isValid = false;
    });

    if (!isValid) {
      setErrors(prev => ({ ...prev, ...contactErrors }));
      Alert.alert('Invalid Data', 'Please fix the errors in the form.');
      return;
    }

    setShowPayment(true);
    setPaymentStep('summary');
  };

  const processPayment = async () => {
    setPaymentStep('processing');
    
    try {
      const payload = {
        ...contactData,
        fullName: travelers[0].fullName,
        travelers: travelers,
        tripDetails: {
          title: trip?.title,
          description: trip?.description || trip?.desc || 'No description available.',
          price: trip?.price,
          location: trip?.location || trip?.country || 'Unknown',
          imageUrl: trip?.imageUrl || trip?.image,
        }
      };

      // Real API call
      const response = await axios.post(`${API_URL}/trips/${trip?._id || trip?.id}/book`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        setBookingId(response.data.data._id || 'ESC-' + Math.random().toString(36).substr(2, 9).toUpperCase());
        setTimeout(() => {
          setPaymentStep('success');
        }, 2000);
      }
    } catch (error: any) {
      setPaymentStep('summary');
      Alert.alert('Payment Failed', error.response?.data?.error || 'Failed to process booking');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ChevronLeft size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Traveller Details</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.tripSummary}>
            <Text style={styles.tripTitle}>{trip?.title}</Text>
            <Text style={styles.tripLocation}>{trip?.location}</Text>
            <Text style={styles.tripPrice}>Total: ₹{totalPrice.toLocaleString('en-IN')}</Text>
          </View>

          {/* Contact Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contact Information</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number *</Text>
              <View style={[styles.inputWrapper, errors.phoneNumber && styles.inputError]}>
                <Phone size={20} color="#9CA3AF" />
                <TextInput
                  style={styles.input}
                  value={contactData.phoneNumber}
                  onChangeText={(val) => setContactData({ ...contactData, phoneNumber: val })}
                  placeholder="10-digit mobile number"
                  keyboardType="phone-pad"
                  maxLength={10}
                />
              </View>
              {errors.phoneNumber && <Text style={styles.errorText}>{errors.phoneNumber}</Text>}
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address *</Text>
              <View style={[styles.inputWrapper, errors.email && styles.inputError]}>
                <Mail size={20} color="#9CA3AF" />
                <TextInput
                  style={styles.input}
                  value={contactData.email}
                  onChangeText={(val) => setContactData({ ...contactData, email: val })}
                  placeholder="Enter email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>
          </View>

          {/* Travelers Details */}
          {travelers.map((traveler, index) => (
            <View key={index} style={[styles.section, { marginTop: 24 }]}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Traveler {index + 1} {index === 0 ? '(Primary)' : ''}</Text>
                {index > 0 && (
                  <TouchableOpacity onPress={() => removeTraveler(index)}>
                    <Trash2 size={20} color="#EF4444" />
                  </TouchableOpacity>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full Name *</Text>
                <View style={[styles.inputWrapper, errors[`traveler_${index}_fullName`] && styles.inputError]}>
                  <User size={20} color="#9CA3AF" />
                  <TextInput
                    style={styles.input}
                    value={traveler.fullName}
                    onChangeText={(val) => handleTravelerChange(index, 'fullName', val)}
                    placeholder="Enter full name"
                  />
                </View>
                {errors[`traveler_${index}_fullName`] && <Text style={styles.errorText}>{errors[`traveler_${index}_fullName`]}</Text>}
              </View>

              <Text style={styles.label}>Select ID Type *</Text>
              <View style={styles.idTypeGrid}>
                {Object.keys(PROOF_ID_CONFIG).map((type) => (
                  <TouchableOpacity 
                    key={type} 
                    style={[styles.idTypeBtn, traveler.proofIdType === type && styles.idTypeBtnActive]}
                    onPress={() => handleTravelerChange(index, 'proofIdType', type)}
                  >
                    <Text style={[styles.idTypeText, traveler.proofIdType === type && styles.idTypeTextActive]}>{type}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={[styles.inputGroup, { marginTop: 16 }]}>
                <Text style={styles.label}>{traveler.proofIdType} Number *</Text>
                <View style={[styles.inputWrapper, errors[`traveler_${index}_proofIdNumber`] && styles.inputError]}>
                  <CreditCard size={20} color="#9CA3AF" />
                  <TextInput
                    style={styles.input}
                    value={traveler.proofIdNumber}
                    onChangeText={(val) => handleTravelerChange(index, 'proofIdNumber', val)}
                    placeholder={PROOF_ID_CONFIG[traveler.proofIdType].placeholder}
                    maxLength={PROOF_ID_CONFIG[traveler.proofIdType].maxLength}
                    autoCapitalize="characters"
                  />
                </View>
                {errors[`traveler_${index}_proofIdNumber`] && <Text style={styles.errorText}>{errors[`traveler_${index}_proofIdNumber`]}</Text>}
              </View>
            </View>
          ))}

          {travelers.length < 5 && (
            <TouchableOpacity style={styles.addBtn} onPress={addTraveler}>
              <Plus size={20} color="#2970FF" />
              <Text style={styles.addBtnText}>Add Another Traveler</Text>
            </TouchableOpacity>
          )}

          <View style={styles.infoBox}>
            <ShieldCheck size={20} color="#2970FF" />
            <Text style={styles.infoText}>Your data is secured with end-to-end encryption. Each traveler must have a valid ID proof for check-in.</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={{ marginBottom: 16 }}>
          <Text style={styles.footerPrice}>Total: ₹{totalPrice.toLocaleString('en-IN')}</Text>
          <Text style={styles.footerSubtext}>Incl. all taxes & fees</Text>
        </View>
        <TouchableOpacity 
          style={styles.confirmBtn}
          onPress={handleInitiatePayment}
        >
          <Text style={styles.confirmBtnText}>Proceed to Payment ({travelers.length})</Text>
        </TouchableOpacity>
      </View>

      {/* Payment Gateway Modal */}
      <Modal visible={showPayment} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {paymentStep === 'summary' && (
              <View>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Order Summary</Text>
                  <TouchableOpacity onPress={() => setShowPayment(false)}>
                    <Trash2 size={24} color="#9CA3AF" />
                  </TouchableOpacity>
                </View>
                
                <View style={styles.summaryCard}>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Trip</Text>
                    <Text style={styles.summaryValue}>{trip?.title}</Text>
                  </View>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Travelers</Text>
                    <Text style={styles.summaryValue}>{travelers.length}</Text>
                  </View>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Price per person</Text>
                    <Text style={styles.summaryValue}>₹{trip?.price.toLocaleString('en-IN')}</Text>
                  </View>
                  <View style={[styles.summaryRow, styles.totalRow]}>
                    <Text style={styles.totalLabel}>Grand Total</Text>
                    <Text style={styles.totalValue}>₹{totalPrice.toLocaleString('en-IN')}</Text>
                  </View>
                </View>

                <View style={styles.paymentMethod}>
                  <Text style={styles.sectionTitle}>Payment Method</Text>
                  <View style={styles.methodCard}>
                    <CreditCard size={24} color="#2970FF" />
                    <View style={{ marginLeft: 12 }}>
                      <Text style={styles.methodTitle}>Saved Card (Secure)</Text>
                      <Text style={styles.methodSub}>XXXX XXXX XXXX 4242</Text>
                    </View>
                    <View style={{ flex: 1 }} />
                    <CheckCircle size={20} color="#10B981" />
                  </View>
                </View>

                <TouchableOpacity style={styles.payBtn} onPress={processPayment}>
                  <ShieldCheck size={20} color="white" />
                  <Text style={styles.payBtnText}>Pay Securely ₹{totalPrice.toLocaleString('en-IN')}</Text>
                </TouchableOpacity>
              </View>
            )}

            {paymentStep === 'processing' && (
              <View style={styles.processingContainer}>
                <ActivityIndicator size="large" color="#2970FF" />
                <Text style={styles.processingTitle}>Processing Payment...</Text>
                <Text style={styles.processingSub}>Please do not refresh or close the app</Text>
                <View style={styles.securityBadge}>
                  <ShieldCheck size={16} color="#6B7280" />
                  <Text style={styles.securityText}>Secured by EscapePay</Text>
                </View>
              </View>
            )}

            {paymentStep === 'success' && (
              <View style={styles.successContainer}>
                <View style={styles.successIcon}>
                  <Check size={40} color="white" />
                </View>
                <Text style={styles.successTitle}>Booking Confirmed!</Text>
                <Text style={styles.successSub}>Your adventure starts soon.</Text>
                
                <View style={styles.receiptCard}>
                  <View style={styles.receiptRow}>
                    <Text style={styles.receiptLabel}>Booking ID</Text>
                    <Text style={styles.receiptValue}>{bookingId}</Text>
                  </View>
                  <View style={styles.receiptRow}>
                    <Text style={styles.receiptLabel}>Trip</Text>
                    <Text style={styles.receiptValue}>{trip?.title}</Text>
                  </View>
                  <View style={styles.receiptRow}>
                    <Text style={styles.receiptLabel}>Travelers</Text>
                    <Text style={styles.receiptValue}>{travelers.length}</Text>
                  </View>
                  <View style={styles.receiptRow}>
                    <Text style={styles.receiptLabel}>Total Paid</Text>
                    <Text style={styles.receiptValue}>₹{totalPrice.toLocaleString('en-IN')}</Text>
                  </View>
                </View>

                <TouchableOpacity 
                  style={styles.doneBtn} 
                  onPress={() => {
                    setShowPayment(false);
                    navigation.navigate('Main', { screen: 'MyTrips' });
                  }}
                >
                  <Text style={styles.doneBtnText}>View My Bookings</Text>
                  <ArrowRight size={20} color="white" />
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
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  backBtn: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  scrollView: { flex: 1 },
  content: { padding: 20 },
  tripSummary: { backgroundColor: '#111827', padding: 20, borderRadius: 16, marginBottom: 24 },
  tripTitle: { fontSize: 20, fontWeight: 'bold', color: 'white' },
  tripLocation: { fontSize: 14, color: '#9CA3AF', marginTop: 4 },
  tripPrice: { fontSize: 20, fontWeight: 'bold', color: '#2970FF', marginTop: 12 },
  section: { backgroundColor: 'white', padding: 20, borderRadius: 16, elevation: 1 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#4B5563', marginBottom: 8 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, paddingHorizontal: 12 },
  inputError: { borderColor: '#EF4444', backgroundColor: '#FEF2F2' },
  errorText: { color: '#EF4444', fontSize: 12, marginTop: 4, marginLeft: 4, fontWeight: '500' },
  input: { flex: 1, paddingVertical: 12, marginLeft: 10, fontSize: 16, color: '#111827' },
  idTypeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  idTypeBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: 'white' },
  idTypeBtnActive: { backgroundColor: '#EBF5FF', borderColor: '#2970FF' },
  idTypeText: { fontSize: 13, color: '#6B7280', fontWeight: '500' },
  idTypeTextActive: { color: '#2970FF', fontWeight: 'bold' },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white', padding: 16, borderRadius: 16, marginTop: 24, borderStyle: 'dashed', borderWidth: 1, borderColor: '#2970FF' },
  addBtnText: { color: '#2970FF', fontWeight: 'bold', marginLeft: 8 },
  infoBox: { flexDirection: 'row', backgroundColor: '#EFF6FF', padding: 16, borderRadius: 12, marginTop: 24, alignItems: 'center' },
  infoText: { flex: 1, marginLeft: 12, fontSize: 13, color: '#1D4ED8', lineHeight: 18 },
  footer: { padding: 20, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  footerPrice: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  footerSubtext: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  confirmBtn: { backgroundColor: '#111827', paddingVertical: 16, borderRadius: 16, alignItems: 'center', marginTop: 12 },
  confirmBtnText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  
  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: 'white', borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 24, paddingBottom: 40, minHeight: 450 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: '#111827' },
  summaryCard: { backgroundColor: '#F9FAFB', padding: 20, borderRadius: 20, marginBottom: 24 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryLabel: { fontSize: 14, color: '#6B7280' },
  summaryValue: { fontSize: 14, fontWeight: '600', color: '#111827' },
  totalRow: { borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingTop: 12, marginTop: 4 },
  totalLabel: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: '#2970FF' },
  paymentMethod: { marginBottom: 24 },
  methodCard: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#F0F7FF', borderRadius: 16, borderWidth: 1, borderColor: '#2970FF' },
  methodTitle: { fontSize: 14, fontWeight: 'bold', color: '#111827' },
  methodSub: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  payBtn: { backgroundColor: '#2970FF', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 20, gap: 10 },
  payBtnText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  
  // Processing
  processingContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40 },
  processingTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827', marginTop: 20 },
  processingSub: { fontSize: 14, color: '#6B7280', marginTop: 8 },
  securityBadge: { flexDirection: 'row', alignItems: 'center', marginTop: 40, gap: 6 },
  securityText: { fontSize: 12, color: '#9CA3AF', fontWeight: '500' },
  
  // Success
  successContainer: { alignItems: 'center', paddingVertical: 20 },
  successIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#10B981', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  successTitle: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  successSub: { fontSize: 15, color: '#6B7280', marginTop: 8, marginBottom: 32 },
  receiptCard: { width: '100%', backgroundColor: '#F9FAFB', padding: 20, borderRadius: 20, marginBottom: 32, borderStyle: 'dashed', borderWidth: 1, borderColor: '#E5E7EB' },
  receiptRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  receiptLabel: { fontSize: 13, color: '#6B7280' },
  receiptValue: { fontSize: 13, fontWeight: 'bold', color: '#111827' },
  doneBtn: { width: '100%', backgroundColor: '#111827', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 20, gap: 10 },
  doneBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
