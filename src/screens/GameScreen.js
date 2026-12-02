import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import Ember from '../components/Ember';
import { Button, Card, SparkPoints } from '../components/ui';
import { AppState } from '../state';
import { colors, fonts, radius, spacing } from '../theme';

/**
 * G1/G2 — Carb Detective.
 * Food sorting with a short, neutral explanation after each answer.
 * Foods are never labelled "good" or "bad" — only whether they contain carbs.
 */
const FOODS = [
  { emoji: '🍝', name: 'Spaghetti', carby: true,  why: 'Spaghetti is made from wheat, so it has carbs.' },
  { emoji: '🥦', name: 'Broccoli',  carby: false, why: 'Broccoli has only a few carbs. It is mostly fibre and water.' },
  { emoji: '🍎', name: 'Apple',     carby: true,  why: 'Fruit has natural sugars, so an apple counts as carbs.' },
  { emoji: '🧀', name: 'Cheese',    carby: false, why: 'Cheese is mostly protein and fat, so very few carbs.' },
];

export default function GameScreen({ navigation }) {
  const { emberColor, accessory, sparkPoints, addSparkPoints, awardBadge } = useContext(AppState);

  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(null);   // 'right' | 'wrong' | null
  const [found, setFound] = useState(0);

  const food = FOODS[index];
  const isLast = index === FOODS.length - 1;

  const answer = (saidCarby) => {
    if (result) return;
    const right = saidCarby === food.carby;
    if (right) {
      addSparkPoints(5);
      setFound((n) => n + 1);
    }
    setResult(right ? 'right' : 'wrong');
  };

  const next = () => {
    if (isLast) {
      if (found >= 3) awardBadge('Carb Spotter');
      navigation.navigate('Reward');
      return;
    }
    setIndex((i) => i + 1);
    setResult(null);
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.title}>Carb Detective</Text>
            <Text style={styles.sub}>Food {index + 1} of {FOODS.length}</Text>
          </View>
          <SparkPoints value={sparkPoints} />
        </View>

        <Text style={styles.h2}>Does this food have carbs?</Text>

        <Card style={styles.foodCard}>
          <Text style={styles.foodEmoji}>{food.emoji}</Text>
          <Text style={styles.foodName}>{food.name}</Text>
        </Card>

        <View style={styles.baskets}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Has carbs"
            onPress={() => answer(true)}
            style={[styles.basket, result && food.carby && styles.basketRight]}
          >
            <Text style={styles.basketEmoji}>🧺</Text>
            <Text style={styles.basketTitle}>Has carbs</Text>
            <Text style={styles.basketHint}>Bread, fruit, pasta…</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Few carbs"
            onPress={() => answer(false)}
            style={[styles.basket, result && !food.carby && styles.basketRight]}
          >
            <Text style={styles.basketEmoji}>🥦</Text>
            <Text style={styles.basketTitle}>Few carbs</Text>
            <Text style={styles.basketHint}>Veggies, eggs, cheese…</Text>
          </Pressable>
        </View>

        {result && (
          <Card style={[styles.result, result === 'right' ? styles.resultRight : styles.resultWrong]}>
            <View style={styles.resultHead}>
              <Ember size={62} body={emberColor} accessory={accessory} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.resultTitle}>
                  {result === 'right' ? 'Great detective work! 🔍' : 'Not quite — now you know!'}
                </Text>
                {result === 'right' ? (
                  <Text style={styles.resultPoints}>+5 Spark Points</Text>
                ) : null}
              </View>
            </View>
            <Text style={styles.resultWhy}>{food.why}</Text>
          </Card>
        )}

        <Button
          label={isLast ? 'Finish' : 'Next Food'}
          onPress={next}
          disabled={!result}
          style={{ marginTop: spacing.xl }}
        />

        <Text style={styles.footer}>📖 Food Book: {24 + found} found</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xl },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: fonts.displayBold, fontSize: 20, color: colors.ink },
  sub: { fontFamily: fonts.body, fontSize: 12.5, color: colors.inkMuted, marginTop: 2 },
  h2: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.ink, marginTop: spacing.lg },

  foodCard: { alignItems: 'center', paddingVertical: spacing.xl, marginTop: spacing.md },
  foodEmoji: { fontSize: 78 },
  foodName: { fontFamily: fonts.displayBold, fontSize: 24, color: colors.ink, marginTop: spacing.sm },

  baskets: { flexDirection: 'row', gap: 12, marginTop: spacing.lg },
  basket: {
    flex: 1, backgroundColor: colors.white, borderRadius: radius.md,
    paddingVertical: spacing.md, alignItems: 'center',
    borderWidth: 2, borderColor: colors.hairline, borderStyle: 'dashed',
  },
  basketRight: { borderColor: colors.mint, backgroundColor: colors.mintSoft, borderStyle: 'solid' },
  basketEmoji: { fontSize: 32 },
  basketTitle: { fontFamily: fonts.displayBold, fontSize: 16, color: colors.ink, marginTop: 6 },
  basketHint: { fontFamily: fonts.body, fontSize: 11.5, color: colors.inkMuted, marginTop: 3, textAlign: 'center' },

  result: { marginTop: spacing.lg },
  resultRight: { backgroundColor: colors.mintSoft },
  resultWrong: { backgroundColor: colors.lavender },
  resultHead: { flexDirection: 'row', alignItems: 'center' },
  resultTitle: { fontFamily: fonts.displayBold, fontSize: 17, color: colors.ink },
  resultPoints: { fontFamily: fonts.bodyBold, fontSize: 13, color: '#17855F', marginTop: 3 },
  resultWhy: { fontFamily: fonts.body, fontSize: 14.5, color: colors.ink, lineHeight: 21, marginTop: spacing.sm },

  footer: { fontFamily: fonts.bodyBold, fontSize: 12.5, color: colors.inkMuted, textAlign: 'center', marginTop: spacing.lg },
});
