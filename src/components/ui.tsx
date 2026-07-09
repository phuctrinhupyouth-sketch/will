import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle, StyleProp } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import { BackIcon } from './TabIcons';

export function Card({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Chip({
  label,
  active,
  onPress,
  style,
}: {
  label: string;
  active: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        { backgroundColor: active ? colors.orange : colors.white, borderColor: active ? colors.orange : colors.borderNeutral2 },
        style,
      ]}
    >
      <Text style={[styles.chipLabel, { color: active ? colors.white : colors.textSecondary }]}>{label}</Text>
    </Pressable>
  );
}

export function RowOption({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.rowOption,
        {
          backgroundColor: selected ? '#FFF1E9' : colors.white,
          borderColor: selected ? colors.orange : colors.borderNeutral3,
        },
      ]}
    >
      <Text style={[styles.rowOptionLabel, { color: selected ? colors.textPrimary : '#4A4038' }]}>{label}</Text>
      <View
        style={[
          styles.rowTick,
          {
            backgroundColor: selected ? colors.orange : 'transparent',
            borderColor: selected ? colors.orange : 'rgba(42,32,22,.20)',
          },
        ]}
      >
        {selected ? <Text style={styles.rowTickMark}>✓</Text> : null}
      </View>
    </Pressable>
  );
}

export function ProgressBar({ pct, height = 9 }: { pct: number; height?: number }) {
  return (
    <View style={[styles.progressTrack, { height, borderRadius: height / 2 }]}>
      <LinearGradient
        colors={[colors.orangeLight, colors.orangeDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ height: '100%', width: `${pct}%`, borderRadius: height / 2 }}
      />
    </View>
  );
}

export function BackButton({ onPress, light }: { onPress: () => void; light?: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Quay lại"
      style={[styles.backButton, { backgroundColor: light ? 'rgba(255,255,255,.24)' : colors.white }]}
    >
      <BackIcon color={light ? '#fff' : colors.textPrimary} />
    </Pressable>
  );
}

export function GradientHeader({
  colorsArr,
  children,
  style,
  rounded = true,
}: {
  colorsArr: readonly [string, string, ...string[]];
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  rounded?: boolean;
}) {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={colorsArr}
      start={{ x: 0.15, y: 0 }}
      end={{ x: 0.85, y: 1 }}
      style={[
        styles.gradientHeader,
        rounded && { borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
        style,
        { paddingTop: insets.top + 14 },
      ]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 22,
    padding: 18,
    shadowColor: 'rgba(42,32,22,1)',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  chipLabel: {
    fontFamily: fonts.body600,
    fontSize: 13,
  },
  rowOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    borderRadius: 14,
    borderWidth: 1.5,
    padding: 14,
  },
  rowOptionLabel: {
    flex: 1,
    fontFamily: fonts.body600,
    fontSize: 14.5,
  },
  rowTick: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTickMark: {
    color: '#fff',
    fontSize: 12,
    fontFamily: fonts.body700,
  },
  progressTrack: {
    backgroundColor: '#F1EBE3',
    overflow: 'hidden',
    width: '100%',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(42,32,22,1)',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  gradientHeader: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
    overflow: 'hidden',
  },
});
