import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Ellipse, Circle } from 'react-native-svg';
import { colors } from '../theme';

/**
 * Ember — a small fire spirit with a glowing centre.
 *
 * `body`  follows the colour the child picked on the avatar screen.
 * `glow`  is the mood colour. It is only ever driven by a FICTIONAL practice
 *         number inside a clearly-labelled practice activity.
 * `accessory` renders one of the unlockable cosmetic items on top.
 */
export default function Ember({
  size = 160,
  body = '#FF8A3D',
  glow = colors.golden,
  accessory = null,
  style,
}) {
  const h = Math.round((size * 140) / 120);

  return (
    <View style={[{ width: size, height: h }, style]}>
      <Svg width={size} height={h} viewBox="0 0 120 140">
        {/* soft ground shadow */}
        <Ellipse cx="60" cy="133" rx="30" ry="5" fill="#2A2540" opacity={0.07} />

        {/* flame body */}
        <Path
          d="M60 132 C 24 132, 14 106, 16 82 C 18 56, 36 46, 46 30 C 54 16, 58 6, 60 6 C 62 6, 70 20, 80 34 C 94 52, 104 62, 104 84 C 104 110, 94 132, 60 132 Z"
          fill={body}
        />

        {/* inner glow — this is the mood */}
        <Ellipse cx="60" cy="92" rx="27" ry="31" fill={glow} opacity={0.95} />
        <Ellipse cx="60" cy="96" rx="18" ry="21" fill="#FFFFFF" opacity={0.28} />

        {/* face */}
        <Circle cx="49" cy="86" r="5" fill={colors.ink} />
        <Circle cx="71" cy="86" r="5" fill={colors.ink} />
        <Circle cx="50.6" cy="84.2" r="1.7" fill="#FFFFFF" />
        <Circle cx="72.6" cy="84.2" r="1.7" fill="#FFFFFF" />
        <Ellipse cx="38" cy="98" rx="7" ry="4.6" fill="#FF8FA8" opacity={0.55} />
        <Ellipse cx="82" cy="98" rx="7" ry="4.6" fill="#FF8FA8" opacity={0.55} />
        <Path
          d="M53 98 Q60 105 67 98"
          stroke={colors.ink}
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />

        {/* feet */}
        <Ellipse cx="45" cy="130" rx="10" ry="6" fill={body} />
        <Ellipse cx="75" cy="130" rx="10" ry="6" fill={body} />
      </Svg>

      {accessory ? (
        // Sits on the flame tip, which is near the top of the viewBox.
        <Text style={[styles.accessory, { fontSize: size * 0.3, top: size * 0.02 }]}>
          {accessory}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  accessory: {
    position: 'absolute',
    alignSelf: 'center',
  },
});
