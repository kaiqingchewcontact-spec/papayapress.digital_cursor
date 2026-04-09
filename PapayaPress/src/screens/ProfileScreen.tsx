import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

interface SettingItemProps {
  icon: string;
  color: string;
  title: string;
  subtitle?: string;
  hasToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (val: boolean) => void;
  onPress?: () => void;
  badge?: string;
}

function SettingItem({ icon, color, title, subtitle, hasToggle, toggleValue, onToggle, onPress, badge }: SettingItemProps) {
  return (
    <TouchableOpacity style={styles.settingItem} onPress={onPress} disabled={hasToggle}>
      <View style={[styles.settingIcon, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon as any} size={20} color={color} />
      </View>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      {hasToggle && (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: Colors.gray200, true: Colors.papayaOrange + '40' }}
          thumbColor={toggleValue ? Colors.papayaOrange : Colors.gray400}
        />
      )}
      {badge && (
        <View style={styles.settingBadge}>
          <Text style={styles.settingBadgeText}>{badge}</Text>
        </View>
      )}
      {!hasToggle && !badge && (
        <Ionicons name="chevron-forward" size={18} color={Colors.gray300} />
      )}
    </TouchableOpacity>
  );
}

export function ProfileScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [offlineMode, setOfflineMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [parentalControls, setParentalControls] = useState(false);
  const [screenTime, setScreenTime] = useState(false);
  const [ageFilter, setAgeFilter] = useState(true);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={[Colors.papayaOrange, Colors.papayaOrangeDark]}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>SC</Text>
            </LinearGradient>
            <View style={styles.premiumBadge}>
              <Ionicons name="star" size={12} color={Colors.white} />
            </View>
          </View>
          <Text style={styles.userName}>Sarah Chen</Text>
          <Text style={styles.userRole}>Science Educator · Premium Member</Text>

          <View style={styles.profileStats}>
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>47</Text>
              <Text style={styles.profileStatLabel}>Published</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>12.4k</Text>
              <Text style={styles.profileStatLabel}>Readers</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>4.9</Text>
              <Text style={styles.profileStatLabel}>Rating</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Account</Text>
          <View style={styles.settingsGroup}>
            <SettingItem icon="person" color={Colors.skyBlue} title="Edit Profile" subtitle="Name, bio, avatar" />
            <SettingItem icon="star" color={Colors.papayaOrange} title="Subscription" subtitle="Premium · $4.99/mo" badge="Active" />
            <SettingItem icon="card" color={Colors.freshGreen} title="Payment Methods" subtitle="Visa ending in 4242" />
            <SettingItem icon="gift" color={Colors.lavender} title="Refer & Earn" subtitle="Share with friends, get free months" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Preferences</Text>
          <View style={styles.settingsGroup}>
            <SettingItem icon="moon" color={Colors.gray700} title="Dark Mode" hasToggle toggleValue={darkMode} onToggle={setDarkMode} />
            <SettingItem icon="cloud-download" color={Colors.skyBlue} title="Offline Mode" subtitle="Auto-download assigned issues" hasToggle toggleValue={offlineMode} onToggle={setOfflineMode} />
            <SettingItem icon="notifications" color={Colors.papayaOrange} title="Notifications" subtitle="New issues, assignments, messages" hasToggle toggleValue={notifications} onToggle={setNotifications} />
            <SettingItem icon="language" color={Colors.teal} title="Language" subtitle="English" />
            <SettingItem icon="text" color={Colors.gray600} title="Reading Settings" subtitle="Font size, line spacing, theme" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Parental & School Controls</Text>
          <View style={styles.settingsGroup}>
            <SettingItem
              icon="shield-checkmark"
              color={Colors.freshGreen}
              title="Parental Controls"
              subtitle="Restrict content & features"
              hasToggle
              toggleValue={parentalControls}
              onToggle={setParentalControls}
            />
            <SettingItem
              icon="time"
              color={Colors.coralPink}
              title="Screen Time Limits"
              subtitle="Set daily usage limits"
              hasToggle
              toggleValue={screenTime}
              onToggle={setScreenTime}
            />
            <SettingItem
              icon="funnel"
              color={Colors.lavender}
              title="Age-Appropriate Filter"
              subtitle="Show content for ages 8-14"
              hasToggle
              toggleValue={ageFilter}
              onToggle={setAgeFilter}
            />
            <SettingItem
              icon="bar-chart"
              color={Colors.skyBlue}
              title="Progress Reports"
              subtitle="Weekly email to parent/guardian"
            />
            <SettingItem
              icon="eye-off"
              color={Colors.gray500}
              title="Content Restrictions"
              subtitle="Block specific topics or creators"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Support</Text>
          <View style={styles.settingsGroup}>
            <SettingItem icon="help-circle" color={Colors.skyBlue} title="Help Center" />
            <SettingItem icon="chatbubbles" color={Colors.freshGreen} title="Contact Support" />
            <SettingItem icon="document-text" color={Colors.gray500} title="Terms of Service" />
            <SettingItem icon="lock-closed" color={Colors.gray500} title="Privacy Policy" />
          </View>
        </View>

        <View style={styles.section}>
          <TouchableOpacity style={styles.signOutBtn}>
            <Ionicons name="log-out-outline" size={20} color={Colors.coralPink} />
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerLogo}>🥭 PapayaPress</Text>
          <Text style={styles.footerVersion}>Version 1.0.0 · Build 2026.04</Text>
          <Text style={styles.footerTagline}>Fresh-pressed knowledge. Interactive learning, published daily.</Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightGray,
  },
  scrollContent: {
    paddingBottom: 40,
  },

  profileHeader: {
    backgroundColor: Colors.white,
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...Typography.h1,
    color: Colors.white,
  },
  premiumBadge: {
    position: 'absolute',
    bottom: 0,
    right: -2,
    backgroundColor: Colors.papayaOrange,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  userName: {
    ...Typography.h2,
    color: Colors.gray900,
  },
  userRole: {
    ...Typography.bodySmall,
    color: Colors.gray500,
    marginTop: Spacing.xs,
  },
  profileStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xl,
    paddingTop: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.gray100,
    width: '100%',
  },
  profileStat: {
    flex: 1,
    alignItems: 'center',
  },
  profileStatValue: {
    ...Typography.h2,
    color: Colors.papayaOrange,
  },
  profileStatLabel: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 2,
  },
  profileStatDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.gray200,
  },

  section: {
    marginTop: Spacing.lg,
  },
  sectionLabel: {
    ...Typography.label,
    color: Colors.gray400,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  settingsGroup: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.gray100,
  },

  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.gray100,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    ...Typography.body,
    color: Colors.gray800,
  },
  settingSubtitle: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 1,
  },
  settingBadge: {
    backgroundColor: Colors.freshGreen + '18',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  settingBadgeText: {
    ...Typography.captionBold,
    color: Colors.freshGreen,
    fontSize: 11,
  },

  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    paddingVertical: Spacing.lg,
    gap: Spacing.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.gray100,
  },
  signOutText: {
    ...Typography.body,
    color: Colors.coralPink,
    fontWeight: '600',
  },

  footer: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
  },
  footerLogo: {
    ...Typography.h4,
    color: Colors.gray300,
  },
  footerVersion: {
    ...Typography.caption,
    color: Colors.gray300,
    marginTop: Spacing.xs,
  },
  footerTagline: {
    ...Typography.caption,
    color: Colors.gray300,
    fontStyle: 'italic',
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
});
