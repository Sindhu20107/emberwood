import React, { useContext } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ember from '../components/Ember';
import { Button, Card, SparkPoints } from '../components/ui';
import { AppState } from '../state';
import { colors, fonts, radius, spacing, AVATAR_COLORS, ACCESSORIES } from '../theme';

/** C1 — Design Your Ember. The child picks a colour and a cosmetic item. */
export default function AvatarScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const {
    emberColor, setEmberColor,
    accessory, setAccessory,
    sparkPoints,
  } = useContext(AppState);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}>
        <View style={styles.topRow}>
          <Text style={styles.step}>Step 2 of 2</Text>
          <SparkPoints value={sparkPoints} />
        </View>

        <Text style={styles.h1}>Make Ember yours!</Text>

        <Card style={styles.stage}>
          <Ember size={170} body={emberColor} accessory={accessory} />
        </Card>

        <Text style={styles.section}>Pick a color</Text>
        <View style={styles.row}>
          {AVATAR_COLORS.map((c) => {
            const on = emberColor === c.value;
            return (
              <Pressable
                key={c.key}
                accessibilityRole="radio"
                accessibilityState={{ selected: on }}
                accessibilityLabel={`Ember colour ${c.key}`}
                onPress={() => setEmberColor(c.value)}
                style={[styles.swatch, { backgroundColor: c.value }, on && styles.swatchOn]}
              />
            );
          })}
        </View>

        <Text style={styles.section}>Add something fun</Text>
        <View style={styles.row}>
          {ACCESSORIES.map((a) => {
            const on = accessory === a.emoji;
            return (
              <Pressable
                key={a.key}
                accessibilityRole="button"
                accessibilityLabel={a.label}
                onPress={() => setAccessory(on ? null : a.emoji)}
                style={[styles.acc, on && styles.accOn]}
              >
                <Text style={styles.accEmoji}>{a.emoji}</Text>
                <Text style={styles.accLabel}>{a.label}</Text>
              </Pressable>
            );
          })}
        </View>

        <Button
          label="That's my Ember!"
          onPress={() => navigation.navigate('Home')}
          style={{ marginTop: spacing.xl }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xl },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  step: { fontFamily: fonts.body, fontSize: 13, color: colors.inkMuted },
  h1: { fontFamily: fonts.displayBold, fontSize: 26, color: colors.ink, marginTop: spacing.md },
  stage: { alignItems: 'center', paddingVertical: spacing.lg, marginTop: spacing.md },
  section: { fontFamily: fonts.displayBold, fontSize: 18, color: colors.ink, marginTop: spacing.lg, marginBottom: spacing.sm },
  row: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  swatch: { width: 50, height: 50, borderRadius: 25, borderWidth: 3, borderColor: 'transparent' },
  swatchOn: { borderColor: colors.ink },
  acc: {
    width: 72, paddingVertical: 10, borderRadius: radius.sm,
    backgroundColor: colors.white, borderWidth: 2, borderColor: colors.hairline,
    alignItems: 'center',
  },
  accOn: { borderColor: colors.grape, backgroundColor: colors.lavender },
  accEmoji: { fontSize: 26 },
  accLabel: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.ink, marginTop: 4 },
});
