import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Pokemon from './components/Pokemon';
import CEP from './components/Cep';

export default function App() {
  return (
    <View style={styles.container}>
       <CEP></CEP>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
