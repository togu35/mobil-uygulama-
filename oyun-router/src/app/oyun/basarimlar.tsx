import { FlatList, View, Text } from 'react-native';
import basarimlar from '@/veri/basarimlar';
import styles from '@/stiller';

export default function Basarimlar() {
  return (
    <FlatList
      style={styles.liste}
      data={basarimlar}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <View style={[styles.kart, !item.kazanildi && styles.kilitliKart]}>
          <Text style={styles.kartAd}>{item.kazanildi ? '🏆 ' : '🔒 '}{item.ad}</Text>
          <Text style={styles.kartAlt}>{item.aciklama}</Text>
        </View>
      )}
    />
  );
}
