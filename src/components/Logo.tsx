import React from 'react';
import Svg, { Circle, Path, Line } from 'react-native-svg';

/** LearnBridge logo mark: sun + rainbow bridge arch over a horizon line with rising bars. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <Circle cx={20} cy={18} r={8.5} fill="#FFB627" />
      <Path d="M5 28 Q20 11 35 28" stroke="#FF6A3D" strokeWidth={3.6} strokeLinecap="round" />
      <Line x1={4} y1={28} x2={36} y2={28} stroke="#2A2016" strokeWidth={3.6} strokeLinecap="round" />
      <Line x1={12} y1={28} x2={12} y2={21.5} stroke="#12A18C" strokeWidth={2.4} strokeLinecap="round" />
      <Line x1={20} y1={28} x2={20} y2={19.5} stroke="#12A18C" strokeWidth={2.4} strokeLinecap="round" />
      <Line x1={28} y1={28} x2={28} y2={21.5} stroke="#12A18C" strokeWidth={2.4} strokeLinecap="round" />
    </Svg>
  );
}
