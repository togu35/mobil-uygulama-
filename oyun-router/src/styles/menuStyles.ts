import { StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

const menuStyles = StyleSheet.create({
  mainMenu: { flex: 1, backgroundColor: Colors.navy, justifyContent: 'center', padding: 32 },
  gameTitle: { color: Colors.gold, fontSize: 36, fontWeight: 'bold', textAlign: 'center', marginBottom: 40 },
  screen: { flex: 1, backgroundColor: Colors.navyLight, justifyContent: 'center', padding: 32 },
  text: { color: Colors.white, fontSize: 18, textAlign: 'center', marginBottom: 24 },
  button: { backgroundColor: Colors.gold, padding: 16, borderRadius: 12, marginBottom: 12 },
  buttonText: { color: Colors.navy, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});

export default menuStyles;
