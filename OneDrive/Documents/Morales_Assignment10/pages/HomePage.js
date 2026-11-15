import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomePage({ navigation }) {
  return (
    <View style={styles.screen}>
      <View style={styles.hero}>
        <View style={styles.pill}>
          <View style={styles.pillDot} />
          <Text style={styles.pillText}>A LITTLE MAGIC, EVERY NIGHT</Text>
        </View>
        <Text style={styles.headline}>
          Find your{'\n'}next <Text style={styles.highlight}>favorite</Text>
          {'\n'}story.
        </Text>
        <Text style={styles.description}>
          Thoughtful picks for the curious, the dreamers, and everyone in
          between.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Movies')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>EXPLORE THE MOVIES</Text>
          <Text style={styles.buttonArrow}>→</Text>
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerNumber}>08</Text>
        <View style={styles.footerCopy}>
          <Text style={styles.footerTitle}>Stories worth sharing</Text>
          <Text style={styles.footerText}>A handpicked collection of films</Text>
        </View>
        <Text style={styles.sparkle}>✦</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0c111a',
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingTop: 45,
    paddingBottom: 28,
  },
  hero: {
    alignItems: 'flex-start',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#374252',
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 12,
    marginBottom: 28,
  },
  pillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#f5b96b',
    marginRight: 8,
  },
  pillText: {
    color: '#aab2bd',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  headline: {
    color: '#f5f1e9',
    fontSize: 50,
    fontWeight: '800',
    lineHeight: 57,
    letterSpacing: -1.5,
    marginBottom: 18,
  },
  highlight: {
    color: '#f5b96b',
  },
  description: {
    maxWidth: 290,
    color: '#a3adba',
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 27,
  },
  button: {
    minHeight: 54,
    width: '100%',
    borderRadius: 14,
    backgroundColor: '#f5b96b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 19,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#1e1b18',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  buttonArrow: {
    color: '#1e1b18',
    fontSize: 21,
  },
  footer: {
    minHeight: 88,
    borderTopWidth: 1,
    borderTopColor: '#273242',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
  },
  footerNumber: {
    color: '#f5b96b',
    fontSize: 30,
    fontWeight: '800',
    marginRight: 14,
  },
  footerCopy: {
    flex: 1,
  },
  footerTitle: {
    color: '#f5f1e9',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  footerText: {
    color: '#8994a2',
    fontSize: 11,
  },
  sparkle: {
    color: '#f5b96b',
    fontSize: 23,
  },
});
