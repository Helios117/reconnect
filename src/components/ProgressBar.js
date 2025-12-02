import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme';

const ProgressBar = ({
  progress = 0, // 0 to 100
  size = 'md', // sm, md, lg
  showLabel = true,
  label,
  color = colors.primary,
  style,
}) => {
  const clampedProgress = Math.min(100, Math.max(0, progress));
  
  const getHeight = () => {
    switch (size) {
      case 'sm': return 4;
      case 'md': return 8;
      case 'lg': return 12;
      default: return 8;
    }
  };

  return (
    <View style={[styles.container, style]}>
      {showLabel && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>{label || 'Progress'}</Text>
          <Text style={styles.percentage}>{Math.round(clampedProgress)}%</Text>
        </View>
      )}
      <View style={[styles.track, { height: getHeight() }]}>
        <View
          style={[
            styles.fill,
            {
              width: `${clampedProgress}%`,
              height: getHeight(),
              backgroundColor: color,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  percentage: {
    fontSize: typography.sizes.sm,
    color: colors.textPrimary,
    fontWeight: typography.weights.semibold,
  },
  track: {
    width: '100%',
    backgroundColor: colors.surfaceAlt,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: borderRadius.full,
  },
});

export default ProgressBar;
