import React from 'react';
import { View, Text } from 'react-native';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline' | 'gray';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  label, 
  variant = 'primary', 
  className = '' 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary/10 border-primary/20 text-primary';
      case 'secondary':
        return 'bg-blue-50 border-blue-100 text-blue-600';
      case 'success':
        return 'bg-green-50 border-green-100 text-green-600';
      case 'warning':
        return 'bg-amber-50 border-amber-100 text-amber-600';
      case 'error':
        return 'bg-red-50 border-red-100 text-red-600';
      case 'gray':
        return 'bg-gray-50 border-gray-100 text-gray-500';
      case 'outline':
        return 'bg-transparent border-gray-200 text-gray-600 border';
      default:
        return 'bg-primary/10 text-primary';
    }
  };

  return (
    <View 
      className={`px-2.5 py-0.5 rounded-full border self-start ${getVariantStyles().split(' ').slice(0, 2).join(' ')} ${className}`}
    >
      <Text className={`text-[10px] font-bold uppercase tracking-wider ${getVariantStyles().split(' ').slice(2).join(' ')}`}>
        {label}
      </Text>
    </View>
  );
};
