import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Typography, BorderRadius, Spacing } from '../theme';

interface Props {
  subject: string;
  color: string;
  size?: 'small' | 'medium';
}

export function SubjectBadge({ subject, color, size = 'small' }: Props) {
  const isSmall = size === 'small';
  return (
    <View style={[
      styles.badge,
      { backgroundColor: color + '18' },
      isSmall ? styles.small : styles.medium,
    ]}>
      <Text style={[
        isSmall ? styles.textSmall : styles.textMedium,
        { color },
      ]}>
        {subject}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
  },
  small: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  medium: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
  },
  textSmall: {
    ...Typography.label,
    fontSize: 10,
  },
  textMedium: {
    ...Typography.captionBold,
  },
});
