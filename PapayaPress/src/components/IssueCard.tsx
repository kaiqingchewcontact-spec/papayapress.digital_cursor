import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';
import { SubjectBadge } from './SubjectBadge';
import { Ionicons } from '@expo/vector-icons';
import type { Issue } from '../data/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface Props {
  issue: Issue;
  onPress: () => void;
  variant?: 'full' | 'compact' | 'featured';
}

export function IssueCard({ issue, onPress, variant = 'full' }: Props) {
  if (variant === 'featured') {
    return (
      <TouchableOpacity style={styles.featuredCard} onPress={onPress} activeOpacity={0.9}>
        <View style={[styles.featuredCover, { backgroundColor: issue.subjectColor + '15' }]}>
          <Text style={styles.featuredEmoji}>{issue.coverEmoji}</Text>
          {issue.isNew && (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
          )}
          {issue.isPremium && (
            <View style={styles.premiumBadge}>
              <Ionicons name="star" size={10} color={Colors.white} />
            </View>
          )}
        </View>
        <View style={styles.featuredContent}>
          <SubjectBadge subject={issue.subject} color={issue.subjectColor} />
          <Text style={styles.featuredTitle} numberOfLines={2}>{issue.title}</Text>
          <Text style={styles.featuredSubtitle} numberOfLines={1}>{issue.subtitle}</Text>
          <View style={styles.featuredMeta}>
            <Text style={styles.authorAvatar}>{issue.authorAvatar}</Text>
            <Text style={styles.authorName} numberOfLines={1}>{issue.author}</Text>
          </View>
          <View style={styles.featuredFooter}>
            <View style={styles.metaRow}>
              <Ionicons name="time-outline" size={12} color={Colors.gray400} />
              <Text style={styles.metaText}>{issue.readTime}</Text>
            </View>
            <View style={styles.metaRow}>
              <Ionicons name="star" size={12} color={Colors.tropicalYellow} />
              <Text style={styles.metaText}>{issue.rating}</Text>
            </View>
          </View>
          <View style={styles.featureIcons}>
            {issue.hasQuiz && (
              <View style={styles.featureIcon}>
                <Ionicons name="help-circle" size={14} color={Colors.papayaOrange} />
              </View>
            )}
            {issue.hasVideo && (
              <View style={styles.featureIcon}>
                <Ionicons name="play-circle" size={14} color={Colors.skyBlue} />
              </View>
            )}
            {issue.hasAR && (
              <View style={styles.featureIcon}>
                <Ionicons name="cube" size={14} color={Colors.lavender} />
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  if (variant === 'compact') {
    return (
      <TouchableOpacity style={styles.compactCard} onPress={onPress} activeOpacity={0.9}>
        <View style={[styles.compactCover, { backgroundColor: issue.subjectColor + '15' }]}>
          <Text style={styles.compactEmoji}>{issue.coverEmoji}</Text>
        </View>
        <View style={styles.compactContent}>
          <SubjectBadge subject={issue.subject} color={issue.subjectColor} />
          <Text style={styles.compactTitle} numberOfLines={2}>{issue.title}</Text>
          <Text style={styles.compactMeta}>{issue.author} · {issue.readTime}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.fullCard} onPress={onPress} activeOpacity={0.9}>
      <View style={[styles.fullCover, { backgroundColor: issue.subjectColor + '12' }]}>
        <Text style={styles.fullEmoji}>{issue.coverEmoji}</Text>
        {issue.isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>FRESH</Text>
          </View>
        )}
        {issue.isPremium && (
          <View style={[styles.premiumBadge, { top: 12, right: 12 }]}>
            <Ionicons name="star" size={12} color={Colors.white} />
          </View>
        )}
      </View>
      <View style={styles.fullContent}>
        <View style={styles.fullHeader}>
          <SubjectBadge subject={issue.subject} color={issue.subjectColor} size="medium" />
          <Text style={styles.gradeLevel}>{issue.gradeLevel}</Text>
        </View>
        <Text style={styles.fullTitle}>{issue.title}</Text>
        <Text style={styles.fullSubtitle}>{issue.subtitle}</Text>
        <View style={styles.fullMeta}>
          <Text style={styles.authorAvatar}>{issue.authorAvatar}</Text>
          <Text style={styles.authorNameFull}>{issue.author}</Text>
          <Text style={styles.dot}>·</Text>
          <Ionicons name="time-outline" size={14} color={Colors.gray400} />
          <Text style={styles.metaTextFull}>{issue.readTime}</Text>
          <Text style={styles.dot}>·</Text>
          <Ionicons name="star" size={14} color={Colors.tropicalYellow} />
          <Text style={styles.metaTextFull}>{issue.rating}</Text>
        </View>
        <View style={styles.fullFooter}>
          <View style={styles.featureIcons}>
            {issue.hasQuiz && (
              <View style={[styles.featureIconLarge, { backgroundColor: Colors.papayaOrange + '15' }]}>
                <Ionicons name="help-circle" size={16} color={Colors.papayaOrange} />
                <Text style={[styles.featureLabel, { color: Colors.papayaOrange }]}>Quiz</Text>
              </View>
            )}
            {issue.hasVideo && (
              <View style={[styles.featureIconLarge, { backgroundColor: Colors.skyBlue + '15' }]}>
                <Ionicons name="play-circle" size={16} color={Colors.skyBlue} />
                <Text style={[styles.featureLabel, { color: Colors.skyBlue }]}>Video</Text>
              </View>
            )}
            {issue.hasAR && (
              <View style={[styles.featureIconLarge, { backgroundColor: Colors.lavender + '15' }]}>
                <Ionicons name="cube" size={16} color={Colors.lavender} />
                <Text style={[styles.featureLabel, { color: Colors.lavender }]}>AR</Text>
              </View>
            )}
          </View>
          <Text style={styles.readersCount}>{(issue.readers / 1000).toFixed(1)}k readers</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  featuredCard: {
    width: SCREEN_WIDTH * 0.55,
    marginRight: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  featuredCover: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredEmoji: {
    fontSize: 48,
  },
  featuredContent: {
    padding: Spacing.md,
  },
  featuredTitle: {
    ...Typography.h4,
    color: Colors.gray900,
    marginTop: Spacing.xs,
  },
  featuredSubtitle: {
    ...Typography.caption,
    color: Colors.gray500,
    marginTop: 2,
  },
  featuredMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  featuredFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    gap: Spacing.md,
  },

  compactCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    padding: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  compactCover: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  compactEmoji: {
    fontSize: 28,
  },
  compactContent: {
    flex: 1,
    justifyContent: 'center',
  },
  compactTitle: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.gray900,
    marginTop: 2,
  },
  compactMeta: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 2,
  },

  fullCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
    overflow: 'hidden',
  },
  fullCover: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  fullEmoji: {
    fontSize: 64,
  },
  fullContent: {
    padding: Spacing.lg,
  },
  fullHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fullTitle: {
    ...Typography.h2,
    color: Colors.gray900,
    marginTop: Spacing.sm,
  },
  fullSubtitle: {
    ...Typography.bodySmall,
    color: Colors.gray500,
    marginTop: Spacing.xs,
  },
  fullMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.md,
    gap: Spacing.xs,
  },
  fullFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.gray100,
  },
  gradeLevel: {
    ...Typography.caption,
    color: Colors.gray400,
  },

  newBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: Colors.freshGreen,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  newBadgeText: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.white,
  },
  premiumBadge: {
    position: 'absolute',
    top: 12,
    right: 8,
    backgroundColor: Colors.papayaOrange,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  authorAvatar: {
    fontSize: 18,
  },
  authorName: {
    ...Typography.caption,
    color: Colors.gray600,
    flex: 1,
    marginLeft: 4,
  },
  authorNameFull: {
    ...Typography.bodySmall,
    color: Colors.gray700,
    fontWeight: '500',
  },
  dot: {
    color: Colors.gray300,
    marginHorizontal: 2,
  },
  metaText: {
    ...Typography.caption,
    color: Colors.gray500,
    marginLeft: 2,
  },
  metaTextFull: {
    ...Typography.bodySmall,
    color: Colors.gray500,
    marginLeft: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  featureIcons: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  featureIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureIconLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    gap: 4,
  },
  featureLabel: {
    ...Typography.label,
    fontSize: 9,
  },
  readersCount: {
    ...Typography.caption,
    color: Colors.gray400,
  },
});
