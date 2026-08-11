import { StyleSheet, Text, View } from 'react-native';

import Tela1 from "./src/componentes/Tela1"
export default function App() {
  return (
    <View style={styles.container}>
      <Text>Olá Seja bem vindo ao meu Primeiro APP!</Text>
      <Tela1 />
        <Text>
      rtrtrtrtrtrtrtrtrtrt
    </Text>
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
