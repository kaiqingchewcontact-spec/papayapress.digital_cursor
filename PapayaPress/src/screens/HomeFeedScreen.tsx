import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Animated,
  StatusBar,
  TextInput,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius, Gradients } from '../theme';
import { IssueCard } from '../components/IssueCard';
import { SectionHeader } from '../components/SectionHeader';
import { SubjectBadge } from '../components/SubjectBadge';
import { todaysIssues, trendingTopics, subjectFilters, featuredCreators } from '../data/mockData';

export function HomeFeedScreen({ navigation }: any) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const scrollY = useRef(new Animated.Value(0)).current;

  const filteredIssues = selectedFilter === 'all'
    ? todaysIssues
    : todaysIssues.filter(i => i.subject.toLowerCase().includes(selectedFilter));

  const handleIssuePress = (issue: any) => {
    navigation.navigate('Reader', { issue });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.cream} />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.logo}>🥭</Text>
          <View>
            <Text style={styles.brandName}>PapayaPress</Text>
            <Text style={styles.tagline}>Fresh-pressed knowledge</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="search" size={22} color={Colors.gray700} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="notifications-outline" size={22} color={Colors.gray700} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <LinearGradient
          colors={[Colors.cream, Colors.white]}
          style={styles.heroSection}
        >
          <Text style={styles.heroGreeting}>Good morning! ☀️</Text>
          <Text style={styles.heroTitle}>Today's Fresh Press</Text>
          <Text style={styles.heroDate}>Thursday, April 9, 2026</Text>

          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color={Colors.gray400} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search issues, topics, creators..."
              placeholderTextColor={Colors.gray400}
            />
            <TouchableOpacity style={styles.searchFilter}>
              <Ionicons name="options" size={18} color={Colors.papayaOrange} />
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>6</Text>
              <Text style={styles.statLabel}>New Issues</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>2.4k</Text>
              <Text style={styles.statLabel}>Creators</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>∞</Text>
              <Text style={styles.statLabel}>Learning</Text>
            </View>
          </View>
        </LinearGradient>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {subjectFilters.map(filter => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterChip,
                selectedFilter === filter.id && styles.filterChipActive,
              ]}
              onPress={() => setSelectedFilter(filter.id)}
            >
              <Text style={styles.filterEmoji}>{filter.emoji}</Text>
              <Text style={[
                styles.filterText,
                selectedFilter === filter.id && styles.filterTextActive,
              ]}>
                {filter.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <SectionHeader
          title="Featured Today"
          subtitle="Editor's picks, just for you"
          actionText="See all"
          onAction={() => {}}
        />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={todaysIssues.slice(0, 4)}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.featuredList}
          renderItem={({ item }) => (
            <IssueCard
              issue={item}
              variant="featured"
              onPress={() => handleIssuePress(item)}
            />
          )}
        />

        <SectionHeader
          title="Trending Topics"
          subtitle="What's buzzing in education"
          actionText="Explore"
          onAction={() => {}}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trendingList}
        >
          {trendingTopics.map(topic => (
            <TouchableOpacity key={topic.id} style={styles.trendingChip}>
              <Text style={styles.trendingEmoji}>{topic.emoji}</Text>
              <Text style={styles.trendingName}>{topic.name}</Text>
              <Text style={styles.trendingCount}>{topic.count} issues</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <SectionHeader
          title="Latest Issues"
          subtitle="Fresh from the press"
          actionText="Filter"
          onAction={() => {}}
        />
        {filteredIssues.map(issue => (
          <IssueCard
            key={issue.id}
            issue={issue}
            variant="full"
            onPress={() => handleIssuePress(issue)}
          />
        ))}

        <SectionHeader
          title="Top Creators"
          subtitle="Follow your favorite educators"
          actionText="Browse all"
          onAction={() => {}}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.creatorsRow}
        >
          {featuredCreators.map(creator => (
            <TouchableOpacity key={creator.id} style={styles.creatorCard}>
              <Text style={styles.creatorAvatar}>{creator.avatar}</Text>
              <Text style={styles.creatorName} numberOfLines={1}>{creator.name}</Text>
              <Text style={styles.creatorRole}>{creator.role}</Text>
              <View style={styles.creatorStats}>
                <Text style={styles.creatorStatText}>{creator.issuesCount} issues</Text>
              </View>
              {creator.verified && (
                <Ionicons name="checkmark-circle" size={14} color={Colors.skyBlue} style={styles.verifiedIcon} />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.bottomSpacer} />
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
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.cream,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  logo: {
    fontSize: 32,
  },
  brandName: {
    ...Typography.h3,
    color: Colors.papayaOrange,
  },
  tagline: {
    ...Typography.caption,
    color: Colors.gray500,
    marginTop: -2,
  },
  headerRight: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.coralPink,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },

  heroSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  heroGreeting: {
    ...Typography.bodySmall,
    color: Colors.gray500,
  },
  heroTitle: {
    ...Typography.hero,
    color: Colors.gray900,
    marginTop: Spacing.xs,
  },
  heroDate: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: Spacing.xs,
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Platform.OS === 'ios' ? Spacing.md : Spacing.sm,
    marginTop: Spacing.lg,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    ...Typography.bodySmall,
    color: Colors.gray700,
    marginLeft: Spacing.sm,
  },
  searchFilter: {
    padding: Spacing.xs,
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xl,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    ...Typography.h2,
    color: Colors.papayaOrange,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.gray200,
  },

  filterRow: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.lightGray,
    gap: Spacing.xs,
  },
  filterChipActive: {
    backgroundColor: Colors.papayaOrange,
  },
  filterEmoji: {
    fontSize: 14,
  },
  filterText: {
    ...Typography.captionBold,
    color: Colors.gray600,
  },
  filterTextActive: {
    color: Colors.white,
  },

  featuredList: {
    paddingHorizontal: Spacing.lg,
  },

  trendingList: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  trendingChip: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    minWidth: 100,
  },
  trendingEmoji: {
    fontSize: 28,
    marginBottom: Spacing.xs,
  },
  trendingName: {
    ...Typography.captionBold,
    color: Colors.gray800,
  },
  trendingCount: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 2,
  },

  creatorsRow: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  creatorCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    width: 140,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  creatorAvatar: {
    fontSize: 40,
    marginBottom: Spacing.sm,
  },
  creatorName: {
    ...Typography.captionBold,
    color: Colors.gray800,
    textAlign: 'center',
  },
  creatorRole: {
    ...Typography.caption,
    color: Colors.gray400,
    textAlign: 'center',
  },
  creatorStats: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    backgroundColor: Colors.papayaOrange + '12',
    borderRadius: BorderRadius.sm,
  },
  creatorStatText: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.papayaOrange,
  },
  verifiedIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },

  bottomSpacer: {
    height: 40,
  },
});
