import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';
import { COLORS } from '../constants/theme';

import { Typography } from './Typography';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'success' | 'error';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  textClassName?: string;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  textClassName = '',
  icon,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary': return 'bg-primary border-primary';
      case 'secondary': return 'bg-blue-50 border-blue-100';
      case 'success': return 'bg-green-600 border-green-600';
      case 'error': return 'bg-red-500 border-red-500';
      case 'outline': return 'bg-transparent border-gray-200 border';
      case 'ghost': return 'bg-transparent border-transparent';
      default: return 'bg-primary border-primary';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm': return 'py-2 px-4 rounded-lg';
      case 'md': return 'py-4 px-6 rounded-xl';
      case 'lg': return 'py-5 px-8 rounded-2xl';
    }
  };

  const getTextColor = () => {
    if (variant === 'primary' || variant === 'success' || variant === 'error') return 'white';
    if (variant === 'secondary') return 'primary';
    return 'primary';
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      className={`flex-row items-center justify-center ${getVariantStyles()} ${getSizeStyles()} ${disabled ? 'opacity-50' : ''} ${className}`}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? 'white' : COLORS.primary} />
      ) : (
        <>
          {icon && <View className="mr-2">{icon}</View>}
          <Typography 
            variant={size === 'sm' ? 'caption' : 'body'}
            weight="bold"
            className={`${getTextColor() === 'white' ? 'text-white' : 'text-primary'} ${textClassName}`}
          >
            {title}
          </Typography>
        </>
      )}
    </TouchableOpacity>
  );
};
