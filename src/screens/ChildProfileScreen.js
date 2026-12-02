import React, { useState, useContext } from 'react';
import {
  View, Text, TextInput, ScrollView, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Tag } from '../components/ui';
import { AppState } from '../state';
import { colors, fonts, radius, spacing, AGE_BANDS } from '../theme';

/**
 * P5 — Create child profile.
 * Collects a nickname, an AGE BAND (never an exact age or birthdate) and a
 * 4-digit parent PIN. No photos, last names, location or real glucose data.
 */
export default function ChildProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { setNickname, setAgeBand, setParentPin } = useContext(AppState);
  const [name, setName] = useState('Maya');
  const [band, setBand] = useState(null);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (!name.trim()) { setError('Add a nickname to continue.'); return; }
    if (!band) { setError('Choose an age group.'); return; }
    if (pin.length !== 4) { setError('The PIN needs to be 4 digits.'); return; }
    setError('');
    setNickname(name.trim());
    setAgeBand(band);
    setParentPin(pin);
    navigation.navigate('Avatar');
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]} keyboardShouldPersistTaps="handled">
        <Tag label="🔒 GROWN-UP AREA" />
        <Text style={styles.h1}>Add your child</Text>

        <Text style={styles.label}>Your child’s first name or nickname</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={(t) => { setName(t); setError(''); }}
          placeholder="Maya"
          placeholderTextColor="#A9A4BA"
          maxLength={16}
        />

        <Text style={[styles.label, { marginTop: spacing.md }]}>Age</Text>
        <View style={styles.bandRow}>
          {AGE_BANDS.map((b) => {
            const on = band === b;
            return (
              <Pressable
                key={b}
                accessibilityRole="radio"
                accessibilityState={{ selected: on }}
                onPress={() => { setBand(b); setError(''); }}
                style={[styles.band, on && styles.bandOn]}
              >
                <Text style={[styles.bandText, on && styles.bandTextOn]}>{b}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { marginTop: spacing.md }]}>Create a 4-digit Parent PIN</Text>
        <TextInput
          style={[styles.input, styles.pin]}
          value={pin}
          onChangeText={(t) => { setPin(t.replace(/[^0-9]/g, '').slice(0, 4)); setError(''); }}
          placeholder="• • • •"
          placeholderTextColor="#A9A4BA"
          keyboardType="number-pad"
          secureTextEntry
          maxLength={4}
        />
        <Text style={styles.hint}>
          The PIN keeps the grown-up area locked so your child stays on their
          side of the app.
        </Text>

        <View style={styles.note}>
          <Text style={styles.noteTitle}>We keep it simple</Text>
          <Text style={styles.noteBody}>
            We only ask for a first name and age. No photos, last names,
            location, or real glucose data.
          </Text>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button label="Continue" variant="parent" onPress={submit} style={{ marginTop: spacing.lg }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: colors.slate },
  content: { padding: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xl },
  h1: { fontFamily: fonts.parentBold, fontSize: 24, color: colors.ink, marginTop: spacing.md, marginBottom: spacing.md },
  label: { fontFamily: fonts.parent, fontSize: 12.5, color: colors.inkMuted, marginBottom: 6 },
  input: {
    backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.hairline,
    borderRadius: radius.sm, paddingVertical: 13, paddingHorizontal: 14,
    fontFamily: fonts.parent, fontSize: 15, color: colors.ink,
  },
  pin: { letterSpacing: 6 },
  hint: { fontFamily: fonts.parent, fontSize: 12, color: colors.inkMuted, marginTop: 8, lineHeight: 17 },
  bandRow: { flexDirection: 'row', gap: spacing.sm },
  band: {
    flex: 1, paddingVertical: 14, borderRadius: radius.sm, borderWidth: 1.5,
    borderColor: colors.hairline, backgroundColor: colors.white, alignItems: 'center',
  },
  bandOn: { backgroundColor: colors.teal, borderColor: colors.teal },
  bandText: { fontFamily: fonts.parentBold, fontSize: 16, color: colors.ink },
  bandTextOn: { color: colors.white },
  note: {
    backgroundColor: colors.tealSoft, borderRadius: radius.sm,
    padding: spacing.md, marginTop: spacing.lg,
  },
  noteTitle: { fontFamily: fonts.parentBold, fontSize: 14, color: colors.teal },
  noteBody: { fontFamily: fonts.parent, fontSize: 13, color: colors.ink, marginTop: 6, lineHeight: 19 },
  error: { fontFamily: fonts.parentBold, fontSize: 13, color: '#C2410C', marginTop: spacing.md },
});
