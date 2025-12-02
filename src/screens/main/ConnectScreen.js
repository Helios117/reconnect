import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card, Avatar, Badge, Button } from '../../components';
import { mentors, peers } from '../../data/mockData';

const ConnectScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('mentors');

  const renderMentorCard = ({ item: mentor }) => (
    <Card style={styles.mentorCard} variant="elevated">
      <View style={styles.mentorHeader}>
        <Avatar
          name={mentor.name}
          size="lg"
          showBadge={mentor.isOnline}
          badgeColor={colors.success}
        />
        <View style={styles.matchBadge}>
          <Text style={styles.matchScore}>{mentor.matchScore}%</Text>
          <Text style={styles.matchLabel}>Match</Text>
        </View>
      </View>
      
      <Text style={styles.mentorName}>{mentor.name}</Text>
      
      <View style={styles.expertiseContainer}>
        {mentor.expertise.map((exp, index) => (
          <Badge key={index} label={exp} variant="info" size="sm" style={styles.expertiseBadge} />
        ))}
      </View>
      
      <Text style={styles.successStory} numberOfLines={2}>
        "{mentor.successStory}"
      </Text>
      
      <View style={styles.mentorStats}>
        <View style={styles.statItem}>
          <Ionicons name="star" size={16} color={colors.accent} />
          <Text style={styles.statValue}>{mentor.rating}</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="people" size={16} color={colors.primary} />
          <Text style={styles.statValue}>{mentor.studentsHelped} helped</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="calendar" size={16} color={colors.secondary} />
          <Text style={styles.statValue}>Since {mentor.dropoutYear}</Text>
        </View>
      </View>
      
      <View style={styles.mentorActions}>
        <Button
          title="View Profile"
          variant="outline"
          size="sm"
          style={styles.actionButton}
          onPress={() => {}}
        />
        <Button
          title="Connect"
          size="sm"
          style={styles.actionButton}
          onPress={() => {}}
        />
      </View>
    </Card>
  );

  const renderPeerCard = ({ item: peer }) => (
    <Card style={styles.peerCard} onPress={() => {}}>
      <View style={styles.peerHeader}>
        <Avatar
          name={peer.name}
          size="md"
          showBadge={peer.isOnline}
          badgeColor={colors.success}
        />
        <View style={styles.peerInfo}>
          <Text style={styles.peerName}>{peer.name}</Text>
          <Text style={styles.peerTarget}>{peer.targetExam}</Text>
        </View>
        <View style={styles.peerMatchBadge}>
          <Text style={styles.peerMatchScore}>{peer.matchScore}%</Text>
        </View>
      </View>
      
      <View style={styles.peerTopics}>
        <Text style={styles.topicsLabel}>Currently studying:</Text>
        <View style={styles.topicsContainer}>
          {peer.currentTopics.map((topic, index) => (
            <Badge key={index} label={topic} size="sm" style={styles.topicBadge} />
          ))}
        </View>
      </View>
      
      <View style={styles.peerStats}>
        <View style={styles.peerStatItem}>
          <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
          <Text style={styles.peerStatText}>{peer.studyHoursPerDay}h/day</Text>
        </View>
        <View style={styles.peerStatItem}>
          <Ionicons name="flame" size={16} color={colors.accent} />
          <Text style={styles.peerStatText}>{peer.streak} day streak</Text>
        </View>
        <Badge
          label={peer.isOnline ? 'Online' : 'Offline'}
          variant={peer.isOnline ? 'success' : 'default'}
          size="sm"
        />
      </View>
      
      <View style={styles.peerActions}>
        <Pressable style={styles.peerActionButton}>
          <Ionicons name="chatbubble-outline" size={20} color={colors.primary} />
          <Text style={styles.peerActionText}>Message</Text>
        </Pressable>
        <Pressable style={styles.peerActionButton}>
          <Ionicons name="videocam-outline" size={20} color={colors.primary} />
          <Text style={styles.peerActionText}>Study Together</Text>
        </Pressable>
        <Pressable style={styles.peerActionButton}>
          <Ionicons name="person-add-outline" size={20} color={colors.primary} />
          <Text style={styles.peerActionText}>Add Friend</Text>
        </Pressable>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Connect</Text>
        <Text style={styles.subtitle}>Find mentors and study partners</Text>
      </View>

      {/* GNN Matching Banner */}
      <LinearGradient
        colors={colors.gradients.cool}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.matchingBanner}
      >
        <Ionicons name="git-network-outline" size={32} color={colors.textOnPrimary} />
        <View style={styles.matchingContent}>
          <Text style={styles.matchingTitle}>AI-Powered Matching</Text>
          <Text style={styles.matchingText}>
            Our Graph Neural Network finds people with similar backgrounds and goals
          </Text>
        </View>
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <Pressable
          style={[styles.tab, activeTab === 'mentors' && styles.tabActive]}
          onPress={() => setActiveTab('mentors')}
        >
          <Ionicons
            name="school-outline"
            size={20}
            color={activeTab === 'mentors' ? colors.primary : colors.textSecondary}
          />
          <Text style={[styles.tabText, activeTab === 'mentors' && styles.tabTextActive]}>
            Mentors
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'peers' && styles.tabActive]}
          onPress={() => setActiveTab('peers')}
        >
          <Ionicons
            name="people-outline"
            size={20}
            color={activeTab === 'peers' ? colors.primary : colors.textSecondary}
          />
          <Text style={[styles.tabText, activeTab === 'peers' && styles.tabTextActive]}>
            Study Partners
          </Text>
        </Pressable>
      </View>

      {/* Content */}
      {activeTab === 'mentors' ? (
        <FlatList
          data={mentors}
          renderItem={renderMentorCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.listTitle}>Recommended Mentors</Text>
              <Text style={styles.listSubtitle}>
                People who overcame similar challenges
              </Text>
            </View>
          }
        />
      ) : (
        <FlatList
          data={peers}
          renderItem={renderPeerCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.listTitle}>Study Partners</Text>
              <Text style={styles.listSubtitle}>
                Students studying similar topics right now
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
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
  matchingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.md,
  },
  matchingContent: {
    flex: 1,
  },
  matchingTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textOnPrimary,
  },
  matchingText: {
    fontSize: typography.sizes.sm,
    color: colors.textOnPrimary,
    opacity: 0.9,
    marginTop: spacing.xs,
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
    backgroundColor: colors.primary + '15',
  },
  tabText: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: typography.weights.semibold,
  },
  listContent: {
    padding: spacing.lg,
  },
  listHeader: {
    marginBottom: spacing.md,
  },
  listTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  listSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  mentorCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  mentorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  matchBadge: {
    backgroundColor: colors.success + '20',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  matchScore: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.success,
  },
  matchLabel: {
    fontSize: typography.sizes.xs,
    color: colors.success,
  },
  mentorName: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  expertiseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  expertiseBadge: {
    marginRight: spacing.xs,
  },
  successStory: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: spacing.md,
    lineHeight: 20,
  },
  mentorStats: {
    flexDirection: 'row',
    marginTop: spacing.md,
    gap: spacing.lg,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  statValue: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  mentorActions: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  peerCard: {
    marginBottom: spacing.md,
  },
  peerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  peerInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  peerName: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  peerTarget: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  peerMatchBadge: {
    backgroundColor: colors.primary + '20',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  peerMatchScore: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  peerTopics: {
    marginTop: spacing.md,
  },
  topicsLabel: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  topicsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  topicBadge: {},
  peerStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    gap: spacing.lg,
  },
  peerStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  peerStatText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  peerActions: {
    flexDirection: 'row',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  peerActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
  },
  peerActionText: {
    fontSize: typography.sizes.sm,
    color: colors.primary,
    fontWeight: typography.weights.medium,
  },
});

export default ConnectScreen;
