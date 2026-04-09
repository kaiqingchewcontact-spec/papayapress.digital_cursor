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
import { userLibrary } from '../data/mockData';

export function LibraryScreen() {
  const [activeTab, setActiveTab] = useState<'library' | 'downloads' | 'history'>('library');
  const [isSubscribed, setIsSubscribed] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Library</Text>
        <TouchableOpacity style={styles.searchBtn}>
          <Ionicons name="search" size={22} color={Colors.gray700} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {!isSubscribed && (
          <View style={styles.subscriptionCard}>
            <LinearGradient
              colors={[Colors.papayaOrange, '#FF6B1F']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.subGradient}
            >
              <Text style={styles.subEmoji}>🥭</Text>
              <Text style={styles.subTitle}>Unlock Unlimited Learning</Text>
              <Text style={styles.subSubtitle}>
                Full access to every issue, creator tools, AI Study Buddy, offline downloads, and zero ads.
              </Text>

              <View style={styles.priceRow}>
                <View style={styles.priceMain}>
                  <Text style={styles.priceCurrency}>$</Text>
                  <Text style={styles.priceAmount}>4.99</Text>
                  <Text style={styles.pricePeriod}>/month</Text>
                </View>
                <View style={styles.priceSave}>
                  <Text style={styles.priceSaveText}>or $49/year (save 17%)</Text>
                </View>
              </View>

              <View style={styles.featuresRow}>
                {['Unlimited Issues', 'No Ads', 'Offline Access', 'AI Tools', 'Creator Studio'].map((f, i) => (
                  <View key={i} style={styles.featureItem}>
                    <Ionicons name="checkmark-circle" size={16} color={Colors.white} />
                    <Text style={styles.featureText}>{f}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity
                style={styles.subButton}
                onPress={() => setIsSubscribed(true)}
              >
                <Text style={styles.subButtonText}>Start Free Trial</Text>
              </TouchableOpacity>

              <Text style={styles.subDisclaimer}>
                7-day free trial · Cancel anytime · Family & school plans available
              </Text>
            </LinearGradient>
          </View>
        )}

        {isSubscribed && (
          <View style={styles.subscribedBanner}>
            <LinearGradient
              colors={[Colors.freshGreen + '15', Colors.freshGreen + '05']}
              style={styles.subscribedContent}
            >
              <Ionicons name="checkmark-circle" size={24} color={Colors.freshGreen} />
              <View style={styles.subscribedText}>
                <Text style={styles.subscribedTitle}>Premium Active</Text>
                <Text style={styles.subscribedSubtitle}>Unlimited access · Renews May 9, 2026</Text>
              </View>
              <TouchableOpacity>
                <Ionicons name="settings-outline" size={20} color={Colors.gray400} />
              </TouchableOpacity>
            </LinearGradient>
          </View>
        )}

        <View style={styles.tabRow}>
          {(['library', 'downloads', 'history'] as const).map(tab => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Ionicons
                name={tab === 'library' ? 'book' : tab === 'downloads' ? 'download' : 'time'}
                size={16}
                color={activeTab === tab ? Colors.papayaOrange : Colors.gray400}
              />
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.libraryGrid}>
          {userLibrary.map(item => (
            <TouchableOpacity key={item.id} style={styles.libraryCard}>
              <View style={[styles.libraryCardCover, { backgroundColor: item.subjectColor + '12' }]}>
                <Text style={styles.libraryEmoji}>{item.coverEmoji}</Text>
                {item.downloadedOffline && (
                  <View style={styles.offlineBadge}>
                    <Ionicons name="cloud-done" size={10} color={Colors.white} />
                  </View>
                )}
                {item.progress === 1 && (
                  <View style={styles.completeBadge}>
                    <Ionicons name="checkmark" size={12} color={Colors.white} />
                  </View>
                )}
              </View>
              <View style={styles.progressBarContainer}>
                <View style={[styles.progressBar, { width: `${item.progress * 100}%`, backgroundColor: item.subjectColor }]} />
              </View>
              <Text style={styles.libraryTitle} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.libraryAuthor}>{item.author}</Text>
              <Text style={styles.libraryLastRead}>{item.lastReadAt}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.quickStats}>
          <Text style={styles.quickStatsTitle}>Your Reading Stats</Text>
          <View style={styles.quickStatsGrid}>
            {[
              { label: 'Issues Read', value: '23', icon: '📖' },
              { label: 'Quizzes Passed', value: '18', icon: '✅' },
              { label: 'Streak Days', value: '7', icon: '🔥' },
              { label: 'Total Hours', value: '12.5', icon: '⏱️' },
            ].map((stat, i) => (
              <View key={i} style={styles.quickStatItem}>
                <Text style={styles.quickStatEmoji}>{stat.icon}</Text>
                <Text style={styles.quickStatValue}>{stat.value}</Text>
                <Text style={styles.quickStatLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.continueSection}>
          <Text style={styles.continueSectionTitle}>Continue Reading</Text>
          {userLibrary.filter(i => i.progress > 0 && i.progress < 1).map(item => (
            <TouchableOpacity key={item.id} style={styles.continueCard}>
              <View style={[styles.continueCover, { backgroundColor: item.subjectColor + '12' }]}>
                <Text style={styles.continueEmoji}>{item.coverEmoji}</Text>
              </View>
              <View style={styles.continueContent}>
                <Text style={styles.continueTitle}>{item.title}</Text>
                <Text style={styles.continueAuthor}>{item.author}</Text>
                <View style={styles.continueProgressRow}>
                  <View style={styles.continueProgressBar}>
                    <View style={[styles.continueProgressFill, { width: `${item.progress * 100}%`, backgroundColor: item.subjectColor }]} />
                  </View>
                  <Text style={styles.continueProgressText}>{Math.round(item.progress * 100)}%</Text>
                </View>
              </View>
              <Ionicons name="play-circle" size={28} color={Colors.papayaOrange} />
            </TouchableOpacity>
          ))}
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
  searchBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },

  subscriptionCard: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.sm,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    shadowColor: Colors.papayaOrange,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 8,
  },
  subGradient: {
    padding: Spacing.xxl,
    alignItems: 'center',
  },
  subEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  subTitle: {
    ...Typography.h1,
    color: Colors.white,
    textAlign: 'center',
  },
  subSubtitle: {
    ...Typography.bodySmall,
    color: Colors.white,
    opacity: 0.9,
    textAlign: 'center',
    marginTop: Spacing.sm,
    lineHeight: 22,
  },
  priceRow: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  priceMain: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  priceCurrency: {
    ...Typography.h2,
    color: Colors.white,
    marginTop: 4,
  },
  priceAmount: {
    fontSize: 48,
    fontWeight: '800',
    color: Colors.white,
  },
  pricePeriod: {
    ...Typography.body,
    color: Colors.white,
    opacity: 0.8,
    alignSelf: 'flex-end',
    marginBottom: 8,
  },
  priceSave: {
    backgroundColor: Colors.white + '25',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginTop: Spacing.sm,
  },
  priceSaveText: {
    ...Typography.caption,
    color: Colors.white,
    fontWeight: '600',
  },
  featuresRow: {
    marginTop: Spacing.xl,
    gap: Spacing.sm,
    width: '100%',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  featureText: {
    ...Typography.bodySmall,
    color: Colors.white,
    fontWeight: '500',
  },
  subButton: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.xxxl,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.xl,
    width: '100%',
    alignItems: 'center',
  },
  subButtonText: {
    ...Typography.button,
    color: Colors.papayaOrange,
    fontWeight: '700',
  },
  subDisclaimer: {
    ...Typography.caption,
    color: Colors.white,
    opacity: 0.7,
    textAlign: 'center',
    marginTop: Spacing.md,
  },

  subscribedBanner: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.sm,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  subscribedContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  subscribedText: {
    flex: 1,
  },
  subscribedTitle: {
    ...Typography.h4,
    color: Colors.freshGreenDark,
  },
  subscribedSubtitle: {
    ...Typography.caption,
    color: Colors.gray500,
  },

  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    gap: Spacing.sm,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.lightGray,
    gap: Spacing.xs,
  },
  tabActive: {
    backgroundColor: Colors.papayaOrange + '15',
  },
  tabText: {
    ...Typography.captionBold,
    color: Colors.gray400,
  },
  tabTextActive: {
    color: Colors.papayaOrange,
  },

  libraryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    gap: Spacing.md,
  },
  libraryCard: {
    width: '47%',
  },
  libraryCardCover: {
    height: 130,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  libraryEmoji: {
    fontSize: 48,
  },
  offlineBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: Colors.skyBlue,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completeBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: Colors.freshGreen,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBarContainer: {
    height: 3,
    backgroundColor: Colors.gray200,
    borderRadius: 2,
    marginTop: Spacing.sm,
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
  libraryTitle: {
    ...Typography.captionBold,
    color: Colors.gray800,
    marginTop: Spacing.sm,
  },
  libraryAuthor: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 1,
  },
  libraryLastRead: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.gray300,
    marginTop: 2,
  },

  quickStats: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.xxl,
    backgroundColor: Colors.cream,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  quickStatsTitle: {
    ...Typography.h4,
    color: Colors.gray800,
    marginBottom: Spacing.md,
  },
  quickStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickStatItem: {
    alignItems: 'center',
  },
  quickStatEmoji: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  quickStatValue: {
    ...Typography.h3,
    color: Colors.gray900,
  },
  quickStatLabel: {
    ...Typography.label,
    fontSize: 8,
    color: Colors.gray400,
  },

  continueSection: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xxl,
  },
  continueSectionTitle: {
    ...Typography.h3,
    color: Colors.gray900,
    marginBottom: Spacing.md,
  },
  continueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    gap: Spacing.md,
  },
  continueCover: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueEmoji: {
    fontSize: 24,
  },
  continueContent: {
    flex: 1,
  },
  continueTitle: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.gray800,
  },
  continueAuthor: {
    ...Typography.caption,
    color: Colors.gray400,
  },
  continueProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  continueProgressBar: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.gray200,
    borderRadius: 2,
  },
  continueProgressFill: {
    height: '100%',
    borderRadius: 2,
  },
  continueProgressText: {
    ...Typography.label,
    fontSize: 10,
    color: Colors.gray400,
  },
});
