import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, fonts, radius, spacing } from '../theme';

/** Child-facing primary button — grape, chunky, 64px tall per the design system. */
export function Button({ label, onPress, variant = 'child', disabled, style }) {
  const isParent = variant === 'parent';
  const isSecondary = variant === 'secondary';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      onPress={disabled ? undefined : onPress}
      style={({ pressed }) => [
        styles.btn,
        isParent && styles.btnParent,
        isSecondary && styles.btnSecondary,
        disabled && styles.btnDisabled,
        pressed && !disabled && styles.btnPressed,
        style,
      ]}
    >
      <Text
        style={[
          styles.btnText,
          isParent && styles.btnTextParent,
          isSecondary && styles.btnTextSecondary,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

/** Rounded white card. */
export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

/** Mint spark-points chip. */
export function SparkPoints({ value = 120, style }) {
  return (
    <View style={[styles.spark, style]}>
      <Text style={styles.sparkText}>✦ {value}</Text>
    </View>
  );
}

/** Progress bar used for lessons and the parent dashboard. */
export function ProgressBar({ value = 0, total = 1, color = colors.mint, style }) {
  const safe = total > 0 ? total : 1;
  const pct = Math.max(0, Math.min(1, value / safe));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: safe, now: value }}
      style={[styles.track, style]}
    >
      <View style={[styles.fill, { width: `${pct * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

/** Small pill used for the "GROWN-UP AREA" tag. */
export function Tag({ label, tone = 'parent', style }) {
  return (
    <View style={[styles.tag, tone === 'child' && styles.tagChild, style]}>
      <Text style={[styles.tagText, tone === 'child' && styles.tagTextChild]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: colors.grape,
    borderRadius: radius.md,
    paddingVertical: 20,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnParent: { backgroundColor: colors.teal, paddingVertical: 15 },
  btnSecondary: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.hairline,
    paddingVertical: 15,
  },
  btnDisabled: { opacity: 0.4 },
  btnPressed: { transform: [{ scale: 0.98 }] },
  btnText: {
    fontFamily: fonts.displayBold,
    fontSize: 18,
    color: colors.white,
  },
  btnTextParent: { fontFamily: fonts.parentBold, fontSize: 15 },
  btnTextSecondary: { fontFamily: fonts.parentBold, fontSize: 15, color: colors.ink },

  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    shadowColor: '#2A2540',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  spark: {
    backgroundColor: colors.mintSoft,
    borderRadius: radius.pill,
    paddingVertical: 7,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
  },
  sparkText: { fontFamily: fonts.bodyBold, fontSize: 14, color: '#17855F' },

  track: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(42,37,64,0.10)',
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: radius.pill },

  tag: {
    backgroundColor: colors.tealSoft,
    borderRadius: radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  tagChild: { backgroundColor: colors.lavender },
  tagText: {
    fontFamily: fonts.parentBold,
    fontSize: 11,
    letterSpacing: 0.6,
    color: colors.teal,
  },
  tagTextChild: { color: colors.grapeShadow, fontFamily: fonts.bodyBold },
});
