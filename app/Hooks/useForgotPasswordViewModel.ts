import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../AppNavigator';

export const useForgotPasswordViewModel = () => {
    const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSendResetLink = async () => {
        if (!email.trim()) {
            Alert.alert('Error', 'Please enter your email.');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            Alert.alert('Error', 'Please enter a valid email address.');
            return;
        }

        try {
            setIsLoading(true);
            // Simulate sending reset OTP link
            // In a real application, call the API here
            navigation.navigate('VerifyOTP');
        } catch (error: any) {
            Alert.alert('Error', error.message || 'An error occurred while sending reset link.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleBackToSignIn = () => {
        navigation.goBack();
    };

    return {
        email,
        setEmail,
        isLoading,
        handleSendResetLink,
        handleBackToSignIn,
    };
};
