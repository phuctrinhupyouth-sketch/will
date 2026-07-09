import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, gradients } from '../theme/colors';
import { fonts } from '../theme/typography';
import { useApp } from '../context/AppContext';
import { GradientHeader } from '../components/ui';
import { WaveDivider } from '../components/WaveDivider';
import { OPPORTUNITIES, reminderChipColors } from '../data/opportunities';
import { useStatusBarStyle } from '../hooks/useStatusBarStyle';

export default function DeadlinesScreen() {
  useStatusBarStyle('light-content');
  const { profile } = useApp();
  const givenName = profile.name.trim().split(/\s+/).pop() || 'bạn';
  const sorted = [...OPPORTUNITIES].sort((a, b) => a.days - b.days);
  const soonest = sorted[0];

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <GradientHeader colorsArr={gradients.blue}>
          <View style={styles.sunDot} />
          <Text style={styles.title}>Nhắc hạn 🔔</Text>
          <Text style={styles.subtitle}>
            Tự động nhắc qua Zalo — <Text style={{ fontFamily: fonts.body700 }}>30, 14 và 3 ngày</Text> trước mỗi hạn nộp.
          </Text>
          <View style={styles.zaloCard}>
            <View style={styles.zaloRow}>
              <View style={styles.zaloBadge}><Text style={styles.zaloBadgeText}>Z</Text></View>
              <Text style={styles.zaloLabel}>Zalo · LearnBridge</Text>
            </View>
            <Text style={styles.zaloBody}>
              🔔 <Text style={{ fontFamily: fonts.body700 }}>{givenName} ơi, còn {soonest.days} ngày!</Text> Hạn nộp{' '}
              {soonest.title.split(' ').slice(0, 2).join(' ')} là{' '}
              <Text style={{ fontFamily: fonts.body700 }}>{soonest.deadlineDate}</Text>. Hồ sơ đã đủ 4/5 mục.
            </Text>
          </View>
          <WaveDivider height={44} />
        </GradientHeader>

        <View style={styles.list}>
          {sorted.map((d) => {
            const r30 = reminderChipColors(d.days, 30);
            const r14 = reminderChipColors(d.days, 14);
            const r3 = reminderChipColors(d.days, 3);
            const tile = d.days <= 30 ? { bg: colors.successGreenBg, fg: colors.tealDark } : { bg: '#F1ECE4', fg: colors.textMuted2 };
            return (
              <View key={d.id} style={styles.row}>
                <View style={[styles.dayTile, { backgroundColor: tile.bg }]}>
                  <Text style={[styles.dayTileNum, { color: tile.fg }]}>{d.days}</Text>
                  <Text style={[styles.dayTileUnit, { color: tile.fg }]}>ngày</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>{d.title}</Text>
                  <View style={styles.reminderRow}>
                    <Text style={styles.reminderLabel}>Nhắc:</Text>
                    <View style={[styles.reminderChip, { backgroundColor: r30.bg }]}><Text style={[styles.reminderChipText, { color: r30.fg }]}>30</Text></View>
                    <View style={[styles.reminderChip, { backgroundColor: r14.bg }]}><Text style={[styles.reminderChipText, { color: r14.fg }]}>14</Text></View>
                    <View style={[styles.reminderChip, { backgroundColor: r3.bg }]}><Text style={[styles.reminderChipText, { color: r3.fg }]}>3</Text></View>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warmBg },
  sunDot: { position: 'absolute', top: 46, right: 18, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,.3)' },
  title: { fontFamily: fonts.display800, fontSize: 24, color: '#fff' },
  subtitle: { fontFamily: fonts.body400, fontSize: 13, lineHeight: 19, color: '#fff', opacity: 0.95, marginTop: 8 },
  zaloCard: { marginTop: 15, backgroundColor: 'rgba(255,255,255,.16)', borderWidth: 1, borderColor: 'rgba(255,255,255,.28)', borderRadius: 14, padding: 13 },
  zaloRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  zaloBadge: { width: 20, height: 20, borderRadius: 5, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  zaloBadgeText: { fontFamily: fonts.display800, fontSize: 11, color: colors.blueDark },
  zaloLabel: { fontFamily: fonts.body600, fontSize: 11.5, color: '#fff' },
  zaloBody: { fontFamily: fonts.body400, fontSize: 13, lineHeight: 18, color: '#fff', marginTop: 7 },
  list: { padding: 20, gap: 12 },
  row: {
    backgroundColor: '#fff', borderRadius: 18, padding: 14, flexDirection: 'row', gap: 13, alignItems: 'center',
    shadowColor: 'rgba(42,32,22,1)', shadowOpacity: 0.06, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 2,
  },
  dayTile: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  dayTileNum: { fontFamily: fonts.display800, fontSize: 20, lineHeight: 22 },
  dayTileUnit: { fontFamily: fonts.body600, fontSize: 9 },
  rowTitle: { fontFamily: fonts.display700, fontSize: 14.5, lineHeight: 18, color: colors.textPrimary },
  reminderRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 7 },
  reminderLabel: { fontFamily: fonts.body400, fontSize: 10, color: colors.textSecondary2 },
  reminderChip: { borderRadius: 6, paddingVertical: 2, paddingHorizontal: 7 },
  reminderChipText: { fontFamily: fonts.body700, fontSize: 10 },
});
