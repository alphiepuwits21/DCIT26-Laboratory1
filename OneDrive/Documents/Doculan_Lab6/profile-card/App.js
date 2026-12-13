import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";
import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

export default function App() {
  const hobbies = [
    "Reading",
    "Gaming",
    "Basketball",
    "Cooking",
    "Photography",
    "Traveling",
    "Coding",
    "Listening to music",
  ];

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#3a3a3a" />

        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={require("./assets/icon.png")}
            style={styles.avatar}
          />
          <Text style={styles.name}>Angelica Doculan</Text>
          <Text style={styles.course}>BS Information Technology</Text>
        </View>

        {/* BODY (scrollable) */}
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.paragraph}>
            Hi! I am an IT student who loves building mobile apps and learning
            new tools. I enjoy solving problems, working with teammates, and
            turning ideas into working projects. In my free time I explore new
            frameworks, watch tutorials, and practice coding. My goal is to
            become a full-stack developer who builds apps that help people every
            day.
          </Text>

          <Text style={styles.sectionTitle}>Hobbies</Text>
          {hobbies.map((hobby) => (
            <View key={hobby} style={styles.hobbyRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.hobbyText}>{hobby}</Text>
            </View>
          ))}

          <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
          <View style={styles.onlineRow}>
            <Image
              source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
              style={styles.onlineImage}
            />
            <Text style={styles.caption}>(image loaded from a URL)</Text>
          </View>
        </ScrollView>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Angelica Doculan</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#3a3a3a",
  },
  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    backgroundColor: "#3a3a3a",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#ffffff",
  },
  name: {
    marginTop: 12,
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  course: {
    marginTop: 4,
    fontSize: 14,
    color: "#cccccc",
  },
  body: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  bodyContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
    marginTop: 16,
    marginBottom: 6,
  },
  paragraph: {
    fontSize: 15,
    color: "#444444",
    lineHeight: 22,
  },
  hobbyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 3,
  },
  bullet: {
    fontSize: 18,
    marginRight: 8,
    color: "#333333",
  },
  hobbyText: {
    fontSize: 15,
    color: "#444444",
  },
  onlineRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  onlineImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    backgroundColor: "#dddddd",
  },
  caption: {
    marginLeft: 12,
    fontSize: 12,
    color: "#777777",
  },
  footer: {
    padding: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#3a3a3a",
  },
  footerText: {
    color: "#ffffff",
    fontSize: 12,
  },
});