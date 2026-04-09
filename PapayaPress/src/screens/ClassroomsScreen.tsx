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
import { userClassrooms } from '../data/mockData';

export function ClassroomsScreen() {
  const [role, setRole] = useState<'teacher' | 'student'>('teacher');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Classrooms</Text>
          <Text style={styles.headerSubtitle}>Teach, assign & track</Text>
        </View>
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={24} color={Colors.papayaOrange} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.roleToggle}>
          <TouchableOpacity
            style={[styles.roleBtn, role === 'teacher' && styles.roleBtnActive]}
            onPress={() => setRole('teacher')}
          >
            <Ionicons
              name="school"
              size={16}
              color={role === 'teacher' ? Colors.white : Colors.gray500}
            />
            <Text style={[styles.roleText, role === 'teacher' && styles.roleTextActive]}>
              Teacher
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roleBtn, role === 'student' && styles.roleBtnActive]}
            onPress={() => setRole('student')}
          >
            <Ionicons
              name="person"
              size={16}
              color={role === 'student' ? Colors.white : Colors.gray500}
            />
            <Text style={[styles.roleText, role === 'student' && styles.roleTextActive]}>
              Student
            </Text>
          </TouchableOpacity>
        </View>

        {role === 'teacher' && (
          <>
            <View style={styles.quickActions}>
              {[
                { title: 'Create Class', icon: 'add-circle', color: Colors.papayaOrange },
                { title: 'Assign Issue', icon: 'paper-plane', color: Colors.skyBlue },
                { title: 'View Reports', icon: 'bar-chart', color: Colors.freshGreen },
                { title: 'Join Code', icon: 'qr-code', color: Colors.lavender },
              ].map((action, i) => (
                <TouchableOpacity key={i} style={styles.quickActionBtn}>
                  <View style={[styles.quickActionIcon, { backgroundColor: action.color + '15' }]}>
                    <Ionicons name={action.icon as any} size={22} color={action.color} />
                  </View>
                  <Text style={styles.quickActionText}>{action.title}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Your Classes</Text>
            {userClassrooms.map(classroom => (
              <TouchableOpacity key={classroom.id} style={styles.classCard}>
                <View style={[styles.classEmoji, { backgroundColor: classroom.color + '15' }]}>
                  <Text style={styles.classEmojiText}>{classroom.emoji}</Text>
                </View>
                <View style={styles.classContent}>
                  <Text style={styles.className}>{classroom.name}</Text>
                  <View style={styles.classMetaRow}>
                    <View style={styles.classMeta}>
                      <Ionicons name="people-outline" size={14} color={Colors.gray400} />
                      <Text style={styles.classMetaText}>{classroom.studentCount} students</Text>
                    </View>
                    <View style={styles.classMeta}>
                      <Ionicons name="book-outline" size={14} color={Colors.gray400} />
                      <Text style={styles.classMetaText}>{classroom.activeIssues} active</Text>
                    </View>
                  </View>
                  <Text style={styles.classLastActivity}>
                    Last activity: {classroom.lastActivity}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={Colors.gray300} />
              </TouchableOpacity>
            ))}

            <View style={styles.insightsCard}>
              <LinearGradient
                colors={[Colors.skyBlue + '12', Colors.skyBlue + '05']}
                style={styles.insightsGradient}
              >
                <Ionicons name="analytics" size={24} color={Colors.skyBlue} />
                <View style={styles.insightsContent}>
                  <Text style={styles.insightsTitle}>Class Insights</Text>
                  <Text style={styles.insightsText}>
                    Period 3 Biology students completed 85% of assigned issues this week. 3 students need attention on the quiz scores.
                  </Text>
                </View>
              </LinearGradient>
            </View>

            <Text style={styles.sectionTitle}>Recent Activity</Text>
            {[
              { emoji: '✅', text: 'Alex M. completed "Climate Action in 2026"', time: '30 min ago', color: Colors.freshGreen },
              { emoji: '📝', text: 'Emma K. scored 90% on Chapter 5 quiz', time: '1 hour ago', color: Colors.skyBlue },
              { emoji: '💬', text: 'Jordan T. asked a question about photosynthesis', time: '2 hours ago', color: Colors.papayaOrange },
              { emoji: '🎯', text: 'Period 3 reached 100% issue completion rate', time: '5 hours ago', color: Colors.tropicalYellow },
            ].map((activity, i) => (
              <View key={i} style={styles.activityItem}>
                <Text style={styles.activityEmoji}>{activity.emoji}</Text>
                <View style={styles.activityContent}>
                  <Text style={styles.activityText}>{activity.text}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
              </View>
            ))}
          </>
        )}

        {role === 'student' && (
          <>
            <View style={styles.studentHeader}>
              <Text style={styles.studentGreeting}>Welcome back, Student! 📚</Text>
              <Text style={styles.studentSubtitle}>Here are your class assignments</Text>
            </View>

            {userClassrooms.map(classroom => (
              <View key={classroom.id} style={styles.studentClassCard}>
                <View style={styles.studentClassHeader}>
                  <Text style={styles.studentClassEmoji}>{classroom.emoji}</Text>
                  <Text style={styles.studentClassName}>{classroom.name}</Text>
                </View>
                <View style={styles.assignmentsList}>
                  {[
                    { title: 'Read "Climate Action in 2026"', due: 'Due tomorrow', progress: 0.65, status: 'in_progress' },
                    { title: 'Complete Chapter 5 Quiz', due: 'Due in 3 days', progress: 0, status: 'not_started' },
                  ].map((assignment, i) => (
                    <View key={i} style={styles.assignmentItem}>
                      <View style={styles.assignmentInfo}>
                        <Text style={styles.assignmentTitle}>{assignment.title}</Text>
                        <Text style={[
                          styles.assignmentDue,
                          assignment.due.includes('tomorrow') && { color: Colors.coralPink },
                        ]}>
                          {assignment.due}
                        </Text>
                      </View>
                      {assignment.progress > 0 ? (
                        <View style={styles.assignmentProgress}>
                          <Text style={styles.assignmentProgressText}>{Math.round(assignment.progress * 100)}%</Text>
                        </View>
                      ) : (
                        <TouchableOpacity style={styles.startBtn}>
                          <Text style={styles.startBtnText}>Start</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  ))}
                </View>
              </View>
            ))}

            <TouchableOpacity style={styles.joinClassCard}>
              <Ionicons name="add-circle" size={32} color={Colors.papayaOrange} />
              <Text style={styles.joinClassTitle}>Join a Class</Text>
              <Text style={styles.joinClassSubtitle}>Enter your teacher's class code</Text>
            </TouchableOpacity>
          </>
        )}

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
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.papayaOrange + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },

  roleToggle: {
    flexDirection: 'row',
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.lightGray,
    borderRadius: BorderRadius.full,
    padding: 3,
    marginTop: Spacing.sm,
  },
  roleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
  },
  roleBtnActive: {
    backgroundColor: Colors.papayaOrange,
  },
  roleText: {
    ...Typography.captionBold,
    color: Colors.gray500,
  },
  roleTextActive: {
    color: Colors.white,
  },

  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    gap: Spacing.sm,
  },
  quickActionBtn: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionText: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.gray600,
    textAlign: 'center',
  },

  sectionTitle: {
    ...Typography.h3,
    color: Colors.gray900,
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xxl,
    marginBottom: Spacing.md,
  },

  classCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    gap: Spacing.md,
  },
  classEmoji: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  classEmojiText: {
    fontSize: 24,
  },
  classContent: {
    flex: 1,
  },
  className: {
    ...Typography.h4,
    color: Colors.gray800,
  },
  classMetaRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xs,
  },
  classMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  classMetaText: {
    ...Typography.caption,
    color: Colors.gray400,
  },
  classLastActivity: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.gray300,
    marginTop: 4,
  },

  insightsCard: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  insightsGradient: {
    flexDirection: 'row',
    padding: Spacing.lg,
    gap: Spacing.md,
    alignItems: 'flex-start',
  },
  insightsContent: {
    flex: 1,
  },
  insightsTitle: {
    ...Typography.h4,
    color: Colors.skyBlue,
  },
  insightsText: {
    ...Typography.caption,
    color: Colors.gray600,
    marginTop: Spacing.xs,
    lineHeight: 20,
  },

  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  activityEmoji: {
    fontSize: 20,
    marginTop: 2,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    ...Typography.bodySmall,
    color: Colors.gray700,
  },
  activityTime: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 2,
  },

  studentHeader: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  studentGreeting: {
    ...Typography.h2,
    color: Colors.gray900,
  },
  studentSubtitle: {
    ...Typography.bodySmall,
    color: Colors.gray500,
    marginTop: Spacing.xs,
  },

  studentClassCard: {
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  studentClassHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  studentClassEmoji: {
    fontSize: 24,
  },
  studentClassName: {
    ...Typography.h4,
    color: Colors.gray800,
  },
  assignmentsList: {
    gap: Spacing.sm,
  },
  assignmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  assignmentInfo: {
    flex: 1,
  },
  assignmentTitle: {
    ...Typography.bodySmall,
    color: Colors.gray700,
  },
  assignmentDue: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: 2,
  },
  assignmentProgress: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.freshGreen + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  assignmentProgressText: {
    ...Typography.captionBold,
    color: Colors.freshGreen,
  },
  startBtn: {
    backgroundColor: Colors.papayaOrange,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  startBtnText: {
    ...Typography.captionBold,
    color: Colors.white,
  },

  joinClassCard: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    backgroundColor: Colors.papayaOrange + '08',
    borderRadius: BorderRadius.lg,
    padding: Spacing.xxl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.papayaOrange + '15',
    borderStyle: 'dashed',
  },
  joinClassTitle: {
    ...Typography.h4,
    color: Colors.papayaOrange,
    marginTop: Spacing.sm,
  },
  joinClassSubtitle: {
    ...Typography.caption,
    color: Colors.gray400,
    marginTop: Spacing.xs,
  },
});
