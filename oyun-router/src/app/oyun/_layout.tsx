// Uygulama 3: Bölümler, Başarımlar ve Profil sekmeleri
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function OyunLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#2f6fed' }}>
      <Tabs.Screen
        name="(bolumler)"
        options={{
          title: 'Bölümler',
          headerShown: false, // başlığı ve geri okunu içteki Stack gösterir
          tabBarIcon: ({ color, size }) => <Ionicons name="map" size={size} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="basarimlar"
        options={{
          title: 'Başarımlar',
          tabBarIcon: ({ color, size }) => <Ionicons name="trophy" size={size} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color as string} />,
        }}
      />
    </Tabs>
  );
}
