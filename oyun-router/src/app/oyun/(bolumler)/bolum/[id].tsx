// Dinamik ekran: tek dosya bütün bölümlerin detayını gösterir
import { View, Text, Pressable } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import bolumler from '@/veri/bolumler';
import styles from '@/stiller';

export default function BolumDetay() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // Adresten gelen id metindir, verideki id sayıdır; bu yüzden Number(id)
  const bolum = bolumler.find((b) => b.id === Number(id));

  if (!bolum) {
    return <Text style={styles.detayBilgi}>Bölüm bulunamadı.</Text>;
  }

  return (
    <View style={styles.detay}>
      <Stack.Screen options={{ title: bolum.ad }} />
      <Text style={styles.detayAd}>{bolum.ad}</Text>
      <Text style={styles.detayBilgi}>Bölge: {bolum.bolge}</Text>
      <Text style={styles.detayBilgi}>Zorluk: {'⭐'.repeat(bolum.zorluk)}</Text>
      <Text style={styles.detayBilgi}>Düşman sayısı: {bolum.dusman}</Text>
      <Text style={styles.aciklama}>{bolum.aciklama}</Text>
      <Pressable style={styles.buton} onPress={() => router.back()}>
        <Text style={styles.butonYazi}>Bölümlere Dön</Text>
      </Pressable>
    </View>
  );
}
