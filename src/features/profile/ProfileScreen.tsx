import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, Image, 
  ScrollView, SafeAreaView, Modal, TextInput, Switch, Alert 
} from 'react-native';
import { useAuthStore } from '../../store/useAuthStore';
import { 
  Settings, LogOut, ChevronRight, User, 
  Shield, CreditCard, Bell, X, Trash2 
} from 'lucide-react-native';
import * as LocalAuthentication from 'expo-local-authentication';

export const ProfileScreen = () => {
  const { user, logout, updateUser, isDarkMode, toggleDarkMode } = useAuthStore();
  const darkMode = isDarkMode;
  const [activeModal, setActiveModal] = useState<'personal' | 'security' | 'payment' | 'notifications' | 'settings' | null>(null);

  // Form states
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || '');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Notification states
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);

  // App Settings states
  const [biometrics, setBiometrics] = useState(true);
  const [language, setLanguage] = useState('English');

  // Payment states
  const [cards, setCards] = useState([
    { id: '1', brand: 'Visa', last4: '4242', expiry: '12/28' },
    { id: '2', brand: 'Mastercard', last4: '8899', expiry: '05/27' }
  ]);
  const [newCardNumber, setNewCardNumber] = useState('');
  const [newCardExpiry, setNewCardExpiry] = useState('');
  const [newCardCvv, setNewCardCvv] = useState('');

  const theme = {
    background: darkMode ? '#111827' : '#FFFFFF',
    text: darkMode ? '#F9FAFB' : '#111827',
    subText: darkMode ? '#9CA3AF' : '#6B7280',
    cardBg: darkMode ? '#1F2937' : '#F9FAFB',
    cardBorder: darkMode ? '#374151' : '#F3F4F6',
    border: darkMode ? '#374151' : '#F3F4F6',
    inputBg: darkMode ? '#1F2937' : '#F9FAFB',
    modalBg: darkMode ? '#111827' : '#FFFFFF',
    avatarBorder: darkMode ? '#1F2937' : '#F9FAFB',
    roleText: 'white',
    menuText: darkMode ? '#E5E7EB' : '#374151',
  };

  const handleToggleBiometrics = async (value: boolean) => {
    if (value) {
      try {
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        if (!hasHardware) {
          Alert.alert('Not Supported', 'Your device does not support biometric authentication.');
          setBiometrics(false);
          return;
        }

        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        if (!isEnrolled) {
          Alert.alert('Not Configured', 'Please set up Face ID or Fingerprint in your device settings.');
          setBiometrics(false);
          return;
        }

        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Authenticate with Face ID / Touch ID to enable security',
          fallbackLabel: 'Enter Passcode',
          disableDeviceFallback: false,
        });

        if (result.success) {
          setBiometrics(true);
          Alert.alert('Success', 'Biometric Authentication enabled successfully!');
        } else {
          setBiometrics(false);
        }
      } catch (error) {
        console.error('Biometric Error:', error);
        Alert.alert('Error', 'An error occurred during biometric setup.');
        setBiometrics(false);
      }
    } else {
      setBiometrics(false);
      Alert.alert('Disabled', 'Biometric Authentication disabled.');
    }
  };

  const openModal = (type: 'personal' | 'security' | 'payment' | 'notifications' | 'settings') => {
    if (type === 'personal') {
      setName(user?.name || '');
      setEmail(user?.email || '');
      setPhoneNumber(user?.phoneNumber || '');
    }
    setActiveModal(type);
  };

  const MenuItem = ({ icon: Icon, title, color, onPress }: { icon: any, title: string, color: string, onPress: () => void }) => (
    <TouchableOpacity style={[styles.menuItem, { borderColor: theme.border }]} onPress={onPress}>
      <View style={[styles.iconCircle, { backgroundColor: color + '10' }]}>
        <Icon size={22} color={color} />
      </View>
      <Text style={[styles.menuTitle, { color: theme.menuText }]}>{title}</Text>
      <ChevronRight size={20} color={darkMode ? '#4B5563' : '#D1D5DB'} />
    </TouchableOpacity>
  );

  const renderPersonalForm = () => (
    <View style={styles.formContainer}>
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.menuText }]}>Full Name</Text>
        <TextInput 
          value={name} 
          onChangeText={setName} 
          style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]} 
          placeholder="Your full name"
          placeholderTextColor={darkMode ? '#4B5563' : '#9CA3AF'}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.menuText }]}>Email Address</Text>
        <TextInput 
          value={email} 
          onChangeText={setEmail} 
          keyboardType="email-address" 
          autoCapitalize="none"
          style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]} 
          placeholder="your.email@example.com"
          placeholderTextColor={darkMode ? '#4B5563' : '#9CA3AF'}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.menuText }]}>Phone Number</Text>
        <TextInput 
          value={phoneNumber} 
          onChangeText={setPhoneNumber} 
          keyboardType="phone-pad" 
          style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]} 
          placeholder="9876543210"
          placeholderTextColor={darkMode ? '#4B5563' : '#9CA3AF'}
        />
      </View>

      <TouchableOpacity 
        style={styles.saveBtn} 
        onPress={() => {
          if (!name.trim()) {
            Alert.alert('Error', 'Please enter your name');
            return;
          }
          if (!email.trim() || !email.includes('@')) {
            Alert.alert('Error', 'Please enter a valid email address');
            return;
          }
          updateUser(name, email, phoneNumber);
          setActiveModal(null);
          Alert.alert('Success', 'Profile updated successfully!');
        }}
      >
        <Text style={styles.saveBtnText}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );

  const renderSecurityForm = () => (
    <View style={styles.formContainer}>
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.menuText }]}>Current Password</Text>
        <TextInput 
          value={currentPassword} 
          onChangeText={setCurrentPassword} 
          secureTextEntry
          style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]} 
          placeholder="••••••••"
          placeholderTextColor={darkMode ? '#4B5563' : '#9CA3AF'}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.menuText }]}>New Password</Text>
        <TextInput 
          value={newPassword} 
          onChangeText={setNewPassword} 
          secureTextEntry
          style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]} 
          placeholder="Minimum 6 characters"
          placeholderTextColor={darkMode ? '#4B5563' : '#9CA3AF'}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.menuText }]}>Confirm New Password</Text>
        <TextInput 
          value={confirmPassword} 
          onChangeText={setConfirmPassword} 
          secureTextEntry
          style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]} 
          placeholder="••••••••"
          placeholderTextColor={darkMode ? '#4B5563' : '#9CA3AF'}
        />
      </View>

      <TouchableOpacity 
        style={styles.saveBtn} 
        onPress={() => {
          if (!currentPassword) {
            Alert.alert('Error', 'Please enter your current password');
            return;
          }
          if (newPassword.length < 6) {
            Alert.alert('Error', 'New password must be at least 6 characters long');
            return;
          }
          if (newPassword !== confirmPassword) {
            Alert.alert('Error', 'New passwords do not match');
            return;
          }
          setCurrentPassword('');
          setNewPassword('');
          setConfirmPassword('');
          setActiveModal(null);
          Alert.alert('Success', 'Password updated successfully!');
        }}
      >
        <Text style={styles.saveBtnText}>Update Password</Text>
      </TouchableOpacity>
    </View>
  );

  const renderPaymentDetails = () => {
    const handleAddCard = () => {
      if (newCardNumber.length < 16) {
        Alert.alert('Error', 'Please enter a valid 16-digit card number');
        return;
      }
      if (!newCardExpiry.includes('/')) {
        Alert.alert('Error', 'Please enter expiry in MM/YY format');
        return;
      }
      if (newCardCvv.length < 3) {
        Alert.alert('Error', 'Please enter a valid 3-digit CVV');
        return;
      }
      
      const newCard = {
        id: Date.now().toString(),
        brand: newCardNumber.startsWith('4') ? 'Visa' : 'Mastercard',
        last4: newCardNumber.slice(-4),
        expiry: newCardExpiry
      };

      setCards([...cards, newCard]);
      setNewCardNumber('');
      setNewCardExpiry('');
      setNewCardCvv('');
      Alert.alert('Success', 'Payment method added successfully!');
    };

    const handleDeleteCard = (id: string) => {
      setCards(cards.filter(c => c.id !== id));
    };

    return (
      <View style={styles.formContainer}>
        <Text style={[styles.subLabel, { color: theme.text }]}>Saved Cards</Text>
        {cards.length === 0 ? (
          <Text style={[styles.emptyText, { color: theme.subText }]}>No cards saved yet.</Text>
        ) : (
          cards.map(card => (
            <View key={card.id} style={[styles.cardRow, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <View style={styles.cardInfo}>
                <CreditCard size={20} color="#2970FF" />
                <Text style={[styles.cardText, { color: theme.menuText }]}>{card.brand} •••• {card.last4}</Text>
                <Text style={[styles.cardExpiry, { color: theme.subText }]}>Exp: {card.expiry}</Text>
              </View>
              <TouchableOpacity onPress={() => handleDeleteCard(card.id)}>
                <Trash2 size={16} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ))
        )}

        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        
        <Text style={[styles.subLabel, { color: theme.text }]}>Add New Card</Text>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: theme.menuText }]}>Card Number</Text>
          <TextInput 
            value={newCardNumber} 
            onChangeText={setNewCardNumber} 
            keyboardType="number-pad" 
            maxLength={16}
            style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]} 
            placeholder="1234 5678 9101 1121"
            placeholderTextColor={darkMode ? '#4B5563' : '#9CA3AF'}
          />
        </View>

        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={[styles.label, { color: theme.menuText }]}>Expiry Date</Text>
            <TextInput 
              value={newCardExpiry} 
              onChangeText={setNewCardExpiry} 
              maxLength={5}
              style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]} 
              placeholder="MM/YY"
              placeholderTextColor={darkMode ? '#4B5563' : '#9CA3AF'}
            />
          </View>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={[styles.label, { color: theme.menuText }]}>CVV</Text>
            <TextInput 
              value={newCardCvv} 
              onChangeText={setNewCardCvv} 
              keyboardType="number-pad" 
              maxLength={3}
              secureTextEntry
              style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]} 
              placeholder="123"
              placeholderTextColor={darkMode ? '#4B5563' : '#9CA3AF'}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleAddCard}>
          <Text style={styles.saveBtnText}>Add Card</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderNotificationToggles = () => (
    <View style={styles.formContainer}>
      <View style={[styles.toggleRow, { borderBottomColor: theme.border }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.toggleTitle, { color: theme.menuText }]}>Email Notifications</Text>
          <Text style={[styles.toggleDesc, { color: theme.subText }]}>Receive travel itineraries & receipts via email</Text>
        </View>
        <Switch 
          value={emailNotifications} 
          onValueChange={setEmailNotifications} 
          trackColor={{ false: darkMode ? '#374151' : '#E5E7EB', true: '#BFDBFE' }}
          thumbColor={emailNotifications ? '#2970FF' : (darkMode ? '#4B5563' : '#F3F4F6')}
        />
      </View>

      <View style={[styles.toggleRow, { borderBottomColor: theme.border }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.toggleTitle, { color: theme.menuText }]}>Push Notifications</Text>
          <Text style={[styles.toggleDesc, { color: theme.subText }]}>Receive trip updates & guide messages in real-time</Text>
        </View>
        <Switch 
          value={pushNotifications} 
          onValueChange={setPushNotifications} 
          trackColor={{ false: darkMode ? '#374151' : '#E5E7EB', true: '#BFDBFE' }}
          thumbColor={pushNotifications ? '#2970FF' : (darkMode ? '#4B5563' : '#F3F4F6')}
        />
      </View>

      <View style={[styles.toggleRow, { borderBottomColor: theme.border }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.toggleTitle, { color: theme.menuText }]}>SMS Notifications</Text>
          <Text style={[styles.toggleDesc, { color: theme.subText }]}>Receive critical status updates via SMS text</Text>
        </View>
        <Switch 
          value={smsNotifications} 
          onValueChange={setSmsNotifications} 
          trackColor={{ false: darkMode ? '#374151' : '#E5E7EB', true: '#BFDBFE' }}
          thumbColor={smsNotifications ? '#2970FF' : (darkMode ? '#4B5563' : '#F3F4F6')}
        />
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={() => {
        setActiveModal(null);
        Alert.alert('Success', 'Notification settings saved successfully!');
      }}>
        <Text style={styles.saveBtnText}>Save Preferences</Text>
      </TouchableOpacity>
    </View>
  );

  const renderAppSettingsToggles = () => (
    <View style={styles.formContainer}>
      <View style={[styles.toggleRow, { borderBottomColor: theme.border }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.toggleTitle, { color: theme.menuText }]}>Dark Mode</Text>
          <Text style={[styles.toggleDesc, { color: theme.subText }]}>Switch to a premium dark-themed interface</Text>
        </View>
        <Switch 
          value={darkMode} 
          onValueChange={toggleDarkMode} 
          trackColor={{ false: darkMode ? '#374151' : '#E5E7EB', true: '#BFDBFE' }}
          thumbColor={darkMode ? '#2970FF' : (darkMode ? '#4B5563' : '#F3F4F6')}
        />
      </View>

      <View style={[styles.toggleRow, { borderBottomColor: theme.border }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.toggleTitle, { color: theme.menuText }]}>Biometric Authentication</Text>
          <Text style={[styles.toggleDesc, { color: theme.subText }]}>Use Face ID / Fingerprint to secure your bookings</Text>
        </View>
        <Switch 
          value={biometrics} 
          onValueChange={handleToggleBiometrics} 
          trackColor={{ false: darkMode ? '#374151' : '#E5E7EB', true: '#BFDBFE' }}
          thumbColor={biometrics ? '#2970FF' : (darkMode ? '#4B5563' : '#F3F4F6')}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: theme.menuText, marginTop: 12 }]}>Default Language</Text>
        <View style={styles.langSelectorRow}>
          {['English', 'Spanish', 'Hindi', 'French'].map(langOption => (
            <TouchableOpacity 
              key={langOption} 
              style={[
                styles.langChip, 
                { backgroundColor: theme.cardBg, borderColor: theme.border },
                language === langOption && styles.langChipActive
              ]}
              onPress={() => setLanguage(langOption)}
            >
              <Text style={[styles.langChipText, language === langOption && styles.langChipTextActive]}>
                {langOption}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={() => {
        setActiveModal(null);
      }}>
        <Text style={styles.saveBtnText}>Done</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Profile Header */}
        <View style={[styles.header, { borderColor: theme.border }]}>
          <View style={styles.avatarWrapper}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200' }} 
              style={[styles.avatar, { borderColor: theme.avatarBorder }]} 
            />
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>{user?.role}</Text>
            </View>
          </View>
          <Text style={[styles.name, { color: theme.text }]}>{user?.name || 'Traveler'}</Text>
          <Text style={[styles.email, { color: theme.subText }]}>{user?.email}</Text>
          
          <TouchableOpacity style={[styles.editBtn, { backgroundColor: theme.cardBg, borderColor: theme.border }]} onPress={() => openModal('personal')}>
            <Text style={[styles.editBtnText, { color: theme.text }]}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Menu Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Account</Text>
          <MenuItem icon={User} title="Personal Information" color="#2970FF" onPress={() => openModal('personal')} />
          <MenuItem icon={Shield} title="Security & Privacy" color="#10B981" onPress={() => openModal('security')} />
          <MenuItem icon={CreditCard} title="Payment Methods" color="#F59E0B" onPress={() => openModal('payment')} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Settings</Text>
          <MenuItem icon={Bell} title="Notifications" color="#6366F1" onPress={() => openModal('notifications')} />
          <MenuItem icon={Settings} title="App Settings" color="#6B7280" onPress={() => openModal('settings')} />
        </View>

        {/* Logout */}
        <TouchableOpacity style={[styles.logoutBtn, { backgroundColor: darkMode ? '#7F1D1D20' : '#FEF2F2' }]} onPress={logout}>
          <LogOut size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: theme.subText }]}>Escape App v1.0.4</Text>

      </ScrollView>

      {/* Settings Modals */}
      <Modal visible={activeModal !== null} animationType="slide" transparent>
        <SafeAreaView style={styles.modalContainer}>
          <View style={[styles.modalContent, { backgroundColor: theme.modalBg }]}>
            
            {/* Modal Header */}
            <View style={[styles.modalHeader, { borderBottomColor: theme.border }]}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                {activeModal === 'personal' && 'Personal Information'}
                {activeModal === 'security' && 'Security & Privacy'}
                {activeModal === 'payment' && 'Payment Methods'}
                {activeModal === 'notifications' && 'Notifications'}
                {activeModal === 'settings' && 'App Settings'}
              </Text>
              <TouchableOpacity onPress={() => setActiveModal(null)} style={[styles.modalCloseBtn, { backgroundColor: theme.cardBg }]}>
                <X size={20} color={theme.subText} />
              </TouchableOpacity>
            </View>

            {/* Modal Body */}
            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {activeModal === 'personal' && renderPersonalForm()}
              {activeModal === 'security' && renderSecurityForm()}
              {activeModal === 'payment' && renderPaymentDetails()}
              {activeModal === 'notifications' && renderNotificationToggles()}
              {activeModal === 'settings' && renderAppSettingsToggles()}
            </ScrollView>

          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { alignItems: 'center', paddingVertical: 40, borderBottomWidth: 1, borderColor: '#F3F4F6' },
  avatarWrapper: { marginBottom: 20 },
  avatar: { width: 120, height: 120, borderRadius: 60, borderWidth: 4, borderColor: '#F9FAFB' },
  roleBadge: { 
    position: 'absolute', 
    bottom: 0, 
    right: 0, 
    backgroundColor: '#111827', 
    paddingHorizontal: 12, 
    paddingVertical: 4, 
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'white'
  },
  roleText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  name: { fontSize: 28, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
  email: { fontSize: 14, color: '#6B7280' },
  editBtn: { 
    marginTop: 20, 
    backgroundColor: '#F9FAFB', 
    paddingHorizontal: 24, 
    paddingVertical: 10, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: '#F3F4F6' 
  },
  editBtnText: { color: '#111827', fontWeight: 'bold', fontSize: 14 },
  section: { padding: 24, paddingBottom: 0 },
  sectionLabel: { fontSize: 12, fontWeight: 'bold', color: '#9CA3AF', letterSpacing: 1, marginBottom: 16 },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 16, 
    borderBottomWidth: 1, 
    borderColor: '#F9FAFB' 
  },
  iconCircle: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  menuTitle: { flex: 1, fontSize: 16, fontWeight: '600', color: '#374151', marginLeft: 16 },
  logoutBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 24, 
    marginTop: 20,
    marginHorizontal: 24,
    backgroundColor: '#FEF2F2',
    borderRadius: 20
  },
  logoutText: { marginLeft: 10, color: '#EF4444', fontWeight: 'bold', fontSize: 16 },
  version: { textAlign: 'center', color: '#D1D5DB', fontSize: 12, marginVertical: 40 },

  // Modal styles
  modalContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 32, borderTopRightRadius: 32, height: '80%', paddingVertical: 24 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  modalCloseBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  modalBody: { paddingHorizontal: 24, paddingTop: 20 },
  formContainer: { paddingBottom: 40 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#374151', marginBottom: 8 },
  subLabel: { fontSize: 16, fontWeight: 'bold', color: '#111827', marginTop: 8, marginBottom: 16 },
  input: { backgroundColor: '#F9FAFB', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#F3F4F6', fontSize: 16, color: '#111827' },
  saveBtn: { backgroundColor: '#2970FF', paddingVertical: 18, borderRadius: 16, alignItems: 'center', marginTop: 24, shadowColor: '#2970FF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5 },
  saveBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  
  // Payment card styles
  cardRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F9FAFB', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#F3F4F6', marginBottom: 12 },
  cardInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  cardText: { fontSize: 15, fontWeight: '600', color: '#374151', marginLeft: 12 },
  cardExpiry: { fontSize: 13, color: '#9CA3AF', marginLeft: 16 },
  emptyText: { color: '#9CA3AF', fontSize: 14, textAlign: 'center', marginVertical: 12 },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 20 },

  // Toggle row styles
  toggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  toggleTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151' },
  toggleDesc: { fontSize: 12, color: '#6B7280', marginTop: 2, paddingRight: 20 },

  // Language chips
  langSelectorRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  langChip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#E5E7EB' },
  langChipActive: { backgroundColor: '#EFF6FF', borderColor: '#2970FF' },
  langChipText: { fontSize: 14, fontWeight: '600', color: '#4B5563' },
  langChipTextActive: { color: '#2970FF' },
});
