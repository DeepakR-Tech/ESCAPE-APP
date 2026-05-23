import React from 'react';
import { View, TouchableOpacity, ViewProps, TouchableOpacityProps } from 'react-native';

interface CardProps extends ViewProps {
  onPress?: () => void;
  className?: string;
  elevated?: boolean;
  touchableProps?: TouchableOpacityProps;
}

export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  className = '',
  elevated = true,
  touchableProps,
  ...props
}) => {
  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        className={`bg-white rounded-2xl overflow-hidden ${elevated ? 'shadow-sm border border-gray-100' : ''} ${className}`}
        {...touchableProps}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View
      className={`bg-white rounded-2xl overflow-hidden ${elevated ? 'shadow-sm border border-gray-100' : ''} ${className}`}
      {...props}
    >
      {children}
    </View>
  );
};
