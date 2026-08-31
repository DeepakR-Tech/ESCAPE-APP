import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Share2, Globe, MapPin, Star, Calendar } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { COLORS } from '../../constants/theme';

export const CreatorProfileScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  
  // Mock finding creator
  const creator = {
    id: route.params?.creatorId || '1',
    name: 'Emma Watson',
    role: 'Luxury Travel Expert',
    avatar: 'https://i.pravatar.cc/150?u=emma',
    bio: 'Travel enthusiast sharing the world\'s most luxurious and hidden gems. Join me on my next curated adventure!',
    location: 'Los Angeles, USA',
    following: '420',
    followers: '1.2M',
    totalTrips: '24'
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Custom Header */}
      <View className="px-6 py-4 flex-row items-center justify-between">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2">
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <TouchableOpacity className="p-2 bg-gray-50 rounded-full">
          <Share2 size={20} color="#1F2937" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View className="items-center px-6 mt-4">
          <Image source={{ uri: creator.avatar }} className="w-28 h-28 rounded-full border-4 border-blue-50" />
          <Text className="text-2xl font-bold text-gray-900 mt-4">{creator.name}</Text>
          <Text className="text-primary font-semibold">{creator.role}</Text>
          
          <View className="flex-row items-center mt-2">
            <MapPin size={14} color="#9CA3AF" />
            <Text className="text-gray-400 text-sm ml-1">{creator.location}</Text>
          </View>

          {/* Stats */}
          <View className="flex-row mt-8 w-full bg-gray-50 rounded-2xl py-4 border border-gray-100">
            <View className="flex-1 items-center border-r border-gray-200">
              <Text className="text-xl font-bold text-gray-900">{creator.followers}</Text>
              <Text className="text-gray-400 text-xs">Followers</Text>
            </View>
            <View className="flex-1 items-center border-r border-gray-200">
              <Text className="text-xl font-bold text-gray-900">{creator.following}</Text>
              <Text className="text-gray-400 text-xs">Following</Text>
            </View>
            <View className="flex-1 items-center">
              <Text className="text-xl font-bold text-gray-900">{creator.totalTrips}</Text>
              <Text className="text-gray-400 text-xs">Trips Hosted</Text>
            </View>
          </View>

          <View className="mt-8 flex-row w-full space-x-3">
            <Button title="Follow" onPress={() => Alert.alert('Success', 'You are now following ' + creator.name)} className="flex-1" />
            <TouchableOpacity className="w-12 h-12 border border-gray-200 rounded-xl items-center justify-center">
              <Globe size={20} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          <Text className="text-gray-600 text-sm mt-8 leading-6 text-center">
            {creator.bio}
          </Text>
        </View>

        {/* Hosted Trips */}
        <View className="px-6 mt-10 pb-10">
          <Text className="text-lg font-bold text-gray-900 mb-4">Upcoming Trips</Text>
          <Card className="mb-4 overflow-hidden">
            <Image source={{ uri: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=400' }} className="w-full h-32" />
            <View className="p-4">
              <Text className="font-bold text-gray-900 text-base">Luxury Safari Experience</Text>
              <View className="flex-row items-center mt-1">
                <Calendar size={12} color="#9CA3AF" />
                <Text className="text-gray-400 text-xs ml-1">Dec 12 - Dec 20</Text>
              </View>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
