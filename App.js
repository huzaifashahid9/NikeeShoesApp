import { Platform, StatusBar, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigation from './src/navigation/StackNavigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        {Platform.OS === 'android' && <View style={styles.statusBarAndroid} />}
        {Platform.OS === 'ios' && <View style={styles.statusBarIOS} />}
        <StatusBar translucent barStyle="light-content" />
        <StackNavigation />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

export default App;
const styles = StyleSheet.create({
  statusBarAndroid: {
    // height: (StatusBar.currentHeight ?? 24) / 2,
    height: StatusBar.currentHeight,
    backgroundColor: 'black',
  },
  statusBarIOS: {
    height: 44,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 20,
  },
});
