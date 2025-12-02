import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, Pressable, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, typography } from '../theme';

const Button = ({
  title,
  onPress,
  variant = 'primary', // primary, secondary, outline, ghost, sos
  size = 'md', // sm, md, lg
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
  style,
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.base, styles[`size_${size}`]];
    
    if (fullWidth) baseStyle.push(styles.fullWidth);
    if (disabled) baseStyle.push(styles.disabled);
    
    return baseStyle;
  };

  const getVariantStyle = () => {
    switch (variant) {
      case 'outline':
        return styles.outline;
      case 'ghost':
        return styles.ghost;
      case 'secondary':
        return styles.secondary;
      case 'sos':
        return styles.sos;
      default:
        return null;
    }
  };

  const getTextStyle = () => {
    const baseTextStyle = [styles.text, styles[`text_${size}`]];
    
    if (variant === 'outline' || variant === 'ghost') {
      baseTextStyle.push(styles.textOutline);
    }
    if (disabled) {
      baseTextStyle.push(styles.textDisabled);
    }
    
    return baseTextStyle;
  };

  const renderContent = () => (
    <>
      {loading ? (
        <ActivityIndicator 
          color={variant === 'outline' || variant === 'ghost' ? colors.primary : colors.textOnPrimary} 
          size="small" 
        />
      ) : (
        <>
          {icon && icon}
          <Text style={getTextStyle()}>{title}</Text>
        </>
      )}
    </>
  );

  if (variant === 'primary' && !disabled) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled || loading}
        style={({ pressed }) => [
          ...getButtonStyle(),
          style,
          pressed && { opacity: 0.8 },
          { cursor: 'pointer' },
        ]}
      >
        <LinearGradient
          colors={colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.gradient, styles[`size_${size}`]]}
        >
          {renderContent()}
        </LinearGradient>
      </Pressable>
    );
  }

  if (variant === 'sos' && !disabled) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled || loading}
        style={({ pressed }) => [
          ...getButtonStyle(),
          style,
          pressed && { opacity: 0.8 },
          { cursor: 'pointer' },
        ]}
      >
        <LinearGradient
          colors={colors.gradients.warm}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.gradient, styles[`size_${size}`]]}
        >
          {renderContent()}
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        ...getButtonStyle(),
        getVariantStyle(),
        style,
        pressed && { opacity: 0.7 },
        { cursor: 'pointer' },
      ]}
    >
      {renderContent()}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  size_sm: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  size_md: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  size_lg: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  fullWidth: {
    width: '100%',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  secondary: {
    backgroundColor: colors.secondary,
  },
  sos: {
    backgroundColor: colors.sos,
  },
  disabled: {
    backgroundColor: colors.surfaceAlt,
    opacity: 0.6,
  },
  text: {
    color: colors.textOnPrimary,
    fontWeight: typography.weights.semibold,
  },
  text_sm: {
    fontSize: typography.sizes.sm,
  },
  text_md: {
    fontSize: typography.sizes.md,
  },
  text_lg: {
    fontSize: typography.sizes.lg,
  },
  textOutline: {
    color: colors.primary,
  },
  textDisabled: {
    color: colors.textLight,
  },
});

export default Button;
