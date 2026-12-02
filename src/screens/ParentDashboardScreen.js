import React, { useContext } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Card, ProgressBar, Tag } from '../components/ui';
import { AppState } from '../state';
import { colors, fonts, radius, spacing } from '../theme';

/**
 * P9 — Parent progress dashboard.
 * Shows learning activity only: lessons, badges, participation.
 * It never displays a glucose value, real or fictional.
 */
export default function ParentDashboardScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { parentName, nickname, badges, lessonsDone } = useContext(AppState);
  const firstName = (parentName || '').split(' ')[0];

  const stats = [
    { n: String(Math.max(lessonsDone, 1)), label: 'LESSONS', tint: colors.tealSoft, mark: '✓' },
    { n: '4', label: 'PRACTICE DAYS', tint: '#FFF3D8', mark: '★' },
    { n: String(Math.max(badges.length, 1)), label: 'BADGES', tint: colors.lavender, mark: '✦' },
  ];

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.kicker}>PARENT DASHBOARD</Text>
        <Text style={styles.greeting}>
          {firstName ? `Welcome back, ${firstName}` : 'Welcome back'}
        </Text>
        <Text style={styles.headerSub}>Here’s how {nickname} is growing this week.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.viewing}>
          <View style={styles.avatar}>
            <Text style={styles.avatarLetter}>{nickname.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.viewingKicker}>VIEWING PROGRESS FOR</Text>
            <Text style={styles.viewingName}>{nickname}</Text>
          </View>
        </Card>

        <Text style={styles.section}>This week</Text>
        <View style={styles.statRow}>
          {stats.map((s) => (
            <View key={s.label} style={[styles.stat, { backgroundColor: s.tint }]}>
              <Text style={styles.statMark}>{s.mark}</Text>
              <Text style={styles.statNum}>{s.n}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <Card style={{ marginTop: spacing.md }}>
          <Text style={styles.cardKicker}>CURRENT ADVENTURE</Text>
          <Text style={styles.cardTitle}>The Body Kingdom</Text>
          <Text style={styles.cardSub}>3 of 5 activities completed</Text>
          <ProgressBar value={3} total={5} color={colors.mint} style={{ marginTop: spacing.md }} />
          <View style={styles.pctRow}>
            <Text style={styles.pct}>60% COMPLETE</Text>
            <Text style={styles.pct}>Keep going!</Text>
          </View>
        </Card>

        <Text style={styles.section}>Recent activity</Text>
        <Card>
          <Row icon="★" tint="#FFF3D8" when="TODAY" title="Carb Detective" detail="Completed a practice round" />
          <View style={styles.divider} />
          <Row icon="✓" tint={colors.tealSoft} when="TODAY" title="Ember's Insulin Key" detail="Finished the lesson and quiz" />
          <View style={styles.divider} />
          <Row icon="✦" tint={colors.lavender} when="TODAY" title="Key Keeper badge" detail="Earned through learning and participation" />
        </Card>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Learning snapshot — not a medical report. This dashboard shows
            lessons and activities only, never real glucose or treatment data.
          </Text>
        </View>

        <Tag label="🔒 GROWN-UP AREA" style={{ marginTop: spacing.lg, alignSelf: 'center' }} />

        <Button
          label="Back to Ember"
          variant="secondary"
          onPress={() => navigation.navigate('Reward')}
          style={{ marginTop: spacing.md }}
        />
      </ScrollView>
    </View>
  );
}

function Row({ icon, tint, when, title, detail }) {
  return (
    <View style={styles.row}>
      <View style={[styles.rowIcon, { backgroundColor: tint }]}>
        <Text style={styles.rowIconText}>{icon}</Text>
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.rowWhen}>{when}</Text>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowDetail}>{detail}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.slate },
  header: { backgroundColor: colors.teal, paddingBottom: spacing.lg, paddingHorizontal: spacing.lg },
  kicker: { fontFamily: fonts.parentBold, fontSize: 11, letterSpacing: 1, color: 'rgba(255,255,255,0.75)' },
  greeting: { fontFamily: fonts.parentBold, fontSize: 24, color: colors.white, marginTop: 6 },
  headerSub: { fontFamily: fonts.parent, fontSize: 13.5, color: 'rgba(255,255,255,0.85)', marginTop: 5 },

  content: { padding: spacing.lg, paddingBottom: spacing.xl },

  viewing: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: colors.tealSoft,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarLetter: { fontFamily: fonts.parentBold, fontSize: 18, color: colors.teal },
  viewingKicker: { fontFamily: fonts.parent, fontSize: 10.5, letterSpacing: 0.8, color: colors.inkMuted },
  viewingName: { fontFamily: fonts.parentBold, fontSize: 17, color: colors.ink, marginTop: 2 },

  section: { fontFamily: fonts.parentBold, fontSize: 17, color: colors.ink, marginTop: spacing.lg, marginBottom: spacing.sm },

  statRow: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, borderRadius: radius.md, padding: spacing.md },
  statMark: { fontSize: 14, color: colors.teal },
  statNum: { fontFamily: fonts.parentBold, fontSize: 26, color: colors.ink, marginTop: 4 },
  statLabel: { fontFamily: fonts.parent, fontSize: 10, letterSpacing: 0.6, color: colors.inkMuted, marginTop: 2 },

  cardKicker: { fontFamily: fonts.parent, fontSize: 10.5, letterSpacing: 0.8, color: colors.inkMuted },
  cardTitle: { fontFamily: fonts.parentBold, fontSize: 19, color: colors.ink, marginTop: 5 },
  cardSub: { fontFamily: fonts.parent, fontSize: 13.5, color: colors.inkMuted, marginTop: 4 },
  pctRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.sm },
  pct: { fontFamily: fonts.parent, fontSize: 11, letterSpacing: 0.5, color: colors.inkMuted },

  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm },
  rowIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  rowIconText: { fontSize: 16 },
  rowWhen: { fontFamily: fonts.parent, fontSize: 10.5, letterSpacing: 0.6, color: colors.inkMuted },
  rowTitle: { fontFamily: fonts.parentBold, fontSize: 15, color: colors.ink, marginTop: 2 },
  rowDetail: { fontFamily: fonts.parent, fontSize: 12.5, color: colors.inkMuted, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.hairline, marginVertical: 4 },

  notice: {
    backgroundColor: '#FFF8E8', borderRadius: radius.sm,
    padding: spacing.md, marginTop: spacing.lg,
  },
  noticeText: { fontFamily: fonts.parent, fontSize: 12.5, color: '#7A5A1E', lineHeight: 18, textAlign: 'center' },
});
