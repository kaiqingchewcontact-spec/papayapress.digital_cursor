export interface Issue {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  authorAvatar: string;
  coverEmoji: string;
  subject: string;
  subjectColor: string;
  gradeLevel: string;
  readTime: string;
  isPremium: boolean;
  isNew: boolean;
  rating: number;
  readers: number;
  tags: string[];
  description: string;
  hasQuiz: boolean;
  hasVideo: boolean;
  hasAR: boolean;
  publishedAt: string;
}

export interface Creator {
  id: string;
  name: string;
  avatar: string;
  role: string;
  issuesCount: number;
  subscribers: number;
  verified: boolean;
}

export interface Classroom {
  id: string;
  name: string;
  emoji: string;
  studentCount: number;
  activeIssues: number;
  color: string;
  lastActivity: string;
}

export interface LibraryItem {
  id: string;
  issueId: string;
  title: string;
  author: string;
  coverEmoji: string;
  subject: string;
  subjectColor: string;
  progress: number;
  downloadedOffline: boolean;
  lastReadAt: string;
}

export const todaysIssues: Issue[] = [
  {
    id: '1',
    title: 'Climate Action in 2026',
    subtitle: 'Understanding our changing planet',
    author: 'Dr. Sarah Chen',
    authorAvatar: '👩‍🔬',
    coverEmoji: '🌍',
    subject: 'Science',
    subjectColor: '#42A5F5',
    gradeLevel: 'Grade 7-9',
    readTime: '15 min',
    isPremium: false,
    isNew: true,
    rating: 4.9,
    readers: 12400,
    tags: ['Climate', 'Environment', 'Interactive'],
    description: 'Explore the latest data on climate change with interactive charts, AR globe viewer, and a mini-quiz to test your understanding.',
    hasQuiz: true,
    hasVideo: true,
    hasAR: true,
    publishedAt: 'Today',
  },
  {
    id: '2',
    title: 'AI & Ethics: A Student Guide',
    subtitle: 'Navigate the age of artificial intelligence',
    author: 'Prof. Marcus Webb',
    authorAvatar: '👨‍💻',
    coverEmoji: '🤖',
    subject: 'Technology',
    subjectColor: '#5C6BC0',
    gradeLevel: 'Grade 10-12',
    readTime: '20 min',
    isPremium: true,
    isNew: true,
    rating: 4.8,
    readers: 8900,
    tags: ['AI', 'Ethics', 'IB'],
    description: 'Understand how AI works, its ethical implications, and prepare for IB discussions with case studies and debate prompts.',
    hasQuiz: true,
    hasVideo: true,
    hasAR: false,
    publishedAt: 'Today',
  },
  {
    id: '3',
    title: 'Quick ESL Conversation Pack',
    subtitle: '10-minute daily English practice',
    author: 'Ms. Yuki Tanaka',
    authorAvatar: '👩‍🏫',
    coverEmoji: '💬',
    subject: 'Language',
    subjectColor: '#26A69A',
    gradeLevel: 'All Levels',
    readTime: '10 min',
    isPremium: false,
    isNew: true,
    rating: 4.7,
    readers: 23100,
    tags: ['ESL', 'Speaking', 'Daily'],
    description: 'Practice everyday English with audio dialogues, vocabulary flashcards, and pronunciation exercises.',
    hasQuiz: true,
    hasVideo: false,
    hasAR: false,
    publishedAt: 'Today',
  },
  {
    id: '4',
    title: 'The Renaissance in 30 Slides',
    subtitle: 'Art, science & culture reborn',
    author: 'Dr. Elena Rossi',
    authorAvatar: '👩‍🎨',
    coverEmoji: '🎨',
    subject: 'History',
    subjectColor: '#FF8A65',
    gradeLevel: 'Grade 8-10',
    readTime: '18 min',
    isPremium: true,
    isNew: false,
    rating: 4.9,
    readers: 15600,
    tags: ['Renaissance', 'Art', 'Culture'],
    description: 'Travel through time with stunning AR artworks, interactive timelines, and quick-fire quizzes on Renaissance masters.',
    hasQuiz: true,
    hasVideo: true,
    hasAR: true,
    publishedAt: 'Yesterday',
  },
  {
    id: '5',
    title: 'Algebra Foundations',
    subtitle: 'Master equations step by step',
    author: 'Mr. David Park',
    authorAvatar: '👨‍🏫',
    coverEmoji: '📐',
    subject: 'Math',
    subjectColor: '#AB47BC',
    gradeLevel: 'Grade 6-8',
    readTime: '25 min',
    isPremium: false,
    isNew: false,
    rating: 4.6,
    readers: 31200,
    tags: ['Algebra', 'Equations', 'Practice'],
    description: 'Interactive problem sets with step-by-step solutions, visual equation builders, and a progress tracker.',
    hasQuiz: true,
    hasVideo: true,
    hasAR: false,
    publishedAt: 'Yesterday',
  },
  {
    id: '6',
    title: 'Creative Writing Workshop',
    subtitle: 'Unlock your storytelling voice',
    author: 'Ms. Aisha Johnson',
    authorAvatar: '✍️',
    coverEmoji: '📝',
    subject: 'Language Arts',
    subjectColor: '#EC407A',
    gradeLevel: 'Grade 5-8',
    readTime: '12 min',
    isPremium: true,
    isNew: false,
    rating: 4.8,
    readers: 9800,
    tags: ['Writing', 'Creative', 'Prompts'],
    description: 'Daily writing prompts with AI feedback, peer sharing, and published examples from student authors.',
    hasQuiz: false,
    hasVideo: false,
    hasAR: false,
    publishedAt: '2 days ago',
  },
];

export const trendingTopics = [
  { id: '1', name: 'Climate Science', emoji: '🌍', count: 42 },
  { id: '2', name: 'AI & Coding', emoji: '🤖', count: 38 },
  { id: '3', name: 'Mental Health', emoji: '🧠', count: 35 },
  { id: '4', name: 'Space 2026', emoji: '🚀', count: 29 },
  { id: '5', name: 'Creative Writing', emoji: '✍️', count: 27 },
  { id: '6', name: 'Financial Literacy', emoji: '💰', count: 24 },
];

export const featuredCreators: Creator[] = [
  { id: '1', name: 'Dr. Sarah Chen', avatar: '👩‍🔬', role: 'Science Educator', issuesCount: 47, subscribers: 12400, verified: true },
  { id: '2', name: 'Prof. Marcus Webb', avatar: '👨‍💻', role: 'CS Professor', issuesCount: 32, subscribers: 8900, verified: true },
  { id: '3', name: 'Ms. Yuki Tanaka', avatar: '👩‍🏫', role: 'ESL Teacher', issuesCount: 89, subscribers: 23100, verified: true },
  { id: '4', name: 'Mr. David Park', avatar: '👨‍🏫', role: 'Math Teacher', issuesCount: 56, subscribers: 31200, verified: true },
];

export const userClassrooms: Classroom[] = [
  { id: '1', name: 'Period 3 - Biology', emoji: '🧬', studentCount: 28, activeIssues: 3, color: '#42A5F5', lastActivity: '2 hours ago' },
  { id: '2', name: 'AP History', emoji: '📜', studentCount: 22, activeIssues: 2, color: '#FF8A65', lastActivity: '5 hours ago' },
  { id: '3', name: 'Homeschool Co-op', emoji: '🏠', studentCount: 8, activeIssues: 5, color: '#4CAF50', lastActivity: 'Yesterday' },
];

export const userLibrary: LibraryItem[] = [
  { id: '1', issueId: '1', title: 'Climate Action in 2026', author: 'Dr. Sarah Chen', coverEmoji: '🌍', subject: 'Science', subjectColor: '#42A5F5', progress: 0.65, downloadedOffline: true, lastReadAt: '1 hour ago' },
  { id: '2', issueId: '3', title: 'Quick ESL Conversation Pack', author: 'Ms. Yuki Tanaka', coverEmoji: '💬', subject: 'Language', subjectColor: '#26A69A', progress: 0.30, downloadedOffline: false, lastReadAt: '3 hours ago' },
  { id: '3', issueId: '5', title: 'Algebra Foundations', author: 'Mr. David Park', coverEmoji: '📐', subject: 'Math', subjectColor: '#AB47BC', progress: 1.0, downloadedOffline: true, lastReadAt: 'Yesterday' },
  { id: '4', issueId: '4', title: 'The Renaissance in 30 Slides', author: 'Dr. Elena Rossi', coverEmoji: '🎨', subject: 'History', subjectColor: '#FF8A65', progress: 0.10, downloadedOffline: false, lastReadAt: '2 days ago' },
];

export const subjectFilters = [
  { id: 'all', name: 'All', emoji: '✨' },
  { id: 'science', name: 'Science', emoji: '🔬' },
  { id: 'math', name: 'Math', emoji: '📐' },
  { id: 'history', name: 'History', emoji: '📜' },
  { id: 'language', name: 'Language', emoji: '💬' },
  { id: 'tech', name: 'Tech', emoji: '💻' },
  { id: 'arts', name: 'Arts', emoji: '🎨' },
  { id: 'health', name: 'Health', emoji: '🧠' },
];

export const creatorDraftIssues = [
  { id: '1', title: 'Photosynthesis Lab Guide', status: 'draft', lastEdited: '10 min ago', subject: 'Science', emoji: '🌱' },
  { id: '2', title: 'Civil War Timeline', status: 'published', lastEdited: '2 days ago', subject: 'History', emoji: '⚔️' },
  { id: '3', title: 'Fractions Made Fun', status: 'review', lastEdited: '1 hour ago', subject: 'Math', emoji: '🍕' },
];

export const aiSuggestions = [
  'Generate a quiz for Grade 8 Science',
  'Create flashcards from my lesson',
  'Translate this issue to Spanish',
  'Add interactive diagrams',
  'Generate a study guide summary',
];
