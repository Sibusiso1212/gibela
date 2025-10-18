import React, { useState, useEffect } from 'react';
import { NavigationContainer, Alert } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import UserHomeScreen from './src/screens/UserHomeScreen';
import DriverHomeScreen from './src/screens/DriverHomeScreen';
import SplashScreen from './src/screens/SplashScreen';
import DriverSelectionScreen from './src/screens/DriverSelectionScreen';

export type RootStackParamList = {
  Splash: undefined;
  Login: { role: 'user' | 'driver' };
  Register: { role: 'user' | 'driver' };
  UserHome: undefined;
  DriverHome: undefined;
  DriverSelection: { availableDrivers: { id: string; name: string; rating: number; vehicle: string; distance: string; }[] };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [userToken, setUserToken] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<'user' | 'driver' | null>(null);

  useEffect(() => {
    // Simulate app loading and checking for existing session
    const bootstrapAsync = async () => {
      let token: string | null = null;
      let role: 'user' | 'driver' | null = null;
      try {
        // In a real app, retrieve token and role from AsyncStorage or similar
        // For now, simulate no existing session
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate async storage retrieval
      } catch (e) {
        // Restoring token failed
        console.error('Failed to restore session:', e);
      } finally {
        setUserToken(token);
        setUserRole(role);
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  const handleLoginSuccess = (token: string, role: 'user' | 'driver') => {
    setUserToken(token);
    setUserRole(role);
    // In a real app, save token and role to AsyncStorage
  };

  const handleRegisterSuccess = (token: string, role: 'user' | 'driver') => {
    setUserToken(token);
    setUserRole(role);
    // In a real app, save token and role to AsyncStorage
  };

  const handleLogout = () => {
    setUserToken(null);
    setUserRole(null);
    // In a real app, remove token and role from AsyncStorage
  };

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {userToken == null ? (
          <>
            <Stack.Screen name="Login">
              {props => (
                <LoginScreen
                  {...props}
                  onLoginSuccess={handleLoginSuccess}
                  onNavigateToRegister={(role) => props.navigation.navigate('Register', { role })}
                  role={userRole || 'user'} // Default to user role for login if not set
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="Register">
              {props => (
                <RegisterScreen
                  {...props}
                  onRegisterSuccess={handleRegisterSuccess}
                  onNavigateToLogin={(role) => props.navigation.navigate('Login', { role })}
                  role={userRole || 'user'}
                />
              )}
            </Stack.Screen>
          </>
        ) : (
          userRole === 'user' ? (
            <>
              <Stack.Screen name="UserHome">
                {props => <UserHomeScreen {...props} onLogout={handleLogout} />}
              </Stack.Screen>
              <Stack.Screen name="DriverSelection">
                {props => (
                  <DriverSelectionScreen
                    {...props}
                    onSelectDriver={(driverId, paymentMethod) => {
                      Alert.alert('Trip Confirmed', `Driver ${driverId} selected with ${paymentMethod} payment.`);
                      props.navigation.navigate('UserHome'); // Navigate back to UserHome or a trip tracking screen
                    }}
                    onCancelTrip={() => {
                      Alert.alert('Trip Cancelled', 'Your trip request has been cancelled.');
                      props.navigation.navigate('UserHome');
                    }}
                    availableDrivers={props.route.params.availableDrivers}
                  />
                )}
              </Stack.Screen>
            </>
          ) : (
            <Stack.Screen name="DriverHome">
              {props => <DriverHomeScreen {...props} onLogout={handleLogout} />}
            </Stack.Screen>
          )
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
