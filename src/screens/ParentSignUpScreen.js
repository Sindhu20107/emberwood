import React, { useState, useContext } from 'react';
import {
  View, Text, TextInput, ScrollView, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Tag } from '../components/ui';
import { AppState } from '../state';
import { colors, fonts, radius, spacing } from '../theme';

/** P3 — Parent sign up. Parent-first: no child information is collected here. */
export default function ParentSignUpScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { setParentName } = useContext(AppState);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isGuardian, setIsGuardian] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');

  const submit = () => {
    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in every field.');
      return;
    }
    if (!email.includes('@')) {
      setError('That email address does not look right.');
      return;
    }
    if (!isGuardian || !agreed) {
      setError('Please confirm both boxes below to continue.');
      return;
    }
    setError('');
    setParentName(name.trim());
    navigation.navigate('ChildProfile');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]} keyboardShouldPersistTaps="handled">
        <Tag label="🔒 GROWN-UP AREA" />

        <Text style={styles.h1}>Create your parent account</Text>
        <Text style={styles.sub}>
          Only a parent or guardian can create an account. Your child gets their
          own profile next.
        </Text>

        <Field label="Your name" value={name} onChange={(t) => { setName(t); setError(''); }} placeholder="Priya Sharma" autoCapitalize="words" />
        <Field label="Email" value={email} onChange={(t) => { setEmail(t); setError(''); }} placeholder="priya@example.com" keyboardType="email-address" autoCapitalize="none" />
        <Field label="Password" value={password} onChange={(t) => { setPassword(t); setError(''); }} placeholder="••••••••" secureTextEntry />

        <Check checked={isGuardian} onPress={() => { setIsGuardian(v => !v); setError(''); }}
          label="I am this child's parent or legal guardian." />
        <Check checked={agreed} onPress={() => { setAgreed(v => !v); setError(''); }}
          label="I agree to the Terms and Privacy Policy." />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button label="Create Account" variant="parent" onPress={submit} style={{ marginTop: spacing.lg }} />
        <Text style={styles.footnote}>Already have an account?  Log in</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, value, onChange, ...rest }) {
  return (
    <View style={{ marginTop: spacing.md }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholderTextColor="#A9A4BA"
        autoCorrect={false}
        {...rest}
      />
    </View>
  );
}

function Check({ checked, onPress, label }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={onPress}
      style={styles.checkRow}
    >
      <View style={[styles.box, checked && styles.boxOn]}>
        {checked ? <Text style={styles.tick}>✓</Text> : null}
      </View>
      <Text style={styles.checkLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: colors.slate },
  content: { padding: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xl },
  h1: { fontFamily: fonts.parentBold, fontSize: 24, color: colors.ink, marginTop: spacing.md },
  sub: { fontFamily: fonts.parent, fontSize: 14, color: colors.inkMuted, marginTop: 8, lineHeight: 20 },
  label: { fontFamily: fonts.parent, fontSize: 12.5, color: colors.inkMuted, marginBottom: 6 },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.hairline,
    borderRadius: radius.sm,
    paddingVertical: 13,
    paddingHorizontal: 14,
    fontFamily: fonts.parent,
    fontSize: 15,
    color: colors.ink,
  },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: spacing.md },
  box: {
    width: 20, height: 20, borderRadius: 5, borderWidth: 1.5,
    borderColor: colors.hairline, backgroundColor: colors.white,
    alignItems: 'center', justifyContent: 'center', marginRight: 10,
  },
  boxOn: { backgroundColor: colors.teal, borderColor: colors.teal },
  tick: { color: colors.white, fontSize: 13, fontWeight: '700' },
  checkLabel: { flex: 1, fontFamily: fonts.parent, fontSize: 13.5, color: colors.ink, lineHeight: 19 },
  error: { fontFamily: fonts.parentBold, fontSize: 13, color: '#C2410C', marginTop: spacing.md },
  footnote: { fontFamily: fonts.parent, fontSize: 13, color: colors.inkMuted, textAlign: 'center', marginTop: spacing.md },
});
