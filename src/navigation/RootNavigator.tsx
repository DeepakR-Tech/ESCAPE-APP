import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import { TabNavigator } from './TabNavigator';
import { FlightBookingScreen } from '../features/booking/FlightBookingScreen';
import { GamificationScreen } from '../features/gamification/GamificationScreen';
import { InfluencerFeedScreen } from '../features/influencer/InfluencerFeedScreen';
import { CreatorProfileScreen } from '../features/influencer/CreatorProfileScreen';
import { TripDetailScreen } from '../features/influencer/TripDetailScreen';
import { BookingDetailsScreen } from '../features/booking/BookingDetailsScreen';
import { HotelListScreen, HotelDetailScreen } from '../features/hotels/HotelScreens';
import { TrainSearchScreen } from '../features/booking/TrainSearchScreen';
import { TrainListScreen } from '../features/booking/TrainListScreen';
import { TrainPassengerScreen } from '../features/booking/TrainPassengerScreen';
import { BusBookingScreen } from '../features/booking/BusBookingScreen';

import { useAuthStore } from '../store/useAuthStore';
import { LoginScreen } from '../features/auth/LoginScreen';
import { UserDashboard } from '../features/dashboard/UserDashboard';
import { GuideDashboard } from '../features/dashboard/GuideDashboard';
import { AdminDashboard } from '../features/dashboard/AdminDashboard';

import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/theme';
import { Button } from '../components/Button';

const OnboardingScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <LinearGradient colors={['#0F172A', '#1E3A8A', '#2563EB']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.content}>
          <View style={[styles.logoContainer, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
            <Text style={styles.logoText}>E</Text>
          </View>
          <Text style={[styles.title, { color: 'white' }]}>Escape the Ordinary</Text>
          <Text style={[styles.subtitle, { color: 'rgba(255,255,255,0.8)' }]}>
            Your ultimate premium travel companion for flights, hotels, and unique experiences.
          </Text>
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: 'white', shadowColor: 'white' }]}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={[styles.buttonText, { color: '#2563EB' }]}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logoContainer: {
    width: 100,
    height: 100,
    backgroundColor: '#2970FF',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    shadowColor: '#2970FF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 60,
    lineHeight: 26,
  },
  button: {
    backgroundColor: '#2970FF',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#2970FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

const Stack = createStackNavigator();

export const RootNavigator = () => {
  const { user, token } = useAuthStore();

  const renderRoleBasedStack = () => {
    if (!user || !token) {
      return (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
        </>
      );
    }

    if (user.role === 'ADMIN') {
      return (
        <>
          <Stack.Screen name="AdminMain" component={AdminDashboard} />
        </>
      );
    }

    if (user.role === 'GUIDE') {
      return (
        <>
          <Stack.Screen name="GuideMain" component={GuideDashboard} />
          <Stack.Screen name="TripDetail" component={TripDetailScreen} />
        </>
      );
    }

    // Default to Customer (USER)
    return (
      <>
        <Stack.Screen name="Main" component={TabNavigator} />
        <Stack.Screen name="UserDashboard" component={UserDashboard} />
        <Stack.Screen name="FlightBooking" component={FlightBookingScreen} />
        <Stack.Screen name="TrainSearch" component={TrainSearchScreen} />
        <Stack.Screen name="TrainList" component={TrainListScreen} />
        <Stack.Screen name="TrainPassenger" component={TrainPassengerScreen} />
        <Stack.Screen name="BusBooking" component={BusBookingScreen} />
        <Stack.Screen name="Gamification" component={GamificationScreen} />
        <Stack.Screen name="InfluencerFeed" component={InfluencerFeedScreen} />
        <Stack.Screen name="CreatorProfile" component={CreatorProfileScreen} />
        <Stack.Screen name="TripDetail" component={TripDetailScreen} />
        <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} />
        <Stack.Screen name="Hotels" component={HotelListScreen} />
        <Stack.Screen name="HotelDetail" component={HotelDetailScreen} />
      </>
    );
  };

  const getInitialRouteName = () => {
    if (!user || !token) return 'Onboarding';
    if (user.role === 'ADMIN') return 'AdminMain';
    if (user.role === 'GUIDE') return 'GuideMain';
    return 'Main';
  };

  return (
    <Stack.Navigator 
      screenOptions={{ headerShown: false }}
      initialRouteName={getInitialRouteName()}
    >
      {renderRoleBasedStack()}
    </Stack.Navigator>
  );
};
