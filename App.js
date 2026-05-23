import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import AboutScreen from './src/screens/AboutScreen'; 

export default function App() {
  return (
    <View style={styles.container}>
      <AboutScreen />
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9', 
  },
});