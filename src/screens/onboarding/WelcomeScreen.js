import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  Pressable,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Button } from '../../components';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: 'Welcome Back!',
    subtitle: 'Your Comeback Starts Here',
    description: 'ReConnect helps you restart your educational journey with a personalized learning path designed just for you.',
    icon: 'rocket-outline',
    color: colors.primary,
  },
  {
    id: '2',
    title: 'Smart Learning Path',
    subtitle: 'AI-Powered Curriculum',
    description: 'Our Graph Neural Network maps your current knowledge and creates a bridge to fill the gaps efficiently.',
    icon: 'git-network-outline',
    color: colors.secondary,
  },
  {
    id: '3',
    title: 'Never Alone',
    subtitle: 'Peers & Mentors',
    description: 'Connect with students facing similar challenges and mentors who have successfully overcome them.',
    icon: 'people-outline',
    color: colors.accent,
  },
  {
    id: '4',
    title: 'All-in-One Support',
    subtitle: 'Exams, Scholarships & More',
    description: 'Get automated reminders for deadlines, scholarship applications, and access mental health resources when needed.',
    icon: 'shield-checkmark-outline',
    color: colors.info,
  },
];

const WelcomeScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);

  const currentSlide = slides[currentIndex];

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      navigation.replace('Assessment');
    }
  };

  const handleSkip = () => {
    navigation.replace('Assessment');
  };

  const handleDotPress = (index) => {
    setCurrentIndex(index);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.background, colors.surface]}
        style={styles.gradient}
      >
        <Pressable style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>

        <View style={styles.slideContainer}>
          <View style={[styles.iconContainer, { backgroundColor: currentSlide.color + '20' }]}>
            <Ionicons name={currentSlide.icon} size={80} color={currentSlide.color} />
          </View>
          <Text style={styles.title}>{currentSlide.title}</Text>
          <Text style={styles.subtitle}>{currentSlide.subtitle}</Text>
          <Text style={styles.description}>{currentSlide.description}</Text>
        </View>

        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <Pressable
              key={index}
              onPress={() => handleDotPress(index)}
              style={[
                styles.dot,
                {
                  width: currentIndex === index ? 24 : 8,
                  opacity: currentIndex === index ? 1 : 0.3,
                  backgroundColor: colors.primary,
                },
              ]}
            />
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title={currentIndex === slides.length - 1 ? "Get Started" : "Next"}
            onPress={handleNext}
            fullWidth
            size="lg"
          />
        </View>

        <Text style={styles.terms}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: spacing.lg,
    zIndex: 1,
    padding: spacing.sm,
    cursor: 'pointer',
  },
  skipText: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  slideContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
  },
  iconContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: typography.sizes.xxxl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semibold,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.sizes.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
    maxWidth: 400,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    cursor: 'pointer',
  },
  buttonContainer: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
  },
  terms: {
    fontSize: typography.sizes.sm,
    color: colors.textLight,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xl,
  },
});

export default WelcomeScreen;
