import React from 'react';
import Svg, { Ellipse, Path, Circle, G, Polygon, Rect, Line, Text as SvgText } from 'react-native-svg';

/**
 * Full-body owl mascot standing on a signpost with two direction signs.
 * Ported from the design handoff's inline SVG (viewBox 150x190).
 */
export function OwlHero({ size = 150 }: { size?: number }) {
  const h = (size * 190) / 150;
  return (
    <Svg width={size} height={h} viewBox="0 0 150 190">
      {/* signpost */}
      <Rect x={70} y={120} width={10} height={66} rx={4} fill="#8A5A34" />
      <G transform="rotate(-8 40 130)">
        <Rect x={10} y={122} width={52} height={17} rx={4} fill="#fff" />
        <Polygon points="10,122 2,130.5 10,139" fill="#fff" />
        <SvgText x={38} y={134.5} fontFamily="Baloo2_800ExtraBold" fontSize={9} fill="#F5532A" textAnchor="middle">
          HỌC BỔNG
        </SvgText>
      </G>
      <G transform="rotate(7 110 146)">
        <Rect x={86} y={138} width={52} height={17} rx={4} fill="#fff" />
        <Polygon points="138,138 146,146.5 138,155" fill="#fff" />
        <SvgText x={110} y={150.5} fontFamily="Baloo2_800ExtraBold" fontSize={9} fill="#12A18C" textAnchor="middle">
          DU HỌC
        </SvgText>
      </G>
      {/* body */}
      <Ellipse cx={75} cy={78} rx={46} ry={50} fill="#F3E4C6" />
      <Path d="M31 82a44 50 0 0 0 88 0Z" fill="#E7CFA0" />
      {/* wings */}
      <Path d="M31 66c-9 6-9 30 2 40 4-14 4-30 0-40Z" fill="#E7CFA0" />
      <Path d="M119 66c9 6 9 30-2 40-4-14-4-30 2-40Z" fill="#E7CFA0" />
      {/* feet */}
      <Path d="M62 124l-4 9M66 124l0 9M70 124l4 9" stroke="#F0A93C" strokeWidth={3} strokeLinecap="round" />
      <Path d="M80 124l-4 9M84 124l0 9M88 124l4 9" stroke="#F0A93C" strokeWidth={3} strokeLinecap="round" />
      {/* eyes */}
      <Circle cx={58} cy={66} r={20} fill="#fff" />
      <Circle cx={92} cy={66} r={20} fill="#fff" />
      <Circle cx={58} cy={67} r={10} fill="#2A2016" />
      <Circle cx={62} cy={63} r={3.4} fill="#fff" />
      <Circle cx={92} cy={67} r={10} fill="#2A2016" />
      <Circle cx={96} cy={63} r={3.4} fill="#fff" />
      {/* beak */}
      <Path d="M75 74l-7 9h14z" fill="#F0A93C" />
      {/* cheeks */}
      <Circle cx={44} cy={86} r={5} fill="#FF9A7A" opacity={0.55} />
      <Circle cx={106} cy={86} r={5} fill="#FF9A7A" opacity={0.55} />
      {/* graduation cap */}
      <G transform="rotate(-6 75 30)">
        <Ellipse cx={75} cy={34} rx={20} ry={7} fill="#2A2016" />
        <Polygon points="75,20 108,32 75,44 42,32" fill="#2A2016" />
        <Rect x={73} y={18} width={4} height={4} fill="#2A2016" />
        <Line x1={103} y1={31} x2={107} y2={50} stroke="#FFB627" strokeWidth={2.4} />
        <Circle cx={107} cy={52} r={4} fill="#FFB627" />
      </G>
    </Svg>
  );
}

/** Simplified head-only owl icon (viewBox 44x44), used as chat avatar / Ask Owl card icon. */
export function OwlIcon({ size = 44 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 44 44">
      <Ellipse cx={22} cy={24} rx={16} ry={16.5} fill="#F3E4C6" />
      <Path d="M6 26a16 16 0 0 0 32 0Z" fill="#E7CFA0" />
      <Circle cx={15} cy={21} r={7.5} fill="#fff" />
      <Circle cx={29} cy={21} r={7.5} fill="#fff" />
      <Circle cx={15.5} cy={21.5} r={3.6} fill="#2A2016" />
      <Circle cx={28.5} cy={21.5} r={3.6} fill="#2A2016" />
      <Circle cx={16.9} cy={20.2} r={1.2} fill="#fff" />
      <Circle cx={29.9} cy={20.2} r={1.2} fill="#fff" />
      <Path d="M22 24l-3 4h6z" fill="#F0A93C" />
      <G transform="rotate(-6 22 9)">
        <Ellipse cx={22} cy={10} rx={9} ry={3} fill="#2A2016" />
        <Polygon points="22,5 37,10 22,15 7,10" fill="#2A2016" />
        <Line x1={35} y1={9.5} x2={37} y2={17} stroke="#FFB627" strokeWidth={1.3} />
        <Circle cx={37} cy={18} r={1.8} fill="#FFB627" />
      </G>
    </Svg>
  );
}
