import { StyleSheet, Text, View } from 'react-native';

export default function ProfilePage() {
  return (
    <View style={styles.screen}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>F</Text>
      </View>
      <Text style={styles.eyebrow}>YOUR SEAT IS SAVED</Text>
      <Text style={styles.title}>Hello, movie lover.</Text>
      <Text style={styles.message}>
        This is your little corner of Frame / Fable. Settle in, find a story,
        and enjoy the show.
      </Text>
      <View style={styles.divider} />
      <Text style={styles.signature}>MADE FOR THE LOVE OF FILM</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0c111a',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 34,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 1,
    borderColor: '#65503b',
    backgroundColor: '#2d2b2a',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 23,
  },
  avatarText: {
    color: '#f5b96b',
    fontSize: 29,
    fontWeight: '700',
  },
  eyebrow: {
    color: '#f5b96b',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 10,
  },
  title: {
    color: '#f5f1e9',
    fontSize: 29,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    color: '#a3adba',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    maxWidth: 300,
  },
  divider: {
    width: 38,
    height: 1,
    backgroundColor: '#f5b96b',
    marginTop: 28,
    marginBottom: 15,
  },
  signature: {
    color: '#7f8a98',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.8,
  },
});
