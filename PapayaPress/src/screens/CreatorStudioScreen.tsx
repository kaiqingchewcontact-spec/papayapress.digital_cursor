import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';
import { PrimaryButton } from '../components/PrimaryButton';
import { creatorDraftIssues, aiSuggestions } from '../data/mockData';

export function CreatorStudioScreen() {
  const [selectedDraft, setSelectedDraft] = useState<string | null>(null);

  const statusColor = (status: string) => {
    switch (status) {
      case 'published': return Colors.freshGreen;
      case 'review': return Colors.tropicalYellow;
      default: return Colors.gray400;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Creator Studio</Text>
          <Text style={styles.headerSubtitle}>Publish & inspire</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn}>
          <Text style={styles.profileEmoji}>👩‍🔬</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <LinearGradient
          colors={[Colors.papayaOrange + '15', Colors.white]}
          style={styles.welcomeBanner}
        >
          <View style={styles.bannerContent}>
            <Text style={styles.bannerEmoji}>✨</Text>
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>Create something amazing</Text>
              <Text style={styles.bannerSubtitle}>
                Use AI to generate lessons, quizzes, and interactive content in seconds
              </Text>
            </View>
          </View>
          <PrimaryButton
            title="+ New Issue"
            onPress={() => {}}
            variant="primary"
            size="medium"
            fullWidth
          />
        </LinearGradient>

        <View style={styles.statsGrid}>
          {[
            { label: 'Published', value: '12', icon: 'book', color: Colors.freshGreen },
            { label: 'Total Reads', value: '4.8k', icon: 'eye', color: Colors.skyBlue },
            { label: 'Subscribers', value: '342', icon: 'people', color: Colors.papayaOrange },
            { label: 'Avg Rating', value: '4.7', icon: 'star', color: Colors.tropicalYellow },
          ].map((stat, i) => (
            <View key={i} style={styles.statCard}>
              <Ionicons name={stat.icon as any} size={20} color={stat.color} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Quick Actions</Text>
          <Text style={styles.sectionSubtitle}>Powered by AI – create in seconds</Text>

          <View style={styles.aiActionsGrid}>
            {[
              { title: 'Generate Lesson Plan', icon: 'document-text', color: Colors.skyBlue, desc: 'Full lesson from a topic' },
              { title: 'Create Quiz', icon: 'help-circle', color: Colors.papayaOrange, desc: 'Auto-generate questions' },
              { title: 'Build Flashcards', icon: 'layers', color: Colors.freshGreen, desc: 'Study cards from content' },
              { title: 'Translate Content', icon: 'language', color: Colors.lavender, desc: '40+ languages supported' },
              { title: 'Generate Worksheet', icon: 'grid', color: Colors.teal, desc: 'Printable & interactive' },
              { title: 'AR Experience', icon: 'cube', color: Colors.coralPink, desc: '3D models & scenes' },
            ].map((action, i) => (
              <TouchableOpacity key={i} style={styles.aiActionCard}>
                <View style={[styles.aiActionIcon, { backgroundColor: action.color + '15' }]}>
                  <Ionicons name={action.icon as any} size={24} color={action.color} />
                </View>
                <Text style={styles.aiActionTitle}>{action.title}</Text>
                <Text style={styles.aiActionDesc}>{action.desc}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Suggestions</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {aiSuggestions.map((suggestion, i) => (
              <TouchableOpacity key={i} style={styles.suggestionChip}>
                <Ionicons name="sparkles" size={14} color={Colors.papayaOrange} />
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <View>
              <Text style={styles.sectionTitle}>Your Issues</Text>
              <Text style={styles.sectionSubtitle}>Drafts, published & in review</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="filter" size={20} color={Colors.gray400} />
            </TouchableOpacity>
          </View>

          {creatorDraftIssues.map(draft => (
            <TouchableOpacity
              key={draft.id}
              style={[styles.draftCard, selectedDraft === draft.id && styles.draftCardSelected]}
              onPress={() => setSelectedDraft(draft.id === selectedDraft ? null : draft.id)}
            >
              <Text style={styles.draftEmoji}>{draft.emoji}</Text>
              <View style={styles.draftContent}>
                <Text style={styles.draftTitle}>{draft.title}</Text>
                <Text style={styles.draftMeta}>{draft.subject} · Edited {draft.lastEdited}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: statusColor(draft.status) + '18' }]}>
                <View style={[styles.statusDot, { backgroundColor: statusColor(draft.status) }]} />
                <Text style={[styles.statusText, { color: statusColor(draft.status) }]}>
                  {draft.status}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Export & Share</Text>
          <View style={styles.exportRow}>
            {[
              { title: 'Google Classroom', icon: 'school', color: Colors.freshGreen },
              { title: 'Export PDF', icon: 'document', color: Colors.coralPink },
              { title: 'Share Link', icon: 'link', color: Colors.skyBlue },
              { title: 'LMS Integrate', icon: 'cloud-upload', color: Colors.lavender },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={styles.exportCard}>
                <View style={[styles.exportIcon, { backgroundColor: item.color + '15' }]}>
                  <Ionicons name={item.icon as any} size={22} color={item.color} />
                </View>
                <Text style={styles.exportTitle}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.proTipCard}>
          <LinearGradient
            colors={[Colors.papayaOrange, Colors.papayaOrangeDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.proTipGradient}
          >
            <Ionicons name="bulb" size={24} color={Colors.white} />
            <View style={styles.proTipContent}>
              <Text style={styles.proTipTitle}>Pro Tip</Text>
              <Text style={styles.proTipText}>
                Issues with embedded quizzes get 3x more engagement. Try adding a quiz to your next lesson!
              </Text>
            </View>
          </LinearGradient>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.gray900,
  },
  headerSubtitle: {
    ...Typography.caption,
    color: Colors.gray400,
  },
  profileBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.papayaOrange + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileEmoji: {
    fontSize: 24,
  },

  welcomeBanner: {
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    marginTop: Spacing.sm,
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  bannerEmoji: {
    fontSize: 36,
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    ...Typography.h3,
    color: Colors.gray900,
  },
  bannerSubtitle: {
    ...Typography.caption,
    color: Colors.gray500,
    marginTop: 2,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    gap: Spacing.sm,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statValue: {
    ...Typography.h2,
    color: Colors.gray900,
    marginTop: Spacing.xs,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.gray400,
  },

  section: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xxl,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.gray900,
  },
  sectionSubtitle: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 2,
    marginBottom: Spacing.md,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  aiActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  aiActionCard: {
    width: '48%',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  aiActionIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  aiActionTitle: {
    ...Typography.captionBold,
    color: Colors.gray800,
  },
  aiActionDesc: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 2,
  },

  suggestionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.papayaOrange + '10',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.papayaOrange + '20',
  },
  suggestionText: {
    ...Typography.caption,
    color: Colors.papayaOrange,
    fontWeight: '500',
  },

  draftCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
    gap: Spacing.md,
  },
  draftCardSelected: {
    borderWidth: 1.5,
    borderColor: Colors.papayaOrange + '40',
    backgroundColor: Colors.papayaOrange + '05',
  },
  draftEmoji: {
    fontSize: 28,
  },
  draftContent: {
    flex: 1,
  },
  draftTitle: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.gray800,
  },
  draftMeta: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    gap: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    ...Typography.label,
    fontSize: 9,
  },

  exportRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  exportCard: {
    alignItems: 'center',
    width: '22%',
    gap: Spacing.xs,
  },
  exportIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exportTitle: {
    ...Typography.label,
    fontSize: 8,
    color: Colors.gray600,
    textAlign: 'center',
  },

  proTipCard: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.xxl,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  proTipGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  proTipContent: {
    flex: 1,
  },
  proTipTitle: {
    ...Typography.captionBold,
    color: Colors.white,
  },
  proTipText: {
    ...Typography.caption,
    color: Colors.white,
    opacity: 0.9,
    marginTop: 2,
  },
});
