import ColorChangerApp from './ColorChangerApp';
import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import ColorChangerApp from './ColorChangerApp'; // Import the new component

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ColorChangerApp />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;