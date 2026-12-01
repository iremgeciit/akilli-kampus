export default function KampusHarita({ konum }) {
  const { latitude, longitude } = konum;

  const url =
    `https://maps.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;

  return (
    <iframe
      title="Bildirim Konumu"
      src={url}
      loading="lazy"
      style={{
        width: '100%',
        height: 250,
        border: 0,
        borderRadius: 12
      }}
    />
  );
}