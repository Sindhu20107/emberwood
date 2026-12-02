import React, { createContext, useState, useMemo } from 'react';
import { AVATAR_COLORS } from './theme';

/**
 * Minimal in-memory app state for the demo flow.
 *
 * Deliberately NOT persisted. Nothing here is written to disk, sent anywhere,
 * or retained between launches — including the practice numbers used by the
 * Glow activities, which live only in the component that shows them.
 */
export const AppState = createContext(null);

export function AppStateProvider({ children }) {
  const [parentName, setParentName] = useState('');
  // Set once during child-profile creation and used to gate the grown-up area.
  // Held in memory only — never written to disk or sent anywhere.
  const [parentPin, setParentPin] = useState('');
  const [nickname, setNickname] = useState('Maya');
  const [ageBand, setAgeBand] = useState('7-9');
  const [emberColor, setEmberColor] = useState(AVATAR_COLORS[0].value);
  const [accessory, setAccessory] = useState(null);
  const [sparkPoints, setSparkPoints] = useState(120);
  const [badges, setBadges] = useState([]);
  const [lessonsDone, setLessonsDone] = useState(0);

  const value = useMemo(
    () => ({
      parentName, setParentName,
      parentPin, setParentPin,
      nickname, setNickname,
      ageBand, setAgeBand,
      emberColor, setEmberColor,
      accessory, setAccessory,
      sparkPoints,
      addSparkPoints: (n) => setSparkPoints((v) => v + n),
      badges,
      awardBadge: (b) => setBadges((list) => (list.includes(b) ? list : [...list, b])),
      lessonsDone,
      completeLesson: () => setLessonsDone((v) => v + 1),
    }),
    [parentName, parentPin, nickname, ageBand, emberColor, accessory, sparkPoints, badges, lessonsDone]
  );

  return <AppState.Provider value={value}>{children}</AppState.Provider>;
}
