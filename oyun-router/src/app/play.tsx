import { View, Text } from 'react-native';
import { router } from 'expo-router';
import MenuButton from '@/components/MenuButton';
import menuStyles from '@/styles/menuStyles';

export default function Play() {
  return (
    <View style={menuStyles.screen}>
      <Text style={menuStyles.text}>Oyun burada başlayacak...</Text>
      <Text style={menuStyles.text}>Bu ekran Stack ile açıldı; alt sekmeler görünmez.</Text>
      {/* Uygulama 2 ve 3'e geçiş */}
      <MenuButton title="Bölümlere Git" onPress={() => router.push('/oyun')} />
      <MenuButton title="Ana Menüye Dön" onPress={() => router.back()} />
    </View>
  );
}
