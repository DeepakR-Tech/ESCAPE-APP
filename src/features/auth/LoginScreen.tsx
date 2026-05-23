import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet, Alert } from 'react-native';
import { useAuthStore, API_URL } from '../../store/useAuthStore';
import { LogIn, Phone, Mail, ArrowRight } from 'lucide-react-native';
import axios from 'axios';

export const LoginScreen = () => {
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  
  const { login, sendOtp, verifyOtp, isLoading, error } = useAuthStore();

  const handleEmailLogin = async () => {
    try {
      await login(email, password);
    } catch (err: any) {
      Alert.alert('Login Error', err.response?.data?.error || 'Failed to sign in');
    }
  };

  const handleSendOtp = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return;
    }
    try {
      await sendOtp(phoneNumber);
      setIsOtpSent(true);
      Alert.alert('OTP Sent', `A 6-digit verification code has been sent to +91 ${phoneNumber}. Please enter it below.`);
    } catch (err: any) {
      console.error('Send OTP Error:', err);
      Alert.alert('Error', error || 'Failed to send OTP. Is the server running?');
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length < 6) {
      Alert.alert('Error', 'Please enter the 6-digit code');
      return;
    }
    try {
      await verifyOtp(phoneNumber, otp);
    } catch (err: any) {
      Alert.alert('Error', error || 'Invalid verification code');
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <LogIn color="white" size={32} />
        </View>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Choose your preferred way to sign in</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity 
          onPress={() => { setLoginMethod('email'); setIsOtpSent(false); }}
          style={[styles.tab, loginMethod === 'email' && styles.activeTab]}
        >
          <Mail size={18} color={loginMethod === 'email' ? '#2970FF' : '#6B7280'} />
          <Text style={[styles.tabText, loginMethod === 'email' && styles.activeTabText]}>Email</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => { setLoginMethod('phone'); setIsOtpSent(false); }}
          style={[styles.tab, loginMethod === 'phone' && styles.activeTab]}
        >
          <Phone size={18} color={loginMethod === 'phone' ? '#2970FF' : '#6B7280'} />
          <Text style={[styles.tabText, loginMethod === 'phone' && styles.activeTabText]}>Phone</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        {loginMethod === 'email' ? (
          <>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                placeholder="example@escape.com"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                style={styles.input}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={styles.input}
              />
            </View>
            <TouchableOpacity onPress={handleEmailLogin} disabled={isLoading} style={styles.submitButton}>
              {isLoading ? <ActivityIndicator color="white" /> : <Text style={styles.submitButtonText}>Sign In</Text>}
            </TouchableOpacity>
          </>
        ) : (
          <>
            {!isOtpSent ? (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Phone Number</Text>
                <View style={styles.phoneInputWrapper}>
                  <Text style={styles.countryCode}>+91</Text>
                  <TextInput
                    placeholder="9876543210"
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    keyboardType="phone-pad"
                    maxLength={10}
                    style={[styles.input, { flex: 1, borderLeftWidth: 0, borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }]}
                  />
                </View>
                <TouchableOpacity onPress={handleSendOtp} disabled={isLoading} style={styles.submitButton}>
                  {isLoading ? <ActivityIndicator color="white" /> : <Text style={styles.submitButtonText}>Send OTP</Text>}
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Enter Verification Code</Text>
                <TextInput
                  placeholder="000000"
                  value={otp}
                  onChangeText={setOtp}
                  keyboardType="numeric"
                  maxLength={6}
                  style={styles.input}
                />
                <TouchableOpacity onPress={handleVerifyOtp} disabled={isLoading} style={styles.submitButton}>
                  {isLoading ? <ActivityIndicator color="white" /> : <Text style={styles.submitButtonText}>Verify & Sign In</Text>}
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setIsOtpSent(false)} style={styles.resendBtn}>
                  <Text style={styles.resendText}>Change Phone Number</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        )}
      </View>
      
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', padding: 32, justifyContent: 'center' },
  header: { marginBottom: 32 },
  iconContainer: { width: 64, height: 64, backgroundColor: '#2970FF', borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
  subtitle: { fontSize: 16, color: '#6B7280' },
  tabContainer: { flexDirection: 'row', backgroundColor: '#F3F4F6', borderRadius: 12, padding: 4, marginBottom: 32 },
  tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, borderRadius: 8 },
  activeTab: { backgroundColor: 'white', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  tabText: { marginLeft: 8, fontSize: 14, fontWeight: '600', color: '#6B7280' },
  activeTabText: { color: '#2970FF' },
  form: { marginBottom: 24 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#374151', marginBottom: 8 },
  input: { backgroundColor: '#F9FAFB', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#F3F4F6', fontSize: 16, color: '#111827' },
  phoneInputWrapper: { flexDirection: 'row', alignItems: 'center' },
  countryCode: { backgroundColor: '#F3F4F6', padding: 16, borderTopLeftRadius: 16, borderBottomLeftRadius: 16, borderWidth: 1, borderColor: '#F3F4F6', borderRightWidth: 0, fontSize: 16, color: '#6B7280', fontWeight: 'bold' },
  submitButton: { backgroundColor: '#2970FF', paddingVertical: 18, borderRadius: 16, alignItems: 'center', marginTop: 32, shadowColor: '#2970FF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5 },
  submitButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  resendBtn: { marginTop: 16, alignItems: 'center' },
  resendText: { color: '#2970FF', fontSize: 14, fontWeight: '600' },
  demoInfo: { marginTop: 40, padding: 16, backgroundColor: '#F9FAFB', borderRadius: 16 },
  demoLabel: { fontSize: 10, fontWeight: 'bold', color: '#9CA3AF', textAlign: 'center', marginBottom: 4 },
  demoText: { fontSize: 10, color: '#9CA3AF', textAlign: 'center' },
});
