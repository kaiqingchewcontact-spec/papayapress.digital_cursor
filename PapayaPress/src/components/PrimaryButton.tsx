import React from 'react';
import { Text, StyleSheet, TouchableOpacity, ViewStyle, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  fullWidth?: boolean;
}

export function PrimaryButton({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled,
  loading,
  icon,
  style,
  fullWidth,
}: Props) {
  const sizeStyle = size === 'small' ? styles.small : size === 'large' ? styles.large : styles.medium;
  const textSize = size === 'small' ? Typography.buttonSmall : Typography.button;

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.85}
        style={[fullWidth && { width: '100%' }, style]}
      >
        <LinearGradient
          colors={[Colors.papayaOrange, Colors.papayaOrangeDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.button, sizeStyle, disabled && styles.disabled]}
        >
          {loading ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <>
              {icon}
              <Text style={[styles.primaryText, textSize]}>{title}</Text>
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.7}
        style={[styles.button, sizeStyle, styles.outlineButton, fullWidth && { width: '100%' }, style]}
      >
        {icon}
        <Text style={[styles.outlineText, textSize]}>{title}</Text>
      </TouchableOpacity>
    );
  }

  if (variant === 'ghost') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.7}
        style={[styles.button, sizeStyle, fullWidth && { width: '100%' }, style]}
      >
        {icon}
        <Text style={[styles.ghostText, textSize]}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
      style={[styles.button, sizeStyle, styles.secondaryButton, disabled && styles.disabled, fullWidth && { width: '100%' }, style]}
    >
      {loading ? (
        <ActivityIndicator color={Colors.papayaOrange} />
      ) : (
        <>
          {icon}
          <Text style={[styles.secondaryText, textSize]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  small: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  medium: {
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  large: {
    paddingHorizontal: Spacing.xxxl,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  disabled: {
    opacity: 0.5,
  },
  primaryText: {
    color: Colors.white,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: Colors.papayaOrange + '15',
  },
  secondaryText: {
    color: Colors.papayaOrange,
    fontWeight: '600',
  },
  outlineButton: {
    borderWidth: 1.5,
    borderColor: Colors.papayaOrange,
    backgroundColor: 'transparent',
  },
  outlineText: {
    color: Colors.papayaOrange,
    fontWeight: '600',
  },
  ghostText: {
    color: Colors.papayaOrange,
    fontWeight: '600',
  },
});
