import React, { useContext } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Ember from '../components/Ember';
import { Button, Card, ProgressBar, SparkPoints } from '../components/ui';
import { AppState } from '../state';
import { colors, fonts, radius, spacing } from '../theme';

/**
 * R1/R2 — Badge ceremony and rewards gallery.
 * Every badge here is earned by finishing lessons, games and activities.
 * Nothing is awarded for logging daily or for any particular glucose value.
 */
const ALL_BADGES = [
  { key: 'Key Keeper',   icon: '🔑', how: 'Finished a lesson' },
  { key: 'Carb Spotter', icon: '🍎', how: 'Played Carb Detective' },
  { key: 'Story Time',   icon: '📖', how: 'Read a story lesson' },
  { key: 'Body Expert',  icon: '🧠', how: 'Finish Body Kingdom' },
  { key: 'Plate Pro',    icon: '🍽️', how: 'Build 5 balanced plates' },
  { key: 'Explorer',     icon: '🧭', how: 'Visit every land' },
];

const SHOP = [
  { emoji: '🦸', label: 'Cape', cost: 50 },
  { emoji: '👑', label: 'Crown', cost: 100 },
  { emoji: '🌈', label: 'Rainbow glow', cost: 150 },
];

export default function RewardScreen({ navigation }) {
  const { emberColor, accessory, sparkPoints, badges, nickname } = useContext(AppState);

  const latest = badges[badges.length - 1] ?? 'Key Keeper';
  const earned = new Set(badges.length ? badges : ['Key Keeper']);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Badge ceremony */}
        <Card style={styles.ceremony}>
          <Text style={styles.confetti}>🎉   ✨   🎊</Text>
          <Ember size={140} body={emberColor} accessory={accessory} />
          <Text style={styles.newBadge}>New badge!</Text>
          <Text style={styles.badgeName}>{latest}</Text>
          <Text style={styles.badgeWhy}>
            Nice work, {nickname}! You earned this for learning something new.
          </Text>
          <View style={styles.pointsPill}>
            <Text style={styles.pointsText}>✦ +30 Spark Points</Text>
          </View>
        </Card>

        {/* Level */}
        <Card style={{ marginTop: spacing.lg }}>
          <View style={styles.levelRow}>
            <Text style={styles.levelTitle}>Level 3 · Spark Explorer</Text>
            <SparkPoints value={sparkPoints} />
          </View>
          <ProgressBar value={150} total={200} style={{ marginTop: spacing.sm }} />
          <Text style={styles.levelHint}>Earn XP by finishing lessons and games!</Text>
        </Card>

        {/* Badge gallery */}
        <Text style={styles.section}>Badge Gallery</Text>
        <View style={styles.badgeGrid}>
          {ALL_BADGES.map((b) => {
            const on = earned.has(b.key);
            return (
              <View key={b.key} style={[styles.badge, on ? styles.badgeOn : styles.badgeOff]}>
                <Text style={styles.badgeIcon}>{on ? b.icon : '🔒'}</Text>
                <Text style={[styles.badgeLabel, !on && styles.badgeLabelOff]} numberOfLines={2}>
                  {b.key}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Shop */}
        <Text style={styles.section}>Reward Shop</Text>
        <View style={styles.shopRow}>
          {SHOP.map((s) => (
            <Card key={s.label} style={styles.shopItem}>
              <Text style={styles.shopEmoji}>{s.emoji}</Text>
              <Text style={styles.shopLabel}>{s.label}</Text>
              <View style={styles.costPill}>
                <Text style={styles.costText}>✦ {s.cost}</Text>
              </View>
            </Card>
          ))}
        </View>
        <Text style={styles.shopNote}>
          Shop items are cosmetic only. Nothing here costs real money.
        </Text>

        <Button
          label="🔒 Go to grown-up area"
          variant="secondary"
          onPress={() => navigation.navigate('ParentGate')}
          style={{ marginTop: spacing.xl }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xl },

  ceremony: { alignItems: 'center', paddingVertical: spacing.lg, backgroundColor: colors.lavender },
  confetti: { fontSize: 20, letterSpacing: 4, marginBottom: spacing.sm },
  newBadge: { fontFamily: fonts.bodyBold, fontSize: 12.5, color: colors.grapeShadow, marginTop: spacing.md },
  badgeName: { fontFamily: fonts.displayBold, fontSize: 30, color: colors.ink, marginTop: 4 },
  badgeWhy: { fontFamily: fonts.body, fontSize: 14.5, color: colors.ink, textAlign: 'center', marginTop: spacing.sm, lineHeight: 21 },
  pointsPill: {
    backgroundColor: colors.white, borderRadius: radius.pill,
    paddingVertical: 8, paddingHorizontal: 16, marginTop: spacing.md,
  },
  pointsText: { fontFamily: fonts.bodyBold, fontSize: 14, color: '#17855F' },

  levelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  levelTitle: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.ink, flex: 1 },
  levelHint: { fontFamily: fonts.body, fontSize: 12.5, color: colors.inkMuted, marginTop: spacing.sm },

  section: { fontFamily: fonts.displayBold, fontSize: 19, color: colors.ink, marginTop: spacing.xl, marginBottom: spacing.sm },
  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  badge: {
    width: '31%', aspectRatio: 1, borderRadius: radius.md,
    alignItems: 'center', justifyContent: 'center', padding: 6,
  },
  badgeOn: { backgroundColor: colors.mintSoft },
  badgeOff: { backgroundColor: 'rgba(42,37,64,0.06)' },
  badgeIcon: { fontSize: 28 },
  badgeLabel: { fontFamily: fonts.bodyBold, fontSize: 11, color: colors.ink, textAlign: 'center', marginTop: 5 },
  badgeLabelOff: { color: colors.inkMuted },

  shopRow: { flexDirection: 'row', gap: 10 },
  shopItem: { flex: 1, alignItems: 'center', paddingVertical: spacing.md },
  shopEmoji: { fontSize: 28 },
  shopLabel: { fontFamily: fonts.bodyBold, fontSize: 12.5, color: colors.ink, marginTop: 5, textAlign: 'center' },
  costPill: {
    backgroundColor: colors.mintSoft, borderRadius: radius.pill,
    paddingVertical: 5, paddingHorizontal: 11, marginTop: 7,
  },
  costText: { fontFamily: fonts.bodyBold, fontSize: 11.5, color: '#17855F' },
  shopNote: { fontFamily: fonts.body, fontSize: 12, color: colors.inkMuted, marginTop: spacing.sm, textAlign: 'center' },
});
