import { useState, useEffect } from 'react';

import {
  View, Text, Image, ScrollView, StyleSheet,
  Alert, Linking, Platform, Share, ActivityIndicator
} from 'react-native';

import { useRouter, useLocalSearchParams } from 'expo-router';

import Buton from '../../components/Buton';
import KampusHarita from '../../components/KampusHarita';

import {
  bildirimGetir,
  bildirimSil,
  durumGuncelle
} from '../../utils/storage';

export default function BildirimDetay() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [bildirim, setBildirim] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);

  useEffect(() => {
    bildirimGetir(id)
      .then(setBildirim)
      .catch(console.error)
      .finally(() => setYukleniyor(false));
  }, [id]);

  function uyari(mesaj) {
    if (Platform.OS === 'web') {
      window.alert(mesaj);
    } else {
      Alert.alert(mesaj);
    }
  }

  async function durumDegistir(durum) {
    try {
      const sonuc = await durumGuncelle(id, durum);
      setBildirim(sonuc);
    } catch (hata) {
      uyari(hata.message);
    }
  }

  async function silmeIslemi() {
    try {
      await bildirimSil(id);
      router.replace('/bildirimler');
    } catch (hata) {
      uyari(hata.message);
    }
  }

  function sil() {
    if (Platform.OS === 'web') {
      if (window.confirm('Bildirim silinsin mi?')) {
        silmeIslemi();
      }
    } else {
      Alert.alert(
        'Bildirimi Sil',
        'Emin misiniz?',
        [
          { text: 'Vazgeç', style: 'cancel' },
          {
            text: 'Sil',
            style: 'destructive',
            onPress: silmeIslemi
          }
        ]
      );
    }
  }

  function haritaLinki() {
    const { latitude, longitude } = bildirim.konum;

    return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
  }

  async function paylas() {
    const mesaj =
      `AKILLI KAMPÜS BİLDİRİMİ\n\n` +
      `Başlık: ${bildirim.baslik}\n` +
      `Kategori: ${bildirim.kategori}\n` +
      `Açıklama: ${bildirim.aciklama}\n` +
      `Durum: ${bildirim.durum}\n` +
      `Konum: ${haritaLinki()}`;

    try {
      if (Platform.OS === 'web') {
        if (navigator.share) {
          await navigator.share({
            title: bildirim.baslik,
            text: mesaj
          });
        } else {
          await navigator.clipboard.writeText(mesaj);
          uyari('Bildirim panoya kopyalandı.');
        }
      } else {
        await Share.share({ message: mesaj });
      }
    } catch (hata) {
      if (hata.name !== 'AbortError') {
        uyari(hata.message);
      }
    }
  }

  if (yukleniyor) {
    return <ActivityIndicator size="large" color="#145C50" />;
  }

  if (!bildirim) {
    return <Text>Bildirim bulunamadı.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Image
        source={{ uri: bildirim.fotograf }}
        style={styles.fotograf}
      />

      <View style={styles.kart}>
        <Text style={styles.baslik}>{bildirim.baslik}</Text>
        <Text>Kategori: {bildirim.kategori}</Text>
        <Text>{bildirim.aciklama}</Text>
        <Text>
          Tarih: {new Date(bildirim.tarih).toLocaleString('tr-TR')}
        </Text>
        <Text style={{ fontWeight: 'bold' }}>
          Durum: {bildirim.durum}
        </Text>
      </View>

      <View style={styles.kart}>
        <Text style={styles.altBaslik}>📍 Konum bilgisi</Text>
        <Text>{bildirim.adres}</Text>
        <Text>Enlem: {bildirim.konum.latitude.toFixed(6)}</Text>
        <Text>Boylam: {bildirim.konum.longitude.toFixed(6)}</Text>
      </View>

      <KampusHarita
        konum={bildirim.konum}
        baslik={bildirim.baslik}
      />

      <Buton
        baslik="Google Maps'te Aç"
        onPress={() => Linking.openURL(haritaLinki()).catch(
          hata => uyari(hata.message)
        )}
      />

      <View style={styles.kart}>
        <Text style={styles.altBaslik}>Durumu Güncelle</Text>

        <Buton
          baslik="Beklemede"
          renk="#D97706"
          onPress={() => durumDegistir('Beklemede')}
        />

        <Buton
          baslik="İşlemde"
          renk="#2563EB"
          onPress={() => durumDegistir('İşlemde')}
        />

        <Buton
          baslik="Çözüldü"
          renk="#16A34A"
          onPress={() => durumDegistir('Çözüldü')}
        />
      </View>

      <Buton
        baslik="📤 Bildirimi Paylaş"
        renk="#475569"
        onPress={paylas}
      />

      <Buton
        baslik="Bildirimi Sil"
        renk="#DC2626"
        onPress={sil}
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 12,
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center'
  },
  fotograf: {
    width: '100%',
    height: 250,
    borderRadius: 12
  },
  kart: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    gap: 10
  },
  baslik: {
    fontSize: 25,
    fontWeight: 'bold'
  },
  altBaslik: {
    fontSize: 18,
    fontWeight: 'bold'
  }
});