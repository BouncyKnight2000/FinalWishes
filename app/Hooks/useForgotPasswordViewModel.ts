import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../AppNavigator';
import { auth } from '../firebaseConfig';
import { sendPasswordResetEmail } from 'firebase/auth';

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
            // Send actual password reset email with Firebase Auth
            await sendPasswordResetEmail(auth, email.trim());
            Alert.alert(
                'Success',
                'A secure password reset link has been sent to your email address! Please click it to reset your password.',
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.navigate('Auth')
                    }
                ]
            );
        } catch (error: any) {
            let userFriendlyMessage = 'An error occurred while sending reset link.';
            if (error.code === 'auth/invalid-email') {
                userFriendlyMessage = 'The email address is badly formatted.';
            } else if (error.code === 'auth/user-not-found') {
                userFriendlyMessage = 'There is no user registered with this email address.';
            }
            Alert.alert('Error', userFriendlyMessage);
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
