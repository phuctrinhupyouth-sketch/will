import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import { BackButton } from '../components/ui';
import { OPPORTUNITIES, deadlineChipColors, matchColor } from '../data/opportunities';
import { useStatusBarStyle } from '../hooks/useStatusBarStyle';

type Props = NativeStackScreenProps<RootStackParamList, 'OpportunityDetail'>;

export default function OpportunityDetailScreen({ route, navigation }: Props) {
  useStatusBarStyle('dark-content');
  const insets = useSafeAreaInsets();
  const opp = OPPORTUNITIES.find((o) => o.id === route.params.id) ?? OPPORTUNITIES[0];
  const chip = deadlineChipColors(opp.days);
  const mFg = matchColor(opp.match);
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.header, { backgroundColor: opp.catBg, paddingTop: insets.top + 14 }]}>
          <BackButton onPress={() => navigation.goBack()} />
          <View style={styles.headerChipsRow}>
            <View style={styles.catChip}>
              <Text style={[styles.catChipText, { color: opp.catFg }]}>{opp.catLabel}</Text>
            </View>
            <View style={[styles.daysChip, { backgroundColor: chip.bg }]}>
              <Text style={[styles.daysChipText, { color: chip.fg }]}>còn {opp.days} ngày</Text>
            </View>
          </View>
          <Text style={styles.title}>{opp.title}</Text>
          <Text style={styles.org}>{opp.org}</Text>
        </View>

        <View style={styles.body}>
          <View style={styles.statsRow}>
            <View style={styles.statTile}>
              <Text style={styles.statLabel}>Hạn nộp</Text>
              <Text style={[styles.statValue, { color: colors.urgentRed }]}>{opp.deadlineDate}</Text>
            </View>
            <View style={styles.statTile}>
              <Text style={styles.statLabel}>Độ phù hợp</Text>
              <Text style={[styles.statValue, { color: mFg }]}>{opp.match}%</Text>
            </View>
          </View>

          <Text style={styles.blurb}>{opp.blurb}</Text>

          <View style={styles.trustCard}>
            <View style={styles.trustBadge}><Text style={{ color: '#fff', fontSize: 15 }}>✓</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.trustTitle}>Người đi trước</Text>
              <Text style={styles.trustBody}>{opp.trust} — nhắn tin để được hướng dẫn từng bước.</Text>
            </View>
          </View>

          <View>
            <Text style={styles.sectionTitle}>🎁 Quyền lợi</Text>
            <View style={{ gap: 7 }}>
              {opp.benefits.map((b, i) => (
                <View key={i} style={styles.listRow}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.listText}>{b}</Text>
                </View>
              ))}
            </View>
          </View>

          <View>
            <Text style={styles.sectionTitle}>📋 Điều kiện</Text>
            <View style={{ gap: 7 }}>
              {opp.reqs.map((r, i) => (
                <View key={i} style={styles.listRow}>
                  <View style={styles.checkbox} />
                  <Text style={styles.listText}>{r}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <Pressable style={styles.saveBtn} onPress={() => setSaved((s) => !s)}>
          <Text style={{ fontSize: 20, color: saved ? colors.orange : colors.textMuted2 }}>{saved ? '♥' : '♡'}</Text>
        </Pressable>
        <Pressable
          style={[styles.applyBtn, applied && styles.applyBtnDone]}
          disabled={applied}
          onPress={() => setApplied(true)}
        >
          <Text style={styles.applyBtnText}>{applied ? '✓ Đã bắt đầu hồ sơ' : 'Bắt đầu hồ sơ →'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warmBg },
  header: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 22, borderBottomLeftRadius: 26, borderBottomRightRadius: 26 },
  headerChipsRow: { marginTop: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  catChip: { backgroundColor: '#fff', borderRadius: 8, paddingVertical: 5, paddingHorizontal: 10 },
  catChipText: { fontFamily: fonts.body700, fontSize: 11 },
  daysChip: { borderRadius: 8, paddingVertical: 5, paddingHorizontal: 10 },
  daysChipText: { fontFamily: fonts.body700, fontSize: 12 },
  title: { fontFamily: fonts.display800, fontSize: 24, marginTop: 13, lineHeight: 28, color: colors.textPrimary },
  org: { fontFamily: fonts.body400, fontSize: 13, color: colors.textSecondary, marginTop: 6 },
  body: { padding: 22, paddingTop: 20, gap: 18 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statTile: {
    flex: 1, backgroundColor: '#fff', borderRadius: 14, padding: 12,
    shadowColor: 'rgba(42,32,22,1)', shadowOpacity: 0.05, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 1,
  },
  statLabel: { fontFamily: fonts.body400, fontSize: 11, color: colors.textSecondary2 },
  statValue: { fontFamily: fonts.display700, fontSize: 16, marginTop: 2 },
  blurb: { fontFamily: fonts.body400, fontSize: 14, lineHeight: 22, color: '#4A4038' },
  trustCard: { backgroundColor: '#EAF7F3', borderRadius: 16, padding: 14, flexDirection: 'row', gap: 11, alignItems: 'flex-start' },
  trustBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' },
  trustTitle: { fontFamily: fonts.body700, fontSize: 12, color: colors.tealDark },
  trustBody: { fontFamily: fonts.body400, fontSize: 12.5, color: '#3F6A61', marginTop: 2, lineHeight: 17 },
  sectionTitle: { fontFamily: fonts.display700, fontSize: 15, marginBottom: 8, color: colors.textPrimary },
  listRow: { flexDirection: 'row', gap: 9, alignItems: 'flex-start' },
  bullet: { color: colors.teal, fontFamily: fonts.body700, fontSize: 15 },
  checkbox: { width: 16, height: 16, borderRadius: 5, borderWidth: 1.5, borderColor: '#C9BEB0', marginTop: 1 },
  listText: { flex: 1, fontFamily: fonts.body400, fontSize: 13, color: '#4A4038', lineHeight: 19 },
  bottomBar: {
    flexDirection: 'row', gap: 10, padding: 20, paddingBottom: 28, backgroundColor: '#fff',
    borderTopWidth: 1, borderTopColor: 'rgba(42,32,22,.06)',
  },
  saveBtn: {
    width: 52, borderWidth: 1.5, borderColor: colors.borderNeutral, backgroundColor: '#fff', borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  applyBtn: {
    flex: 1, backgroundColor: colors.orange, borderRadius: 14, paddingVertical: 14, alignItems: 'center',
    shadowColor: colors.orange, shadowOpacity: 0.32, shadowRadius: 22, shadowOffset: { width: 0, height: 10 }, elevation: 4,
  },
  applyBtnDone: {
    backgroundColor: colors.teal, shadowColor: colors.teal,
  },
  applyBtnText: { fontFamily: fonts.display700, fontSize: 15, color: '#fff' },
});
