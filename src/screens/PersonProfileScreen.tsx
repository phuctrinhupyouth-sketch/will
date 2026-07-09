import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackParamList } from '../navigation/types';
import { colors, gradients } from '../theme/colors';
import { fonts } from '../theme/typography';
import { BackButton } from '../components/ui';
import { useApp } from '../context/AppContext';
import { PEOPLE, ROLE_META, normalizeProvince } from '../data/network';
import { useStatusBarStyle } from '../hooks/useStatusBarStyle';

type Props = NativeStackScreenProps<RootStackParamList, 'PersonProfile'>;

export default function PersonProfileScreen({ route, navigation }: Props) {
  useStatusBarStyle('light-content');
  const insets = useSafeAreaInsets();
  const person = PEOPLE.find((p) => p.id === route.params.id) ?? PEOPLE[0];
  const role = ROLE_META[person.role];
  const { menteeState, setMenteeMessage, sendMentee } = useApp();
  const mentee = menteeState[person.id] ?? { sent: false, message: '' };
  const [draft, setDraft] = useState(mentee.message);

  const handleSend = () => {
    setMenteeMessage(person.id, draft);
    sendMentee(person.id);
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <LinearGradient colors={gradients.purple} style={[styles.header, { paddingTop: insets.top + 14 }]}>
          <BackButton onPress={() => navigation.goBack()} light />
          <View style={styles.headerTop}>
            <View style={[styles.avatar, { backgroundColor: person.color }]}>
              <Text style={{ fontSize: 38 }}>{person.avatar}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{person.name}</Text>
              <View style={[styles.roleBadge, { backgroundColor: role.bg }]}>
                <Text style={[styles.roleBadgeText, { color: role.fg }]}>{role.icon} {role.label}</Text>
              </View>
            </View>
          </View>
          <View style={styles.destBanner}>
            <Text style={styles.destProvince}>{normalizeProvince(person.province)}</Text>
            <Text style={styles.destArrow}>→</Text>
            <Text style={styles.destText}>{person.dest}</Text>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <View style={styles.quoteCard}>
            <Text style={styles.quoteText}>"{person.quote}"</Text>
          </View>

          <View>
            <Text style={styles.sectionTitle}>🧭 Hành trình</Text>
            <View>
              {person.journey.map((j, i) => (
                <View key={i} style={styles.journeyRow}>
                  <View style={styles.journeyIconCol}>
                    <View style={styles.journeyIcon}><Text style={{ fontSize: 16 }}>{j.icon}</Text></View>
                    {i < person.journey.length - 1 && <View style={styles.journeyLine} />}
                  </View>
                  <Text style={styles.journeyLabel}>{j.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.fieldNote}>
            <Text style={{ fontSize: 13 }}>🎓</Text>
            <Text style={styles.fieldNoteText}>
              Đang học <Text style={{ fontFamily: fonts.body700 }}>{person.field}</Text> — hỏi trực tiếp về ngành này để biết đường đi.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        {person.mentor ? (
          mentee.sent ? (
            <View style={styles.sentBox}>
              <Text style={styles.sentTitle}>✓ Đã gửi lời nhắn!</Text>
              <Text style={styles.sentBody}>
                {person.name} sẽ nhận được lời xin làm mentee của em. Thường phản hồi trong 2–3 ngày.
              </Text>
            </View>
          ) : (
            <View style={{ gap: 10 }}>
              <TextInput
                value={draft}
                onChangeText={setDraft}
                placeholder="Chào anh/chị, em cũng đến từ vùng cao và muốn được hướng dẫn…"
                placeholderTextColor={colors.textMuted}
                style={styles.menteeInput}
                multiline
                numberOfLines={2}
              />
              <Pressable style={styles.menteeBtn} onPress={handleSend}>
                <Text style={styles.menteeBtnText}>🤝 Xin làm mentee của {person.name}</Text>
              </Pressable>
            </View>
          )
        ) : (
          <Text style={styles.cheerText}>🌱 Bạn này đang trên hành trình apply — hãy dõi theo và cổ vũ nhé!</Text>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warmBg },
  header: { paddingTop: 60, paddingHorizontal: 22, paddingBottom: 30 },
  headerTop: { flexDirection: 'row', alignItems: 'center', gap: 15, marginTop: 18 },
  avatar: { width: 70, height: 70, borderRadius: 35, borderWidth: 3, borderColor: 'rgba(255,255,255,.5)', alignItems: 'center', justifyContent: 'center' },
  name: { fontFamily: fonts.display800, fontSize: 21, color: '#fff', lineHeight: 25 },
  roleBadge: { marginTop: 6, alignSelf: 'flex-start', flexDirection: 'row', borderRadius: 999, paddingVertical: 4, paddingHorizontal: 9 },
  roleBadgeText: { fontFamily: fonts.body700, fontSize: 11 },
  destBanner: {
    marginTop: 16, backgroundColor: 'rgba(0,0,0,.16)', borderRadius: 14, padding: 13, flexDirection: 'row', alignItems: 'center', gap: 10,
  },
  destProvince: { fontFamily: fonts.body700, fontSize: 13, color: '#FFD9B0' },
  destArrow: { color: '#fff', opacity: 0.7 },
  destText: { fontFamily: fonts.body700, fontSize: 13, color: '#fff' },
  body: { padding: 22, gap: 20 },
  quoteCard: { backgroundColor: colors.purpleBgTint, borderRadius: 16, padding: 16 },
  quoteText: { fontFamily: fonts.body400, fontStyle: 'italic', fontSize: 14.5, lineHeight: 22, color: '#4A2C63' },
  sectionTitle: { fontFamily: fonts.display700, fontSize: 15, color: colors.textPrimary, marginBottom: 14 },
  journeyRow: { flexDirection: 'row', gap: 13 },
  journeyIconCol: { alignItems: 'center' },
  journeyIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.purpleBgTint, alignItems: 'center', justifyContent: 'center' },
  journeyLine: { width: 2, flex: 1, minHeight: 14, backgroundColor: '#D8C4EC' },
  journeyLabel: { flex: 1, paddingTop: 6, paddingBottom: 14, fontFamily: fonts.body400, fontSize: 13.5, color: '#4A4038', lineHeight: 19 },
  fieldNote: { backgroundColor: colors.successGreenBg, borderRadius: 14, padding: 13, flexDirection: 'row', gap: 11, alignItems: 'center' },
  fieldNoteText: { flex: 1, fontFamily: fonts.body400, fontSize: 12.5, color: '#3F6A61', lineHeight: 18 },
  bottomBar: { backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: 'rgba(42,32,22,.06)', padding: 20, paddingBottom: 28 },
  menteeInput: {
    borderWidth: 1.5, borderColor: colors.borderNeutral, borderRadius: 14, padding: 12,
    fontFamily: fonts.body400, fontSize: 13.5, color: colors.textPrimary, backgroundColor: '#fff', height: 60, textAlignVertical: 'top',
  },
  menteeBtn: {
    backgroundColor: colors.purple, borderRadius: 14, paddingVertical: 15, alignItems: 'center',
    shadowColor: colors.purple, shadowOpacity: 0.3, shadowRadius: 22, shadowOffset: { width: 0, height: 10 }, elevation: 4,
  },
  menteeBtnText: { fontFamily: fonts.display700, fontSize: 15, color: '#fff' },
  sentBox: { alignItems: 'center', paddingVertical: 6 },
  sentTitle: { fontFamily: fonts.display800, fontSize: 17, color: colors.teal },
  sentBody: { fontFamily: fonts.body400, fontSize: 12.5, color: colors.textSecondary, marginTop: 5, textAlign: 'center', lineHeight: 18 },
  cheerText: { textAlign: 'center', fontFamily: fonts.body400, fontSize: 12.5, color: colors.textSecondary2, lineHeight: 18, paddingVertical: 6 },
});
