import { FlatList, Pressable, Text } from 'react-native';
import { router } from 'expo-router';
import bolumler from '@/veri/bolumler';
import styles from '@/stiller';

export default function BolumListesi() {
  return (
    <FlatList
      style={styles.liste}
      data={bolumler}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Pressable
          disabled={item.kilitli}
          onPress={() => router.push(`/oyun/bolum/${item.id}`)}
          style={[styles.kart, item.kilitli && styles.kilitliKart]}
        >
          <Text style={styles.kartAd}>{item.kilitli ? '🔒 ' : ''}{item.ad}</Text>
          <Text style={styles.kartAlt}>{item.bolge} · {'⭐'.repeat(item.zorluk)}</Text>
        </Pressable>
      )}
    />
  );
}
