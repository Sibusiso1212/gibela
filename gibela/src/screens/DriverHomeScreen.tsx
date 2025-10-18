import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import CustomButton from '../components/CustomButton';
import { colors } from '../utils/colors';

interface DriverHomeScreenProps {
  onLogout: () => void;
}

const DriverHomeScreen: React.FC<DriverHomeScreenProps> = ({ onLogout }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Welcome, Driver!</Text>
        <Text style={styles.subtitle}>Waiting for trip requests...</Text>
        {/* TODO: Implement trip notification and acceptance */}
        <CustomButton title="Toggle Availability" onPress={() => alert('Toggling availability...')} buttonStyle={styles.button} />
        <CustomButton title="Logout" onPress={onLogout} variant="outline" buttonStyle={styles.button} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: colors.textSecondary,
    marginBottom: 30,
  },
  button: {
    marginTop: 15,
    width: '100%',
  },
});

export default DriverHomeScreen;
