import MovieList from '../components/MovieList';

export default function MovieCategoryPage({ route, navigation }) {
  const { title, category } = route.params;
  return (
    <MovieList
      title={title}
      category={category}
      navigation={navigation}
    />
  );
}
