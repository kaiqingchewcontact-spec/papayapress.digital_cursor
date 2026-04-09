import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
}

const initialMessages: Message[] = [
  {
    id: '1',
    text: "Hi there! 👋 I'm your PapayaPress AI Study Buddy. I can help you understand any topic from our library, create flashcards, quiz you, explain concepts, or just have a learning conversation. What would you like to explore today?",
    isUser: false,
    timestamp: '10:00 AM',
  },
];

const suggestionChips = [
  { text: 'Explain photosynthesis', icon: '🌱' },
  { text: 'Quiz me on climate change', icon: '🌍' },
  { text: 'Create math flashcards', icon: '📐' },
  { text: 'Help with my essay', icon: '✍️' },
  { text: 'Summarize WW2 causes', icon: '📜' },
  { text: 'Practice Spanish verbs', icon: '🇪🇸' },
];

export function StudyBuddyScreen() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const handleSend = (text?: string) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(messageText),
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes('photosynthesis') || q.includes('plant')) {
      return "Great question! 🌱 Photosynthesis is how plants convert sunlight into food. Here's the simple version:\n\n☀️ Sunlight + 💧 Water + CO₂ → 🍬 Glucose + O₂\n\nPlants absorb light through chlorophyll (the green pigment), take in CO₂ through stomata, and water through roots. They combine these to create glucose for energy and release oxygen as a byproduct.\n\nWant me to create flashcards on this topic or quiz you?";
    }
    if (q.includes('quiz') || q.includes('test')) {
      return "Let's do a quick quiz! 📝\n\nQuestion 1: What is the primary greenhouse gas responsible for climate change?\n\nA) Oxygen\nB) Carbon dioxide\nC) Nitrogen\nD) Helium\n\nTake your time and type your answer!";
    }
    if (q.includes('flashcard') || q.includes('flash card')) {
      return "I'll create a set of flashcards for you! 🃏\n\n📌 Card 1: What is the formula for the area of a circle?\nAnswer: A = πr²\n\n📌 Card 2: What does 'radius' mean?\nAnswer: The distance from the center to the edge of a circle\n\n📌 Card 3: What is π (pi) approximately?\nAnswer: 3.14159...\n\nWant me to make more cards or test you on these?";
    }
    if (q.includes('essay') || q.includes('writing') || q.includes('write')) {
      return "I'd love to help with your essay! ✍️\n\nLet's start with the basics:\n1. What's your topic?\n2. What grade level is this for?\n3. How many words do you need?\n\nI can help with:\n• Brainstorming ideas\n• Creating an outline\n• Improving your thesis statement\n• Checking structure and flow\n• Suggesting vocabulary improvements\n\nJust share what you have so far!";
    }
    return "That's an interesting topic! 🤔 Let me help you explore it.\n\nI can:\n• Explain concepts step by step\n• Create visual study guides\n• Generate practice questions\n• Find related issues in our library\n• Translate explanations to other languages\n\nCould you tell me more about what specifically you'd like to learn? The more specific your question, the better I can help!";
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <LinearGradient
            colors={[Colors.papayaOrange, Colors.papayaOrangeDark]}
            style={styles.headerIcon}
          >
            <Ionicons name="sparkles" size={20} color={Colors.white} />
          </LinearGradient>
          <View>
            <Text style={styles.headerTitle}>AI Study Buddy</Text>
            <Text style={styles.headerStatus}>
              {isTyping ? 'Thinking...' : 'Ready to help'}
            </Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons name="bookmarks-outline" size={20} color={Colors.gray600} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons name="ellipsis-horizontal" size={20} color={Colors.gray600} />
          </TouchableOpacity>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}
      >
        <ScrollView
          ref={scrollRef}
          style={styles.messageList}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.messageListContent}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.length === 1 && (
            <View style={styles.welcomeSection}>
              <Text style={styles.welcomeEmoji}>🥭</Text>
              <Text style={styles.welcomeTitle}>Your Personal Tutor</Text>
              <Text style={styles.welcomeSubtitle}>
                Ask me anything from the PapayaPress library – I'll explain it like a patient teacher
              </Text>

              <View style={styles.capabilitiesRow}>
                {[
                  { icon: 'help-circle', label: 'Quiz Me', color: Colors.papayaOrange },
                  { icon: 'layers', label: 'Flashcards', color: Colors.freshGreen },
                  { icon: 'document-text', label: 'Summarize', color: Colors.skyBlue },
                  { icon: 'language', label: 'Translate', color: Colors.lavender },
                ].map((cap, i) => (
                  <View key={i} style={styles.capabilityItem}>
                    <View style={[styles.capabilityIcon, { backgroundColor: cap.color + '15' }]}>
                      <Ionicons name={cap.icon as any} size={20} color={cap.color} />
                    </View>
                    <Text style={styles.capabilityLabel}>{cap.label}</Text>
                  </View>
                ))}
              </View>

              <Text style={styles.suggestionsTitle}>Try asking about...</Text>
              <View style={styles.suggestionsGrid}>
                {suggestionChips.map((chip, i) => (
                  <TouchableOpacity
                    key={i}
                    style={styles.suggestionChip}
                    onPress={() => handleSend(chip.text)}
                  >
                    <Text style={styles.suggestionEmoji}>{chip.icon}</Text>
                    <Text style={styles.suggestionText}>{chip.text}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {messages.map(message => (
            <View
              key={message.id}
              style={[
                styles.messageBubble,
                message.isUser ? styles.userBubble : styles.aiBubble,
              ]}
            >
              {!message.isUser && (
                <View style={styles.aiAvatar}>
                  <Ionicons name="sparkles" size={14} color={Colors.papayaOrange} />
                </View>
              )}
              <View style={[
                styles.bubbleContent,
                message.isUser ? styles.userBubbleContent : styles.aiBubbleContent,
              ]}>
                <Text style={[
                  styles.messageText,
                  message.isUser && styles.userMessageText,
                ]}>
                  {message.text}
                </Text>
                <Text style={[
                  styles.timestamp,
                  message.isUser && styles.userTimestamp,
                ]}>
                  {message.timestamp}
                </Text>
              </View>
            </View>
          ))}

          {isTyping && (
            <View style={[styles.messageBubble, styles.aiBubble]}>
              <View style={styles.aiAvatar}>
                <Ionicons name="sparkles" size={14} color={Colors.papayaOrange} />
              </View>
              <View style={[styles.bubbleContent, styles.aiBubbleContent]}>
                <Text style={styles.typingDots}>● ● ●</Text>
              </View>
            </View>
          )}
        </ScrollView>

        <View style={styles.inputContainer}>
          <View style={styles.inputRow}>
            <TouchableOpacity style={styles.inputAction}>
              <Ionicons name="add-circle" size={24} color={Colors.papayaOrange} />
            </TouchableOpacity>
            <TextInput
              style={styles.textInput}
              placeholder="Ask me anything..."
              placeholderTextColor={Colors.gray400}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={1000}
            />
            <TouchableOpacity
              style={[styles.sendBtn, inputText.trim() && styles.sendBtnActive]}
              onPress={() => handleSend()}
              disabled={!inputText.trim()}
            >
              <Ionicons
                name="send"
                size={18}
                color={inputText.trim() ? Colors.white : Colors.gray400}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.inputDisclaimer}>
            AI responses are for learning support. Always verify with your teacher.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...Typography.h4,
    color: Colors.gray900,
  },
  headerStatus: {
    ...Typography.caption,
    color: Colors.freshGreen,
  },
  headerRight: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    flex: 1,
  },
  messageList: {
    flex: 1,
  },
  messageListContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },

  welcomeSection: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  welcomeEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  welcomeTitle: {
    ...Typography.h2,
    color: Colors.gray900,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    ...Typography.bodySmall,
    color: Colors.gray500,
    textAlign: 'center',
    marginTop: Spacing.sm,
    lineHeight: 22,
    paddingHorizontal: Spacing.lg,
  },
  capabilitiesRow: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginTop: Spacing.xxl,
  },
  capabilityItem: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  capabilityIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  capabilityLabel: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.gray500,
  },

  suggestionsTitle: {
    ...Typography.captionBold,
    color: Colors.gray400,
    marginTop: Spacing.xxl,
    marginBottom: Spacing.md,
  },
  suggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  suggestionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cream,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.papayaOrange + '15',
  },
  suggestionEmoji: {
    fontSize: 14,
  },
  suggestionText: {
    ...Typography.captionBold,
    color: Colors.gray700,
  },

  messageBubble: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  userBubble: {
    justifyContent: 'flex-end',
  },
  aiBubble: {
    justifyContent: 'flex-start',
  },
  aiAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.papayaOrange + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  bubbleContent: {
    maxWidth: '80%',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
  },
  userBubbleContent: {
    backgroundColor: Colors.papayaOrange,
    borderBottomRightRadius: 4,
  },
  aiBubbleContent: {
    backgroundColor: Colors.cream,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    ...Typography.bodySmall,
    color: Colors.gray800,
    lineHeight: 22,
  },
  userMessageText: {
    color: Colors.white,
  },
  timestamp: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.gray400,
    marginTop: Spacing.xs,
  },
  userTimestamp: {
    color: Colors.white,
    opacity: 0.7,
    textAlign: 'right',
  },
  typingDots: {
    ...Typography.body,
    color: Colors.papayaOrange,
    letterSpacing: 3,
  },

  inputContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.gray100,
    backgroundColor: Colors.white,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
  },
  inputAction: {
    paddingBottom: 4,
  },
  textInput: {
    flex: 1,
    ...Typography.bodySmall,
    color: Colors.gray800,
    backgroundColor: Colors.lightGray,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    maxHeight: 100,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.gray200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnActive: {
    backgroundColor: Colors.papayaOrange,
  },
  inputDisclaimer: {
    ...Typography.label,
    fontSize: 9,
    color: Colors.gray300,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});
