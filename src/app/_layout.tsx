import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { SettingsProvider } from '@/context/SettingsContext';
import { DrawerProvider } from '@/context/DrawerContext';
import { DrawerOverlay } from '@/components/navigation/DrawerOverlay';
import { SOSButton } from '@/components/common/SOSButton';
import { NDMA_COLORS } from '@/constants/theme';

const HEADER_OPTIONS = {
  headerStyle: { backgroundColor: NDMA_COLORS.surfaceLowest },
  headerTintColor: NDMA_COLORS.primary,
  headerTitleStyle: { color: NDMA_COLORS.primary, fontWeight: '700' as const },
  headerShadowVisible: false,
  headerBackTitleVisible: false,
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    // SafeAreaProvider must wrap the entire tree so useSafeAreaInsets works everywhere
    <SafeAreaProvider>
      <SettingsProvider>
        <DrawerProvider>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <AnimatedSplashOverlay />

            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: NDMA_COLORS.background },
              }}>
              <Stack.Screen name="(tabs)"          options={{ headerShown: false }} />
              <Stack.Screen name="news/[id]"       options={{ ...HEADER_OPTIONS, headerShown: true, title: 'News' }} />
              <Stack.Screen name="resources/index" options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Resources' }} />
              <Stack.Screen name="resources/[id]"  options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Resource Detail' }} />
              <Stack.Screen name="about"           options={{ ...HEADER_OPTIONS, headerShown: true, title: 'About NDMA' }} />
              <Stack.Screen name="dos-donts"       options={{ ...HEADER_OPTIONS, headerShown: true, title: "Do's & Don'ts" }} />
              <Stack.Screen name="disasters"       options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Disaster Management' }} />
              <Stack.Screen name="activities"      options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Our Activities' }} />
              <Stack.Screen name="videos"          options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Videos' }} />
              <Stack.Screen name="contact"         options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Contact Us' }} />
              <Stack.Screen name="settings"        options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Settings' }} />
              <Stack.Screen name="search"          options={{ ...HEADER_OPTIONS, headerShown: true, title: 'Search' }} />
              {/* Generic Drupal page viewer — every site nav link renders here */}
              <Stack.Screen name="page"            options={{ ...HEADER_OPTIONS, headerShown: true, title: 'NDMA' }} />
            </Stack>

            <DrawerOverlay />
            <SOSButton />
          </ThemeProvider>
        </DrawerProvider>
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
