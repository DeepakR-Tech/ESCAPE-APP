import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Modal, TextInput } from 'react-native';
import { useAuthStore, API_URL } from '../../store/useAuthStore';
import { Users, Shield, Check, X, MapPin, DollarSign, Plus, Trash2 } from 'lucide-react-native';
import axios from 'axios';

export const AdminDashboard = () => {
  const { user, token, logout } = useAuthStore();
  const [users, setUsers] = useState<any[]>([]);
  const [trips, setTrips] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Modals state
  const [isRateModalVisible, setRateModalVisible] = useState(false);
  const [isPlaceModalVisible, setPlaceModalVisible] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<any>(null);
  const [newRate, setNewRate] = useState('');
  const [newPlace, setNewPlace] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [usersRes, tripsRes] = await Promise.all([
        axios.get(`${API_URL}/admin/users`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API_URL}/admin/trips`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setUsers(usersRes.data.data);
      setTrips(tripsRes.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (userId: string) => {
    try {
      await axios.put(`${API_URL}/admin/approve-guide/${userId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(users.map(u => u._id === userId ? { ...u, isApproved: true } : u));
      Alert.alert('Success', 'Guide approved successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to approve guide');
    }
  };

  const handleUpdateRate = async () => {
    if (!selectedTrip || !newRate) return;
    try {
      await axios.put(`${API_URL}/admin/trips/${selectedTrip._id}/rate`, { price: Number(newRate) }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTrips(trips.map(t => t._id === selectedTrip._id ? { ...t, price: Number(newRate) } : t));
      setRateModalVisible(false);
      Alert.alert('Success', 'Trip rate updated');
    } catch (error) {
      Alert.alert('Error', 'Failed to update rate');
    }
  };

  const handleAddPlace = async () => {
    if (!selectedTrip || !newPlace.name) return;
    try {
      await axios.post(`${API_URL}/admin/trips/${selectedTrip._id}/places`, newPlace, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData(); // Refresh all to get updated places
      setPlaceModalVisible(false);
      setNewPlace({ name: '', description: '' });
      Alert.alert('Success', 'Place added to trip');
    } catch (error) {
      Alert.alert('Error', 'Failed to add place');
    }
  };

  const handleDeleteTrip = async (tripId: string) => {
    Alert.alert('Delete Trip', 'Are you sure you want to delete this trip?', [
      { text: 'Cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          await axios.delete(`${API_URL}/admin/trips/${tripId}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setTrips(trips.filter(t => t._id !== tripId));
        } catch (error) {
          Alert.alert('Error', 'Failed to delete trip');
        }
      }}
    ]);
  };

  const pendingGuides = users.filter(u => u.role === 'GUIDE' && !u.isApproved);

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
        <Text className="text-gray-500 text-lg">System Administration</Text>
        <Text className="text-3xl font-bold text-gray-900">{user?.name} 🛡️</Text>
      </View>

      {/* Stats */}
      <View className="flex-row justify-between mb-8">
        <View className="bg-white p-6 rounded-3xl w-[48%] border border-gray-100 shadow-sm items-center">
          <Users color="#2970FF" size={32} />
          <Text className="text-gray-900 font-bold mt-2">Users</Text>
          <Text className="text-gray-500 text-xs text-center mt-1">{users.length} Total</Text>
        </View>
        <View className="bg-white p-6 rounded-3xl w-[48%] border border-gray-100 shadow-sm items-center">
          <Shield color="#2970FF" size={32} />
          <Text className="text-gray-900 font-bold mt-2">Trips</Text>
          <Text className="text-gray-400 text-xs text-center mt-1">{trips.length} Active</Text>
        </View>
      </View>

      {/* Guide Approvals */}
      <Text className="text-xl font-bold mb-4">Pending Approvals</Text>
      {pendingGuides.length === 0 ? (
        <View className="bg-white p-6 rounded-2xl border border-dashed border-gray-300 mb-8">
          <Text className="text-gray-400 text-center">No pending approvals</Text>
        </View>
      ) : (
        <View className="mb-8">
          {pendingGuides.map((guide) => (
            <View key={guide._id} className="bg-white p-4 rounded-2xl border border-gray-100 mb-3 shadow-sm flex-row items-center justify-between">
              <View>
                <Text className="font-bold text-gray-900">{guide.name}</Text>
                <Text className="text-gray-500 text-xs">{guide.email}</Text>
              </View>
              <View className="flex-row">
                <TouchableOpacity onPress={() => handleApprove(guide._id)} className="p-2 bg-green-50 rounded-full mr-2">
                  <Check color="#22c55e" size={20} />
                </TouchableOpacity>
                <TouchableOpacity className="p-2 bg-red-50 rounded-full">
                  <X color="#ef4444" size={20} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Trip Management */}
      <Text className="text-xl font-bold mb-4">Trips Management</Text>
      {trips.map((trip) => (
        <View key={trip._id} className="bg-white p-4 rounded-2xl border border-gray-100 mb-3 shadow-sm">
          <View className="flex-row justify-between items-start mb-3">
            <View className="flex-1">
              <Text className="font-bold text-lg text-gray-900">{trip.title}</Text>
              <Text className="text-gray-500 text-xs">{trip.location} • By {trip.guide?.name}</Text>
            </View>
            <Text className="text-[#2970FF] font-bold text-lg">₹{trip.price.toLocaleString()}</Text>
          </View>

          <View className="flex-row border-t border-gray-50 pt-3">
            <TouchableOpacity 
              onPress={() => { setSelectedTrip(trip); setNewRate(trip.price.toString()); setRateModalVisible(true); }}
              className="flex-row items-center mr-4"
            >
              <DollarSign size={16} color="#6B7280" />
              <Text className="text-gray-600 text-xs ml-1">Edit Rate</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => { setSelectedTrip(trip); setPlaceModalVisible(true); }}
              className="flex-row items-center mr-4"
            >
              <Plus size={16} color="#6B7280" />
              <Text className="text-gray-600 text-xs ml-1">Add Place</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => handleDeleteTrip(trip._id)}
              className="flex-row items-center"
            >
              <Trash2 size={16} color="#EF4444" />
              <Text className="text-red-500 text-xs ml-1">Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <TouchableOpacity onPress={logout} className="mt-10 bg-red-50 py-4 rounded-2xl border border-red-100 mb-20">
        <Text className="text-red-500 text-center font-bold">Log Out</Text>
      </TouchableOpacity>

      {/* Rate Modal */}
      <Modal visible={isRateModalVisible} transparent animationType="fade">
        <View className="flex-1 bg-black/50 justify-center p-6">
          <View className="bg-white p-6 rounded-3xl">
            <Text className="text-xl font-bold mb-4">Update Trip Rate</Text>
            <Text className="text-gray-500 text-xs mb-2">Trip: {selectedTrip?.title}</Text>
            <TextInput
              value={newRate}
              onChangeText={setNewRate}
              placeholder="Enter new price"
              keyboardType="numeric"
              className="bg-gray-50 p-4 rounded-xl mb-6 border border-gray-200"
            />
            <View className="flex-row justify-end">
              <TouchableOpacity onPress={() => setRateModalVisible(false)} className="px-6 py-3 mr-2"><Text>Cancel</Text></TouchableOpacity>
              <TouchableOpacity onPress={handleUpdateRate} className="bg-[#2970FF] px-6 py-3 rounded-xl"><Text className="text-white font-bold">Update</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Place Modal */}
      <Modal visible={isPlaceModalVisible} transparent animationType="fade">
        <View className="flex-1 bg-black/50 justify-center p-6">
          <View className="bg-white p-6 rounded-3xl">
            <Text className="text-xl font-bold mb-4">Add Place to Trip</Text>
            <TextInput
              value={newPlace.name}
              onChangeText={(t) => setNewPlace({...newPlace, name: t})}
              placeholder="Place Name"
              className="bg-gray-50 p-4 rounded-xl mb-3 border border-gray-200"
            />
            <TextInput
              value={newPlace.description}
              onChangeText={(t) => setNewPlace({...newPlace, description: t})}
              placeholder="Description"
              multiline
              numberOfLines={3}
              className="bg-gray-50 p-4 rounded-xl mb-6 border border-gray-200"
            />
            <View className="flex-row justify-end">
              <TouchableOpacity onPress={() => setPlaceModalVisible(false)} className="px-6 py-3 mr-2"><Text>Cancel</Text></TouchableOpacity>
              <TouchableOpacity onPress={handleAddPlace} className="bg-[#2970FF] px-6 py-3 rounded-xl"><Text className="text-white font-bold">Add Place</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};
