import { useState } from 'react';

import {
  View, Text, TextInput, Image, ScrollView,
  Pressable, StyleSheet, Alert, Platform
} from 'react-native';

import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Haptics from 'expo-haptics';

import Buton from '../components/Buton';
import { fotografKaydet, bildirimKaydet } from '../utils/storage';

const KATEGORILER = [
  'Altyapı', 'Elektrik', 'İnternet',
  'Temizlik', 'Donanım', 'Diğer'
];

function uyari(baslik, mesaj) {
  if (Platform.OS === 'web') {
    window.alert(baslik + '\n' + mesaj);
  } else {
    Alert.alert(baslik, mesaj);
  }
}

export default function YeniBildirim() {
  const router = useRouter();

  const [baslik, setBaslik] = useState('');
  const [aciklama, setAciklama] = useState('');
  const [kategori, setKategori] = useState('Altyapı');
  const [fotograf, setFotograf] = useState(null);
  const [konum, setKonum] = useState(null);
  const [adres, setAdres] = useState('');
  const [yukleniyor, setYukleniyor] = useState(false);
  const [kaydediliyor, setKaydediliyor] = useState(false);

  async function fotografCek() {
    try {
      if (Platform.OS === 'web') {
        uyari('Bilgi', 'Web testinde Galeri seçeneğini kullan.');
        return;
      }

      const izin =
        await ImagePicker.requestCameraPermissionsAsync();

      if (!izin.granted) {
        uyari('İzin gerekli', 'Kamera izni verilmedi.');
        return;
      }

      const sonuc = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        quality: 0.5
      });

      if (!sonuc.canceled) {
        setFotograf(sonuc.assets[0].uri);
      }
    } catch (hata) {
      uyari('Hata', hata.message);
    }
  }

  async function galeridenSec() {
    try {
      const sonuc = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.5,
        base64: Platform.OS === 'web'
      });

      if (!sonuc.canceled) {
        const asset = sonuc.assets[0];

        if (Platform.OS === 'web' && asset.base64) {
          setFotograf(
            `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`
          );
        } else {
          setFotograf(asset.uri);
        }
      }
    } catch (hata) {
      uyari('Hata', hata.message);
    }
  }

  async function konumAl() {
    setYukleniyor(true);

    try {
      const izin =
        await Location.requestForegroundPermissionsAsync();

      if (!izin.granted) {
        uyari('İzin gerekli', 'Konum izni verilmedi.');
        return;
      }

      const sonuc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced
      });

      const koordinatlar = {
        latitude: sonuc.coords.latitude,
        longitude: sonuc.coords.longitude
      };

      setKonum(koordinatlar);
      setAdres('');

      if (Platform.OS !== 'web') {
        try {
          const adresler =
            await Location.reverseGeocodeAsync(koordinatlar);

          if (adresler.length > 0) {
            const a = adresler[0];

            setAdres(
              [a.street, a.district, a.city, a.region, a.country]
                .filter(Boolean)
                .join(', ')
            );
          }
        } catch {
          setAdres('Adres bilgisi alınamadı.');
        }
      } else {
        setAdres('Web ortamında GPS koordinatları alındı.');
      }
    } catch (hata) {
      uyari('Konum hatası', hata.message);
    } finally {
      setYukleniyor(false);
    }
  }

  async function kaydet() {
    if (kaydediliyor) return;

    if (!baslik.trim() || !aciklama.trim() || !fotograf || !konum) {
      uyari('Eksik bilgi', 'Lütfen bütün alanları doldur.');
      return;
    }

    setKaydediliyor(true);

    try {
      const id = Date.now().toString();
      const kaliciFotograf = await fotografKaydet(fotograf, id);

      await bildirimKaydet({
        id,
        baslik: baslik.trim(),
        aciklama: aciklama.trim(),
        kategori,
        fotograf: kaliciFotograf,
        konum,
        adres,
        tarih: new Date().toISOString(),
        durum: 'Beklemede'
      });

      if (Platform.OS !== 'web') {
        try {
          await Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Success
          );
        } catch {}
      }

      uyari('Başarılı', 'Bildirim kaydedildi.');
      router.replace('/bildirimler');

    } catch (hata) {
      uyari('Kayıt hatası', hata.message);
    } finally {
      setKaydediliyor(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.etiket}>Sorunun fotoğrafı</Text>

      {fotograf ? (
        <Image source={{ uri: fotograf }} style={styles.fotograf} />
      ) : (
        <View style={styles.bos}>
          <Text style={{ fontSize: 45 }}>📷</Text>
          <Text>Henüz fotoğraf eklenmedi.</Text>
        </View>
      )}

      <View style={styles.satir}>
        <View style={{ flex: 1 }}>
          <Buton baslik="Kamera" onPress={fotografCek} />
        </View>

        <View style={{ flex: 1 }}>
          <Buton
            baslik="Galeri"
            renk="#475569"
            onPress={galeridenSec}
          />
        </View>
      </View>

      <Text style={styles.etiket}>Sorun başlığı</Text>

      <TextInput
        style={styles.input}
        placeholder="Örn: Bozuk kaldırım"
        value={baslik}
        onChangeText={setBaslik}
      />

      <Text style={styles.etiket}>Kategori</Text>

      <View style={styles.kategoriler}>
        {KATEGORILER.map(item => (
          <Pressable
            key={item}
            onPress={() => setKategori(item)}
            style={[
              styles.kategori,
              kategori === item && { backgroundColor: '#145C50' }
            ]}
          >
            <Text style={{
              color: kategori === item ? 'white' : '#334155'
            }}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.etiket}>Açıklama</Text>

      <TextInput
        style={[styles.input, { minHeight: 100 }]}
        placeholder="Sorunu açıklayınız..."
        multiline
        value={aciklama}
        onChangeText={setAciklama}
      />

      <Text style={styles.etiket}>Konum bilgisi</Text>

      <Buton
        baslik={yukleniyor ? 'Konum alınıyor...' : '📍 Konumumu Al'}
        onPress={konumAl}
        disabled={yukleniyor || kaydediliyor}
      />

      {konum && (
        <View style={styles.konum}>
          <Text>✓ Konum alındı</Text>
          <Text>Enlem: {konum.latitude.toFixed(6)}</Text>
          <Text>Boylam: {konum.longitude.toFixed(6)}</Text>
          <Text>{adres}</Text>
        </View>
      )}

      <Buton
        baslik={kaydediliyor ? 'Kaydediliyor...' : 'Bildirimi Kaydet'}
        onPress={kaydet}
        disabled={kaydediliyor || yukleniyor}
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
  etiket: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#334155'
  },
  fotograf: {
    width: '100%',
    height: 220,
    borderRadius: 12
  },
  bos: {
    height: 180,
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  satir: {
    flexDirection: 'row',
    gap: 10
  },
  input: {
    padding: 14,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    fontSize: 16
  },
  kategoriler: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  kategori: {
    backgroundColor: '#E2E8F0',
    padding: 12,
    borderRadius: 20
  },
  konum: {
    padding: 15,
    backgroundColor: '#DCEFE7',
    borderRadius: 10,
    gap: 5
  }
});