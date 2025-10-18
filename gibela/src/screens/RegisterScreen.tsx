import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, SafeAreaView, ScrollView } from 'react-native';
import CustomTextInput from '../components/CustomTextInput';
import CustomButton from '../components/CustomButton';
import { colors } from '../utils/colors';

interface RegisterScreenProps {
  onRegisterSuccess: (token: string, role: 'user' | 'driver') => void;
  onNavigateToLogin: (role: 'user' | 'driver') => void;
  role: 'user' | 'driver';
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onRegisterSuccess, onNavigateToLogin, role }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [vehicleMake, setVehicleMake] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [loading, setLoading] = useState(false);

  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [firstNameError, setFirstNameError] = useState('');
  const [lastNameError, setLastNameError] = useState('');
  const [vehicleMakeError, setVehicleMakeError] = useState('');
  const [vehicleModelError, setVehicleModelError] = useState('');
  const [licensePlateError, setLicensePlateError] = useState('');

  const validateEmail = (email: string) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const handleRegister = async () => {
    // Reset errors
    setUsernameError('');
    setPasswordError('');
    setConfirmPasswordError('');
    setEmailError('');
    setPhoneError('');
    setFirstNameError('');
    setLastNameError('');
    setVehicleMakeError('');
    setVehicleModelError('');
    setLicensePlateError('');

    let hasError = false;

    if (!username) { setUsernameError('Username is required'); hasError = true; }
    if (!password) { setPasswordError('Password is required'); hasError = true; }
    if (password !== confirmPassword) { setConfirmPasswordError('Passwords do not match'); hasError = true; }
    if (!email) { setEmailError('Email is required'); hasError = true; }
    else if (!validateEmail(email)) { setEmailError('Invalid email format'); hasError = true; }
    if (!phone) { setPhoneError('Phone number is required'); hasError = true; }
    if (!firstName) { setFirstNameError('First name is required'); hasError = true; }
    if (!lastName) { setLastNameError('Last name is required'); hasError = true; }

    if (role === 'driver') {
      if (!vehicleMake) { setVehicleMakeError('Vehicle make is required'); hasError = true; }
      if (!vehicleModel) { setVehicleModelError('Vehicle model is required'); hasError = true; }
      if (!licensePlate) { setLicensePlateError('License plate is required'); hasError = true; }
    }

    if (hasError) {
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      console.log(`Attempting to register as ${role} with username: ${username}`);
      await new Promise(resolve => setTimeout(resolve, 2000));

      // On successful registration
      const dummyToken = `dummy_token_for_${role}_${username}`;
      Alert.alert('Registration Successful', `Welcome, ${firstName}!`);
      onRegisterSuccess(dummyToken, role);
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Registration Error', 'An unexpected error occurred during registration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{role === 'user' ? 'User Registration' : 'Driver Registration'}</Text>

        <CustomTextInput label="Username" placeholder="Enter your username" value={username} onChangeText={setUsername} autoCapitalize="none" error={usernameError} />
        <CustomTextInput label="Password" placeholder="Enter your password" value={password} onChangeText={setPassword} secureTextEntry error={passwordError} />
        <CustomTextInput label="Confirm Password" placeholder="Confirm your password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry error={confirmPasswordError} />
        <CustomTextInput label="Email" placeholder="Enter your email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" error={emailError} />
        <CustomTextInput label="Phone Number" placeholder="Enter your phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" error={phoneError} />
        <CustomTextInput label="First Name" placeholder="Enter your first name" value={firstName} onChangeText={setFirstName} error={firstNameError} />
        <CustomTextInput label="Last Name" placeholder="Enter your last name" value={lastName} onChangeText={setLastName} error={lastNameError} />

        {role === 'driver' && (
          <>
            <CustomTextInput label="Vehicle Make" placeholder="e.g., Toyota" value={vehicleMake} onChangeText={setVehicleMake} error={vehicleMakeError} />
            <CustomTextInput label="Vehicle Model" placeholder="e.g., Camry" value={vehicleModel} onChangeText={setVehicleModel} error={vehicleModelError} />
            <CustomTextInput label="License Plate" placeholder="e.g., ABC-123" value={licensePlate} onChangeText={setLicensePlate} autoCapitalize="characters" error={licensePlateError} />
          </>
        )}

        <CustomButton
          title={loading ? 'Registering...' : 'Register'}
          onPress={handleRegister}
          loading={loading}
          disabled={loading}
          buttonStyle={styles.registerButton}
        />

        <CustomButton
          title="Back to Login"
          onPress={() => onNavigateToLogin(role)}
          variant="text"
          buttonStyle={styles.backToLoginButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginBottom: 30,
  },
  registerButton: {
    marginTop: 20,
    width: '100%',
  },
  backToLoginButton: {
    marginTop: 15,
    width: '100%',
  },
});

export default RegisterScreen;
