import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import WelcomeScreen from '../screens/WelcomeScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import MainTabs from './MainTabs';
import OpportunityDetailScreen from '../screens/OpportunityDetailScreen';
import AIChatScreen from '../screens/AIChatScreen';
import PersonProfileScreen from '../screens/PersonProfileScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator({
  initialRouteName = 'Welcome',
}: {
  initialRouteName?: keyof RootStackParamList;
}) {
  return (
    <Stack.Navigator initialRouteName={initialRouteName} screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="OpportunityDetail" component={OpportunityDetailScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="AIChat" component={AIChatScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="PersonProfile" component={PersonProfileScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
}
