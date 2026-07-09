import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { MainTabParamList } from './types';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import { HomeIcon, BellIcon, MapPinIcon, HeartHandsIcon } from '../components/TabIcons';
import HomeScreen from '../screens/HomeScreen';
import DeadlinesScreen from '../screens/DeadlinesScreen';
import NetworkMapScreen from '../screens/NetworkMapScreen';
import MentorScreen from '../screens/MentorScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabs() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.orange,
        tabBarInactiveTintColor: colors.textMuted2,
        tabBarStyle: {
          backgroundColor: 'rgba(253,245,236,.96)',
          borderTopColor: 'rgba(42,32,22,.07)',
          height: 56 + insets.bottom,
          paddingTop: 8,
          paddingBottom: insets.bottom,
        },
        tabBarLabelStyle: { fontFamily: fonts.body600, fontSize: 10 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Khám phá', tabBarIcon: ({ color }) => <HomeIcon color={color} /> }}
      />
      <Tab.Screen
        name="Deadlines"
        component={DeadlinesScreen}
        options={{ title: 'Nhắc hạn', tabBarIcon: ({ color }) => <BellIcon color={color} /> }}
      />
      <Tab.Screen
        name="Map"
        component={NetworkMapScreen}
        options={{ title: 'Bản đồ', tabBarIcon: ({ color }) => <MapPinIcon color={color} /> }}
      />
      <Tab.Screen
        name="Mentor"
        component={MentorScreen}
        options={{ title: 'Cố vấn', tabBarIcon: ({ color }) => <HeartHandsIcon color={color} /> }}
      />
    </Tab.Navigator>
  );
}
