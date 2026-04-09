import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';
import { SubjectBadge } from '../components/SubjectBadge';
import { PrimaryButton } from '../components/PrimaryButton';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export function ReaderScreen({ route, navigation }: any) {
  const { issue } = route.params;
  const [fontSize, setFontSize] = useState(17);
  const [showAIChat, setShowAIChat] = useState(false);
  const [highlightMode, setHighlightMode] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [bookmarked, setBookmarked] = useState(false);

  const quizOptions = [
    'Rising sea levels and extreme weather',
    'Only temperature changes',
    'Economic recession',
    'Increased volcanic activity',
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.toolbarBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={Colors.gray700} />
        </TouchableOpacity>
        <View style={styles.toolbarCenter}>
          <Text style={styles.toolbarTitle} numberOfLines={1}>{issue.title}</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '35%' }]} />
          </View>
        </View>
        <View style={styles.toolbarRight}>
          <TouchableOpacity
            style={styles.toolbarBtn}
            onPress={() => setBookmarked(!bookmarked)}
          >
            <Ionicons
              name={bookmarked ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={bookmarked ? Colors.papayaOrange : Colors.gray700}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolbarBtn}>
            <Ionicons name="share-outline" size={20} color={Colors.gray700} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolbarBtn}>
            <Ionicons name="ellipsis-horizontal" size={20} color={Colors.gray700} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.coverSection, { backgroundColor: issue.subjectColor + '10' }]}>
          <Text style={styles.coverEmoji}>{issue.coverEmoji}</Text>
          <SubjectBadge subject={issue.subject} color={issue.subjectColor} size="medium" />
          <Text style={styles.issueTitle}>{issue.title}</Text>
          <Text style={styles.issueSubtitle}>{issue.subtitle}</Text>
          <View style={styles.issueMeta}>
            <Text style={styles.authorAvatar}>{issue.authorAvatar}</Text>
            <Text style={styles.authorName}>{issue.author}</Text>
            <Text style={styles.dot}>·</Text>
            <Ionicons name="time-outline" size={14} color={Colors.gray400} />
            <Text style={styles.metaText}>{issue.readTime}</Text>
            <Text style={styles.dot}>·</Text>
            <Text style={styles.metaText}>{issue.publishedAt}</Text>
          </View>
          <View style={styles.tagRow}>
            {issue.tags.map((tag: string, i: number) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.readingTools}>
          <TouchableOpacity
            style={[styles.readingTool, highlightMode && styles.readingToolActive]}
            onPress={() => setHighlightMode(!highlightMode)}
          >
            <Ionicons name="color-wand" size={18} color={highlightMode ? Colors.white : Colors.gray600} />
            <Text style={[styles.readingToolText, highlightMode && { color: Colors.white }]}>Highlight</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.readingTool}>
            <Ionicons name="text" size={18} color={Colors.gray600} />
            <Text style={styles.readingToolText}>Aa</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.readingTool}>
            <Ionicons name="volume-high" size={18} color={Colors.gray600} />
            <Text style={styles.readingToolText}>Listen</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.readingTool}>
            <Ionicons name="language" size={18} color={Colors.gray600} />
            <Text style={styles.readingToolText}>Translate</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.readingTool}>
            <Ionicons name="download-outline" size={18} color={Colors.gray600} />
            <Text style={styles.readingToolText}>Offline</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={[styles.paragraph, { fontSize }]}>
            Climate change continues to reshape our planet in profound ways. In 2026, we're witnessing unprecedented shifts in global weather patterns, rising sea levels, and transformations in ecosystems worldwide.
          </Text>

          <Text style={[styles.paragraph, { fontSize }]}>
            This interactive issue will guide you through the latest scientific data, help you understand the mechanisms behind climate change, and explore the actions being taken around the world.
          </Text>

          <View style={styles.calloutBox}>
            <Ionicons name="bulb" size={20} color={Colors.tropicalYellow} />
            <Text style={styles.calloutText}>
              Did you know? The global average temperature has risen by approximately 1.2°C since pre-industrial times.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Key Concepts</Text>
          <Text style={[styles.paragraph, { fontSize }]}>
            The greenhouse effect is a natural process that warms Earth's surface. When sunlight reaches the atmosphere, some is reflected back into space, while the rest is absorbed and re-radiated by greenhouse gases.
          </Text>

          {issue.hasVideo && (
            <View style={styles.videoEmbed}>
              <LinearGradient
                colors={[issue.subjectColor + '30', issue.subjectColor + '10']}
                style={styles.videoPlaceholder}
              >
                <View style={styles.playButton}>
                  <Ionicons name="play" size={32} color={Colors.white} />
                </View>
                <Text style={styles.videoTitle}>Understanding the Greenhouse Effect</Text>
                <Text style={styles.videoDuration}>3:45</Text>
              </LinearGradient>
            </View>
          )}

          <Text style={[styles.paragraph, { fontSize }]}>
            Human activities – particularly burning fossil fuels, deforestation, and industrial processes – have significantly increased the concentration of greenhouse gases, intensifying the natural greenhouse effect.
          </Text>

          {issue.hasAR && (
            <TouchableOpacity style={styles.arCard}>
              <LinearGradient
                colors={[Colors.lavender + '20', Colors.skyBlue + '20']}
                style={styles.arContent}
              >
                <Ionicons name="cube" size={36} color={Colors.lavender} />
                <View style={styles.arTextContainer}>
                  <Text style={styles.arTitle}>AR Experience</Text>
                  <Text style={styles.arSubtitle}>Tap to view a 3D model of Earth's atmosphere layers</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.lavender} />
              </LinearGradient>
            </TouchableOpacity>
          )}

          {issue.hasQuiz && (
            <View style={styles.quizSection}>
              <View style={styles.quizHeader}>
                <Ionicons name="help-circle" size={22} color={Colors.papayaOrange} />
                <Text style={styles.quizTitle}>Quick Check</Text>
              </View>
              <Text style={styles.quizQuestion}>
                What are the primary effects of increased greenhouse gas concentrations?
              </Text>
              {quizOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.quizOption,
                    quizAnswer === index && (index === 0 ? styles.quizCorrect : styles.quizIncorrect),
                  ]}
                  onPress={() => setQuizAnswer(index)}
                >
                  <View style={[
                    styles.quizRadio,
                    quizAnswer === index && (index === 0 ? styles.quizRadioCorrect : styles.quizRadioIncorrect),
                  ]}>
                    {quizAnswer === index && (
                      <Ionicons
                        name={index === 0 ? 'checkmark' : 'close'}
                        size={14}
                        color={Colors.white}
                      />
                    )}
                  </View>
                  <Text style={[
                    styles.quizOptionText,
                    quizAnswer === index && { fontWeight: '600' },
                  ]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
              {quizAnswer !== null && (
                <View style={styles.quizFeedback}>
                  <Text style={styles.quizFeedbackText}>
                    {quizAnswer === 0
                      ? '✅ Correct! Rising sea levels and extreme weather events are key effects.'
                      : '❌ Not quite. The main effects include rising sea levels and extreme weather patterns.'}
                  </Text>
                </View>
              )}
            </View>
          )}

          <Text style={styles.sectionTitle}>What Can We Do?</Text>
          <Text style={[styles.paragraph, { fontSize }]}>
            Individual and collective actions matter. From reducing energy consumption to supporting renewable energy policies, every effort contributes to addressing the climate crisis.
          </Text>

          <View style={styles.keyTakeaways}>
            <Text style={styles.takeawayHeader}>📌 Key Takeaways</Text>
            {['Climate change is driven by human activities increasing greenhouse gases',
              'Effects include rising temperatures, sea levels, and extreme weather',
              'Renewable energy and conservation are critical solutions',
              'Youth activism is driving policy change worldwide',
            ].map((item, i) => (
              <View key={i} style={styles.takeawayItem}>
                <View style={styles.takeawayBullet} />
                <Text style={styles.takeawayText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.endSection}>
          <Text style={styles.endEmoji}>🥭</Text>
          <Text style={styles.endText}>End of Issue</Text>
          <View style={styles.endActions}>
            <PrimaryButton title="Share Issue" variant="outline" size="small" onPress={() => {}} />
            <PrimaryButton title="Next Issue →" variant="primary" size="small" onPress={() => {}} />
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <TouchableOpacity
        style={styles.aiChatFab}
        onPress={() => setShowAIChat(!showAIChat)}
      >
        <LinearGradient
          colors={[Colors.papayaOrange, Colors.papayaOrangeDark]}
          style={styles.aiFabGradient}
        >
          <Ionicons name={showAIChat ? 'close' : 'sparkles'} size={24} color={Colors.white} />
        </LinearGradient>
      </TouchableOpacity>

      {showAIChat && (
        <View style={styles.aiChatPanel}>
          <View style={styles.aiChatHeader}>
            <Ionicons name="sparkles" size={18} color={Colors.papayaOrange} />
            <Text style={styles.aiChatTitle}>AI Study Buddy</Text>
          </View>
          <View style={styles.aiChatBubble}>
            <Text style={styles.aiChatText}>
              👋 Hi! I can help explain anything in this issue. What would you like to know about {issue.title.toLowerCase()}?
            </Text>
          </View>
          <View style={styles.aiSuggestions}>
            {['Explain greenhouse effect simply', 'Generate flashcards', 'Summarize key points'].map((s, i) => (
              <TouchableOpacity key={i} style={styles.aiSuggestionChip}>
                <Text style={styles.aiSuggestionText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  toolbarBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolbarCenter: {
    flex: 1,
    marginHorizontal: Spacing.sm,
  },
  toolbarTitle: {
    ...Typography.captionBold,
    color: Colors.gray700,
    textAlign: 'center',
  },
  progressBar: {
    height: 3,
    backgroundColor: Colors.gray200,
    borderRadius: 2,
    marginTop: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.papayaOrange,
    borderRadius: 2,
  },
  toolbarRight: {
    flexDirection: 'row',
    gap: 2,
  },

  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },

  coverSection: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
    paddingHorizontal: Spacing.lg,
  },
  coverEmoji: {
    fontSize: 72,
    marginBottom: Spacing.lg,
  },
  issueTitle: {
    ...Typography.hero,
    color: Colors.gray900,
    textAlign: 'center',
    marginTop: Spacing.md,
  },
  issueSubtitle: {
    ...Typography.body,
    color: Colors.gray500,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  issueMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginTop: Spacing.lg,
  },
  authorAvatar: {
    fontSize: 20,
  },
  authorName: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.gray700,
  },
  dot: {
    color: Colors.gray300,
  },
  metaText: {
    ...Typography.bodySmall,
    color: Colors.gray400,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  tag: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  tagText: {
    ...Typography.caption,
    color: Colors.gray500,
  },

  readingTools: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  readingTool: {
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  readingToolActive: {
    backgroundColor: Colors.papayaOrange,
  },
  readingToolText: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.gray500,
  },

  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
  },
  paragraph: {
    ...Typography.body,
    color: Colors.gray800,
    lineHeight: 28,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.gray900,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },

  calloutBox: {
    flexDirection: 'row',
    backgroundColor: Colors.tropicalYellow + '15',
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    gap: Spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: Colors.tropicalYellow,
  },
  calloutText: {
    ...Typography.bodySmall,
    color: Colors.gray700,
    flex: 1,
    lineHeight: 22,
  },

  videoEmbed: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  videoPlaceholder: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  videoTitle: {
    ...Typography.captionBold,
    color: Colors.gray800,
  },
  videoDuration: {
    ...Typography.caption,
    color: Colors.gray500,
    marginTop: 2,
  },

  arCard: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  arContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  arTextContainer: {
    flex: 1,
  },
  arTitle: {
    ...Typography.h4,
    color: Colors.lavender,
  },
  arSubtitle: {
    ...Typography.caption,
    color: Colors.gray500,
    marginTop: 2,
  },

  quizSection: {
    backgroundColor: Colors.papayaOrange + '08',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginVertical: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.papayaOrange + '20',
  },
  quizHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  quizTitle: {
    ...Typography.h4,
    color: Colors.papayaOrange,
  },
  quizQuestion: {
    ...Typography.body,
    color: Colors.gray800,
    fontWeight: '600',
    marginBottom: Spacing.md,
  },
  quizOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.white,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  quizCorrect: {
    backgroundColor: Colors.freshGreen + '15',
    borderWidth: 1,
    borderColor: Colors.freshGreen + '40',
  },
  quizIncorrect: {
    backgroundColor: Colors.coralPink + '10',
    borderWidth: 1,
    borderColor: Colors.coralPink + '30',
  },
  quizRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.gray300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizRadioCorrect: {
    backgroundColor: Colors.freshGreen,
    borderColor: Colors.freshGreen,
  },
  quizRadioIncorrect: {
    backgroundColor: Colors.coralPink,
    borderColor: Colors.coralPink,
  },
  quizOptionText: {
    ...Typography.bodySmall,
    color: Colors.gray700,
    flex: 1,
  },
  quizFeedback: {
    marginTop: Spacing.sm,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.white,
  },
  quizFeedbackText: {
    ...Typography.bodySmall,
    color: Colors.gray700,
  },

  keyTakeaways: {
    backgroundColor: Colors.freshGreen + '08',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginTop: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.freshGreen + '20',
  },
  takeawayHeader: {
    ...Typography.h4,
    color: Colors.freshGreenDark,
    marginBottom: Spacing.md,
  },
  takeawayItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  takeawayBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.freshGreen,
    marginTop: 7,
  },
  takeawayText: {
    ...Typography.bodySmall,
    color: Colors.gray700,
    flex: 1,
    lineHeight: 22,
  },

  endSection: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
    paddingHorizontal: Spacing.lg,
  },
  endEmoji: {
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  endText: {
    ...Typography.caption,
    color: Colors.gray400,
    marginBottom: Spacing.lg,
  },
  endActions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },

  aiChatFab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    zIndex: 10,
  },
  aiFabGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.papayaOrange,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  aiChatPanel: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    left: 20,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
    zIndex: 9,
  },
  aiChatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  aiChatTitle: {
    ...Typography.h4,
    color: Colors.papayaOrange,
  },
  aiChatBubble: {
    backgroundColor: Colors.cream,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  aiChatText: {
    ...Typography.bodySmall,
    color: Colors.gray700,
    lineHeight: 22,
  },
  aiSuggestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  aiSuggestionChip: {
    backgroundColor: Colors.papayaOrange + '10',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.papayaOrange + '20',
  },
  aiSuggestionText: {
    ...Typography.caption,
    color: Colors.papayaOrange,
    fontWeight: '500',
  },

  bottomSpacer: {
    height: 40,
  },
});
