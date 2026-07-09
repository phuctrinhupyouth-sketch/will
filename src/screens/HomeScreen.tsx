import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, gradients } from '../theme/colors';
import { fonts } from '../theme/typography';
import { useApp } from '../context/AppContext';
import { GradientHeader, Card, Chip, ProgressBar } from '../components/ui';
import { OwlIcon } from '../components/OwlMascot';
import { WaveDivider } from '../components/WaveDivider';
import { OPPORTUNITIES, deadlineChipColors, matchColor, CategoryKey } from '../data/opportunities';
import type { RootStackParamList } from '../navigation/types';
import { useStatusBarStyle } from '../hooks/useStatusBarStyle';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const FILTERS: { key: 'all' | CategoryKey; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'scholarship', label: 'Học bổng' },
  { key: 'intl', label: 'Quốc tế' },
  { key: 'school', label: 'Trường chuyên' },
];

export default function HomeScreen() {
  useStatusBarStyle('light-content');
  const navigation = useNavigation<Nav>();
  const app = useApp();
  const { profile, streak, roadmap, roadmapGoal, toggleRoadmapStep, homeFilter, setHomeFilter } = app;

  const givenName = profile.name.trim().split(/\s+/).pop() || '';
  const emInitial = (givenName || 'E').charAt(0).toUpperCase();
  const doneCount = roadmap.filter((r) => r.done).length;
  const pct = Math.round((doneCount / roadmap.length) * 100);
  let nextSeen = false;

  const encouragement =
    pct === 0
      ? '🌱 Bắt đầu từ bước nhỏ nhất thôi. Em không cần giỏi nhất, chỉ cần bắt đầu.'
      : pct === 100
        ? '🎉 Tuyệt vời! Em đã sẵn sàng nộp hồ sơ. Anh tự hào về em!'
        : `💪 Em đã đi được ${doneCount}/${roadmap.length} bước rồi. Cứ mỗi bước một chút nhé, em làm được mà!`;

  const opps = homeFilter === 'all' ? OPPORTUNITIES : OPPORTUNITIES.filter((o) => o.catKey === homeFilter);

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <GradientHeader colorsArr={gradients.orangeHome}>
          <View style={styles.sunDot} />
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.headerMeta}>📍 {profile.province || 'Việt Nam'}</Text>
              <Text style={styles.greeting}>Chào {givenName || 'em'} 👋</Text>
            </View>
            <View style={styles.avatarBadge}>
              <Text style={styles.avatarBadgeText}>{emInitial}</Text>
            </View>
          </View>
          <View style={styles.statusRow}>
            <View style={styles.statusPill}><Text style={styles.statusPillText}>🔥 {streak} ngày liên tiếp</Text></View>
            <View style={styles.statusPill}><Text style={styles.statusPillText}>🌟 Tân binh</Text></View>
          </View>
          <View style={styles.scanCard}>
            <Text style={{ fontSize: 17 }}>📡</Text>
            <Text style={styles.scanText}>
              AI đã quét <Text style={{ fontFamily: fonts.body700 }}>1.240</Text> cơ hội tuần này —{'\n'}
              <Text style={{ fontFamily: fonts.body700 }}>3 cơ hội mới</Text> phù hợp với em.
            </Text>
          </View>
          <WaveDivider height={44} />
        </GradientHeader>

        <View style={{ paddingHorizontal: 20 }}>
          <Card style={{ marginTop: 18 }}>
            <View style={styles.roadmapTitleRow}>
              <Text style={styles.roadmapTitle}>🎯 Bước tiếp theo của em</Text>
              <Text style={styles.roadmapPct}>{pct}%</Text>
            </View>
            <Text style={styles.roadmapGoal}>{roadmapGoal}</Text>
            <View style={{ marginTop: 12 }}>
              <ProgressBar pct={pct} />
            </View>
            <View style={{ marginTop: 14 }}>
              {roadmap.map((step) => {
                const isNext = !step.done && !nextSeen;
                if (isNext) nextSeen = true;
                return (
                  <Pressable key={step.id} style={styles.roadmapRow} onPress={() => toggleRoadmapStep(step.id)}>
                    <View
                      style={[
                        styles.roadmapCheck,
                        step.done
                          ? { backgroundColor: colors.teal, borderWidth: 0 }
                          : { borderWidth: 2, borderColor: isNext ? colors.orange : '#D8CFC2' },
                      ]}
                    >
                      {step.done ? <Text style={styles.roadmapCheckMark}>✓</Text> : null}
                    </View>
                    <Text
                      style={[
                        styles.roadmapLabel,
                        step.done && { color: colors.textMuted, textDecorationLine: 'line-through' },
                      ]}
                    >
                      {step.label}
                    </Text>
                    {isNext ? (
                      <View style={styles.nextBadge}>
                        <Text style={styles.nextBadgeText}>TIẾP THEO</Text>
                      </View>
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
            <View style={styles.encourageBox}>
              <Text style={styles.encourageText}>{encouragement}</Text>
            </View>
          </Card>

          <Pressable style={styles.askOwlCard} onPress={() => navigation.navigate('AIChat')}>
            <View style={styles.askOwlIcon}>
              <OwlIcon size={34} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.askOwlTitle}>Hỏi Owl — cố vấn AI</Text>
              <Text style={styles.askOwlSubtitle}>Không biết bắt đầu từ đâu? Cứ hỏi mình bất cứ điều gì nhé.</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16 }} contentContainerStyle={{ gap: 8, paddingVertical: 6 }}>
            {FILTERS.map((f) => (
              <Chip key={f.key} label={f.label} active={homeFilter === f.key} onPress={() => setHomeFilter(f.key)} />
            ))}
          </ScrollView>

          <View style={{ gap: 13, paddingBottom: 24, paddingTop: 8 }}>
            {opps.map((o) => {
              const chip = deadlineChipColors(o.days);
              const mFg = matchColor(o.match);
              return (
                <Pressable key={o.id} style={styles.oppCard} onPress={() => navigation.navigate('OpportunityDetail', { id: o.id })}>
                  <View style={styles.oppTopRow}>
                    <View style={[styles.oppCatChip, { backgroundColor: o.catBg }]}>
                      <Text style={[styles.oppCatChipText, { color: o.catFg }]}>{o.catLabel}</Text>
                    </View>
                    <View style={[styles.oppDaysChip, { backgroundColor: chip.bg }]}>
                      <Text style={[styles.oppDaysChipText, { color: chip.fg }]}>còn {o.days} ngày</Text>
                    </View>
                  </View>
                  <Text style={styles.oppTitle}>{o.title}</Text>
                  <Text style={styles.oppOrg}>{o.org}</Text>
                  <View style={styles.oppFooter}>
                    <View style={styles.oppTrust}>
                      <View style={styles.oppTrustDot}><Text style={{ color: '#fff', fontSize: 10 }}>✓</Text></View>
                      <Text style={styles.oppTrustText}>{o.trust}</Text>
                    </View>
                    <View style={styles.oppMatchChip}>
                      <Text style={[styles.oppMatchText, { color: mFg }]}>{o.match}% hợp</Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warmBg },
  sunDot: {
    position: 'absolute', top: 44, right: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFD35E',
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  headerMeta: { fontFamily: fonts.body400, fontSize: 13, color: '#fff', opacity: 0.9 },
  greeting: { fontFamily: fonts.display700, fontSize: 23, color: '#fff', marginTop: 3 },
  avatarBadge: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,.22)', borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,.5)', alignItems: 'center', justifyContent: 'center',
  },
  avatarBadgeText: { fontFamily: fonts.display700, fontSize: 18, color: '#fff' },
  statusRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
  statusPill: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,.18)', borderWidth: 1,
    borderColor: 'rgba(255,255,255,.3)', borderRadius: 999, paddingVertical: 6, paddingHorizontal: 12,
  },
  statusPillText: { fontFamily: fonts.body700, fontSize: 12, color: '#fff' },
  scanCard: {
    marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: 'rgba(255,255,255,.16)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,.28)', borderRadius: 14, padding: 13,
  },
  scanText: { flex: 1, fontFamily: fonts.body400, fontSize: 12.5, lineHeight: 17, color: '#fff' },
  roadmapTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  roadmapTitle: { fontFamily: fonts.display800, fontSize: 17, color: colors.textPrimary },
  roadmapPct: { fontFamily: fonts.body700, fontSize: 13, color: colors.orange },
  roadmapGoal: { fontFamily: fonts.body400, fontSize: 12.5, color: colors.textSecondary2, marginTop: 3 },
  roadmapRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: 'rgba(42,32,22,.05)',
  },
  roadmapCheck: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  roadmapCheckMark: { color: '#fff', fontFamily: fonts.body700, fontSize: 13 },
  roadmapLabel: { flex: 1, fontFamily: fonts.body600, fontSize: 13.5, color: colors.textPrimary },
  nextBadge: { backgroundColor: '#FFF1E9', borderRadius: 999, paddingVertical: 3, paddingHorizontal: 8 },
  nextBadgeText: { fontFamily: fonts.body700, fontSize: 9.5, color: colors.orange },
  encourageBox: { marginTop: 13, backgroundColor: '#FFF6EF', borderRadius: 12, padding: 12 },
  encourageText: { fontFamily: fonts.body400, fontSize: 12.5, color: '#9A5A2E', lineHeight: 18 },
  askOwlCard: {
    marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 13, borderRadius: 20, padding: 16,
    backgroundColor: colors.purple,
    shadowColor: colors.purple, shadowOpacity: 0.3, shadowRadius: 24, shadowOffset: { width: 0, height: 10 }, elevation: 4,
  },
  askOwlIcon: { width: 46, height: 46, borderRadius: 23, backgroundColor: 'rgba(255,255,255,.18)', alignItems: 'center', justifyContent: 'center' },
  askOwlTitle: { fontFamily: fonts.display800, fontSize: 15.5, color: '#fff' },
  askOwlSubtitle: { fontFamily: fonts.body400, fontSize: 12, color: '#fff', opacity: 0.92, marginTop: 2, lineHeight: 16 },
  chevron: { color: '#fff', fontSize: 22, opacity: 0.85 },
  oppCard: {
    backgroundColor: '#fff', borderRadius: 20, padding: 15, borderWidth: 1, borderColor: 'rgba(42,32,22,.04)',
    shadowColor: 'rgba(42,32,22,1)', shadowOpacity: 0.07, shadowRadius: 18, shadowOffset: { width: 0, height: 6 }, elevation: 2,
  },
  oppTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  oppCatChip: { borderRadius: 7, paddingVertical: 4, paddingHorizontal: 9 },
  oppCatChipText: { fontFamily: fonts.body700, fontSize: 10.5 },
  oppDaysChip: { borderRadius: 7, paddingVertical: 4, paddingHorizontal: 9 },
  oppDaysChipText: { fontFamily: fonts.body700, fontSize: 11.5 },
  oppTitle: { fontFamily: fonts.display700, fontSize: 16.5, marginTop: 11, lineHeight: 20, color: colors.textPrimary },
  oppOrg: { fontFamily: fonts.body400, fontSize: 12, color: colors.textSecondary2, marginTop: 5 },
  oppFooter: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 13, paddingTop: 12,
    borderTopWidth: 1, borderTopColor: 'rgba(42,32,22,.06)',
  },
  oppTrust: { flexDirection: 'row', alignItems: 'center', gap: 7, flex: 1, marginRight: 8 },
  oppTrustDot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' },
  oppTrustText: { fontFamily: fonts.body600, fontSize: 11, color: colors.tealDark, flexShrink: 1 },
  oppMatchChip: { backgroundColor: '#F4F1EB', borderRadius: 8, paddingVertical: 4, paddingHorizontal: 9 },
  oppMatchText: { fontFamily: fonts.display700, fontSize: 11.5 },
});
