// Emberwood design tokens.
// Values are taken directly from the "Visual Identity" page of the Figma file
// so the app and the designs stay in sync.

export const colors = {
  // Child UI
  grape: '#7B5CFA',        // primary action
  grapeShadow: '#5A3FD1',
  cream: '#FFF8EC',        // child background
  ink: '#2A2540',          // text
  ember: '#FF7A2F',        // brand

  // Ember's glow — glucose moods only. These are driven by FICTIONAL
  // practice numbers and never by real data.
  golden: '#FFC83D',       // in range
  toasty: '#FF7A2F',       // high
  icy: '#4AA8F0',          // low

  // Rewards & practice
  mint: '#2CC79A',         // spark points
  mintSoft: '#DDF7EE',
  lavender: '#EEE9FF',     // practice mode

  // Parent UI
  teal: '#0F6F78',         // parent primary
  tealSoft: '#E3F2F3',
  slate: '#F5F8F9',        // parent background

  white: '#FFFFFF',
  inkMuted: '#6B6480',
  hairline: 'rgba(42, 37, 64, 0.10)',
};

// Child type uses Fredoka for display and Nunito for body.
// Parent type uses Inter throughout so the grown-up area reads differently.
export const fonts = {
  display: 'Fredoka_600SemiBold',
  displayBold: 'Fredoka_700Bold',
  body: 'Nunito_400Regular',
  bodyBold: 'Nunito_700Bold',
  parent: 'Inter_400Regular',
  parentBold: 'Inter_600SemiBold',
};

export const AGE_BANDS = ['7-9', '10-12'];

export const AVATAR_COLORS = [
  { key: 'ember', value: '#FF8A3D' },
  { key: 'pink', value: '#FF6FA3' },
  { key: 'grape', value: '#7B5CFA' },
  { key: 'mint', value: '#2CC79A' },
  { key: 'sky', value: '#4AA8F0' },
];

// Head-worn only, so they sit correctly on Ember.
export const ACCESSORIES = [
  { key: 'hat', emoji: '🎩', label: 'Hat', cost: 0 },
  { key: 'bow', emoji: '🎀', label: 'Bow', cost: 0 },
  { key: 'star', emoji: '⭐', label: 'Star', cost: 0 },
  { key: 'crown', emoji: '👑', label: 'Crown', cost: 0 },
];

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const radius = { sm: 10, md: 16, lg: 20, xl: 28, pill: 999 };
