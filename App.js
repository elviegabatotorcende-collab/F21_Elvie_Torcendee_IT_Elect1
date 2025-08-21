import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import CounterApp from './CounterApp'; // Import the new component

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <CounterApp />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;