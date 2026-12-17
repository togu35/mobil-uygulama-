// Bölümler sekmesinin kendi Stack'i: liste -> detay
import { Stack } from 'expo-router';

export default function BolumlerLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Bölümler' }} />
    </Stack>
  );
}
