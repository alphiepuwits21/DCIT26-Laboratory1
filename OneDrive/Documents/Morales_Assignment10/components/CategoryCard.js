import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function CategoryCard({ category, navigation }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.title} movies`}
      onPress={() => navigation.navigate(category.screenName)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.numberWrap}>
        <Text style={styles.number}>{category.number}</Text>
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>{category.title}</Text>
        <Text style={styles.subtitle}>{category.subtitle}</Text>
      </View>
      <Text style={styles.arrow}>↗</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 104,
    paddingHorizontal: 18,
    paddingVertical: 17,
    marginBottom: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#2a3545',
    backgroundColor: '#141e2b',
    flexDirection: 'row',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }],
  },
  numberWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#263243',
    marginRight: 15,
  },
  number: {
    color: '#f5b96b',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
  },
  copy: {
    flex: 1,
  },
  title: {
    color: '#f5f1e9',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 5,
  },
  subtitle: {
    color: '#97a1af',
    fontSize: 12,
    lineHeight: 17,
  },
  arrow: {
    color: '#f5b96b',
    fontSize: 22,
    marginLeft: 8,
  },
});
