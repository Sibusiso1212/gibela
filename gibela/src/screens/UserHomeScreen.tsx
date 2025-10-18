import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert } from 'react-native';
import CustomButton from '../components/CustomButton';
import CustomTextInput from '../components/CustomTextInput';
import { colors } from '../utils/colors';

import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App'; // Adjust path as needed

interface UserHomeScreenProps {
  onLogout: () => void;
  navigation: StackNavigationProp<RootStackParamList, 'UserHome'>;
}

const UserHomeScreen: React.FC<UserHomeScreenProps> = ({ onLogout, navigation }) => {
  const [pickupLocation, setPickupLocation] = useState('');
  const [destinationLocation, setDestinationLocation] = useState('');
  const [pickupError, setPickupError] = useState('');
  const [destinationError, setDestinationError] = useState('');
  const [isRequestingTrip, setIsRequestingTrip] = useState(false);

  const handleRequestRide = async () => {
    setPickupError('');
    setDestinationError('');

    let hasError = false;
    if (!pickupLocation) {
      setPickupError('Pickup location is required');
      hasError = true;
    }
    if (!destinationLocation) {
      setDestinationError('Destination is required');
      hasError = true;
    }

    if (hasError) {
      return;
    }

    setIsRequestingTrip(true);
    try {
      // Simulate API call to request a trip and get available drivers
      console.log(`Requesting trip from ${pickupLocation} to ${destinationLocation}`);
      await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate network delay

      // Dummy drivers for demonstration
      const dummyDrivers = [
        { id: 'd1', name: 'John Doe', rating: 4.8, vehicle: 'Toyota Camry', distance: '2.5 km away' },
        { id: 'd2', name: 'Jane Smith', rating: 4.5, vehicle: 'Honda Civic', distance: '3.1 km away' },
        { id: 'd3', name: 'Peter Jones', rating: 4.9, vehicle: 'Mercedes C-Class', distance: '1.8 km away' },
      ];

      navigation.navigate('DriverSelection', { availableDrivers: dummyDrivers });
    } catch (error) {
      console.error('Trip request error:', error);
      Alert.alert('Trip Request Failed', 'An error occurred while requesting your trip.');
    } finally {
      setIsRequestingTrip(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Welcome, User!</Text>
        <Text style={styles.subtitle}>Where would you like to go?</Text>

        <CustomTextInput
          label="Pickup Location"
          placeholder="Enter pickup location"
          value={pickupLocation}
          onChangeText={setPickupLocation}
          error={pickupError}
          containerStyle={styles.inputContainer}
        />
        <CustomTextInput
          label="Destination"
          placeholder="Enter your destination"
          value={destinationLocation}
          onChangeText={setDestinationLocation}
          error={destinationError}
          containerStyle={styles.inputContainer}
        />

        <CustomButton
          title={isRequestingTrip ? 'Searching Drivers...' : 'Request a Ride'}
          onPress={handleRequestRide}
          loading={isRequestingTrip}
          disabled={isRequestingTrip}
          buttonStyle={styles.button}
        />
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
  inputContainer: {
    width: '100%',
    marginBottom: 10,
  },
  button: {
    marginTop: 15,
    width: '100%',
  },
});

export default UserHomeScreen;
