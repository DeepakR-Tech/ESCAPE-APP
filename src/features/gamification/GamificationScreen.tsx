import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Trophy, Award, Target, ChevronLeft, TrendingUp, Gift } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useGamificationStore } from '../../store/useGamificationStore';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { COLORS } from '../../constants/theme';

export const GamificationScreen = () => {
  const navigation = useNavigation();
  const { points, badges, leaderboard, rewards } = useGamificationStore();

  const renderBadge = ({ item }: { item: any }) => (
    <View className="items-center mr-6 mb-4">
      <View className={`w-20 h-20 rounded-full items-center justify-center mb-2 ${item.unlocked ? 'bg-amber-100 border-2 border-amber-300' : 'bg-gray-100 opacity-50'}`}>
        <Text className="text-3xl">{item.icon}</Text>
        {!item.unlocked && (
          <View className="absolute inset-0 items-center justify-center bg-black/10 rounded-full">
            <Text className="text-xs font-bold text-white uppercase transform rotate-12">Locked</Text>
          </View>
        )}
      </View>
      <Text className={`text-xs font-bold ${item.unlocked ? 'text-gray-900' : 'text-gray-400'}`} numberOfLines={1}>{item.name}</Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-gray-50">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2">
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-gray-900">Escape Rewards</Text>
        <TouchableOpacity className="bg-blue-50 px-3 py-1.5 rounded-full flex-row items-center">
          <Trophy size={16} color={COLORS.primary} />
          <Text className="ml-1.5 text-primary font-bold text-sm">{points} pts</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Progress Overview */}
        <View className="p-6">
          <Card className="bg-primary p-6 rounded-3xl" elevated={false}>
            <View className="flex-row justify-between items-start mb-6">
              <View>
                <Text className="text-blue-100 text-sm font-medium mb-1">Your Total Balance</Text>
                <Text className="text-white text-4xl font-extrabold">{points} Points</Text>
              </View>
              <View className="w-12 h-12 bg-white/20 rounded-2xl items-center justify-center">
                <Target size={28} color="white" />
              </View>
            </View>
            <View className="bg-white/10 rounded-2xl p-4 flex-row justify-between items-center">
              <View className="flex-1">
                <Text className="text-white text-xs font-medium mb-1.5">Next Reward at 2,000 pts</Text>
                <View className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <View className="h-full bg-white w-3/5 rounded-full" />
                </View>
              </View>
              <Text className="text-white font-bold ml-4 text-xs">62%</Text>
            </View>
          </Card>
        </View>

        {/* Badges Section */}
        <View className="mb-8">
          <View className="px-6 flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900">Achievements</Text>
            <Text className="text-primary font-semibold text-sm">View Details</Text>
          </View>
          <FlatList
            data={badges}
            renderItem={renderBadge}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 24 }}
          />
        </View>

        {/* Rewards Section */}
        <View className="px-6 mb-10">
          <Text className="text-lg font-bold text-gray-900 mb-4">Milestone Rewards</Text>
          {rewards.map((reward) => (
            <Card key={reward.id} className="p-4 flex-row items-center mb-3">
              <View className={`w-12 h-12 rounded-xl items-center justify-center mr-4 ${reward.unlocked ? 'bg-green-100' : 'bg-gray-100'}`}>
                <Gift size={22} color={reward.unlocked ? '#059669' : '#9CA3AF'} />
              </View>
              <View className="flex-1">
                <Text className={`font-bold ${reward.unlocked ? 'text-gray-900' : 'text-gray-500'}`}>{reward.name}</Text>
                <Text className="text-gray-400 text-xs">{reward.pointsRequired} Points required</Text>
              </View>
              {reward.unlocked ? (
                <View className="bg-green-50 px-3 py-1.5 rounded-lg border border-green-100">
                  <Text className="text-green-600 font-bold text-xs">Claimed</Text>
                </View>
              ) : (
                <View className="bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                  <Text className="text-gray-400 font-bold text-xs">Locked</Text>
                </View>
              )}
            </Card>
          ))}
        </View>

        {/* Leaderboard Section */}
        <View className="px-6 mb-12">
          <View className="flex-row items-center mb-4">
            <TrendingUp size={20} color="#1F2937" />
            <Text className="text-lg font-bold text-gray-900 ml-2">Leaderboard</Text>
          </View>
          <Card className="p-2 overflow-hidden">
            {leaderboard.map((user, index) => (
              <View 
                key={user.id} 
                className={`flex-row items-center p-4 ${index !== leaderboard.length - 1 ? 'border-b border-gray-50' : ''}`}
              >
                <Text className={`w-6 font-bold text-sm ${index < 3 ? 'text-primary' : 'text-gray-400'}`}>
                  {index + 1}
                </Text>
                <Image source={{ uri: user.avatar }} className="w-10 h-10 rounded-full mr-4" />
                <View className="flex-1">
                  <Text className={`font-bold ${user.name.includes('(You)') ? 'text-primary' : 'text-gray-900'}`}>
                    {user.name}
                  </Text>
                </View>
                <Text className="font-bold text-gray-900">{user.points.toLocaleString()}</Text>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
