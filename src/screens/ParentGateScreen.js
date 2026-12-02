import React, { useState, useContext, useRef } from 'react';
import {
  View, Text, TextInput, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Tag } from '../components/ui';
import { AppState } from '../state';
import { colors, fonts, radius, spacing } from '../theme';

/**
 * Parent gate.
 *
 * Stands between the child area and the grown-up area so a child cannot walk
 * straight into the parent dashboard. Checks the 4-digit PIN that was set
 * during child-profile creation.
 *
 * The PIN lives in memory only. Guesses are rate-limited the same way the
 * data plan describes: after several wrong tries the field locks briefly.
 */
const MAX_TRIES = 3;

export default function ParentGateScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { parentPin } = useContext(AppState);

  const [entry, setEntry] = useState('');
  const [error, setError] = useState('');
  const [tries, setTries] = useState(0);
  const [locked, setLocked] = useState(false);
  const timer = useRef(null);
  const inputRef = useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const lockOut = () => {
    setLocked(true);
    setError('Too many tries. Wait a moment, then try again.');
    timer.current = setTimeout(() => {
      setLocked(false);
      setTries(0);
      setEntry('');
      setError('');
    }, 15000);
  };

  const check = (value) => {
    if (value === parentPin) {
      setEntry('');
      setError('');
      setTries(0);
      navigation.navigate('ParentDashboard');
      return;
    }
    const next = tries + 1;
    setTries(next);
    setEntry('');
    if (next >= MAX_TRIES) {
      lockOut();
    } else {
      setError(`That PIN is not right. ${MAX_TRIES - next} ${MAX_TRIES - next === 1 ? 'try' : 'tries'} left.`);
    }
  };

  const onChange = (t) => {
    if (locked) return;
    const digits = t.replace(/[^0-9]/g, '').slice(0, 4);
    setEntry(digits);
    if (error && digits.length < 4) setError('');
    if (digits.length === 4) check(digits);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { paddingTop: insets.top + 24 }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.body}>
        <Tag label="🔒 GROWN-UP AREA" style={{ alignSelf: 'center' }} />

        <Text style={styles.h1}>Ask a grown-up</Text>
        <Text style={styles.sub}>
          This part of the app is for your parent or caregiver. Enter the
          4-digit Parent PIN to continue.
        </Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Enter parent PIN"
          onPress={() => !locked && inputRef.current?.focus()}
          style={styles.dots}
        >
          {[0, 1, 2, 3].map((i) => (
            <View
              key={i}
              style={[styles.dot, entry.length > i && styles.dotFilled, locked && styles.dotLocked]}
            />
          ))}
        </Pressable>

        <TextInput
          ref={inputRef}
          style={styles.hiddenInput}
          value={entry}
          onChangeText={onChange}
          keyboardType="number-pad"
          maxLength={4}
          editable={!locked}
          autoFocus
          caretHidden
          accessibilityLabel="Parent PIN"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Text style={styles.hint}>
          A grown-up chose this PIN when your profile was set up.
        </Text>

        <Button
          label="Back to Ember"
          variant="secondary"
          onPress={() => navigation.goBack()}
          style={{ marginTop: spacing.xl }}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.slate, paddingHorizontal: spacing.lg },
  body: { flex: 1, alignItems: 'center', paddingTop: spacing.xl },

  h1: { fontFamily: fonts.parentBold, fontSize: 24, color: colors.ink, marginTop: spacing.lg },
  sub: {
    fontFamily: fonts.parent, fontSize: 14, color: colors.inkMuted,
    textAlign: 'center', marginTop: spacing.sm, lineHeight: 21, maxWidth: 300,
  },

  dots: { flexDirection: 'row', gap: 16, marginTop: spacing.xl },
  dot: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: colors.teal, backgroundColor: 'transparent',
  },
  dotFilled: { backgroundColor: colors.teal },
  dotLocked: { borderColor: colors.inkMuted, backgroundColor: 'transparent' },

  // Off-screen: the dots above are the visible control.
  hiddenInput: { position: 'absolute', opacity: 0, height: 1, width: 1 },

  error: {
    fontFamily: fonts.parentBold, fontSize: 13.5, color: '#C2410C',
    marginTop: spacing.lg, textAlign: 'center',
  },
  hint: {
    fontFamily: fonts.parent, fontSize: 12.5, color: colors.inkMuted,
    marginTop: spacing.md, textAlign: 'center',
  },
});
