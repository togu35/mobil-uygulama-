import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import basarimlar from '@/veri/basarimlar';
import styles from '@/stiller';

export default function Profil() {
  const kazanilan = basarimlar.filter((b) => b.kazanildi).length;
  return (
    <View style={styles.detay}>
      <Text style={styles.detayAd}>Gölge Avcısı</Text>
      <Text style={styles.detayBilgi}>Seviye 7</Text>
      <Text style={styles.detayBilgi}>Başarımlar: {kazanilan} / {basarimlar.length}</Text>
      {/* Uygulama 1'deki ana menüye dönüş */}
      <Pressable style={[styles.buton, { marginTop: 16 }]} onPress={() => router.dismissTo('/')}>
        <Text style={styles.butonYazi}>Ana Menüye Dön</Text>
      </Pressable>
    </View>
  );
}
