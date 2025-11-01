import React from 'react';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';
import RoutineList from './components/RoutineList';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {/* App Name Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Daily Routines</Text>
      </View>

      {/* Main content */}
      <RoutineList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000', // dark background
    padding: 16,
  },
  header: {
    marginBottom: 16,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
