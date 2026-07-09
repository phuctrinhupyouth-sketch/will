// Design tokens ported from LearnBridge design handoff (LearnBridge-SPEC.md / README.md)

export const colors = {
  // Brand orange
  orangeLight: '#FF9A54',
  orange: '#FF6A3D',
  orangeDark: '#F5532A',

  // Teal (trust / mentor)
  tealLight: '#DFF3EE',
  teal: '#12A18C',
  tealDark: '#0B7E6D',

  // Blue (deadlines)
  blueLight: '#5AB0EE',
  blue: '#3E9DE8',
  blueDark: '#2E6FB0',

  // Purple (network / chat / profile)
  purpleLight: '#B06FD6',
  purple: '#7A3FB0',
  purpleDark: '#5E2E8C',
  purpleBgTint: '#F3EAFB',

  // Backgrounds
  warmBg: '#FDF5EC',
  warmBg2: '#FBF6F0',
  deepBg: '#E7DCC9',

  // Text
  textPrimary: '#2A2016',
  textSecondary: '#6B5D4F',
  textSecondary2: '#8A7C6E',
  textMuted: '#A79A8C',
  textMuted2: '#B0A79C',
  borderNeutral: 'rgba(42,32,22,.14)',
  borderNeutral2: 'rgba(42,32,22,.12)',
  borderNeutral3: 'rgba(42,32,22,.10)',

  // Semantic
  urgentRed: '#D8391A',
  urgentRedBg: '#FFE0D6',
  warningAmber: '#B87400',
  warningAmberBg: '#FFEFD6',
  successGreen: '#12A18C',
  successGreenBg: '#DFF3EE',

  white: '#FFFFFF',

  // Category chips
  catScholarshipBg: '#FFEFD6',
  catScholarshipFg: '#B87400',
  catSchoolBg: '#F3EAFB',
  catSchoolFg: '#7A3FB0',
  catIntlBg: '#DFF3EE',
  catIntlFg: '#0B7E6D',
  catExchangeBg: '#E3F0FB',
  catExchangeFg: '#2E6FB0',
  catCampBg: '#FBE8EC',
  catCampFg: '#B03A5B',

  hillLight: '#CFE9D8',
  hillMid: '#7FC69B',
  hillDark: '#2E9E7C',
};

export const gradients = {
  orange: ['#FF9A54', '#FF6A3D', '#F5532A'] as const,
  orangeHome: ['#FF8A4C', '#FF6A3D', '#F5532A'] as const,
  blue: ['#5AB0EE', '#3E9DE8', '#2E6FB0'] as const,
  purple: ['#B06FD6', '#7A3FB0', '#5E2E8C'] as const,
  teal: ['#17B39C', '#12A18C', '#0B7E6D'] as const,
  orangeButton: ['#FF9A54', '#FF6A3D', '#F5532A'] as const,
  orangeCta: ['#FF9A54', '#FF6A3D', '#F5532A'] as const,
  networkCanvas: ['#5A2E93', '#3B1D63', '#1E0C39'] as const,
};
