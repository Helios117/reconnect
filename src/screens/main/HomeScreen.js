import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  Dimensions,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card, Avatar, ProgressBar, Badge, Button } from '../../components';
import { currentUser, learningPath, deadlines, resources } from '../../data/mockData';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const upcomingDeadlines = deadlines.slice(0, 2);
  const currentTasks = learningPath.filter(p => p.status === 'in_progress').slice(0, 2);
  const suggestedResources = resources.slice(0, 2);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.userName}>{currentUser.name}</Text>
          </View>
          <Pressable onPress={() => navigation.navigate('Profile')}>
            <Avatar name={currentUser.name} size="md" showBadge badgeColor={colors.success} />
          </Pressable>
        </View>

        {/* Progress Card */}
        <LinearGradient
          colors={colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.progressCard}
        >
          <View style={styles.progressHeader}>
            <View>
              <Text style={styles.progressTitle}>Your Comeback Journey</Text>
              <Text style={styles.progressSubtitle}>{currentUser.targetExam}</Text>
            </View>
            <View style={styles.streakBadge}>
              <Ionicons name="flame" size={20} color={colors.accent} />
              <Text style={styles.streakText}>{currentUser.streakDays} days</Text>
            </View>
          </View>
          
          <View style={styles.progressStats}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{currentUser.overallProgress}%</Text>
              <Text style={styles.statLabel}>Overall Progress</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{currentUser.totalHoursLearned}h</Text>
              <Text style={styles.statLabel}>Hours Learned</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Topics Done</Text>
            </View>
          </View>

          <View style={styles.progressBarContainer}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${currentUser.overallProgress}%` }]} />
            </View>
          </View>
        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <Pressable
              style={styles.quickAction}
              onPress={() => navigation.navigate('LearningPath')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: colors.primary + '20' }]}>
                <Ionicons name="book-outline" size={24} color={colors.primary} />
              </View>
              <Text style={styles.quickActionLabel}>Continue Learning</Text>
            </Pressable>
            
            <Pressable
              style={styles.quickAction}
              onPress={() => navigation.navigate('Connect')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: colors.secondary + '20' }]}>
                <Ionicons name="people-outline" size={24} color={colors.secondary} />
              </View>
              <Text style={styles.quickActionLabel}>Find Peers</Text>
            </Pressable>
            
            <Pressable
              style={styles.quickAction}
              onPress={() => navigation.navigate('Hub')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: colors.accent + '20' }]}>
                <Ionicons name="calendar-outline" size={24} color={colors.accent} />
              </View>
              <Text style={styles.quickActionLabel}>Deadlines</Text>
            </Pressable>
            
            <Pressable
              style={styles.quickAction}
              onPress={() => navigation.navigate('SOS')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: colors.sos + '20' }]}>
                <Ionicons name="heart-outline" size={24} color={colors.sos} />
              </View>
              <Text style={styles.quickActionLabel}>SOS Help</Text>
            </Pressable>
          </View>
        </View>

        {/* Current Tasks */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Continue Where You Left</Text>
            <Pressable onPress={() => navigation.navigate('LearningPath')}>
              <Text style={styles.seeAll}>See All</Text>
            </Pressable>
          </View>
          
          {currentTasks.map((task) => (
            <Pressable key={task.id} onPress={() => navigation.navigate('LearningPath')}>
              <Card style={styles.taskCard}>
                <View style={styles.taskHeader}>
                  <View style={styles.taskInfo}>
                    <Badge
                      label={task.subject}
                      variant={
                        task.subject === 'Mathematics' ? 'info' :
                        task.subject === 'Physics' ? 'success' : 'warning'
                      }
                      size="sm"
                    />
                    <Text style={styles.taskTitle}>{task.title}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                </View>
                <View style={styles.taskProgress}>
                  <Text style={styles.taskProgressLabel}>{task.resources} resources available</Text>
                  <Text style={styles.taskProgressPercent}>{task.progress}%</Text>
                </View>
                <ProgressBar
                  progress={task.progress}
                  showLabel={false}
                  color={colors.secondary}
                />
              </Card>
            </Pressable>
          ))}
        </View>

        {/* Upcoming Deadlines */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Deadlines</Text>
            <Pressable onPress={() => navigation.navigate('Hub')}>
              <Text style={styles.seeAll}>See All</Text>
            </Pressable>
          </View>
          
          {upcomingDeadlines.map((deadline) => (
            <Card
              key={deadline.id}
              style={[
                styles.deadlineCard,
                deadline.status === 'urgent' && styles.deadlineUrgent,
              ]}
              onPress={() => navigation.navigate('Hub')}
            >
              <View style={styles.deadlineContent}>
                <View style={[
                  styles.deadlineIcon,
                  { backgroundColor: deadline.type === 'exam' ? colors.primary + '20' : colors.accent + '20' }
                ]}>
                  <Ionicons
                    name={deadline.type === 'exam' ? 'school-outline' : 'cash-outline'}
                    size={24}
                    color={deadline.type === 'exam' ? colors.primary : colors.accent}
                  />
                </View>
                <View style={styles.deadlineInfo}>
                  <Text style={styles.deadlineTitle}>{deadline.title}</Text>
                  <Text style={styles.deadlineDate}>
                    {deadline.daysLeft} days left • {deadline.date}
                  </Text>
                </View>
                <Badge
                  label={deadline.status === 'urgent' ? 'Urgent' : 'Upcoming'}
                  variant={deadline.status === 'urgent' ? 'error' : 'info'}
                  size="sm"
                />
              </View>
            </Card>
          ))}
        </View>

        {/* Suggested Resources */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Free Resources For You</Text>
            <Pressable>
              <Text style={styles.seeAll}>See All</Text>
            </Pressable>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.resourceScrollContent}
          >
            {suggestedResources.map((resource) => (
              <Pressable key={resource.id} onPress={() => {}}>
                <Card style={styles.resourceCard}>
                  <View style={[
                    styles.resourceIcon,
                    { backgroundColor: colors.primary + '15' }
                  ]}>
                    <Ionicons
                      name={
                        resource.type === 'video' ? 'play-circle-outline' :
                        resource.type === 'practice' ? 'create-outline' : 'document-text-outline'
                      }
                      size={32}
                      color={colors.primary}
                    />
                  </View>
                  <Text style={styles.resourceTitle} numberOfLines={2}>
                    {resource.title}
                  </Text>
                  <Text style={styles.resourcePlatform}>{resource.platform}</Text>
                  <View style={styles.resourceMeta}>
                    <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                    <Text style={styles.resourceDuration}>{resource.duration}</Text>
                    <Ionicons name="star" size={14} color={colors.accent} />
                    <Text style={styles.resourceRating}>{resource.rating}</Text>
                  </View>
                  <Badge label="FREE" variant="success" size="sm" />
                </Card>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* SOS Banner */}
        <Pressable
          style={styles.sosBanner}
          onPress={() => navigation.navigate('SOS')}
        >
          <LinearGradient
            colors={colors.gradients.warm}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.sosGradient}
          >
            <Ionicons name="heart" size={28} color={colors.textOnPrimary} />
            <View style={styles.sosContent}>
              <Text style={styles.sosTitle}>Need Help?</Text>
              <Text style={styles.sosSubtitle}>Access mental health & academic support</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textOnPrimary} />
          </LinearGradient>
        </Pressable>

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
    paddingBottom: spacing.xl * 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  greeting: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
  },
  userName: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  progressCard: {
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  progressTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.textOnPrimary,
  },
  progressSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textOnPrimary,
    opacity: 0.8,
    marginTop: spacing.xs,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  streakText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    color: colors.textOnPrimary,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.textOnPrimary,
  },
  statLabel: {
    fontSize: typography.sizes.xs,
    color: colors.textOnPrimary,
    opacity: 0.8,
    marginTop: spacing.xs,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  progressBarContainer: {
    marginTop: spacing.sm,
  },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.textOnPrimary,
    borderRadius: borderRadius.full,
  },
  section: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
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
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  quickAction: {
    alignItems: 'center',
    width: (width - spacing.lg * 2 - spacing.md * 3) / 4,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  quickActionLabel: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    textAlign: 'center',
    fontWeight: typography.weights.medium,
  },
  taskCard: {
    marginBottom: spacing.md,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  taskInfo: {
    flex: 1,
    gap: spacing.sm,
  },
  taskTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  taskProgress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  taskProgressLabel: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  taskProgressPercent: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    color: colors.secondary,
  },
  deadlineCard: {
    marginBottom: spacing.md,
  },
  deadlineUrgent: {
    borderLeftWidth: 4,
    borderLeftColor: colors.error,
  },
  deadlineContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  deadlineIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deadlineInfo: {
    flex: 1,
  },
  deadlineTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  deadlineDate: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  resourceScrollContent: {
    paddingRight: spacing.lg,
  },
  resourceCard: {
    width: 200,
    marginRight: spacing.md,
  },
  resourceIcon: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  resourceTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  resourcePlatform: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  resourceMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  resourceDuration: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    marginRight: spacing.sm,
  },
  resourceRating: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
  sosBanner: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...shadows.md,
  },
  sosGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  sosContent: {
    flex: 1,
  },
  sosTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.textOnPrimary,
  },
  sosSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textOnPrimary,
    opacity: 0.9,
  },
  bottomPadding: {
    height: spacing.xxl,
  },
});

export default HomeScreen;
