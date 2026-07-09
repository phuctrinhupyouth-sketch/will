import { useCallback } from 'react';
import { StatusBar } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

/**
 * Sets the native status bar (clock/battery icons) to light or dark content
 * while this screen is focused, reverting is handled by whichever screen
 * gains focus next. Needed because screens have colored gradient headers
 * (want light icons) or light/cream headers (want dark icons), and screens
 * stay mounted across tab switches so a one-time StatusBar component isn't
 * enough on its own.
 */
export function useStatusBarStyle(style: 'light-content' | 'dark-content') {
  useFocusEffect(
    useCallback(() => {
      StatusBar.setBarStyle(style, true);
    }, [style]),
  );
}
