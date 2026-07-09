import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors } from '../theme/colors';

/** Decorative 3-layer hill/wave SVG used at the bottom edge of colored header blocks. */
export function WaveDivider({ height = 44, style }: { height?: number; style?: object }) {
  return (
    <View style={[{ position: 'absolute', bottom: 0, left: 0, right: 0 }, style]} pointerEvents="none">
      <Svg viewBox="0 0 402 44" width="100%" height={height} preserveAspectRatio="none">
        <Path d="M0 44V26C90 12 170 30 260 22 320 16 360 30 402 22V44Z" fill={colors.hillLight} opacity={0.85} />
        <Path d="M0 44V32C100 20 200 36 290 30 340 26 372 36 402 32V44Z" fill={colors.hillMid} />
      </Svg>
    </View>
  );
}

/** Taller 3-layer version used on the Welcome screen. */
export function WaveDividerTall({ height = 90, style }: { height?: number; style?: object }) {
  return (
    <View style={[{ position: 'absolute', bottom: 0, left: 0, right: 0 }, style]} pointerEvents="none">
      <Svg viewBox="0 0 402 90" width="100%" height={height} preserveAspectRatio="none">
        <Path d="M0 90V50C70 28 120 58 190 44 250 32 300 60 402 38V90Z" fill={colors.hillLight} opacity={0.55} />
        <Path d="M0 90V62C80 42 150 68 230 56 300 44 350 66 402 54V90Z" fill={colors.hillMid} opacity={0.7} />
        <Path d="M0 90V74C90 60 180 82 270 70 330 62 370 78 402 72V90Z" fill={colors.hillDark} opacity={0.8} />
      </Svg>
    </View>
  );
}
