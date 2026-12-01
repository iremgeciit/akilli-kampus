import MapView, { Marker } from 'react-native-maps';

export default function KampusHarita({ konum, baslik }) {
  return (
    <MapView
      style={{
        width: '100%',
        height: 250,
        borderRadius: 12
      }}
      initialRegion={{
        latitude: konum.latitude,
        longitude: konum.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005
      }}
    >
      <Marker
        coordinate={konum}
        title={baslik}
      />
    </MapView>
  );
}