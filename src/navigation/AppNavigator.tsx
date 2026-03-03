import React ,{useEffect} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/auth/LoginScreen';
import Dashboard from '../screens/dispatcher/Dashboard';
import {useAuthStore } from '../stores/auth.store';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
    const { token, bootstrap, loading } = useAuthStore();

    useEffect(() => {
    bootstrap();
    }, []);

    if (loading) return null;
    
    return (
        <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Dashboard" component={Dashboard} />
        </Stack.Navigator>
        </NavigationContainer>
  );
};

export default AppNavigator;