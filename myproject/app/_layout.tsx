import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { DataProvider } from '@/contexts/DataContext';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <DataProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen 
            name="screens/SemesterListScreen" 
            options={{ 
              title: 'Semesters',
              headerStyle: { 
                backgroundColor: colorScheme === 'dark' ? '#000' : '#fff'
              },
              headerTintColor: colorScheme === 'dark' ? '#fff' : '#000'
            }} 
          />
          <Stack.Screen 
            name="screens/SubjectListScreen" 
            options={{ 
              title: 'Subjects',
              headerStyle: { 
                backgroundColor: colorScheme === 'dark' ? '#000' : '#fff'
              },
              headerTintColor: colorScheme === 'dark' ? '#fff' : '#000'
            }} 
          />
          <Stack.Screen 
            name="screens/TaskListScreen" 
            options={{ 
              title: 'Tasks',
              headerStyle: { 
                backgroundColor: colorScheme === 'dark' ? '#000' : '#fff'
              },
              headerTintColor: colorScheme === 'dark' ? '#fff' : '#000'
            }} 
          />
          <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
        </Stack>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      </ThemeProvider>
    </DataProvider>
  );
}
