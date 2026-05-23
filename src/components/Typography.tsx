import React from 'react';
import { Text, TextProps } from 'react-native';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'subtitle' | 'body' | 'caption';
  color?: 'primary' | 'secondary' | 'white' | 'gray';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
  className?: string;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color = 'primary',
  weight,
  className = '',
  children,
  ...props
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'h1': return 'text-3xl';
      case 'h2': return 'text-2xl';
      case 'h3': return 'text-xl';
      case 'subtitle': return 'text-lg';
      case 'body': return 'text-base';
      case 'caption': return 'text-xs';
      default: return 'text-base';
    }
  };

  const getColorStyles = () => {
    switch (color) {
      case 'primary': return 'text-gray-900';
      case 'secondary': return 'text-gray-500';
      case 'white': return 'text-white';
      case 'gray': return 'text-gray-400';
      default: return 'text-gray-900';
    }
  };

  const getWeightStyles = () => {
    if (weight) {
      switch (weight) {
        case 'normal': return 'font-normal';
        case 'medium': return 'font-medium';
        case 'semibold': return 'font-semibold';
        case 'bold': return 'font-bold';
        case 'extrabold': return 'font-extrabold';
      }
    }
    // Default weights per variant
    switch (variant) {
      case 'h1':
      case 'h2':
      case 'h3': return 'font-extrabold';
      case 'subtitle': return 'font-bold';
      case 'body': return 'font-normal';
      case 'caption': return 'font-medium';
      default: return 'font-normal';
    }
  };

  return (
    <Text 
      className={`${getVariantStyles()} ${getColorStyles()} ${getWeightStyles()} ${className}`}
      {...props}
    >
      {children}
    </Text>
  );
};
