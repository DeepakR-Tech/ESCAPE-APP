import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { useAuthStore, API_URL } from '../../store/useAuthStore';
import { MapPin, Calendar, Star, Clock } from 'lucide-react-native';
import axios from 'axios';

export const UserDashboard = () => {
  const { user, token, logout } = useAuthStore();
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Assuming the user model has a 'bookings' field or we fetch them separately
      // For now, let's assume we can fetch them from a dedicated endpoint or it's in the profile
      setBookings(response.data.data.bookings || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50 p-6">
      <View className="mb-8 mt-10">
        <Text className="text-gray-500 text-lg">Welcome back,</Text>
        <Text className="text-3xl font-bold text-gray-900">{user?.name} ✨</Text>
      </View>

      <View className="bg-primary p-6 rounded-3xl mb-8 shadow-lg">
        <Text className="text-white text-xl font-bold mb-2">Explore the World</Text>
        <Text className="text-blue-100 mb-4">Book your next premium experience with verified guides.</Text>
        <TouchableOpacity className="bg-white py-3 px-6 rounded-xl self-start">
          <Text className="text-primary font-bold">Discover Trips</Text>
        </TouchableOpacity>
      </View>

      <Text className="text-xl font-bold mb-4">Your Recent Bookings</Text>
      
      {isLoading ? (
        <ActivityIndicator color="#2970FF" style={{ marginTop: 20 }} />
      ) : bookings.length === 0 ? (
        <View className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 items-center justify-center py-10">
          <Clock color="#9CA3AF" size={32} />
          <Text className="text-gray-400 mt-2">No upcoming trips yet.</Text>
        </View>
      ) : (
        bookings.map((booking: any) => (
          <View key={booking._id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-4 flex-row items-center">
            <View className="w-16 h-16 bg-gray-100 rounded-xl items-center justify-center overflow-hidden">
               {booking.trip?.imageUrl ? (
                 <Image source={{ uri: booking.trip.imageUrl }} className="w-full h-full" />
               ) : (
                 <MapPin color="#2970FF" size={24} />
               )}
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-gray-900 font-bold">{booking.trip?.title || 'Trip Experience'}</Text>
              <Text className="text-gray-500 text-xs">{booking.trip?.location || 'Location TBA'}</Text>
              <View className="flex-row items-center mt-1">
                <Calendar size={12} color="#9CA3AF" />
                <Text className="text-gray-400 text-[10px] ml-1">
                   Booked on {new Date(booking.createdAt).toLocaleDateString()}
                </Text>
              </View>
            </View>
            <View className="bg-green-50 px-2 py-1 rounded-lg">
               <Text className="text-green-600 text-[10px] font-bold">Confirmed</Text>
            </View>
          </View>
        ))
      )}
      
      <TouchableOpacity 
        onPress={logout}
        className="mt-10 bg-red-50 py-4 rounded-2xl border border-red-100 mb-10"
      >
        <Text className="text-red-500 text-center font-bold">Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};
