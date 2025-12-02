import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Button, ProgressBar, Card } from '../../components';
import { assessmentQuestions } from '../../data/mockData';

const AssessmentScreen = ({ navigation }) => {
  const [step, setStep] = useState(0); // 0: background, 1+: subjects
  const [answers, setAnswers] = useState({});
  const [subjectConfidence, setSubjectConfidence] = useState({});
  
  const totalSteps = 1 + assessmentQuestions.subjects.length;
  const progress = ((step + 1) / totalSteps) * 100;

  const handleBackgroundAnswer = (questionId, value, multiSelect = false) => {
    if (multiSelect) {
      const current = answers[questionId] || [];
      if (current.includes(value)) {
        setAnswers({
          ...answers,
          [questionId]: current.filter(v => v !== value),
        });
      } else {
        setAnswers({
          ...answers,
          [questionId]: [...current, value],
        });
      }
    } else {
      setAnswers({
        ...answers,
        [questionId]: value,
      });
    }
  };

  const handleTopicConfidence = (subjectId, topicId, confident) => {
    setSubjectConfidence({
      ...subjectConfidence,
      [topicId]: confident,
    });
  };

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      // Assessment complete, navigate to main app
      navigation.replace('MainApp');
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const renderBackgroundQuestions = () => (
    <ScrollView 
      style={styles.content} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <Text style={styles.sectionTitle}>Tell us about yourself</Text>
      <Text style={styles.sectionSubtitle}>
        This helps us create your personalized comeback pathway
      </Text>

      {assessmentQuestions.background.map((question) => (
        <Card key={question.id} style={styles.questionCard}>
          <Text style={styles.questionText}>{question.question}</Text>
          <View style={styles.optionsContainer}>
            {question.options.map((option) => {
              const isSelected = question.type === 'multiselect'
                ? (answers[question.id] || []).includes(option)
                : answers[question.id] === option;
              
              return (
                <Pressable
                  key={option}
                  style={[
                    styles.option,
                    isSelected && styles.optionSelected,
                    { cursor: 'pointer' },
                  ]}
                  onPress={() => handleBackgroundAnswer(
                    question.id,
                    option,
                    question.type === 'multiselect'
                  )}
                >
                  <Text style={[
                    styles.optionText,
                    isSelected && styles.optionTextSelected,
                  ]}>
                    {option}
                  </Text>
                  {isSelected && (
                    <Ionicons name="checkmark" size={18} color={colors.primary} />
                  )}
                </Pressable>
              );
            })}
          </View>
        </Card>
      ))}
    </ScrollView>
  );

  const renderSubjectAssessment = () => {
    const subjectIndex = step - 1;
    const subject = assessmentQuestions.subjects[subjectIndex];

    return (
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.subjectHeader}>
          <View style={[styles.subjectIcon, { backgroundColor: colors.primaryLight + '30' }]}>
            <Ionicons
              name={
                subject.subject === 'Mathematics' ? 'calculator' :
                subject.subject === 'Physics' ? 'flask' : 'beaker'
              }
              size={32}
              color={colors.primary}
            />
          </View>
          <Text style={styles.sectionTitle}>{subject.subject}</Text>
        </View>
        <Text style={styles.sectionSubtitle}>
          Rate your confidence in each topic
        </Text>

        {subject.topics.map((topic) => {
          const confidence = subjectConfidence[topic.id];
          
          return (
            <Card key={topic.id} style={styles.topicCard}>
              <Text style={styles.topicName}>{topic.name}</Text>
              <View style={styles.confidenceButtons}>
                <Pressable
                  style={[
                    styles.confidenceButton,
                    confidence === 'strong' && styles.confidenceStrong,
                    { cursor: 'pointer' },
                  ]}
                  onPress={() => handleTopicConfidence(subject.id, topic.id, 'strong')}
                >
                  <Ionicons
                    name="checkmark-circle"
                    size={24}
                    color={confidence === 'strong' ? colors.textOnPrimary : colors.success}
                  />
                  <Text style={[
                    styles.confidenceText,
                    confidence === 'strong' && styles.confidenceTextSelected,
                  ]}>
                    Strong
                  </Text>
                </Pressable>
                
                <Pressable
                  style={[
                    styles.confidenceButton,
                    confidence === 'partial' && styles.confidencePartial,
                    { cursor: 'pointer' },
                  ]}
                  onPress={() => handleTopicConfidence(subject.id, topic.id, 'partial')}
                >
                  <Ionicons
                    name="remove-circle"
                    size={24}
                    color={confidence === 'partial' ? colors.textOnPrimary : colors.warning}
                  />
                  <Text style={[
                    styles.confidenceText,
                    confidence === 'partial' && styles.confidenceTextSelected,
                  ]}>
                    Partial
                  </Text>
                </Pressable>
                
                <Pressable
                  style={[
                    styles.confidenceButton,
                    confidence === 'weak' && styles.confidenceWeak,
                    { cursor: 'pointer' },
                  ]}
                  onPress={() => handleTopicConfidence(subject.id, topic.id, 'weak')}
                >
                  <Ionicons
                    name="close-circle"
                    size={24}
                    color={confidence === 'weak' ? colors.textOnPrimary : colors.error}
                  />
                  <Text style={[
                    styles.confidenceText,
                    confidence === 'weak' && styles.confidenceTextSelected,
                  ]}>
                    Need Help
                  </Text>
                </Pressable>
              </View>
            </Card>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {step > 0 && (
          <Pressable onPress={handleBack} style={[styles.backButton, { cursor: 'pointer' }]}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
        )}
        <View style={styles.progressContainer}>
          <ProgressBar
            progress={progress}
            showLabel={false}
            size="sm"
            color={colors.primary}
          />
          <Text style={styles.stepText}>
            Step {step + 1} of {totalSteps}
          </Text>
        </View>
      </View>

      <View style={styles.contentWrapper}>
        {step === 0 ? renderBackgroundQuestions() : renderSubjectAssessment()}
      </View>

      <View style={styles.footer}>
        <Button
          title={step === totalSteps - 1 ? "Complete Assessment" : "Continue"}
          onPress={handleNext}
          fullWidth
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' && { height: '100vh', overflow: 'hidden' }),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  backButton: {
    marginRight: spacing.md,
  },
  progressContainer: {
    flex: 1,
  },
  stepText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  contentWrapper: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
  },
  scrollContent: {
    paddingBottom: spacing.xl * 3,
  },
  sectionTitle: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  sectionSubtitle: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  subjectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  subjectIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionCard: {
    marginBottom: spacing.md,
  },
  questionText: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  optionsContainer: {
    gap: spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    backgroundColor: colors.surfaceAlt,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  optionText: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
  },
  optionTextSelected: {
    color: colors.primary,
    fontWeight: typography.weights.medium,
  },
  topicCard: {
    marginBottom: spacing.md,
  },
  topicName: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  confidenceButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  confidenceButton: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surfaceAlt,
    borderRadius: borderRadius.lg,
    gap: spacing.xs,
  },
  confidenceStrong: {
    backgroundColor: colors.success,
  },
  confidencePartial: {
    backgroundColor: colors.warning,
  },
  confidenceWeak: {
    backgroundColor: colors.error,
  },
  confidenceText: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  confidenceTextSelected: {
    color: colors.textOnPrimary,
  },
  footer: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...(Platform.OS === 'web' && { position: 'sticky', bottom: 0 }),
  },
});

export default AssessmentScreen;
