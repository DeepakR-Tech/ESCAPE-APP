import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Compass, Briefcase, User } from 'lucide-react-native';
import { View, Text, Platform, StyleSheet } from 'react-native';
import { useAuthStore } from '../store/useAuthStore';

import { HomeScreen } from '../features/explore/HomeScreen';
import { ProfileScreen } from '../features/profile/ProfileScreen';
import { InfluencerFeedScreen } from '../features/influencer/InfluencerFeedScreen';
import { UserDashboard } from '../features/dashboard/UserDashboard';

// Skeletons for missing screens
const MyTripsScreen = () => {
  const isDarkMode = useAuthStore((state) => state.isDarkMode);
  return (
    <View style={[styles.skeletonContainer, { backgroundColor: isDarkMode ? '#111827' : '#FFFFFF' }]}>
      <Briefcase size={48} color={isDarkMode ? '#374151' : '#E5E7EB'} />
      <Text style={[styles.skeletonText, { color: isDarkMode ? '#9CA3AF' : '#6B7280' }]}>Your adventures will appear here</Text>
    </View>
  );
};

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
  const isDarkMode = useAuthStore((state) => state.isDarkMode);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2970FF',
        tabBarInactiveTintColor: isDarkMode ? '#6B7280' : '#9CA3AF',
        tabBarShowLabel: true,
        tabBarStyle: {
          position: 'absolute',
          bottom: Platform.OS === 'ios' ? 25 : 15,
          left: 20,
          right: 20,
          height: 70,
          backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
          borderRadius: 25,
          paddingBottom: Platform.OS === 'ios' ? 20 : 10,
          paddingTop: 10,
          borderTopWidth: 0,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: isDarkMode ? 0.35 : 0.1,
          shadowRadius: 20,
          elevation: 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginTop: -5,
          marginBottom: Platform.OS === 'ios' ? 0 : 5,
        }
      }}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeScreen} 
        options={{ 
          tabBarLabel: 'Escape',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? styles.activeIconContainer : null}>
              <Home color={color} size={size} />
            </View>
          )
        }} 
      />
      <Tab.Screen 
        name="Explore" 
        component={InfluencerFeedScreen} 
        options={{ 
          tabBarLabel: 'Discover',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? styles.activeIconContainer : null}>
              <Compass color={color} size={size} />
            </View>
          )
        }} 
      />
      <Tab.Screen 
        name="MyTrips" 
        component={UserDashboard} 
        options={{ 
          tabBarLabel: 'Adventures',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? styles.activeIconContainer : null}>
              <Briefcase color={color} size={size} />
            </View>
          )
        }} 
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileScreen} 
        options={{ 
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? styles.activeIconContainer : null}>
              <User color={color} size={size} />
            </View>
          )
        }} 
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  skeletonContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  skeletonText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
    textAlign: 'center'
  },
  activeIconContainer: {
    // Optional: add a subtle highlight or bounce effect
  }
});
