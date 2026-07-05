import { DarkTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { colors } from '../constants/theme';
import { LeagueDetailScreen } from '../screens/LeagueDetailScreen';
import { MatchDetailScreen } from '../screens/MatchDetailScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { TeamDetailScreen } from '../screens/TeamDetailScreen';
import { TabNavigator } from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/** Tema navigasi gelap yang selaras dengan theme.ts. */
const navTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    primary: colors.primary,
  },
};

export function RootNavigator(): React.JSX.Element {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '800' },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="MainTabs" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen
          name="MatchDetail"
          component={MatchDetailScreen}
          options={{ title: 'Detail Pertandingan' }}
        />
        <Stack.Screen name="TeamDetail" component={TeamDetailScreen} options={{ title: 'Detail Tim' }} />
        <Stack.Screen
          name="LeagueDetail"
          component={LeagueDetailScreen}
          options={{ title: 'Detail Liga' }}
        />
        <Stack.Screen name="Search" component={SearchScreen} options={{ title: 'Cari' }} />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Pengaturan' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
