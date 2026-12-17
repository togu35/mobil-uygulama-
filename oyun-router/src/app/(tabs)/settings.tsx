import { View, Text } from 'react-native';
import menuStyles from '@/styles/menuStyles';

export default function Settings() {
  return (
    <View style={menuStyles.screen}>
      <Text style={menuStyles.text}>Ses: Açık · Zorluk: Orta</Text>
    </View>
  );
}
