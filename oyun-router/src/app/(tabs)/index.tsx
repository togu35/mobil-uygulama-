import { View, Text } from 'react-native';
import { router } from 'expo-router';
import MenuButton from '@/components/MenuButton';
import menuStyles from '@/styles/menuStyles';

export default function MainMenu() {
  return (
    <View style={menuStyles.mainMenu}>
      <Text style={menuStyles.gameTitle}>GÖLGE DİYARI</Text>
      <MenuButton title="Oyna" onPress={() => router.push('/play')} />
      <MenuButton title="Ayarlar" onPress={() => router.navigate('/settings')} />
      <MenuButton title="Hakkında" onPress={() => router.navigate('/about')} />
    </View>
  );
}
