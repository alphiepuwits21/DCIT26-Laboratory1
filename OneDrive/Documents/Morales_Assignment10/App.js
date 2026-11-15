import { StatusBar } from 'expo-status-bar';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  getFocusedRouteNameFromRoute,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet } from 'react-native';
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import MovieCategoryPage from './pages/MovieCategoryPage';
import ProfilePage from './pages/ProfilePage';
import { MOVIE_CATEGORIES } from './data/categories';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const categoryScreenNames = MOVIE_CATEGORIES.map(
  (category) => category.screenName,
);

function MovieStack() {
  return (
    <Stack.Navigator
      initialRouteName="MoviesHome"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#0c111a' },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MoviesHome" component={MoviesPage} />
      {MOVIE_CATEGORIES.map((category) => (
        <Stack.Screen
          key={category.screenName}
          name={category.screenName}
          component={MovieCategoryPage}
          initialParams={{
            title: category.title,
            category: category.category,
          }}
        />
      ))}
    </Stack.Navigator>
  );
}

function getMoviesTabBarStyle(route) {
  const activeScreen = getFocusedRouteNameFromRoute(route) ?? 'MoviesHome';
  return categoryScreenNames.includes(activeScreen)
    ? { display: 'none' }
    : styles.tabBar;
}

function TopBar() {
  return (
    <View style={styles.topBar}>
      <View>
        <Text style={styles.brandEyebrow}>YOUR PERSONAL CINEMA</Text>
        <Text style={styles.brandTitle}>
          FRAME<Text style={styles.brandAccent}>/</Text>FABLE
        </Text>
      </View>
      <View style={styles.brandMark}>
        <Text style={styles.brandMarkText}>F</Text>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar style="light" />
        <TopBar />
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: '#f5b96b',
              tabBarInactiveTintColor: '#8792a3',
              tabBarStyle: styles.tabBar,
              tabBarLabelStyle: styles.tabLabel,
            }}
          >
            <Tab.Screen
              name="Home"
              component={HomePage}
              options={{ tabBarLabel: 'Home' }}
            />
            <Tab.Screen
              name="Movies"
              component={MovieStack}
              options={({ route }) => ({
                tabBarLabel: 'Discover',
                tabBarStyle: getMoviesTabBarStyle(route),
              })}
            />
            <Tab.Screen
              name="Profile"
              component={ProfilePage}
              options={{ tabBarLabel: 'Profile' }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0c111a',
  },
  topBar: {
    minHeight: 76,
    paddingHorizontal: 24,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0c111a',
  },
  brandEyebrow: {
    color: '#8993a2',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2.2,
    marginBottom: 4,
  },
  brandTitle: {
    color: '#f5f1e9',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  brandAccent: {
    color: '#f5b96b',
  },
  brandMark: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#445061',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkText: {
    color: '#f5b96b',
    fontSize: 16,
    fontWeight: '700',
  },
  tabBar: {
    height: 64,
    paddingTop: 6,
    paddingBottom: 7,
    backgroundColor: '#111925',
    borderTopColor: '#253041',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
});
