import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  Linking,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card, Button, TextInput } from '../../components';
import { sosResources } from '../../data/mockData';

const SOSScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('mental');
  const [showDoubtForm, setShowDoubtForm] = useState(false);
  const [doubt, setDoubt] = useState('');

  const handleCall = (number) => {
    Linking.openURL(`tel:${number}`);
  };

  const handleChat = () => {
    Alert.alert(
      'Starting Chat',
      'Connecting you with a trained counselor...',
      [{ text: 'OK' }]
    );
  };

  const handleSubmitDoubt = () => {
    if (doubt.trim()) {
      Alert.alert(
        'Doubt Submitted',
        'A tutor will respond to your doubt within 30 minutes.',
        [{ text: 'OK', onPress: () => {
          setDoubt('');
          setShowDoubtForm(false);
        }}]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.title}>SOS Support</Text>
          <Text style={styles.subtitle}>We're here to help, always</Text>
        </View>

        {/* Emergency Banner */}
        <LinearGradient
          colors={colors.gradients.warm}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.emergencyBanner}
        >
          <View style={styles.emergencyIcon}>
            <Ionicons name="heart" size={32} color={colors.textOnPrimary} />
          </View>
          <View style={styles.emergencyContent}>
            <Text style={styles.emergencyTitle}>Need Immediate Help?</Text>
            <Text style={styles.emergencyText}>
              If you're in crisis, please call the emergency helpline
            </Text>
          </View>
        </LinearGradient>

        {/* Emergency Call Button */}
        <Pressable
          style={styles.emergencyButton}
          onPress={() => handleCall('112')}
        >
          <Ionicons name="call" size={24} color={colors.textOnPrimary} />
          <Text style={styles.emergencyButtonText}>Emergency: 112</Text>
        </Pressable>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          <Pressable
            style={[styles.tab, activeTab === 'mental' && styles.tabActive]}
            onPress={() => setActiveTab('mental')}
          >
            <Ionicons
              name="heart-outline"
              size={20}
              color={activeTab === 'mental' ? colors.sos : colors.textSecondary}
            />
            <Text style={[styles.tabText, activeTab === 'mental' && styles.tabTextActive]}>
              Mental Health
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tab, activeTab === 'academic' && styles.tabActive]}
            onPress={() => setActiveTab('academic')}
          >
            <Ionicons
              name="school-outline"
              size={20}
              color={activeTab === 'academic' ? colors.primary : colors.textSecondary}
            />
            <Text style={[styles.tabText, activeTab === 'academic' && styles.tabTextActiveBlue]}>
              Academic Help
            </Text>
          </Pressable>
        </View>

        {/* Content */}
        {activeTab === 'mental' ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Mental Health Support</Text>
            <Text style={styles.sectionSubtitle}>
              Free, confidential support available 24/7
            </Text>

            {sosResources.mental_health.map((resource) => (
              <Card key={resource.id} style={styles.resourceCard}>
                <View style={styles.resourceHeader}>
                  <View style={[styles.resourceIcon, { backgroundColor: colors.sos + '20' }]}>
                    <Ionicons
                      name={resource.type === 'helpline' ? 'call' : 'chatbubbles'}
                      size={24}
                      color={colors.sos}
                    />
                  </View>
                  <View style={styles.resourceInfo}>
                    <Text style={styles.resourceName}>{resource.name}</Text>
                    <Text style={styles.resourceDescription}>{resource.description}</Text>
                    {resource.hours && (
                      <View style={styles.hoursContainer}>
                        <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                        <Text style={styles.hoursText}>{resource.hours}</Text>
                      </View>
                    )}
                  </View>
                </View>
                
                {resource.type === 'helpline' ? (
                  <Button
                    title={`Call ${resource.number}`}
                    variant="sos"
                    fullWidth
                    icon={<Ionicons name="call" size={18} color={colors.textOnPrimary} />}
                    onPress={() => handleCall(resource.number)}
                  />
                ) : (
                  <Button
                    title="Start Chat"
                    variant="sos"
                    fullWidth
                    icon={<Ionicons name="chatbubbles" size={18} color={colors.textOnPrimary} />}
                    onPress={handleChat}
                  />
                )}
              </Card>
            ))}

            {/* Self-help Resources */}
            <View style={styles.selfHelpSection}>
              <Text style={styles.sectionTitle}>Self-Help Resources</Text>
              
              <Card style={styles.selfHelpCard} onPress={() => {}}>
                <Ionicons name="headset" size={24} color={colors.primary} />
                <View style={styles.selfHelpContent}>
                  <Text style={styles.selfHelpTitle}>Guided Meditation</Text>
                  <Text style={styles.selfHelpDescription}>5-minute calming exercises</Text>
                </View>
                <Ionicons name="play-circle" size={28} color={colors.primary} />
              </Card>
              
              <Card style={styles.selfHelpCard} onPress={() => {}}>
                <Ionicons name="book" size={24} color={colors.secondary} />
                <View style={styles.selfHelpContent}>
                  <Text style={styles.selfHelpTitle}>Coping Strategies</Text>
                  <Text style={styles.selfHelpDescription}>Techniques to manage stress</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
              </Card>
              
              <Card style={styles.selfHelpCard} onPress={() => {}}>
                <Ionicons name="journal" size={24} color={colors.accent} />
                <View style={styles.selfHelpContent}>
                  <Text style={styles.selfHelpTitle}>Mood Journal</Text>
                  <Text style={styles.selfHelpDescription}>Track your emotional well-being</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
              </Card>
            </View>
          </View>
        ) : (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Academic Support</Text>
            <Text style={styles.sectionSubtitle}>
              Get help with your studies anytime
            </Text>

            {/* Quick Doubt Resolution */}
            <Card style={styles.doubtCard}>
              <View style={styles.doubtHeader}>
                <View style={[styles.resourceIcon, { backgroundColor: colors.primary + '20' }]}>
                  <Ionicons name="help-circle" size={24} color={colors.primary} />
                </View>
                <View style={styles.resourceInfo}>
                  <Text style={styles.resourceName}>Quick Doubt Resolution</Text>
                  <Text style={styles.resourceDescription}>
                    Get answers within 30 minutes
                  </Text>
                </View>
              </View>

              {showDoubtForm ? (
                <View style={styles.doubtForm}>
                  <TextInput
                    value={doubt}
                    onChangeText={setDoubt}
                    placeholder="Type your doubt here..."
                    multiline
                    numberOfLines={4}
                    style={styles.doubtInput}
                  />
                  <View style={styles.doubtFormActions}>
                    <Button
                      title="Cancel"
                      variant="ghost"
                      onPress={() => setShowDoubtForm(false)}
                      style={{ flex: 1 }}
                    />
                    <Button
                      title="Submit"
                      onPress={handleSubmitDoubt}
                      style={{ flex: 1 }}
                    />
                  </View>
                </View>
              ) : (
                <Button
                  title="Ask a Doubt"
                  fullWidth
                  icon={<Ionicons name="create" size={18} color={colors.textOnPrimary} />}
                  onPress={() => setShowDoubtForm(true)}
                />
              )}
            </Card>

            {/* Emergency Tutoring */}
            <Card style={styles.resourceCard}>
              <View style={styles.resourceHeader}>
                <View style={[styles.resourceIcon, { backgroundColor: colors.secondary + '20' }]}>
                  <Ionicons name="videocam" size={24} color={colors.secondary} />
                </View>
                <View style={styles.resourceInfo}>
                  <Text style={styles.resourceName}>Emergency Tutoring</Text>
                  <Text style={styles.resourceDescription}>
                    1-on-1 video call with a tutor
                  </Text>
                  <View style={styles.availabilityBadge}>
                    <View style={styles.onlineDot} />
                    <Text style={styles.availabilityText}>5 tutors online</Text>
                  </View>
                </View>
              </View>
              <Button
                title="Connect Now"
                variant="secondary"
                fullWidth
                icon={<Ionicons name="videocam" size={18} color={colors.textOnPrimary} />}
                onPress={() => {}}
              />
            </Card>

            {/* Subject-wise Help */}
            <Text style={styles.subjectTitle}>Subject-wise Help</Text>
            
            <View style={styles.subjectGrid}>
              {['Mathematics', 'Physics', 'Chemistry', 'Biology'].map((subject) => (
                <Pressable key={subject} style={styles.subjectCard}>
                  <Ionicons
                    name={
                      subject === 'Mathematics' ? 'calculator' :
                      subject === 'Physics' ? 'flash' :
                      subject === 'Chemistry' ? 'flask' : 'leaf'
                    }
                    size={28}
                    color={colors.primary}
                  />
                  <Text style={styles.subjectName}>{subject}</Text>
                  <Text style={styles.tutorCount}>3 tutors</Text>
                </Pressable>
              ))}
            </View>

            {/* Community Help */}
            <Card style={styles.communityCard}>
              <View style={styles.communityHeader}>
                <Ionicons name="people" size={24} color={colors.accent} />
                <Text style={styles.communityTitle}>Community Q&A</Text>
              </View>
              <Text style={styles.communityDescription}>
                Browse questions asked by other students or post your own for the community to answer
              </Text>
              <Button
                title="Browse Questions"
                variant="outline"
                fullWidth
                onPress={() => {}}
              />
            </Card>
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  title: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  emergencyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    gap: spacing.md,
  },
  emergencyIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyContent: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.textOnPrimary,
  },
  emergencyText: {
    fontSize: typography.sizes.sm,
    color: colors.textOnPrimary,
    opacity: 0.9,
    marginTop: spacing.xs,
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.sos,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
    ...shadows.md,
  },
  emergencyButtonText: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.textOnPrimary,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.xs,
    ...shadows.sm,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  tabActive: {
    backgroundColor: colors.sos + '15',
  },
  tabText: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  tabTextActive: {
    color: colors.sos,
    fontWeight: typography.weights.semibold,
  },
  tabTextActiveBlue: {
    color: colors.primary,
    fontWeight: typography.weights.semibold,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  sectionSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  resourceCard: {
    marginBottom: spacing.md,
  },
  resourceHeader: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  resourceIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceName: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  resourceDescription: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  hoursContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  hoursText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  selfHelpSection: {
    marginTop: spacing.lg,
  },
  selfHelpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  selfHelpContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  selfHelpTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  selfHelpDescription: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  doubtCard: {
    marginBottom: spacing.md,
  },
  doubtHeader: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  doubtForm: {
    gap: spacing.md,
  },
  doubtInput: {
    marginBottom: 0,
  },
  doubtFormActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  availabilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
  },
  availabilityText: {
    fontSize: typography.sizes.sm,
    color: colors.success,
    fontWeight: typography.weights.medium,
  },
  subjectTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  subjectGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  subjectCard: {
    width: '47%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    ...shadows.sm,
  },
  subjectName: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  tutorCount: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  communityCard: {
    marginTop: spacing.lg,
    padding: spacing.lg,
  },
  communityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  communityTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  communityDescription: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  bottomPadding: {
    height: spacing.xxl,
  },
});

export default SOSScreen;
