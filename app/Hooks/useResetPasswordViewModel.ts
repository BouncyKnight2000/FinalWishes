import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../AppNavigator';

export const useResetPasswordViewModel = () => {
    const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword1, setShowPassword1] = useState(false);
    const [showPassword2, setShowPassword2] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleResetPassword = async () => {
        if (!password) {
            Alert.alert('Error', 'Please enter a new password.');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters long.');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match.');
            return;
        }

        try {
            setIsLoading(true);
            // Simulate saving the new password
            Alert.alert('Success', 'Password has been reset successfully!');
            navigation.navigate('Auth');
        } catch (error: any) {
            Alert.alert('Error', error.message || 'An error occurred during password reset.');
        } finally {
            setIsLoading(false);
        }
    };

    return {
        password,
        setPassword,
        confirmPassword,
        setConfirmPassword,
        showPassword1,
        setShowPassword1,
        showPassword2,
        setShowPassword2,
        isLoading,
        handleResetPassword,
    };
};
