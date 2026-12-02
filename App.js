import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useFonts, Fredoka_600SemiBold, Fredoka_700Bold } from '@expo-google-fonts/fredoka';
import { Nunito_400Regular, Nunito_700Bold } from '@expo-google-fonts/nunito';
import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';

import { AppStateProvider } from './src/state';
import ParentSignUpScreen from './src/screens/ParentSignUpScreen';
import ChildProfileScreen from './src/screens/ChildProfileScreen';
import AvatarScreen from './src/screens/AvatarScreen';
import HomeScreen from './src/screens/HomeScreen';
import LessonMapScreen from './src/screens/LessonMapScreen';
import LessonScreen from './src/screens/LessonScreen';
import GameScreen from './src/screens/GameScreen';
import RewardScreen from './src/screens/RewardScreen';
import ParentGateScreen from './src/screens/ParentGateScreen';
import ParentDashboardScreen from './src/screens/ParentDashboardScreen';
import { colors, fonts } from './src/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  const [loaded] = useFonts({
    Fredoka_600SemiBold,
    Fredoka_700Bold,
    Nunito_400Regular,
    Nunito_700Bold,
    Inter_400Regular,
    Inter_600SemiBold,
  });

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.grape} />
        <Text style={styles.loadingText}>Lighting Ember…</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AppStateProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator
            initialRouteName="ParentSignUp"
            screenOptions={{
              headerStyle: { backgroundColor: colors.cream },
              headerTintColor: colors.ink,
              headerTitleStyle: { fontFamily: fonts.displayBold, fontSize: 17 },
              headerBackTitleStyle: { fontFamily: fonts.body },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: colors.cream },
            }}
          >
            {/* Headerless screens still need a title — it becomes the back-button
                label on whatever screen you navigate to next. */}
            <Stack.Screen name="ParentSignUp" component={ParentSignUpScreen} options={{ headerShown: false, title: 'Sign up' }} />
            <Stack.Screen name="ChildProfile" component={ChildProfileScreen} options={{ headerShown: false, title: 'Child profile' }} />
            <Stack.Screen name="Avatar" component={AvatarScreen} options={{ headerShown: false, title: 'Your Ember' }} />
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false, title: 'Home' }} />
            <Stack.Screen name="LessonMap" component={LessonMapScreen} options={{ title: "Ember's World" }} />
            <Stack.Screen name="Lesson" component={LessonScreen} options={{ title: "Ember's Insulin Key" }} />
            <Stack.Screen name="Game" component={GameScreen} options={{ title: 'Carb Detective' }} />
            <Stack.Screen name="Reward" component={RewardScreen} options={{ title: 'My Rewards' }} />
            <Stack.Screen name="ParentGate" component={ParentGateScreen} options={{ headerShown: false, title: 'Parent PIN' }} />
            <Stack.Screen name="ParentDashboard" component={ParentDashboardScreen} options={{ headerShown: false, title: 'Grown-up area' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </AppStateProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.cream },
  loadingText: { marginTop: 14, fontSize: 15, color: colors.ink },
});
