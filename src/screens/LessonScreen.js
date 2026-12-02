import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import Ember from '../components/Ember';
import { Button, Card, ProgressBar, SparkPoints } from '../components/ui';
import { AppState } from '../state';
import { colors, fonts, radius, spacing } from '../theme';

/**
 * L1-L5 — "Ember's Insulin Key", from the Body Kingdom module.
 * Four parts: intro, story, quiz, recap. No dosing or treatment guidance
 * appears anywhere; the lesson explains what insulin does, nothing more.
 */
const ANSWERS = [
  { key: 'a', text: 'It opens cell doors so energy can get in', correct: true },
  { key: 'b', text: 'It makes you feel sleepy', correct: false },
  { key: 'c', text: 'It turns food into candy', correct: false },
];

export default function LessonScreen({ navigation }) {
  const { emberColor, accessory, sparkPoints, addSparkPoints, awardBadge, completeLesson } =
    useContext(AppState);

  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(null);

  const finish = () => {
    addSparkPoints(30);
    awardBadge('Key Keeper');
    completeLesson();
    navigation.navigate('Game');
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.crumb}>🏰 The Body Kingdom · Lesson 2</Text>
          <SparkPoints value={sparkPoints} />
        </View>

        {step > 0 ? (
          <View style={styles.progressRow}>
            <ProgressBar value={step} total={4} color={colors.grape} style={{ flex: 1 }} />
            <Text style={styles.progressText}>{step}/4</Text>
          </View>
        ) : null}

        {step === 0 && (
          <>
            <Card style={styles.stage}>
              <Ember size={160} body={emberColor} accessory={accessory} />
            </Card>
            <Text style={styles.h1}>Ember’s Insulin Key</Text>
            <Text style={styles.body}>Find out what insulin does inside your body.</Text>
            <View style={styles.chips}>
              <Chip text="📖 4 short parts" />
              <Chip text="⏱️ 5 minutes" />
              <Chip text="✦ 30 Spark Points" />
            </View>
            <Button label="Start Lesson" onPress={() => setStep(1)} style={styles.cta} />
          </>
        )}

        {step === 1 && (
          <>
            <Text style={styles.h2}>Tiny houses inside you</Text>
            <Text style={styles.body}>
              Your body is made of tiny cells. Think of them like little houses!
              They need energy from food to help you run, think, and play.
            </Text>
            <Card style={styles.speechCard}>
              <Ember size={70} body={emberColor} accessory={accessory} />
              <Text style={styles.speech}>
                The yellow dots are energy from food. Let’s get it inside!
              </Text>
            </Card>
            <Button label="Next" onPress={() => setStep(2)} style={styles.cta} />
          </>
        )}

        {step === 2 && (
          <>
            <Text style={styles.h2}>Help Ember unlock the doors!</Text>
            <Text style={styles.body}>
              Insulin is like a key. It opens the door of each cell so energy
              can get inside.
            </Text>
            <View style={styles.doors}>
              {['🔓', '🔒', '🔒'].map((d, i) => (
                <View key={i} style={styles.door}>
                  <Text style={styles.doorIcon}>{d}</Text>
                  <Text style={styles.doorLabel}>{i === 0 ? 'Open!' : 'Locked'}</Text>
                </View>
              ))}
            </View>
            <Button label="Keep Unlocking" variant="secondary" onPress={() => setStep(3)} style={styles.cta} />
          </>
        )}

        {step === 3 && (
          <>
            <Text style={styles.kicker}>Quick question!</Text>
            <Text style={styles.h2}>What does insulin do?</Text>

            {ANSWERS.map((a) => {
              const chosen = picked === a.key;
              const show = picked !== null;
              return (
                <Pressable
                  key={a.key}
                  accessibilityRole="button"
                  onPress={() => setPicked(a.key)}
                  style={[
                    styles.answer,
                    show && a.correct && styles.answerRight,
                    show && chosen && !a.correct && styles.answerWrong,
                  ]}
                >
                  <Text style={styles.answerText}>{a.text}</Text>
                </Pressable>
              );
            })}

            {picked !== null && (
              <Card style={styles.feedback}>
                <Ember size={60} body={emberColor} glow={colors.golden} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.feedbackTitle}>
                    {picked === 'a' ? 'You got it! 🔑' : 'Close — try again!'}
                  </Text>
                  <Text style={styles.feedbackBody}>
                    {picked === 'a'
                      ? 'Insulin is the key that lets energy into your cells.'
                      : 'Insulin opens the cell doors so energy can get in.'}
                  </Text>
                </View>
              </Card>
            )}

            <Button
              label="Continue"
              onPress={() => setStep(4)}
              disabled={picked === null}
              style={styles.cta}
            />
          </>
        )}

        {step === 4 && (
          <>
            <Card style={styles.stage}>
              <Ember size={150} body={emberColor} accessory={accessory} />
            </Card>
            <Text style={styles.h1}>Lesson complete!</Text>
            <View style={styles.rewardRow}>
              <View style={styles.rewardBox}>
                <Text style={styles.rewardBig}>✦ +30</Text>
                <Text style={styles.rewardSmall}>Spark Points</Text>
              </View>
              <View style={styles.rewardBox}>
                <Text style={styles.rewardBig}>🔑</Text>
                <Text style={styles.rewardSmall}>Key Keeper badge</Text>
              </View>
            </View>
            <Card style={{ marginTop: spacing.md }}>
              <Text style={styles.recapTitle}>What you learned</Text>
              <Text style={styles.recapLine}>🔑 Insulin is a key that lets energy into your cells.</Text>
              <Text style={styles.recapLine}>💛 Your body needs help making insulin. That’s nobody’s fault!</Text>
            </Card>
            <Button label="Collect My Badge" onPress={finish} style={styles.cta} />
          </>
        )}
      </ScrollView>
    </View>
  );
}

function Chip({ text }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xl },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  crumb: { fontFamily: fonts.bodyBold, fontSize: 12.5, color: colors.grapeShadow, flex: 1 },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: spacing.md },
  progressText: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.inkMuted },

  stage: { alignItems: 'center', paddingVertical: spacing.lg, marginTop: spacing.md },
  h1: { fontFamily: fonts.displayBold, fontSize: 28, color: colors.ink, textAlign: 'center', marginTop: spacing.md },
  h2: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.ink, marginTop: spacing.lg },
  kicker: { fontFamily: fonts.bodyBold, fontSize: 12.5, color: colors.grape, marginTop: spacing.lg },
  body: { fontFamily: fonts.body, fontSize: 16, color: colors.ink, lineHeight: 24, marginTop: spacing.sm, textAlign: 'left' },

  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: spacing.md },
  chip: { backgroundColor: colors.white, borderRadius: radius.pill, paddingVertical: 7, paddingHorizontal: 13 },
  chipText: { fontFamily: fonts.bodyBold, fontSize: 12.5, color: colors.ink },

  speechCard: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.lg },
  speech: { flex: 1, fontFamily: fonts.body, fontSize: 15, color: colors.ink, lineHeight: 22, marginLeft: 12 },

  doors: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.lg },
  door: {
    flex: 1, marginHorizontal: 5, backgroundColor: colors.white, borderRadius: radius.sm,
    paddingVertical: spacing.lg, alignItems: 'center',
  },
  doorIcon: { fontSize: 34 },
  doorLabel: { fontFamily: fonts.bodyBold, fontSize: 12.5, color: colors.inkMuted, marginTop: 8 },

  answer: {
    backgroundColor: colors.white, borderRadius: radius.sm, padding: spacing.md,
    marginTop: spacing.sm, borderWidth: 2, borderColor: 'transparent',
  },
  answerRight: { borderColor: colors.mint, backgroundColor: colors.mintSoft },
  answerWrong: { borderColor: '#F0A1A1' },
  answerText: { fontFamily: fonts.body, fontSize: 15, color: colors.ink, lineHeight: 21 },

  feedback: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.md, backgroundColor: colors.mintSoft },
  feedbackTitle: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.ink },
  feedbackBody: { fontFamily: fonts.body, fontSize: 13.5, color: colors.ink, marginTop: 3, lineHeight: 19 },

  rewardRow: { flexDirection: 'row', gap: 12, marginTop: spacing.md },
  rewardBox: { flex: 1, backgroundColor: colors.white, borderRadius: radius.sm, paddingVertical: spacing.md, alignItems: 'center' },
  rewardBig: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.ink },
  rewardSmall: { fontFamily: fonts.body, fontSize: 12.5, color: colors.inkMuted, marginTop: 4, textAlign: 'center' },

  recapTitle: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.ink, marginBottom: 8 },
  recapLine: { fontFamily: fonts.body, fontSize: 14.5, color: colors.ink, lineHeight: 21, marginTop: 6 },

  cta: { marginTop: spacing.xl },
});
