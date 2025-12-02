import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  Dimensions,
  Animated,
  Platform,
} from 'react-native';
import Svg, { Circle, Line, G, Defs, RadialGradient, Stop } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card, Badge, ProgressBar, Button } from '../../components';
import { knowledgeNodes, knowledgeEdges, learningPath } from '../../data/mockData';

const { width } = Dimensions.get('window');
const GRAPH_WIDTH = width * 1.2;
const GRAPH_HEIGHT = 500;

const LearningPathScreen = ({ navigation }) => {
  const [selectedNode, setSelectedNode] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const scrollViewRef = useRef(null);

  const filters = [
    { id: 'all', label: 'All Topics' },
    { id: 'Mathematics', label: 'Math' },
    { id: 'Physics', label: 'Physics' },
    { id: 'Chemistry', label: 'Chemistry' },
  ];

  const getNodeColor = (status) => {
    switch (status) {
      case 'complete': return colors.knowledgeComplete;
      case 'partial': return colors.knowledgePartial;
      case 'gap': return colors.knowledgeGap;
      case 'current': return colors.knowledgeCurrent;
      default: return colors.textLight;
    }
  };

  const filteredNodes = activeFilter === 'all' 
    ? knowledgeNodes 
    : knowledgeNodes.filter(node => node.subject === activeFilter);

  const filteredEdges = knowledgeEdges.filter(edge => {
    const fromNode = knowledgeNodes.find(n => n.id === edge.from);
    const toNode = knowledgeNodes.find(n => n.id === edge.to);
    if (activeFilter === 'all') return true;
    return fromNode?.subject === activeFilter && toNode?.subject === activeFilter;
  });

  const renderKnowledgeGraph = () => (
    <View style={styles.graphContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        ref={scrollViewRef}
      >
        <Svg width={GRAPH_WIDTH} height={GRAPH_HEIGHT}>
          <Defs>
            <RadialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={colors.primary} stopOpacity="0.3" />
              <Stop offset="100%" stopColor={colors.primary} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          
          {/* Draw edges */}
          {filteredEdges.map((edge, index) => {
            const fromNode = knowledgeNodes.find(n => n.id === edge.from);
            const toNode = knowledgeNodes.find(n => n.id === edge.to);
            if (!fromNode || !toNode) return null;
            
            return (
              <Line
                key={`edge-${index}`}
                x1={fromNode.x + 20}
                y1={fromNode.y + 20}
                x2={toNode.x + 20}
                y2={toNode.y + 20}
                stroke={colors.border}
                strokeWidth="2"
                strokeDasharray={toNode.status === 'gap' ? "5,5" : "0"}
              />
            );
          })}
          
          {/* Draw nodes */}
          {filteredNodes.map((node) => (
            <G key={node.id}>
              {node.status === 'current' && (
                <Circle
                  cx={node.x + 20}
                  cy={node.y + 20}
                  r={35}
                  fill="url(#nodeGlow)"
                />
              )}
              <Circle
                cx={node.x + 20}
                cy={node.y + 20}
                r={25}
                fill={getNodeColor(node.status)}
                onPress={() => setSelectedNode(node)}
              />
              {node.status === 'complete' && (
                <G>
                  <Line
                    x1={node.x + 12}
                    y1={node.y + 20}
                    x2={node.x + 18}
                    y2={node.y + 26}
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <Line
                    x1={node.x + 18}
                    y1={node.y + 26}
                    x2={node.x + 28}
                    y2={node.y + 14}
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </G>
              )}
            </G>
          ))}
        </Svg>
      </ScrollView>
      
      {/* Node labels overlay */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.labelsOverlay}
        scrollEnabled={false}
        contentContainerStyle={{ width: GRAPH_WIDTH, height: GRAPH_HEIGHT }}
      >
        {filteredNodes.map((node) => (
          <Pressable
            key={`label-${node.id}`}
            style={[
              styles.nodeLabel,
              { left: node.x - 20, top: node.y + 50 },
            ]}
            onPress={() => setSelectedNode(node)}
          >
            <Text style={styles.nodeLabelText} numberOfLines={2}>
              {node.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );

  const renderLegend = () => (
    <View style={styles.legend}>
      <View style={styles.legendItem}>
        <View style={[styles.legendDot, { backgroundColor: colors.knowledgeComplete }]} />
        <Text style={styles.legendText}>Complete</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.legendDot, { backgroundColor: colors.knowledgePartial }]} />
        <Text style={styles.legendText}>Partial</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.legendDot, { backgroundColor: colors.knowledgeGap }]} />
        <Text style={styles.legendText}>Gap</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.legendDot, { backgroundColor: colors.knowledgeCurrent }]} />
        <Text style={styles.legendText}>Current</Text>
      </View>
    </View>
  );

  const renderSelectedNodeDetails = () => {
    if (!selectedNode) return null;
    
    const pathItem = learningPath.find(p => p.topic === selectedNode.id);
    
    return (
      <Card style={styles.selectedNodeCard} variant="elevated">
        <View style={styles.selectedNodeHeader}>
          <View style={[styles.selectedNodeDot, { backgroundColor: getNodeColor(selectedNode.status) }]} />
          <View style={styles.selectedNodeInfo}>
            <Text style={styles.selectedNodeTitle}>{selectedNode.label}</Text>
            <Text style={styles.selectedNodeSubject}>{selectedNode.subject}</Text>
          </View>
          <Pressable onPress={() => setSelectedNode(null)}>
            <Ionicons name="close" size={24} color={colors.textSecondary} />
          </Pressable>
        </View>
        
        <ProgressBar
          progress={selectedNode.progress}
          label="Topic Mastery"
          color={getNodeColor(selectedNode.status)}
          style={styles.selectedNodeProgress}
        />
        
        {pathItem && (
          <View style={styles.pathItemDetails}>
            <View style={styles.pathItemMeta}>
              <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
              <Text style={styles.pathItemMetaText}>{pathItem.duration}</Text>
              <Ionicons name="library-outline" size={16} color={colors.textSecondary} />
              <Text style={styles.pathItemMetaText}>{pathItem.resources} resources</Text>
            </View>
            <Badge label={pathItem.difficulty} variant="info" size="sm" />
          </View>
        )}
        
        <Button
          title={selectedNode.status === 'complete' ? 'Review Topic' : 'Start Learning'}
          onPress={() => {}}
          fullWidth
          variant={selectedNode.status === 'complete' ? 'outline' : 'primary'}
        />
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Knowledge Graph</Text>
        <Text style={styles.subtitle}>Your personalized learning pathway</Text>
      </View>

      {/* Filters */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
        contentContainerStyle={styles.filters}
      >
        {filters.map((filter) => (
          <Pressable
            key={filter.id}
            style={[
              styles.filterChip,
              activeFilter === filter.id && styles.filterChipActive,
            ]}
            onPress={() => setActiveFilter(filter.id)}
          >
            <Text style={[
              styles.filterChipText,
              activeFilter === filter.id && styles.filterChipTextActive,
            ]}>
              {filter.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {renderLegend()}
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderKnowledgeGraph()}
        
        {renderSelectedNodeDetails()}

        {/* Learning Path List */}
        <View style={styles.pathSection}>
          <Text style={styles.pathSectionTitle}>Your Learning Path</Text>
          <Text style={styles.pathSectionSubtitle}>
            AI-generated curriculum based on your knowledge gaps
          </Text>
          
          {learningPath.map((item, index) => (
            <Card key={item.id} style={styles.pathCard} onPress={() => {}}>
              <View style={styles.pathCardHeader}>
                <View style={styles.pathCardNumber}>
                  <Text style={styles.pathCardNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.pathCardContent}>
                  <Badge
                    label={item.subject}
                    variant={
                      item.subject === 'Mathematics' ? 'info' :
                      item.subject === 'Physics' ? 'success' : 'warning'
                    }
                    size="sm"
                  />
                  <Text style={styles.pathCardTitle}>{item.title}</Text>
                  <View style={styles.pathCardMeta}>
                    <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                    <Text style={styles.pathCardMetaText}>{item.duration}</Text>
                    <Badge
                      label={item.difficulty}
                      variant={
                        item.difficulty === 'Easy' ? 'success' :
                        item.difficulty === 'Medium' ? 'warning' : 'error'
                      }
                      size="sm"
                    />
                  </View>
                </View>
                <View style={styles.pathCardProgress}>
                  <Text style={styles.pathCardProgressText}>{item.progress}%</Text>
                </View>
              </View>
              {item.status === 'in_progress' && (
                <ProgressBar
                  progress={item.progress}
                  showLabel={false}
                  size="sm"
                  color={colors.secondary}
                  style={styles.pathCardProgressBar}
                />
              )}
            </Card>
          ))}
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
  filtersContainer: {
    marginTop: spacing.md,
  },
  filters: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    flexDirection: 'row',
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterChipText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  filterChipTextActive: {
    color: colors.textOnPrimary,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
    marginTop: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
  content: {
    flex: 1,
  },
  graphContainer: {
    height: GRAPH_HEIGHT,
    marginTop: spacing.md,
  },
  labelsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  nodeLabel: {
    position: 'absolute',
    width: 80,
    alignItems: 'center',
  },
  nodeLabelText: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  selectedNodeCard: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  selectedNodeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  selectedNodeDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: spacing.md,
  },
  selectedNodeInfo: {
    flex: 1,
  },
  selectedNodeTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  selectedNodeSubject: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  selectedNodeProgress: {
    marginBottom: spacing.md,
  },
  pathItemDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  pathItemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  pathItemMetaText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginRight: spacing.md,
  },
  pathSection: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  pathSectionTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  pathSectionSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  pathCard: {
    marginBottom: spacing.md,
  },
  pathCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  pathCardNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  pathCardNumberText: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  pathCardContent: {
    flex: 1,
    gap: spacing.xs,
  },
  pathCardTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
  },
  pathCardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  pathCardMetaText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginRight: spacing.sm,
  },
  pathCardProgress: {
    marginLeft: spacing.md,
  },
  pathCardProgressText: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  pathCardProgressBar: {
    marginTop: spacing.md,
  },
  bottomPadding: {
    height: spacing.xxl,
  },
});

export default LearningPathScreen;
