import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Alert } from 'react-native';
import CustomButton from '../components/CustomButton';
import { colors } from '../utils/colors';

interface Driver {
  id: string;
  name: string;
  rating: number;
  vehicle: string;
  distance: string; // e.g., "2.5 km away"
}

interface DriverSelectionScreenProps {
  onSelectDriver: (driverId: string, paymentMethod: 'card' | 'cash') => void;
  onCancelTrip: () => void;
  availableDrivers: Driver[];
}

const DriverSelectionScreen: React.FC<DriverSelectionScreenProps> = ({
  onSelectDriver,
  onCancelTrip,
  availableDrivers,
}) => {
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'card' | 'cash'>('card');
  const [isConfirming, setIsConfirming] = useState(false);

  const handleConfirmSelection = async () => {
    if (!selectedDriverId) {
      Alert.alert('No Driver Selected', 'Please select a driver to proceed.');
      return;
    }

    setIsConfirming(true);
    try {
      // Simulate API call to confirm driver and payment
      console.log(`Confirming trip with driver ${selectedDriverId} and payment method ${selectedPaymentMethod}`);
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network delay

      onSelectDriver(selectedDriverId, selectedPaymentMethod);
    } catch (error) {
      console.error('Confirmation error:', error);
      Alert.alert('Confirmation Failed', 'An error occurred while confirming your trip.');
    } finally {
      setIsConfirming(false);
    }
  };

  const renderDriverItem = ({ item }: { item: Driver }) => (
    <TouchableOpacity
      style={[
        styles.driverItem,
        selectedDriverId === item.id && styles.selectedDriverItem,
      ]}
      onPress={() => setSelectedDriverId(item.id)}
    >
      <Text style={styles.driverName}>{item.name}</Text>
      <Text style={styles.driverDetails}>Rating: {item.rating} ⭐</Text>
      <Text style={styles.driverDetails}>{item.vehicle}</Text>
      <Text style={styles.driverDetails}>{item.distance}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Select Your Driver</Text>
        <Text style={styles.subtitle}>Choose from available drivers:</Text>

        {availableDrivers.length > 0 ? (
          <FlatList
            data={availableDrivers}
            renderItem={renderDriverItem}
            keyExtractor={(item) => item.id}
            style={styles.driverList}
            contentContainerStyle={styles.driverListContent}
          />
        ) : (
          <Text style={styles.noDriversText}>No drivers available right now. Please try again later.</Text>
        )}

        <Text style={styles.paymentTitle}>Select Payment Method:</Text>
        <View style={styles.paymentMethodContainer}>
          <CustomButton
            title="Card"
            onPress={() => setSelectedPaymentMethod('card')}
            variant={selectedPaymentMethod === 'card' ? 'primary' : 'outline'}
            buttonStyle={styles.paymentButton}
            textStyle={selectedPaymentMethod === 'card' ? styles.selectedPaymentText : styles.paymentText}
          />
          <CustomButton
            title="Cash"
            onPress={() => setSelectedPaymentMethod('cash')}
            variant={selectedPaymentMethod === 'cash' ? 'primary' : 'outline'}
            buttonStyle={styles.paymentButton}
            textStyle={selectedPaymentMethod === 'cash' ? styles.selectedPaymentText : styles.paymentText}
          />
        </View>

        <CustomButton
          title={isConfirming ? 'Confirming...' : 'Confirm Trip'}
          onPress={handleConfirmSelection}
          loading={isConfirming}
          disabled={isConfirming || !selectedDriverId}
          buttonStyle={styles.confirmButton}
        />
        <CustomButton
          title="Cancel Trip"
          onPress={onCancelTrip}
          variant="text"
          buttonStyle={styles.cancelButton}
        />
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
    marginBottom: 20,
  },
  driverList: {
    width: '100%',
    maxHeight: 250, // Limit height for scrollability
    marginBottom: 20,
  },
  driverListContent: {
    paddingBottom: 10,
  },
  driverItem: {
    backgroundColor: colors.surface,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.textSecondary,
  },
  selectedDriverItem: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  driverName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  driverDetails: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  noDriversText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  paymentTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: 10,
    marginBottom: 15,
  },
  paymentMethodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  paymentButton: {
    flex: 1,
    marginHorizontal: 5,
  },
  paymentText: {
    color: colors.primary,
  },
  selectedPaymentText: {
    color: colors.onPrimary,
  },
  confirmButton: {
    marginTop: 20,
    width: '100%',
  },
  cancelButton: {
    marginTop: 10,
    width: '100%',
  },
});

export default DriverSelectionScreen;
