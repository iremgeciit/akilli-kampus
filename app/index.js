import { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';

import Buton from '../components/Buton';
import { bildirimleriGetir } from '../utils/storage';

export default function AnaSayfa() {
  const router = useRouter();
  const [bildirimler, setBildirimler] = useState([]);

  useFocusEffect(
    useCallback(() => {
      bildirimleriGetir()
        .then(setBildirimler)
        .catch(console.error);
    }, [])
  );

  const istatistikler = [
    {
      baslik: 'Toplam Bildirim',
      sayi: bildirimler.length
    },
    ...['Beklemede', 'İşlemde', 'Çözüldü'].map(durum => ({
      baslik: durum,
      sayi: bildirimler.filter(b => b.durum === durum).length
    }))
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <View style={styles.banner}>
        <Text style={{ fontSize: 45 }}>🎓</Text>
        <Text style={styles.baslik}>Akıllı Kampüs</Text>
        <Text style={styles.altBaslik}>
          Daha iyi bir kampüs için sorunları bildir.
        </Text>
      </View>

      <View style={styles.istatistikler}>
        {istatistikler.map(item => (
          <View key={item.baslik} style={styles.kart}>
            <Text style={styles.sayi}>{item.sayi}</Text>
            <Text>{item.baslik}</Text>
          </View>
        ))}
      </View>

      <Buton
        baslik="📷 Yeni Bildirim Oluştur"
        onPress={() => router.push('/yeni-bildirim')}
      />

      <Buton
        baslik="📋 Bildirimlerim"
        renk="#334155"
        onPress={() => router.push('/bildirimler')}
      />

      <View style={styles.bilgi}>
        <Text style={styles.bilgiBaslik}>Nasıl kullanılır?</Text>
        <Text>1. Kampüsteki sorunu fotoğrafla.</Text>
        <Text>2. Sorunun açıklamasını yaz.</Text>
        <Text>3. Konum bilgisini al.</Text>
        <Text>4. Bildirimini kaydet.</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 15,
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center'
  },
  banner: {
    backgroundColor: '#145C50',
    padding: 25,
    borderRadius: 18
  },
  baslik: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white'
  },
  altBaslik: {
    color: '#DDEFEA',
    marginTop: 10,
    fontSize: 16
  },
  istatistikler: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12
  },
  kart: {
    flexGrow: 1,
    flexBasis: '45%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center'
  },
  sayi: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#145C50'
  },
  bilgi: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    gap: 10
  },
  bilgiBaslik: {
    fontSize: 18,
    fontWeight: 'bold'
  }
});