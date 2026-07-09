import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackParamList } from '../navigation/types';
import { colors, gradients } from '../theme/colors';
import { fonts } from '../theme/typography';
import { useApp } from '../context/AppContext';
import { BackButton } from '../components/ui';
import { OwlIcon } from '../components/OwlMascot';
import { useStatusBarStyle } from '../hooks/useStatusBarStyle';

type Props = NativeStackScreenProps<RootStackParamList, 'AIChat'>;

const SUGGESTED_QUESTIONS = [
  'Mình học lực trung bình, có xin được học bổng không?',
  'Bài luận nên bắt đầu viết thế nào?',
  'Mình cần chuẩn bị gì cho hồ sơ du học?',
];

function TypingDot({ delay }: { delay: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 500, delay, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration: 500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [v, delay]);
  const translateY = v.interpolate({ inputRange: [0, 1], outputRange: [0, -5] });
  return <Animated.View style={[styles.typingDot, { transform: [{ translateY }] }]} />;
}

export default function AIChatScreen({ navigation }: Props) {
  useStatusBarStyle('light-content');
  const insets = useSafeAreaInsets();
  const { chatMessages, chatLoading, sendChat, seedChatIfEmpty } = useApp();
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    seedChatIfEmpty();
  }, [seedChatIfEmpty]);

  const handleSend = (text?: string) => {
    const q = text ?? input;
    if (!q.trim() || chatLoading) return;
    sendChat(q);
    setInput('');
  };

  const showSuggested = chatMessages.length <= 1 && !chatLoading;

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <LinearGradient colors={[gradients.purple[0], gradients.purple[1]]} style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <BackButton onPress={() => navigation.goBack()} light />
        <View style={styles.headerIcon}>
          <OwlIcon size={32} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>Owl</Text>
          <View style={styles.headerStatusRow}>
            <View style={styles.onlineDot} />
            <Text style={styles.headerStatus}>Cố vấn AI · luôn ở đây cùng bạn</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        ref={scrollRef}
        style={styles.messages}
        contentContainerStyle={styles.messagesContent}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
      >
        {chatMessages.map((m, i) => {
          const isUser = m.role === 'user';
          const content = m.content.replace(/\*\*/g, '').replace(/^#+\s*/gm, '');
          return (
            <View key={i} style={[styles.messageRow, { justifyContent: isUser ? 'flex-end' : 'flex-start' }]}>
              <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleBot]}>
                <Text style={[styles.bubbleText, { color: isUser ? '#fff' : '#3A2E24' }]}>{content}</Text>
              </View>
            </View>
          );
        })}
        {chatLoading && (
          <View style={[styles.messageRow, { justifyContent: 'flex-start' }]}>
            <View style={styles.typingBubble}>
              <TypingDot delay={0} />
              <TypingDot delay={200} />
              <TypingDot delay={400} />
            </View>
          </View>
        )}
      </ScrollView>

      {showSuggested && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.suggestedRow} contentContainerStyle={{ gap: 8, paddingHorizontal: 16 }}>
          {SUGGESTED_QUESTIONS.map((q) => (
            <Pressable key={q} style={styles.suggestedChip} onPress={() => handleSend(q)}>
              <Text style={styles.suggestedChipText}>{q}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}

      <View style={[styles.inputRow, { paddingBottom: Math.max(insets.bottom, 14) }]}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Hỏi bất cứ điều gì…"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          onSubmitEditing={() => handleSend()}
          returnKeyType="send"
        />
        <Pressable style={styles.sendBtn} onPress={() => handleSend()}>
          <Svg width={19} height={19} viewBox="0 0 24 24" fill="none">
            <Path d="M4 12h15M13 5l7 7-7 7" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FBF6F0' },
  header: { paddingTop: 54, paddingHorizontal: 16, paddingBottom: 15, flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerIcon: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,.2)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontFamily: fonts.display800, fontSize: 17, color: '#fff' },
  headerStatusRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
  onlineDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#7BE0A8' },
  headerStatus: { fontFamily: fonts.body400, fontSize: 11, color: '#fff', opacity: 0.9 },
  messages: { flex: 1 },
  messagesContent: { padding: 18, gap: 12 },
  messageRow: { flexDirection: 'row' },
  bubble: { maxWidth: '85%', borderRadius: 18, paddingVertical: 11, paddingHorizontal: 14 },
  bubbleUser: { backgroundColor: colors.orange, borderBottomRightRadius: 5 },
  bubbleBot: { backgroundColor: '#fff', borderWidth: 1, borderColor: 'rgba(122,63,176,.14)', borderBottomLeftRadius: 5 },
  bubbleText: { fontFamily: fonts.body400, fontSize: 13.5, lineHeight: 20 },
  typingBubble: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: 'rgba(122,63,176,.14)', borderRadius: 18, borderBottomLeftRadius: 5,
    paddingVertical: 13, paddingHorizontal: 16, flexDirection: 'row', gap: 5,
  },
  typingDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#B79AD9' },
  suggestedRow: { flexGrow: 0, paddingVertical: 4 },
  suggestedChip: { backgroundColor: colors.purpleBgTint, borderWidth: 1, borderColor: 'rgba(122,63,176,.18)', borderRadius: 999, paddingVertical: 9, paddingHorizontal: 14 },
  suggestedChipText: { fontFamily: fonts.body600, fontSize: 12, color: colors.purpleDark },
  inputRow: {
    flexDirection: 'row', gap: 9, padding: 14, paddingBottom: 26, backgroundColor: '#fff',
    borderTopWidth: 1, borderTopColor: 'rgba(42,32,22,.06)', alignItems: 'center',
  },
  input: {
    flex: 1, borderWidth: 1.5, borderColor: colors.borderNeutral, borderRadius: 999, paddingVertical: 12, paddingHorizontal: 16,
    fontFamily: fonts.body400, fontSize: 14, color: colors.textPrimary, backgroundColor: '#FBF6F0',
  },
  sendBtn: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.purple, alignItems: 'center', justifyContent: 'center' },
});
