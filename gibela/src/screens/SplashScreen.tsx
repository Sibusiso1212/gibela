import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors } from '../utils/colors';

const SplashScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>GibElA</Text>
      <ActivityIndicator size="large" color={colors.onPrimary} style={styles.indicator} />
      <Text style={styles.subtitle}>Loading...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.onPrimary,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    color: colors.onPrimary,
    marginTop: 10,
  },
  indicator: {
    marginTop: 20,
  },
});

export default SplashScreen;
