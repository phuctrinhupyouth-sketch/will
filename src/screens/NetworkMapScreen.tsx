import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Svg, { Circle, Ellipse, Line, RadialGradient, Defs, Stop, Path } from 'react-native-svg';
import { colors, gradients } from '../theme/colors';
import { fonts } from '../theme/typography';
import { useApp } from '../context/AppContext';
import { GradientHeader, Chip } from '../components/ui';
import {
  PEOPLE,
  ROLE_META,
  NETWORK_EDGES,
  NETWORK_FILTER_CHIPS,
  normalizeProvince,
  personMatchesFilter,
  NetworkFilterKey,
} from '../data/network';
import type { RootStackParamList } from '../navigation/types';
import { useStatusBarStyle } from '../hooks/useStatusBarStyle';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const CANVAS_H = 300;

export default function NetworkMapScreen() {
  useStatusBarStyle('light-content');
  const navigation = useNavigation<Nav>();
  const app = useApp();
  const { profile, mapFilter, setMapFilter } = app;
  const filter = (mapFilter || 'all') as NetworkFilterKey;
  const filterActive = filter !== 'all';

  const nodePositions = useMemo(() => {
    const map: Record<string, { left: number; top: number }> = { em: { left: 50, top: 50 } };
    PEOPLE.forEach((p) => { map[p.id] = p.node; });
    return map;
  }, []);

  const list = useMemo(() => {
    const filtered = PEOPLE.filter((p) => personMatchesFilter(p, filter, profile.province));
    return [...filtered].sort((a, b) => {
      const aMine = normalizeProvince(a.province) === normalizeProvince(profile.province) ? 1 : 0;
      const bMine = normalizeProvince(b.province) === normalizeProvince(profile.province) ? 1 : 0;
      return bMine - aMine;
    });
  }, [filter, profile.province]);

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <GradientHeader colorsArr={gradients.purple} style={{ paddingBottom: 42 }} rounded={false}>
          <Text style={styles.title}>Mạng lưới LearnBridge 🌐</Text>
          <Text style={styles.subtitle}>
            Em không đơn độc. Đây là mạng lưới người thật đã và đang đi con đường của em.{' '}
            <Text style={{ fontFamily: fonts.body700 }}>Chạm vào một người để kết nối.</Text>
          </Text>
        </GradientHeader>

        <View style={styles.canvasWrap}>
          <Svg width="100%" height={CANVAS_H} viewBox="0 0 100 100" style={StyleSheet.absoluteFill} preserveAspectRatio="none">
            <Defs>
              <RadialGradient id="bgGrad" cx="50%" cy="28%" r="85%">
                <Stop offset="0%" stopColor="#5A2E93" />
                <Stop offset="55%" stopColor="#3B1D63" />
                <Stop offset="100%" stopColor="#1E0C39" />
              </RadialGradient>
              <RadialGradient id="globeGrad" cx="42%" cy="36%" r="72%">
                <Stop offset="0%" stopColor="#5FB0EC" stopOpacity={0.55} />
                <Stop offset="52%" stopColor="#2C63A8" stopOpacity={0.4} />
                <Stop offset="100%" stopColor="#141046" stopOpacity={0.12} />
              </RadialGradient>
            </Defs>
            <Path d="M0 0h100v100H0z" fill="url(#bgGrad)" />
            <Circle cx={50} cy={50} r={39} fill="url(#globeGrad)" stroke="rgba(150,200,255,.4)" strokeWidth={0.5} />
            <Ellipse cx={50} cy={50} rx={27} ry={39} fill="none" stroke="rgba(160,205,255,.16)" strokeWidth={0.3} />
            <Ellipse cx={50} cy={50} rx={13} ry={39} fill="none" stroke="rgba(160,205,255,.14)" strokeWidth={0.3} />
            <Ellipse cx={50} cy={50} rx={39} ry={27} fill="none" stroke="rgba(160,205,255,.14)" strokeWidth={0.3} />
            <Ellipse cx={50} cy={50} rx={39} ry={13} fill="none" stroke="rgba(160,205,255,.14)" strokeWidth={0.3} />
            <Line x1={11} y1={50} x2={89} y2={50} stroke="rgba(160,205,255,.14)" strokeWidth={0.3} />

            {NETWORK_EDGES.map(([a, b], i) => {
              const pa = nodePositions[a];
              const pb = nodePositions[b];
              if (!pa || !pb) return null;
              const fromEm = a === 'em';
              return (
                <Line
                  key={i}
                  x1={pa.left} y1={pa.top} x2={pb.left} y2={pb.top}
                  stroke={fromEm ? 'rgba(255,178,132,.6)' : 'rgba(201,166,245,.34)'}
                  strokeWidth={fromEm ? 0.55 : 0.38}
                  strokeLinecap="round"
                  opacity={filterActive ? 0.4 : 1}
                />
              );
            })}
          </Svg>

          {PEOPLE.map((p) => {
            const active = personMatchesFilter(p, filter, profile.province);
            const size = p.mentor ? 44 : 35;
            return (
              <Pressable
                key={p.id}
                onPress={() => navigation.navigate('PersonProfile', { id: p.id })}
                style={[
                  styles.node,
                  {
                    left: `${p.node.left}%`,
                    top: `${p.node.top}%`,
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    marginLeft: -size / 2,
                    marginTop: -size / 2,
                    backgroundColor: p.color,
                    borderColor: active ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.22)',
                    opacity: active ? 1 : 0.28,
                    shadowColor: active ? p.color : 'transparent',
                    shadowOpacity: active ? 0.8 : 0,
                    shadowRadius: active ? 10 : 0,
                    elevation: active ? 6 : 0,
                  },
                ]}
              >
                <Text style={{ fontSize: p.mentor ? 21 : 17 }}>{p.avatar}</Text>
              </Pressable>
            );
          })}

          <View style={styles.emNode} pointerEvents="none">
            <View style={styles.emCircle}>
              <Text style={styles.emInitial}>
                {(profile.name.trim().split(/\s+/).pop() || 'E').charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.emTag}><Text style={styles.emTagText}>EM</Text></View>
          </View>

          <View style={styles.legend} pointerEvents="none">
            <Text style={styles.legendText}>🟠 Em  ·  🤝 Cố vấn  ·  💫 Đi trước  ·  🌱 Đang apply</Text>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16 }} contentContainerStyle={{ gap: 8, paddingHorizontal: 20 }}>
          {NETWORK_FILTER_CHIPS.map((c) => (
            <Chip key={c.key} label={c.label} active={filter === c.key} onPress={() => setMapFilter(c.key)} />
          ))}
        </ScrollView>

        <Text style={styles.countLabel}>{list.length} người trong cộng đồng</Text>

        <View style={styles.cardList}>
          {list.map((p) => {
            const rm = ROLE_META[p.role];
            const mine = normalizeProvince(p.province) === normalizeProvince(profile.province) && !!profile.province;
            return (
              <Pressable key={p.id} style={styles.personCard} onPress={() => navigation.navigate('PersonProfile', { id: p.id })}>
                {mine && (
                  <View style={styles.mineBadge}><Text style={styles.mineBadgeText}>CÙNG TỈNH EM</Text></View>
                )}
                <View style={styles.personRow}>
                  <View style={[styles.personAvatar, { backgroundColor: p.color }]}>
                    <Text style={{ fontSize: 24 }}>{p.avatar}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.personName}>{p.name}</Text>
                    <Text style={styles.personTagline}>{normalizeProvince(p.province)} → {p.dest}</Text>
                    <View style={[styles.personBadge, { backgroundColor: rm.bg }]}>
                      <Text style={[styles.personBadgeText, { color: rm.fg }]}>{rm.icon} {rm.label} · {p.field}</Text>
                    </View>
                  </View>
                </View>
                <Text style={styles.personQuote}>"{p.quote}"</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warmBg },
  title: { fontFamily: fonts.display800, fontSize: 24, color: '#fff' },
  subtitle: { fontFamily: fonts.body400, fontSize: 13, lineHeight: 19, color: '#fff', opacity: 0.95, marginTop: 8 },
  canvasWrap: {
    marginHorizontal: 20, marginTop: 16, height: CANVAS_H, borderRadius: 22, overflow: 'hidden', backgroundColor: '#1E0C39',
  },
  node: { position: 'absolute', borderWidth: 2, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  emNode: { position: 'absolute', left: '50%', top: '50%', marginLeft: -27, marginTop: -30, alignItems: 'center' },
  emCircle: {
    width: 54, height: 54, borderRadius: 27, borderWidth: 2.5, borderColor: '#fff', backgroundColor: colors.orangeDark,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#FF8C5A', shadowOpacity: 0.7, shadowRadius: 16, elevation: 8,
  },
  emInitial: { fontFamily: fonts.display800, fontSize: 20, color: '#fff' },
  emTag: { marginTop: 5, backgroundColor: 'rgba(0,0,0,.25)', borderRadius: 999, paddingVertical: 2, paddingHorizontal: 8 },
  emTagText: { fontFamily: fonts.body700, fontSize: 10, color: '#fff' },
  legend: { position: 'absolute', left: 14, bottom: 11 },
  legendText: { fontFamily: fonts.body600, fontSize: 9.5, color: '#D8C4F0' },
  countLabel: { paddingHorizontal: 20, paddingTop: 12, fontFamily: fonts.body600, fontSize: 12, color: colors.textSecondary2 },
  cardList: { padding: 20, paddingTop: 6, gap: 12 },
  personCard: {
    backgroundColor: '#fff', borderRadius: 20, padding: 15, position: 'relative',
    shadowColor: 'rgba(42,32,22,1)', shadowOpacity: 0.07, shadowRadius: 18, shadowOffset: { width: 0, height: 6 }, elevation: 2,
  },
  mineBadge: { position: 'absolute', top: 13, right: 13, backgroundColor: '#FFF1E9', borderRadius: 999, paddingVertical: 3, paddingHorizontal: 8, zIndex: 1 },
  mineBadgeText: { fontFamily: fonts.body700, fontSize: 9.5, color: colors.orange },
  personRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  personAvatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  personName: { fontFamily: fonts.display700, fontSize: 15, color: colors.textPrimary },
  personTagline: { fontFamily: fonts.body400, fontSize: 11.5, color: colors.textSecondary2, marginTop: 2 },
  personBadge: { marginTop: 6, alignSelf: 'flex-start', borderRadius: 999, paddingVertical: 3, paddingHorizontal: 8 },
  personBadgeText: { fontFamily: fonts.body700, fontSize: 10 },
  personQuote: { fontFamily: fonts.body400, fontStyle: 'italic', fontSize: 13, lineHeight: 19, color: '#4A4038', marginTop: 11 },
});
