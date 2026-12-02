import React, { useContext } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ember from '../components/Ember';
import { Card, ProgressBar, SparkPoints } from '../components/ui';
import { AppState } from '../state';
import { colors, fonts, radius, spacing } from '../theme';

/**
 * C2 — Child home.
 *
 * Progress here is "lessons finished", not a logging streak, and there is no
 * glucose entry on this screen. Rewards and progress come from learning only.
 */
const TILES = [
  { key: 'map',    icon: '🗺️', label: "Ember's World", sub: 'Lessons & lands', route: 'LessonMap' },
  { key: 'game',   icon: '🍎', label: 'Carb Detective', sub: 'Food game',      route: 'Game' },
  { key: 'reward', icon: '🏅', label: 'My Rewards',     sub: 'Badges & shop',  route: 'Reward' },
  { key: 'parent', icon: '🔒', label: 'Grown-up area',  sub: 'Needs a PIN',    route: 'ParentGate' },
];

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { nickname, emberColor, accessory, sparkPoints, lessonsDone } = useContext(AppState);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.small}>Good morning,</Text>
            <Text style={styles.greeting}>Hi {nickname}! 👋</Text>
          </View>
          <SparkPoints value={sparkPoints} />
        </View>

        <Card style={styles.hero}>
          <Ember size={120} body={emberColor} accessory={accessory} />
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>Ready to learn something new?</Text>
            <Text style={styles.heroSub}>
              Ember is waiting for you in the Body Kingdom.
            </Text>
          </View>
        </Card>

        <Card style={{ marginTop: spacing.md }}>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Lessons finished</Text>
            <Text style={styles.progressLabel}>{lessonsDone}/5</Text>
          </View>
          <ProgressBar value={lessonsDone} total={5} style={{ marginTop: spacing.sm }} />
          <Text style={styles.progressHint}>
            Finish lessons and games to earn Spark Points and badges.
          </Text>
        </Card>

        <Text style={styles.section}>Keep going</Text>
        <View style={styles.grid}>
          {TILES.map((t) => (
            <Pressable
              key={t.key}
              accessibilityRole="button"
              accessibilityLabel={t.label}
              onPress={() => navigation.navigate(t.route)}
              style={({ pressed }) => [styles.tile, pressed && styles.tilePressed]}
            >
              <Text style={styles.tileIcon}>{t.icon}</Text>
              <Text style={styles.tileLabel}>{t.label}</Text>
              <Text style={styles.tileSub}>{t.sub}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xl },

  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  small: { fontFamily: fonts.body, fontSize: 14, color: colors.inkMuted },
  greeting: { fontFamily: fonts.displayBold, fontSize: 26, color: colors.ink, marginTop: 2 },

  hero: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.lg },
  heroText: { flex: 1, marginLeft: spacing.sm },
  heroTitle: { fontFamily: fonts.displayBold, fontSize: 18, color: colors.ink, lineHeight: 24 },
  heroSub: { fontFamily: fonts.body, fontSize: 13.5, color: colors.inkMuted, marginTop: 5, lineHeight: 19 },

  progressRow: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.ink },
  progressHint: { fontFamily: fonts.body, fontSize: 12.5, color: colors.inkMuted, marginTop: spacing.sm },

  section: { fontFamily: fonts.displayBold, fontSize: 19, color: colors.ink, marginTop: spacing.xl, marginBottom: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tile: {
    width: '47%', backgroundColor: colors.white, borderRadius: radius.md,
    paddingVertical: spacing.md, paddingHorizontal: spacing.sm, alignItems: 'center',
    shadowColor: '#2A2540', shadowOpacity: 0.06, shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 }, elevation: 2,
  },
  tilePressed: { transform: [{ translateY: -2 }] },
  tileIcon: { fontSize: 30 },
  tileLabel: { fontFamily: fonts.displayBold, fontSize: 14.5, color: colors.ink, marginTop: 7, textAlign: 'center' },
  tileSub: { fontFamily: fonts.body, fontSize: 11.5, color: colors.inkMuted, marginTop: 2, textAlign: 'center' },
});
