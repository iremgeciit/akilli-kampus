import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';
import { Platform } from 'react-native';

const ANAHTAR = 'kampus_bildirimleri';

export async function bildirimleriGetir() {
  const veri = await AsyncStorage.getItem(ANAHTAR);
  return veri ? JSON.parse(veri) : [];
}

export async function bildirimKaydet(bildirim) {
  const liste = await bildirimleriGetir();

  await AsyncStorage.setItem(
    ANAHTAR,
    JSON.stringify([bildirim, ...liste])
  );
}

export async function bildirimGetir(id) {
  const liste = await bildirimleriGetir();
  return liste.find(item => item.id === id);
}

export async function bildirimSil(id) {
  const liste = await bildirimleriGetir();
  const kayit = liste.find(item => item.id === id);

  await AsyncStorage.setItem(
    ANAHTAR,
    JSON.stringify(liste.filter(item => item.id !== id))
  );

  if (Platform.OS !== 'web' && kayit?.fotograf) {
    await FileSystem.deleteAsync(kayit.fotograf, {
      idempotent: true
    });
  }
}

export async function fotografKaydet(uri, id) {
  if (Platform.OS === 'web') {
    if (uri.startsWith('data:')) return uri;

    const response = await fetch(uri);
    const blob = await response.blob();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  const klasor = FileSystem.documentDirectory + 'bildirimler/';

  await FileSystem.makeDirectoryAsync(klasor, {
    intermediates: true
  });

  const uzanti =
    uri.split('?')[0].match(/\.[a-zA-Z0-9]+$/)?.[0] || '.jpg';

  const yeniYol = klasor + id + uzanti;

  await FileSystem.copyAsync({
    from: uri,
    to: yeniYol
  });

  return yeniYol;
}

export async function durumGuncelle(id, yeniDurum) {
  const liste = await bildirimleriGetir();

  const yeniListe = liste.map(item =>
    item.id === id
      ? { ...item, durum: yeniDurum }
      : item
  );

  await AsyncStorage.setItem(
    ANAHTAR,
    JSON.stringify(yeniListe)
  );

  return yeniListe.find(item => item.id === id);
}