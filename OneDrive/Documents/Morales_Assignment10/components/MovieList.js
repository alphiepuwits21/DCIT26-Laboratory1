import { ScrollView, StyleSheet, Text, Pressable, View } from 'react-native';
import { MOVIES } from '../data/movies';
import MovieCard from './MovieCard';

export default function MovieList({ title, category, navigation }) {
  const filtered = MOVIES.filter((movie) =>
    movie.categories.includes(category),
  );

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back to movie categories"
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Text style={styles.backArrow}>←</Text>
        <Text style={styles.backText}>ALL COLLECTIONS</Text>
      </Pressable>
      <Text style={styles.eyebrow}>THE FRAME / FABLE EDIT</Text>
      <Text style={styles.heading}>{title}</Text>
      <Text style={styles.count}>
        {filtered.length} {filtered.length === 1 ? 'FILM' : 'FILMS'} TO EXPLORE
      </Text>
      <View style={styles.list}>
        {filtered.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#0c111a',
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 17,
    paddingBottom: 30,
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 27,
  },
  backArrow: {
    color: '#f5b96b',
    fontSize: 18,
    marginRight: 8,
  },
  backText: {
    color: '#a6afbb',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  eyebrow: {
    color: '#f5b96b',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 8,
  },
  heading: {
    color: '#f5f1e9',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 7,
  },
  count: {
    color: '#818c9b',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.4,
    marginBottom: 20,
  },
  list: {
    paddingTop: 4,
  },
});
