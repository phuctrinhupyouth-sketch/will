import React, { useCallback } from 'react';
import { Platform, StatusBar, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Baloo2_500Medium,
  Baloo2_600SemiBold,
  Baloo2_700Bold,
  Baloo2_800ExtraBold,
} from '@expo-google-fonts/baloo-2';
import {
  BeVietnamPro_300Light,
  BeVietnamPro_400Regular,
  BeVietnamPro_500Medium,
  BeVietnamPro_600SemiBold,
  BeVietnamPro_700Bold,
} from '@expo-google-fonts/be-vietnam-pro';
import { AppProvider, useApp } from './src/context/AppContext';
import RootNavigator from './src/navigation/RootNavigator';
import type { RootStackParamList } from './src/navigation/types';
import { colors } from './src/theme/colors';

SplashScreen.preventAutoHideAsync().catch(() => {});

if (Platform.OS === 'android') {
  StatusBar.setTranslucent(true);
  StatusBar.setBackgroundColor('transparent');
}

function AppShell() {
  const { hydrated, onboarded, obStep, profile } = useApp();

  const onLayoutRootView = useCallback(async () => {
    if (hydrated) {
      await SplashScreen.hideAsync();
    }
  }, [hydrated]);

  if (!hydrated) {
    // Keep the native splash screen up until persisted state has loaded,
    // so we don't flash Welcome before redirecting an onboarded user in.
    return null;
  }

  const initialRouteName: keyof RootStackParamList = onboarded
    ? 'Main'
    : profile.name.trim() || obStep > 0
      ? 'Onboarding'
      : 'Welcome';

  return (
    <View style={{ flex: 1, backgroundColor: colors.warmBg }} onLayout={onLayoutRootView}>
      <NavigationContainer>
        <RootNavigator initialRouteName={initialRouteName} />
      </NavigationContainer>
    </View>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Baloo2_500Medium,
    Baloo2_600SemiBold,
    Baloo2_700Bold,
    Baloo2_800ExtraBold,
    BeVietnamPro_300Light,
    BeVietnamPro_400Regular,
    BeVietnamPro_500Medium,
    BeVietnamPro_600SemiBold,
    BeVietnamPro_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </SafeAreaProvider>
  );
}
