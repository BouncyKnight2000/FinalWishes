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

            console.log('Sending native Firebase password reset email to:', email.trim());

            // Natively request Google's secure servers to email a password reset link
            await sendPasswordResetEmail(auth, email.trim());

            Alert.alert(
                'Success',
                `A password reset link has been successfully sent to ${email.trim()}.\n\nPlease check your inbox to update your password.`,
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.navigate('Auth')
                    }
                ]
            );
        } catch (error: any) {
            console.log('Firebase Reset Email Error:', error);
            let userFriendlyMessage = 'An error occurred while sending the password reset email.';
            if (error.code === 'auth/user-not-found') {
                userFriendlyMessage = 'No registered account was found with this email address.';
            } else if (error.code === 'auth/invalid-email') {
                userFriendlyMessage = 'The email address is invalid.';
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
