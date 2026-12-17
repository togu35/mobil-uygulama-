// Dış katman: Stack
import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.navy },
        headerTintColor: Colors.gold,
      }}
    >
      {/* Sekmeler kendi başlığını gösterir; gizlemezsek iki başlık üst üste çıkar */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="play" options={{ title: 'Oyna' }} />
      <Stack.Screen name="oyun" options={{ headerShown: false }} />
    </Stack>
  );
}
