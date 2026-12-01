import { useState, useCallback } from 'react';

import {
  View, Text, TextInput, Image, FlatList,
  Pressable, ScrollView, StyleSheet
} from 'react-native';

import { useRouter, useFocusEffect } from 'expo-router';
import { bildirimleriGetir } from '../utils/storage';

const KATEGORILER = [
  'Tümü', 'Altyapı', 'Elektrik',
  'İnternet', 'Temizlik', 'Donanım', 'Diğer'
];

export default function Bildirimler() {
  const router = useRouter();

  const [bildirimler, setBildirimler] = useState([]);
  const [filtre, setFiltre] = useState('Tümü');
  const [arama, setArama] = useState('');

  useFocusEffect(
    useCallback(() => {
      bildirimleriGetir()
        .then(setBildirimler)
        .catch(console.error);
    }, [])
  );

  const filtreliListe = bildirimler.filter(item => {
    const metin = `${item.baslik} ${item.aciklama}`
      .toLocaleLowerCase('tr-TR');

    return (
      (filtre === 'Tümü' || item.kategori === filtre) &&
      metin.includes(arama.toLocaleLowerCase('tr-TR'))
    );
  });

  return (
    <View style={styles.container}>

      <TextInput
        style={styles.input}
        placeholder="Bildirim ara..."
        value={arama}
        onChangeText={setArama}
      />

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {KATEGORILER.map(item => (
            <Pressable
              key={item}
              onPress={() => setFiltre(item)}
              style={[
                styles.filtre,
                filtre === item && { backgroundColor: '#145C50' }
              ]}
            >
              <Text style={{
                color: filtre === item ? 'white' : '#334155'
              }}>
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <Text>{filtreliListe.length} bildirim bulundu.</Text>

      <FlatList
        data={filtreliListe}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 40 }}>
            Henüz bildirim bulunmuyor.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.kart}
            onPress={() => router.push({
              pathname: '/bildirim/[id]',
              params: { id: item.id }
            })}
          >
            <Image
              source={{ uri: item.fotograf }}
              style={styles.fotograf}
            />

            <View style={styles.icerik}>
              <Text style={styles.baslik}>{item.baslik}</Text>

              <Text style={{ color: '#145C50', fontWeight: 'bold' }}>
                {item.kategori}
              </Text>

              <Text numberOfLines={2}>{item.aciklama}</Text>

              <Text>
                {new Date(item.tarih).toLocaleString('tr-TR')}
              </Text>

              <Text style={{
                fontWeight: 'bold',
                color: item.durum === 'Çözüldü'
                  ? '#16A34A'
                  : item.durum === 'İşlemde'
                    ? '#2563EB'
                    : '#D97706'
              }}>
                ● {item.durum}
              </Text>
            </View>
          </Pressable>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center'
  },
  input: {
    padding: 14,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1'
  },
  filtre: {
    backgroundColor: '#E2E8F0',
    padding: 12,
    marginRight: 8,
    borderRadius: 20
  },
  kart: {
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 15
  },
  fotograf: {
    width: '100%',
    height: 200
  },
  icerik: {
    padding: 15,
    gap: 8
  },
  baslik: {
    fontSize: 20,
    fontWeight: 'bold'
  }
});