import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, ActivityIndicator, Alert } from 'react-native';
import { useAuthStore, API_URL } from '../../store/useAuthStore';
import { PlusCircle, List, MapPin, DollarSign, X } from 'lucide-react-native';
import axios from 'axios';

export const GuideDashboard = () => {
  const { user, token, logout } = useAuthStore();
  const [trips, setTrips] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [places, setPlaces] = useState<{name: string, description: string}[]>([]);
  const [newPlaceName, setNewPlaceName] = useState('');
  const [newPlaceDesc, setNewPlaceDesc] = useState('');

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const response = await axios.get(`${API_URL}/trips`);
      // Filter for current guide's trips
      const myTrips = response.data.data.filter((t: any) => 
        t.guide?._id === user?.id || t.guide === user?.id
      );
      setTrips(myTrips);
    } catch (error) {
      console.error('Error fetching trips:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addPlace = () => {
    if (!newPlaceName) return;
    setPlaces([...places, { name: newPlaceName, description: newPlaceDesc }]);
    setNewPlaceName('');
    setNewPlaceDesc('');
  };

  const removePlace = (index: number) => {
    setPlaces(places.filter((_, i) => i !== index));
  };

  const handleCreateTrip = async () => {
    if (!title || !description || !price || !location) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await axios.post(`${API_URL}/trips`, {
        title,
        description,
        price: Number(price),
        location,
        places,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      Alert.alert('Success', 'Trip created successfully');
      setIsModalVisible(false);
      // Reset form
      setTitle('');
      setDescription('');
      setPrice('');
      setLocation('');
      setPlaces([]);
      // Refresh list
      fetchTrips();
    } catch (error) {
      Alert.alert('Error', 'Failed to create trip');
    }
  };

  const totalBookings = trips.reduce((acc, trip) => acc + (trip.bookings?.length || 0), 0);
  const totalRevenue = trips.reduce((acc, trip) => acc + (trip.bookings?.length || 0) * trip.price, 0);

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#2970FF" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-50 p-6">
      <View className="mb-8 mt-10">
        <Text className="text-gray-500 text-lg">Guide Dashboard</Text>
        <Text className="text-3xl font-bold text-gray-900">{user?.name} 🏔️</Text>
        {!user?.isApproved && (
          <View className="bg-yellow-50 p-3 rounded-lg border border-yellow-200 mt-4">
            <Text className="text-yellow-700 text-sm italic">Pending Admin Approval to post trips.</Text>
          </View>
        )}
      </View>

      <Text className="text-xl font-bold mb-4">Quick Actions</Text>
      <View className="flex-row flex-wrap justify-between mb-8">
        <TouchableOpacity 
          onPress={() => setIsModalVisible(true)}
          disabled={!user?.isApproved}
          className={`w-[48%] p-6 rounded-3xl mb-4 items-center justify-center ${user?.isApproved ? 'bg-primary' : 'bg-gray-200'}`}
        >
          <PlusCircle color="white" size={32} />
          <Text className="text-white font-bold mt-2 text-center">Create Trip</Text>
        </TouchableOpacity>
        
        <View className="w-[48%] bg-white p-6 rounded-3xl mb-4 border border-gray-100 items-center justify-center shadow-sm">
          <List color="#2970FF" size={32} />
          <Text className="text-primary font-bold mt-2 text-center">My Trips ({trips.length})</Text>
        </View>
      </View>

      <Text className="text-xl font-bold mb-4">Analytics Summary</Text>
      <View className="bg-white p-6 rounded-3xl border border-gray-100 mb-6 shadow-sm">
        <View className="flex-row justify-between border-b border-gray-50 pb-4 mb-4">
          <Text className="text-gray-500">Total Bookings</Text>
          <Text className="font-bold text-xl">{totalBookings}</Text>
        </View>
        <View className="flex-row justify-between">
          <Text className="text-gray-500">Revenue</Text>
          <Text className="font-bold text-xl text-green-600">${totalRevenue.toFixed(2)}</Text>
        </View>
      </View>

      <Text className="text-xl font-bold mb-4">Recent Trips</Text>
      {trips.length === 0 ? (
        <View className="bg-white p-6 rounded-2xl border border-dashed border-gray-300">
          <Text className="text-gray-400 text-center">No trips created yet</Text>
        </View>
      ) : (
        trips.map((trip) => (
          <View key={trip._id} className="bg-white p-4 rounded-2xl border border-gray-100 mb-3 shadow-sm">
            <Text className="font-bold text-lg text-gray-900">{trip.title}</Text>
            <View className="flex-row items-center mt-1">
              <MapPin size={14} color="#6B7280" />
              <Text className="text-gray-500 text-xs ml-1">{trip.location}</Text>
            </View>
            <View className="flex-row justify-between items-center mt-3">
              <View>
                <Text className="text-primary font-bold">${trip.price}</Text>
                {trip.places?.length > 0 && (
                  <Text className="text-gray-400 text-[10px] mt-1">📍 {trip.places.length} additional spots included</Text>
                )}
              </View>
              <Text className="text-gray-400 text-xs">{trip.bookings?.length || 0} bookings</Text>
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

      {/* Create Trip Modal */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6 h-[80%]">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-2xl font-bold">Create New Trip</Text>
              <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                <X color="#000" size={24} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text className="text-gray-700 font-bold mb-2">Trip Title</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="e.g. Mountain Hiking in Alps"
                className="bg-gray-100 p-4 rounded-xl mb-4"
              />

              <Text className="text-gray-700 font-bold mb-2">Location</Text>
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="e.g. Switzerland"
                className="bg-gray-100 p-4 rounded-xl mb-4"
              />

              <Text className="text-gray-700 font-bold mb-2">Price ($)</Text>
              <TextInput
                value={price}
                onChangeText={setPrice}
                placeholder="e.g. 299"
                keyboardType="numeric"
                className="bg-gray-100 p-4 rounded-xl mb-4"
              />

              <Text className="text-gray-700 font-bold mb-2">Description</Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Describe the amazing experience..."
                multiline
                numberOfLines={4}
                className="bg-gray-100 p-4 rounded-xl mb-6 text-start"
                textAlignVertical="top"
              />

              <View className="bg-blue-50 p-4 rounded-2xl mb-6">
                <Text className="text-primary font-bold mb-2">Add Specific Places to Visit</Text>
                <TextInput
                  value={newPlaceName}
                  onChangeText={setNewPlaceName}
                  placeholder="Place Name (e.g. Eiffel Tower)"
                  className="bg-white p-3 rounded-xl mb-2"
                />
                <TextInput
                  value={newPlaceDesc}
                  onChangeText={setNewPlaceDesc}
                  placeholder="Short note about the place..."
                  className="bg-white p-3 rounded-xl mb-3"
                />
                <TouchableOpacity 
                  onPress={addPlace}
                  className="bg-primary p-3 rounded-xl items-center"
                >
                  <Text className="text-white font-bold">Add Place</Text>
                </TouchableOpacity>

                {places.length > 0 && (
                  <View className="mt-4">
                    {places.map((p, i) => (
                      <View key={i} className="flex-row justify-between items-center bg-white/50 p-2 rounded-lg mb-2">
                        <Text className="text-xs flex-1"><Text className="font-bold">{p.name}:</Text> {p.description}</Text>
                        <TouchableOpacity onPress={() => removePlace(i)}>
                          <X size={16} color="#ef4444" />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                )}
              </View>

              <TouchableOpacity 
                onPress={handleCreateTrip}
                className="bg-primary py-4 rounded-xl mb-10"
              >
                <Text className="text-white text-center font-bold text-lg">Post Trip</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};
