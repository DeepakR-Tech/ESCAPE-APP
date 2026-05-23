import React from 'react';
import { View, TextInput, TouchableOpacity, TextInputProps } from 'react-native';
import { Search, MapPin, SlidersHorizontal } from 'lucide-react-native';

interface SearchBarProps extends TextInputProps {
  showFilter?: boolean;
  onFilterPress?: () => void;
  containerClassName?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  showFilter = true,
  onFilterPress,
  containerClassName = '',
  ...props
}) => {
  return (
    <View className={`flex-row items-center space-x-2 ${containerClassName}`}>
      <View className="flex-1 flex-row items-center bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3 shadow-sm">
        <Search size={20} color="#9CA3AF" />
        <TextInput
          className="flex-1 ml-3 text-gray-900 text-base"
          placeholderTextColor="#9CA3AF"
          {...props}
        />
        <TouchableOpacity>
          <MapPin size={18} color="#9CA3AF" />
        </TouchableOpacity>
      </View>
      
      {showFilter && (
        <TouchableOpacity 
          onPress={onFilterPress}
          className="bg-primary/10 p-4 rounded-2xl border border-primary/5"
        >
          <SlidersHorizontal size={20} color="#2970FF" />
        </TouchableOpacity>
      )}
    </View>
  );
};
