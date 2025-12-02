import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card, Avatar, Badge, ProgressBar, Button } from '../../components';
import { currentUser } from '../../data/mockData';

const ProfileScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [studyReminders, setStudyReminders] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => navigation.replace('Welcome') },
      ]
    );
  };

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing coming soon!');
  };

  const menuItems = [
    {
      id: 'learning',
      title: 'Learning Preferences',
      icon: 'settings-outline',
      items: [
        { label: 'Study Reminders', type: 'switch', value: studyReminders, onToggle: setStudyReminders },
        { label: 'Preferred Subjects', type: 'navigate', value: 'Math, Physics, Chemistry' },
        { label: 'Daily Goal', type: 'navigate', value: '2 hours' },
      ]
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: 'notifications-outline',
      items: [
        { label: 'Push Notifications', type: 'switch', value: notifications, onToggle: setNotifications },
        { label: 'Deadline Reminders', type: 'switch', value: true },
        { label: 'Mentor Messages', type: 'switch', value: true },
      ]
    },
    {
      id: 'appearance',
      title: 'Appearance',
      icon: 'color-palette-outline',
      items: [
        { label: 'Dark Mode', type: 'switch', value: darkMode, onToggle: setDarkMode },
        { label: 'Text Size', type: 'navigate', value: 'Medium' },
      ]
    },
    {
      id: 'support',
      title: 'Support',
      icon: 'help-circle-outline',
      items: [
        { label: 'Help Center', type: 'navigate' },
        { label: 'Report a Problem', type: 'navigate' },
        { label: 'Terms of Service', type: 'navigate' },
        { label: 'Privacy Policy', type: 'navigate' },
      ]
    },
  ];

  const achievements = [
    { id: 1, icon: '🔥', label: '7 Day Streak', unlocked: true },
    { id: 2, icon: '📚', label: 'First Module', unlocked: true },
    { id: 3, icon: '👥', label: 'Connected', unlocked: true },
    { id: 4, icon: '🎯', label: '50% Progress', unlocked: false },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <LinearGradient
          colors={colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <View style={styles.header}>
            <Pressable style={styles.settingsButton}>
              <Ionicons name="settings-outline" size={24} color={colors.textOnPrimary} />
            </Pressable>
          </View>
          
          <View style={styles.profileSection}>
            <Avatar name={currentUser.name} size="xl" />
            <Text style={styles.userName}>{currentUser.name}</Text>
            <Text style={styles.userEmail}>{currentUser.email}</Text>
            <Badge label={`Joined ${currentUser.joinedDate}`} size="sm" style={styles.joinedBadge} />
          </View>
          
          <Pressable style={styles.editButton} onPress={handleEditProfile}>
            <Ionicons name="pencil" size={16} color={colors.primary} />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </Pressable>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{currentUser.overallProgress}%</Text>
            <Text style={styles.statLabel}>Progress</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{currentUser.streakDays}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{currentUser.totalHoursLearned}h</Text>
            <Text style={styles.statLabel}>Learned</Text>
          </Card>
        </View>

        {/* Goal Progress */}
        <View style={styles.section}>
          <Card style={styles.goalCard}>
            <View style={styles.goalHeader}>
              <View>
                <Text style={styles.goalTitle}>Your Goal</Text>
                <Text style={styles.goalSubtitle}>{currentUser.targetExam}</Text>
              </View>
              <Badge label={`Due: ${currentUser.targetDate}`} variant="info" size="sm" />
            </View>
            <ProgressBar
              progress={currentUser.overallProgress}
              label="Overall Progress"
              color={colors.primary}
            />
          </Card>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Achievements</Text>
            <Pressable>
              <Text style={styles.seeAll}>See All</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {achievements.map((achievement) => (
              <View
                key={achievement.id}
                style={[
                  styles.achievementCard,
                  !achievement.unlocked && styles.achievementLocked,
                ]}
              >
                <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                <Text style={[
                  styles.achievementLabel,
                  !achievement.unlocked && styles.achievementLabelLocked,
                ]}>
                  {achievement.label}
                </Text>
                {!achievement.unlocked && (
                  <Ionicons name="lock-closed" size={16} color={colors.textLight} />
                )}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Menu Sections */}
        {menuItems.map((section) => (
          <View key={section.id} style={styles.section}>
            <View style={styles.menuSectionHeader}>
              <Ionicons name={section.icon} size={20} color={colors.textSecondary} />
              <Text style={styles.menuSectionTitle}>{section.title}</Text>
            </View>
            <Card style={styles.menuCard}>
              {section.items.map((item, index) => (
                <Pressable
                  key={item.label}
                  style={[
                    styles.menuItem,
                    index < section.items.length - 1 && styles.menuItemBorder,
                  ]}
                  disabled={item.type === 'switch'}
                >
                  <Text style={styles.menuItemLabel}>{item.label}</Text>
                  {item.type === 'switch' ? (
                    <Switch
                      value={item.value}
                      onValueChange={item.onToggle}
                      trackColor={{ false: colors.border, true: colors.primaryLight }}
                      thumbColor={item.value ? colors.primary : colors.textLight}
                    />
                  ) : (
                    <View style={styles.menuItemRight}>
                      {item.value && (
                        <Text style={styles.menuItemValue}>{item.value}</Text>
                      )}
                      <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                    </View>
                  )}
                </Pressable>
              ))}
            </Card>
          </View>
        ))}

        {/* Logout Button */}
        <View style={styles.section}>
          <Button
            title="Logout"
            variant="outline"
            fullWidth
            icon={<Ionicons name="log-out-outline" size={20} color={colors.error} />}
            onPress={handleLogout}
            style={styles.logoutButton}
          />
        </View>

        {/* App Version */}
        <Text style={styles.version}>ReConnect v1.0.0</Text>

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
  headerGradient: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: borderRadius.xxl,
    borderBottomRightRadius: borderRadius.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileSection: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  userName: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.textOnPrimary,
    marginTop: spacing.md,
  },
  userEmail: {
    fontSize: typography.sizes.md,
    color: colors.textOnPrimary,
    opacity: 0.9,
    marginTop: spacing.xs,
  },
  joinedBadge: {
    marginTop: spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  editButtonText: {
    fontSize: typography.sizes.sm,
    color: colors.primary,
    fontWeight: typography.weights.medium,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginTop: -spacing.lg,
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.md,
  },
  statValue: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  statLabel: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  seeAll: {
    fontSize: typography.sizes.md,
    color: colors.primary,
    fontWeight: typography.weights.medium,
  },
  goalCard: {
    padding: spacing.lg,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  goalTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  goalSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  achievementCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    marginRight: spacing.md,
    width: 100,
    ...shadows.sm,
  },
  achievementLocked: {
    opacity: 0.6,
  },
  achievementIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  achievementLabel: {
    fontSize: typography.sizes.xs,
    color: colors.textPrimary,
    fontWeight: typography.weights.medium,
    textAlign: 'center',
  },
  achievementLabelLocked: {
    color: colors.textLight,
  },
  menuSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  menuSectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textSecondary,
  },
  menuCard: {
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemLabel: {
    fontSize: typography.sizes.md,
    color: colors.textPrimary,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  menuItemValue: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  logoutButton: {
    borderColor: colors.error,
  },
  version: {
    fontSize: typography.sizes.sm,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  bottomPadding: {
    height: spacing.xxl,
  },
});

export default ProfileScreen;
