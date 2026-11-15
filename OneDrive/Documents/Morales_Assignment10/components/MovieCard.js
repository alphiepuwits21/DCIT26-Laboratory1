import { Image, StyleSheet, Text, View } from 'react-native';

export default function MovieCard({ movie }) {
  return (
    <View style={styles.card}>
      <Image source={movie.image} style={styles.poster} resizeMode="cover" />
      <View style={styles.details}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {movie.title}
          </Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.rating}>★ {movie.rating}</Text>
          </View>
        </View>
        <Text style={styles.year}>{movie.year} · FEATURE FILM</Text>
        <Text style={styles.description} numberOfLines={3}>
          {movie.desc}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    minHeight: 126,
    padding: 12,
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#283343',
    backgroundColor: '#141d29',
  },
  poster: {
    width: 72,
    height: 102,
    borderRadius: 10,
    backgroundColor: '#263243',
  },
  details: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  title: {
    flex: 1,
    color: '#f5f1e9',
    fontSize: 15,
    fontWeight: '700',
    marginRight: 6,
  },
  ratingBadge: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#302b25',
  },
  rating: {
    color: '#f5bd72',
    fontSize: 10,
    fontWeight: '700',
  },
  year: {
    color: '#f5b96b',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  description: {
    color: '#a3adba',
    fontSize: 12,
    lineHeight: 17,
  },
});
