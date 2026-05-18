import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../AppNavigator';
import { useAuthContext } from '../AuthContext';

export const useAuthViewModel = () => {
    const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
    const { setAuthState } = useAuthContext();

    const [isSignUp, setIsSignUp] = useState(true);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleForgotPasswordNavigation = () => {
        navigation.navigate('ForgotPassword');
    };

    const handleAuth = async () => {
        if (isSignUp && !fullName.trim()) {
            Alert.alert('Error', 'Please enter your full name.');
            return;
        }

        if (!email.trim()) {
            Alert.alert('Error', 'Please enter your email.');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            Alert.alert('Error', 'Please enter a valid email address.');
            return;
        }

        if (!password) {
            Alert.alert('Error', 'Please enter your password.');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters long.');
            return;
        }

        try {
            setIsLoading(true);
            if (isSignUp) {
                // Perform sign up simulation/API call
                await setAuthState('mock-token-123', email.trim(), fullName.trim());
                Alert.alert('Success', 'Account created successfully!');
            } else {
                // Perform sign in simulation/API call
                await setAuthState('mock-token-123', email.trim(), 'Sarah Jenkins');
                Alert.alert('Success', 'Signed in successfully!');
            }
        } catch (error: any) {
            Alert.alert('Error', error.message || 'An error occurred during authentication.');
        } finally {
            setIsLoading(false);
        }
    };

    return {
        isSignUp,
        setIsSignUp,
        fullName,
        setFullName,
        email,
        setEmail,
        password,
        setPassword,
        showPassword,
        setShowPassword,
        isLoading,
        handleForgotPasswordNavigation,
        handleAuth,
    };
};
