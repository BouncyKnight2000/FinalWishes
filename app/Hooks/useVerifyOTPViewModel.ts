import { useRef, useState } from 'react';
import { Alert, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../AppNavigator';

export const useVerifyOTPViewModel = () => {
    const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
    const [otp, setOtp] = useState<string[]>(['', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    const inputs = useRef<Array<TextInput | null>>([]);

    const handleOtpChange = (value: string, index: number) => {
        // If user typed more than one character (e.g. pasted or fast typing), extract only the last one
        const char = value.length > 0 ? value[value.length - 1] : '';

        const newOtp = [...otp];
        newOtp[index] = char;
        setOtp(newOtp);

        if (char && index < 3) {
            // Auto focus next input
            inputs.current[index + 1]?.focus();
        } else if (!char && index > 0) {
            // If empty (e.g. deleted), auto focus previous input
            inputs.current[index - 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        // Handle Backspace when the field is already empty
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            const newOtp = [...otp];
            newOtp[index - 1] = '';
            setOtp(newOtp);
            inputs.current[index - 1]?.focus();
        }
    };

    const handleConfirm = async () => {
        const otpCode = otp.join('');
        if (otpCode.length < 4) {
            Alert.alert('Error', 'Please enter a complete 4-digit OTP code.');
            return;
        }

        try {
            setIsLoading(true);
            // Simulate verification success
            navigation.navigate('ResetPassword');
        } catch (error: any) {
            Alert.alert('Error', error.message || 'OTP verification failed.');
        } finally {
            setIsLoading(false);
        }
    };

    return {
        otp,
        setOtp,
        isLoading,
        inputs,
        handleOtpChange,
        handleKeyPress,
        handleConfirm,
    };
};
