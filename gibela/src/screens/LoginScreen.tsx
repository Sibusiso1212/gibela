import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, SafeAreaView, ScrollView } from 'react-native';
import CustomTextInput from '../components/CustomTextInput';
import CustomButton from '../components/CustomButton';
import { colors } from '../utils/colors';

interface LoginScreenProps {
  onLoginSuccess: (token: string, role: 'user' | 'driver') => void;
  onNavigateToRegister: (role: 'user' | 'driver') => void;
  role: 'user' | 'driver';
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onNavigateToRegister, role }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleLogin = async () => {
    setUsernameError('');
    setPasswordError('');

    let hasError = false;
    if (!username) {
      setUsernameError('Username is required');
      hasError = true;
    }
    if (!password) {
      setPasswordError('Password is required');
      hasError = true;
    }

    if (hasError) {
      return;
    }

    setLoading(true);
    try {
      // In a real app, you would make an API call here
      // For now, simulate an API call
      console.log(`Attempting to log in as ${role} with username: ${username}`);
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network delay

      if (username === 'test' && password === 'password') {
        const dummyToken = `dummy_token_for_${role}_${username}`;
        onLoginSuccess(dummyToken, role);
      } else {
        Alert.alert('Login Failed', 'Invalid username or password.');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Login Error', 'An unexpected error occurred during login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{role === 'user' ? 'User Login' : 'Driver Login'}</Text>

        <CustomTextInput
          label="Username"
          placeholder="Enter your username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          error={usernameError}
        />
        <CustomTextInput
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={passwordError}
        />

        <CustomButton
          title={loading ? 'Logging In...' : 'Login'}
          onPress={handleLogin}
          loading={loading}
          disabled={loading}
          buttonStyle={styles.loginButton}
        />

        <CustomButton
          title={`Register as ${role}`}
          onPress={() => onNavigateToRegister(role)}
          variant="outline"
          buttonStyle={styles.registerButton}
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
  loginButton: {
    marginTop: 20,
    width: '100%',
  },
  registerButton: {
    marginTop: 15,
    width: '100%',
  },
});

export default LoginScreen;
