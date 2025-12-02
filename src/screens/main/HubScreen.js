import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  Linking,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card, Badge, Button } from '../../components';
import { deadlines } from '../../data/mockData';

const HubScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All', icon: 'list-outline' },
    { id: 'exam', label: 'Exams', icon: 'school-outline' },
    { id: 'scholarship', label: 'Scholarships', icon: 'cash-outline' },
  ];

  const filteredDeadlines = activeTab === 'all'
    ? deadlines
    : deadlines.filter(d => d.type === activeTab);

  const urgentDeadlines = deadlines.filter(d => d.status === 'urgent');
  const upcomingDeadlines = deadlines.filter(d => d.status === 'upcoming');

  const handleOpenLink = (url) => {
    Linking.openURL(url);
  };

  const getDeadlineIcon = (type) => {
    switch (type) {
      case 'exam': return 'school';
      case 'scholarship': return 'cash';
      default: return 'calendar';
    }
  };

  const renderDeadlineCard = (deadline, isUrgent = false) => (
    <Card
      key={deadline.id}
      style={[styles.deadlineCard, isUrgent && styles.urgentCard]}
      onPress={() => handleOpenLink(deadline.link)}
    >
      <View style={styles.deadlineHeader}>
        <View style={[
          styles.deadlineIcon,
          { backgroundColor: deadline.type === 'exam' ? colors.primary + '20' : colors.accent + '20' }
        ]}>
          <Ionicons
            name={getDeadlineIcon(deadline.type)}
            size={24}
            color={deadline.type === 'exam' ? colors.primary : colors.accent}
          />
        </View>
        <View style={styles.deadlineInfo}>
          <Text style={styles.deadlineTitle}>{deadline.title}</Text>
          <Text style={styles.deadlineDescription}>{deadline.description}</Text>
        </View>
      </View>
      
      <View style={styles.deadlineMeta}>
        <View style={styles.deadlineDate}>
          <Ionicons name="calendar-outline" size={16} color={colors.textSecondary} />
          <Text style={styles.dateText}>{deadline.date}</Text>
        </View>
        <Badge
          label={`${deadline.daysLeft} days left`}
          variant={deadline.daysLeft <= 14 ? 'error' : deadline.daysLeft <= 30 ? 'warning' : 'info'}
          size="sm"
        />
      </View>
      
      {deadline.amount && (
        <View style={styles.scholarshipAmount}>
          <Ionicons name="wallet-outline" size={18} color={colors.success} />
          <Text style={styles.amountText}>{deadline.amount}</Text>
        </View>
      )}
      
      <View style={styles.deadlineActions}>
        <Button
          title="Learn More"
          variant="outline"
          size="sm"
          style={styles.actionButton}
          onPress={() => handleOpenLink(deadline.link)}
        />
        <Button
          title={deadline.type === 'exam' ? 'Register Now' : 'Apply Now'}
          size="sm"
          style={styles.actionButton}
          onPress={() => handleOpenLink(deadline.link)}
        />
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Logistics Hub</Text>
          <Text style={styles.subtitle}>Exams, scholarships & re-enrollment</Text>
        </View>

        {/* Alert Banner */}
        {urgentDeadlines.length > 0 && (
          <LinearGradient
            colors={colors.gradients.warm}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.alertBanner}
          >
            <Ionicons name="warning" size={24} color={colors.textOnPrimary} />
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>
                {urgentDeadlines.length} Urgent Deadline{urgentDeadlines.length > 1 ? 's' : ''}!
              </Text>
              <Text style={styles.alertText}>
                Don't miss these important dates
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textOnPrimary} />
          </LinearGradient>
        )}

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: colors.error + '20' }]}>
              <Ionicons name="alert-circle" size={24} color={colors.error} />
            </View>
            <Text style={styles.statNumber}>{urgentDeadlines.length}</Text>
            <Text style={styles.statLabel}>Urgent</Text>
          </Card>
          <Card style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: colors.primary + '20' }]}>
              <Ionicons name="school" size={24} color={colors.primary} />
            </View>
            <Text style={styles.statNumber}>
              {deadlines.filter(d => d.type === 'exam').length}
            </Text>
            <Text style={styles.statLabel}>Exams</Text>
          </Card>
          <Card style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: colors.accent + '20' }]}>
              <Ionicons name="cash" size={24} color={colors.accent} />
            </View>
            <Text style={styles.statNumber}>
              {deadlines.filter(d => d.type === 'scholarship').length}
            </Text>
            <Text style={styles.statLabel}>Scholarships</Text>
          </Card>
        </View>

        {/* Filter Tabs */}
        <View style={styles.tabsContainer}>
          {tabs.map((tab) => (
            <Pressable
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.tabActive]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Ionicons
                name={tab.icon}
                size={18}
                color={activeTab === tab.id ? colors.primary : colors.textSecondary}
              />
              <Text style={[styles.tabText, activeTab === tab.id && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Deadlines List */}
        <View style={styles.section}>
          {urgentDeadlines.length > 0 && activeTab !== 'scholarship' && (
            <>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <Ionicons name="alert-circle" size={20} color={colors.error} />
                  <Text style={[styles.sectionTitle, { color: colors.error }]}>
                    Urgent Deadlines
                  </Text>
                </View>
              </View>
              {urgentDeadlines
                .filter(d => activeTab === 'all' || d.type === activeTab)
                .map(deadline => renderDeadlineCard(deadline, true))}
            </>
          )}

          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="calendar" size={20} color={colors.primary} />
              <Text style={styles.sectionTitle}>Upcoming</Text>
            </View>
          </View>
          {upcomingDeadlines
            .filter(d => activeTab === 'all' || d.type === activeTab)
            .map(deadline => renderDeadlineCard(deadline))}
        </View>

        {/* Resources Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Helpful Resources</Text>
          <Text style={styles.sectionSubtitle}>Guides to help you navigate the process</Text>
          
          <Card style={styles.resourceCard} onPress={() => {}}>
            <View style={styles.resourceIcon}>
              <Ionicons name="document-text" size={24} color={colors.primary} />
            </View>
            <View style={styles.resourceContent}>
              <Text style={styles.resourceTitle}>Re-enrollment Guide</Text>
              <Text style={styles.resourceDescription}>
                Step-by-step guide to re-enroll in your school/college
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </Card>
          
          <Card style={styles.resourceCard} onPress={() => {}}>
            <View style={styles.resourceIcon}>
              <Ionicons name="help-circle" size={24} color={colors.accent} />
            </View>
            <View style={styles.resourceContent}>
              <Text style={styles.resourceTitle}>Scholarship FAQ</Text>
              <Text style={styles.resourceDescription}>
                Common questions about scholarship applications
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </Card>
          
          <Card style={styles.resourceCard} onPress={() => {}}>
            <View style={styles.resourceIcon}>
              <Ionicons name="call" size={24} color={colors.secondary} />
            </View>
            <View style={styles.resourceContent}>
              <Text style={styles.resourceTitle}>Helpline Numbers</Text>
              <Text style={styles.resourceDescription}>
                Contact education department helplines
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </Card>
        </View>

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
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.md,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.textOnPrimary,
  },
  alertText: {
    fontSize: typography.sizes.sm,
    color: colors.textOnPrimary,
    opacity: 0.9,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.md,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  statNumber: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  tabsContainer: {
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
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    gap: spacing.xs,
  },
  tabActive: {
    backgroundColor: colors.primary + '15',
  },
  tabText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: typography.weights.semibold,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  sectionHeader: {
    marginBottom: spacing.md,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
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
  deadlineCard: {
    marginBottom: spacing.md,
  },
  urgentCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.error,
  },
  deadlineHeader: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  deadlineIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  deadlineInfo: {
    flex: 1,
  },
  deadlineTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  deadlineDescription: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  deadlineMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  deadlineDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  dateText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  scholarshipAmount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.success + '15',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignSelf: 'flex-start',
    marginBottom: spacing.md,
  },
  amountText: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.success,
  },
  deadlineActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  resourceIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  resourceContent: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  resourceDescription: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  bottomPadding: {
    height: spacing.xxl,
  },
});

export default HubScreen;
