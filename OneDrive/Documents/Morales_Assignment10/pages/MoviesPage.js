import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CategoryCard from '../components/CategoryCard';
import { MOVIE_CATEGORIES } from '../data/categories';

export default function MoviesPage({ navigation }) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.eyebrow}>A WORLD OF STORIES</Text>
      <Text style={styles.heading}>Find your mood.</Text>
      <Text style={styles.description}>
        Four ways into your next great movie night.
      </Text>
      <View style={styles.categories}>
        {MOVIE_CATEGORIES.map((category) => (
          <CategoryCard
            key={category.screenName}
            category={category}
            navigation={navigation}
          />
        ))}
      </View>
      <Text style={styles.note}>CURATED FOR YOUR NEXT MOVIE NIGHT</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0c111a',
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 34,
    paddingBottom: 26,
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
  },
  description: {
    color: '#9aa5b2',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 25,
  },
  categories: {
    paddingTop: 2,
  },
  note: {
    color: '#7d8998',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.8,
    textAlign: 'center',
    marginTop: 11,
  },
});
