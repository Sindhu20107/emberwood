import React, { useContext } from 'react';
import { View, Text, ScrollView, Pressable, Alert, StyleSheet } from 'react-native';
import Ember from '../components/Ember';
import { Card, ProgressBar, SparkPoints } from '../components/ui';
import { AppState } from '../state';
import { colors, fonts, radius, spacing } from '../theme';

/**
 * C3 — Ember's World (lesson map).
 * The five modules shown as lands. Lands unlock by finishing lessons,
 * never by logging anything.
 */
const LANDS = [
  { key: 'glow',    icon: '🔥', name: 'The Glow Grove',     sub: '4/4 done',        state: 'done',    route: null },
  { key: 'carb',    icon: '🍎', name: 'Carb Canyon Market', sub: 'Play now!',       state: 'open',    route: 'Game' },
  { key: 'body',    icon: '🏰', name: 'The Body Kingdom',   sub: 'Lesson 2 ready',  state: 'open',    route: 'Lesson' },
  { key: 'town',    icon: '🏫', name: 'Adventure Town',     sub: 'Coming soon',     state: 'locked',  route: null },
  { key: 'studio',  icon: '🎨', name: 'Creation Studio',    sub: 'Coming soon',     state: 'locked',  route: null },
];

export default function LessonMapScreen({ navigation }) {
  const { emberColor, accessory, sparkPoints, lessonsDone } = useContext(AppState);

  const open = (land) => {
    if (land.state === 'locked') {
      Alert.alert('Locked', 'Finish the lands before this one first!');
      return;
    }
    if (!land.route) {
      Alert.alert(land.name, 'You have already finished this land. Nice work!');
      return;
    }
    navigation.navigate(land.route);
  };

  const fillFor = (state) =>
    state === 'done' ? colors.mintSoft : state === 'open' ? colors.lavender : 'rgba(42,37,64,0.06)';

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.h1}>Ember’s World</Text>
          <SparkPoints value={sparkPoints} />
        </View>

        <Card style={styles.hero}>
          <Ember size={88} body={emberColor} accessory={accessory} />
          <View style={{ flex: 1, marginLeft: spacing.sm }}>
            <Text style={styles.heroTitle}>Pick a land to explore</Text>
            <ProgressBar value={lessonsDone} total={5} style={{ marginTop: spacing.sm }} />
            <Text style={styles.heroSub}>{lessonsDone} of 5 lessons finished</Text>
          </View>
        </Card>

        {LANDS.map((land) => (
          <Pressable
            key={land.key}
            accessibilityRole="button"
            accessibilityLabel={`${land.name}, ${land.state === 'locked' ? 'locked' : land.sub}`}
            onPress={() => open(land)}
            style={({ pressed }) => [styles.land, pressed && styles.landPressed]}
          >
            <View style={[styles.landIcon, { backgroundColor: fillFor(land.state) }]}>
              <Text style={styles.landIconText}>
                {land.state === 'locked' ? '🔒' : land.icon}
              </Text>
            </View>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={[styles.landName, land.state === 'locked' && styles.dim]}>
                {land.name}
              </Text>
              <Text style={[styles.landSub, land.state === 'locked' && styles.dim]}>
                {land.state === 'done' ? `⭐ ${land.sub}` : land.sub}
              </Text>
            </View>
            {land.state !== 'locked' ? <Text style={styles.chev}>›</Text> : null}
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xl },

  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  h1: { fontFamily: fonts.displayBold, fontSize: 26, color: colors.ink },

  hero: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.md, marginBottom: spacing.md },
  heroTitle: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.ink },
  heroSub: { fontFamily: fonts.body, fontSize: 12.5, color: colors.inkMuted, marginTop: 6 },

  land: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.white, borderRadius: radius.md,
    padding: spacing.md, marginTop: spacing.sm,
    shadowColor: '#2A2540', shadowOpacity: 0.05, shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 }, elevation: 1,
  },
  landPressed: { transform: [{ translateY: -2 }] },
  landIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  landIconText: { fontSize: 26 },
  landName: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.ink },
  landSub: { fontFamily: fonts.body, fontSize: 13, color: colors.inkMuted, marginTop: 3 },
  dim: { opacity: 0.5 },
  chev: { fontFamily: fonts.displayBold, fontSize: 24, color: colors.inkMuted, marginLeft: spacing.sm },
});
