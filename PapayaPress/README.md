# 🥭 PapayaPress.digital

**Fresh-pressed knowledge. Interactive learning, published daily.**

A native mobile app (iOS & Android) that reimagines digital publishing for the education market. PapayaPress is the indie publishing press for education — where creators publish interactive "issues" and readers get unlimited access via one low subscription.

## Overview

PapayaPress.digital combines the best of **Epic! + Canva for Education + Substack for teachers** in a fully native, AI-powered platform focused on real classroom results.

**Pricing**: $4.99/month (or $49/year — saves 17%)

## Features

- **Daily "Press" Feed** — Curated + community educational issues with beautiful cards, subject tags, and reading time estimates
- **Interactive Reader** — Built-in quizzes, embedded videos, handwriting notes, AR object viewers, AI explanations, dark mode, offline downloads
- **Creator Studio** — AI-powered tools to generate lesson plans, quizzes, worksheets, flashcards, and translate content
- **AI Study Buddy** — Conversational AI tutor that explains concepts, creates flashcards, and quizzes students
- **Classrooms & Sharing** — Teacher/student class management, assignment tracking, and progress reports
- **Library & Subscriptions** — Personal library with progress tracking, offline downloads, and reading statistics
- **Parental & School Controls** — Age filters, screen-time limits, progress reports, content restrictions

## Tech Stack

- **React Native** with **Expo SDK 54**
- **TypeScript** for type safety
- **React Navigation** (bottom tabs + native stack)
- **expo-linear-gradient**, **expo-blur**, **expo-haptics** for native feel
- **react-native-reanimated** + **react-native-gesture-handler** for smooth animations

## Project Structure

```
PapayaPress/
├── App.tsx                     # Entry point
├── app.json                    # Expo configuration
├── src/
│   ├── theme/                  # Design system
│   │   ├── colors.ts           # Papaya-orange + fresh green palette
│   │   └── typography.ts       # Type scale, spacing, border radius
│   ├── components/             # Shared UI components
│   │   ├── GradientBackground.tsx
│   │   ├── IssueCard.tsx       # Full, compact, featured variants
│   │   ├── PrimaryButton.tsx   # Primary, secondary, outline, ghost
│   │   ├── SectionHeader.tsx
│   │   └── SubjectBadge.tsx
│   ├── screens/                # App screens
│   │   ├── HomeFeedScreen.tsx      # Today's Fresh Press feed
│   │   ├── ReaderScreen.tsx        # Interactive issue reader
│   │   ├── CreatorStudioScreen.tsx # Teacher/creator tools
│   │   ├── LibraryScreen.tsx       # Personal library + subscription
│   │   ├── StudyBuddyScreen.tsx    # AI chat tutor
│   │   ├── ClassroomsScreen.tsx    # Class management
│   │   └── ProfileScreen.tsx       # Settings + parental controls
│   ├── navigation/
│   │   └── AppNavigator.tsx    # Tab + stack navigation
│   └── data/
│       └── mockData.ts         # Sample educational content
```

## Getting Started

```bash
cd PapayaPress
npm install
npx expo start
```

Scan the QR code with Expo Go (iOS/Android) or press `w` for web.

## Screens

1. **Home Feed** — Scrollable cards of new educational issues with search, subject filters, trending topics, and featured creators
2. **Interactive Reader** — Full reading experience with quizzes, video embeds, AR cards, highlight tools, text-to-speech, translate, and AI chat overlay
3. **Creator Studio** — AI-powered content creation with draft management, export to Google Classroom/PDF, and analytics
4. **Library** — Subscription management ($4.99/mo), reading progress, offline downloads, and stats
5. **AI Study Buddy** — Conversational AI that explains topics, creates flashcards, runs quizzes, and helps with essays
6. **Classrooms** — Teacher/student views with class creation, assignment tracking, progress insights, and activity feed
7. **Profile** — Account settings, parental controls, screen time limits, age filters, and content restrictions
