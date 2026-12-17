import { Pressable, Text } from 'react-native';
import menuStyles from '@/styles/menuStyles';

type MenuButtonProps = {
  title: string;
  onPress: () => void;
};

export default function MenuButton({ title, onPress }: MenuButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [menuStyles.button, pressed && { opacity: 0.7 }]}
    >
      <Text style={menuStyles.buttonText}>{title}</Text>
    </Pressable>
  );
}
