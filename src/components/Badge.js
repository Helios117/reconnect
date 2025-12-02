import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows, typography } from '../theme';

const Badge = ({
  label,
  variant = 'default', // default, success, warning, error, info
  size = 'md', // sm, md
  icon,
  onPress,
  style,
}) => {
  const getColor = () => {
    switch (variant) {
      case 'success': return { bg: '#DCFCE7', text: '#166534' };
      case 'warning': return { bg: '#FEF3C7', text: '#92400E' };
      case 'error': return { bg: '#FEE2E2', text: '#991B1B' };
      case 'info': return { bg: '#DBEAFE', text: '#1E40AF' };
      default: return { bg: colors.surfaceAlt, text: colors.textSecondary };
    }
  };

  const colorScheme = getColor();
  const Wrapper = onPress ? TouchableOpacity : View;

  return (
    <Wrapper
      style={[
        styles.badge,
        size === 'sm' ? styles.sm : styles.md,
        { backgroundColor: colorScheme.bg },
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={size === 'sm' ? 12 : 14}
          color={colorScheme.text}
          style={styles.icon}
        />
      )}
      <Text
        style={[
          styles.label,
          size === 'sm' ? styles.labelSm : styles.labelMd,
          { color: colorScheme.text },
        ]}
      >
        {label}
      </Text>
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  sm: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  md: {
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
  },
  icon: {
    marginRight: spacing.xs,
  },
  label: {
    fontWeight: typography.weights.medium,
  },
  labelSm: {
    fontSize: typography.sizes.xs,
  },
  labelMd: {
    fontSize: typography.sizes.sm,
  },
});

export default Badge;
