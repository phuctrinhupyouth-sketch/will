import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Line, G } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { colors, gradients } from '../theme/colors';
import { fonts } from '../theme/typography';
import { OwlHero } from '../components/OwlMascot';
import { LogoMark } from '../components/Logo';
import { WaveDividerTall } from '../components/WaveDivider';
import { useStatusBarStyle } from '../hooks/useStatusBarStyle';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

function useLoop(duration: number, delay = 0) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration, delay, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [v, duration, delay]);
  return v;
}

function StarIcon({ size, color, opacity }: { size: number; color: string; opacity: Animated.AnimatedInterpolation<number> }) {
  return (
    <Animated.View style={{ opacity }}>
      <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <Path d="M12 0l2.6 8.4L23 12l-8.4 2.6L12 24l-2.6-9.4L1 12l8.4-3.6z" />
      </Svg>
    </Animated.View>
  );
}

export default function WelcomeScreen({ navigation }: Props) {
  useStatusBarStyle('light-content');
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const bob = useLoop(2000);
  const spin = useRef(new Animated.Value(0)).current;
  const twinkle1 = useLoop(1600);
  const twinkle2 = useLoop(1200, 300);
  const pillFloat = useLoop(2750);

  useEffect(() => {
    const anim = Animated.loop(Animated.timing(spin, { toValue: 1, duration: 60000, easing: Easing.linear, useNativeDriver: true }));
    anim.start();
    return () => anim.stop();
  }, [spin]);

  const owlBob = bob.interpolate({ inputRange: [0, 1], outputRange: [0, -6] });
  const pillBob = pillFloat.interpolate({ inputRange: [0, 1], outputRange: [0, -9] });
  const spinDeg = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  const owlSize = Math.min(width * 0.36, 150);

  return (
    <LinearGradient colors={gradients.orange} start={{ x: 0.2, y: 0 }} end={{ x: 0.7, y: 1 }} style={styles.fill}>
      {/* sun */}
      <View style={styles.sunWrap} pointerEvents="none">
        <Animated.View style={[styles.sunRays, { transform: [{ rotate: spinDeg }] }]}>
          <Svg width={100} height={100} viewBox="0 0 96 96">
            <G stroke="#FFE39A" strokeWidth={4} strokeLinecap="round" opacity={0.85}>
              <Line x1={48} y1={4} x2={48} y2={16} />
              <Line x1={48} y1={80} x2={48} y2={92} />
              <Line x1={4} y1={48} x2={16} y2={48} />
              <Line x1={80} y1={48} x2={92} y2={48} />
              <Line x1={17} y1={17} x2={26} y2={26} />
              <Line x1={70} y1={70} x2={79} y2={79} />
              <Line x1={79} y1={17} x2={70} y2={26} />
              <Line x1={26} y1={70} x2={17} y2={79} />
            </G>
          </Svg>
        </Animated.View>
        <View style={styles.sunCore} />
      </View>

      {/* stars */}
      <View style={[styles.deco, { top: '20%', left: '15%' }]} pointerEvents="none">
        <StarIcon size={16} color="#FFE39A" opacity={twinkle1} />
      </View>
      <View style={[styles.deco, { top: '38%', right: '16%' }]} pointerEvents="none">
        <StarIcon size={11} color="#FFF3CC" opacity={twinkle2} />
      </View>
      <View style={[styles.deco, { top: '17%', left: '50%' }]} pointerEvents="none">
        <StarIcon size={9} color="#fff" opacity={twinkle1} />
      </View>

      {/* clouds */}
      <View style={[styles.deco, { top: '34%', right: '8%' }]} pointerEvents="none">
        <View style={styles.cloud} />
      </View>
      <View style={[styles.deco, { top: '27%', left: '9%' }]} pointerEvents="none">
        <View style={[styles.cloud, { opacity: 0.6, transform: [{ scale: 0.7 }] }]} />
      </View>

      {/* logo lockup */}
      <View style={[styles.logoRow, { paddingTop: insets.top + 14 }]}>
        <View style={styles.logoTile}>
          <LogoMark size={30} />
        </View>
        <Text style={styles.logoText}>LearnBridge</Text>
      </View>

      {/* owl mascot */}
      <Animated.View style={[styles.owlWrap, { transform: [{ translateY: owlBob }] }]} pointerEvents="none">
        <OwlHero size={owlSize} />
      </Animated.View>

      {/* floating pill */}
      <Animated.View style={[styles.pill, { top: '39%', right: '8%', transform: [{ translateY: pillBob }, { rotate: '8deg' }] }]}>
        <View style={styles.pillIcon}><Text style={{ fontSize: 14 }}>🌏</Text></View>
        <Text style={styles.pillLabel}>Trao đổi quốc tế</Text>
      </Animated.View>
      <Animated.View style={[styles.pill, { top: '52%', left: '58%', transform: [{ translateY: pillBob }, { rotate: '-7deg' }] }]}>
        <View style={styles.pillIcon}><Text style={{ fontSize: 14 }}>🎓</Text></View>
        <Text style={styles.pillLabel}>Trường chuyên</Text>
      </Animated.View>

      {/* content */}
      <View style={styles.content}>
        <Text style={styles.headline}>Không phải em không đủ giỏi.{'\n'}Chỉ là chưa ai chỉ đường!</Text>
        <Text style={styles.subhead}>
          Học bổng, trường chuyên, chương trình quốc tế - LearnBridge dùng AI để đưa cơ hội đến với{' '}
          <Text style={{ fontFamily: fonts.body700 }}>đúng người, đúng lúc, đúng cách.</Text>
        </Text>
      </View>

      <View style={[styles.bottomBlock, { paddingBottom: Math.max(insets.bottom + 14, 44) }]}>
        <View style={styles.socialRow}>
          <View style={styles.avatarStack}>
            <View style={[styles.avatar, { backgroundColor: '#FFD9C2' }]}><Text>👧</Text></View>
            <View style={[styles.avatar, { backgroundColor: '#FFE9A8', marginLeft: -9 }]}><Text>🧑</Text></View>
            <View style={[styles.avatar, { backgroundColor: '#C7ECD9', marginLeft: -9 }]}><Text>👦</Text></View>
          </View>
          <Text style={styles.socialText}>
            <Text style={{ fontFamily: fonts.body700 }}>1.200+</Text> bạn đã tìm được cơ hội phù hợp
          </Text>
        </View>
        <Pressable style={styles.cta} onPress={() => navigation.replace('Onboarding')}>
          <Text style={styles.ctaLabel}>Bắt đầu tìm cơ hội →</Text>
        </Pressable>
      </View>

      <WaveDividerTall />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, overflow: 'hidden' },
  deco: { position: 'absolute' },
  sunWrap: { position: 'absolute', top: '13%', right: '7%', width: 100, height: 100 },
  sunRays: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  sunCore: {
    position: 'absolute', top: 22, left: 22, width: 56, height: 56, borderRadius: 28,
    backgroundColor: '#FFD35E', shadowColor: '#FFEB96', shadowOpacity: 0.85, shadowRadius: 30, shadowOffset: { width: 0, height: 0 },
  },
  cloud: { width: 48, height: 32, backgroundColor: '#fff', borderRadius: 20, opacity: 0.85 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingTop: 68, paddingHorizontal: 28 },
  logoTile: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  logoText: { fontFamily: fonts.display800, fontSize: 25, color: '#fff', letterSpacing: -0.3 },
  owlWrap: { alignSelf: 'center', marginTop: 6 },
  pill: {
    position: 'absolute', flexDirection: 'row', alignItems: 'center', gap: 7,
    backgroundColor: 'rgba(255,255,255,.92)', borderRadius: 999, paddingVertical: 7, paddingHorizontal: 13, paddingLeft: 9,
    shadowColor: 'rgba(42,32,22,1)', shadowOpacity: 0.16, shadowRadius: 18, shadowOffset: { width: 0, height: 8 },
  },
  pillIcon: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF1E9', alignItems: 'center', justifyContent: 'center' },
  pillLabel: { fontFamily: fonts.body700, fontSize: 12.5, color: colors.textPrimary },
  content: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', paddingHorizontal: 28, paddingBottom: 2 },
  headline: { fontFamily: fonts.display800, fontSize: 26, color: '#fff', textAlign: 'center', lineHeight: 31 },
  subhead: { fontFamily: fonts.body400, fontSize: 14, color: '#fff', textAlign: 'center', lineHeight: 22, marginTop: 14, opacity: 0.96, maxWidth: 326 },
  bottomBlock: { paddingHorizontal: 28, paddingTop: 20, paddingBottom: 44 },
  socialRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 15 },
  avatarStack: { flexDirection: 'row' },
  avatar: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: '#FF6A3D', alignItems: 'center', justifyContent: 'center' },
  socialText: { fontFamily: fonts.body600, fontSize: 12.5, color: '#fff', opacity: 0.95, fontStyle: 'italic' },
  cta: {
    backgroundColor: '#fff', borderRadius: 18, paddingVertical: 18, alignItems: 'center',
    shadowColor: 'rgba(42,32,22,1)', shadowOpacity: 0.28, shadowRadius: 34, shadowOffset: { width: 0, height: 16 }, elevation: 6,
  },
  ctaLabel: { fontFamily: fonts.display700, fontSize: 18, color: '#F5532A' },
});
