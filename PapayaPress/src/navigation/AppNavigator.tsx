import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';
import {
  HomeFeedScreen,
  ReaderScreen,
  CreatorStudioScreen,
  LibraryScreen,
  StudyBuddyScreen,
  ClassroomsScreen,
  ProfileScreen,
} from '../screens';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeFeed" component={HomeFeedScreen} />
      <Stack.Screen
        name="Reader"
        component={ReaderScreen}
        options={{
          animation: 'slide_from_right',
        }}
      />
    </Stack.Navigator>
  );
}

function TabIcon({ name, focused, color, badge }: {
  name: string;
  focused: boolean;
  color: string;
  badge?: number;
}) {
  return (
    <View style={styles.tabIconContainer}>
      <Ionicons name={name as any} size={24} color={color} />
      {badge && badge > 0 && (
        <View style={styles.tabBadge}>
          <Text style={styles.tabBadgeText}>{badge}</Text>
        </View>
      )}
    </View>
  );
}

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: Colors.papayaOrange,
          tabBarInactiveTintColor: Colors.gray400,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabLabel,
          tabBarItemStyle: styles.tabItem,
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TabIcon name={focused ? 'newspaper' : 'newspaper-outline'} focused={focused} color={color} badge={6} />
            ),
            tabBarLabel: 'Feed',
          }}
        />
        <Tab.Screen
          name="Library"
          component={LibraryScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TabIcon name={focused ? 'book' : 'book-outline'} focused={focused} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="StudyBuddy"
          component={StudyBuddyScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TabIcon name={focused ? 'sparkles' : 'sparkles-outline'} focused={focused} color={color} />
            ),
            tabBarLabel: 'AI Buddy',
          }}
        />
        <Tab.Screen
          name="Creator"
          component={CreatorStudioScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TabIcon name={focused ? 'create' : 'create-outline'} focused={focused} color={color} />
            ),
            tabBarLabel: 'Create',
          }}
        />
        <Tab.Screen
          name="Classes"
          component={ClassroomsScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TabIcon name={focused ? 'school' : 'school-outline'} focused={focused} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ focused, color }) => (
              <TabIcon name={focused ? 'person-circle' : 'person-circle-outline'} focused={focused} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.gray100,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    paddingTop: 8,
    height: Platform.OS === 'ios' ? 88 : 64,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  tabItem: {
    paddingTop: 4,
  },
  tabIconContainer: {
    position: 'relative',
  },
  tabBadge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: Colors.coralPink,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  tabBadgeText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '700',
  },
});
