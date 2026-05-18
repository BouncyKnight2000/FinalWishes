import { BreeSerif_400Regular } from '@expo-google-fonts/bree-serif';
import { Inter_400Regular, Inter_600SemiBold, useFonts } from '@expo-google-fonts/inter';
import { Feather } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image } from 'expo-image';
import React from 'react';
import { ActivityIndicator, Dimensions, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthStackParamList } from '../AppNavigator';
import { useVerifyOTPViewModel } from '../Hooks/useVerifyOTPViewModel';
import { Images } from '../image';
 
const { height } = Dimensions.get('window');
type Props = NativeStackScreenProps<AuthStackParamList, 'VerifyOTP'>;
 
export const VerifyOTPScreen = ({ navigation }: Props) => {
    const [fontsLoaded] = useFonts({
        BreeSerif_400Regular,
        Inter_400Regular,
        Inter_600SemiBold,
    });
 
    const {
        otp,
        isLoading,
        inputs,
        handleOtpChange,
        handleKeyPress,
        handleConfirm,
    } = useVerifyOTPViewModel();
 
    if (!fontsLoaded) return null; // wait till font loads
 
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FDF9F4' }} edges={['top', 'bottom']}>
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 196, opacity: 1 }}>
                <Image source={Images.authbg} style={{ width: '100%', height: '100%' }} contentFit="cover" />
            </View>
 
            <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 60 }} showsVerticalScrollIndicator={false}>
                <View style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: 24, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 5, marginBottom: 30, marginTop: 80 }}>
                    
                    <View style={{ alignItems: 'center', marginBottom: 8 }}>
                        <Text style={{ fontSize: 22, color: '#1A1A1A', fontFamily: 'Inter_400Regular' }}>
                            Verify <Text style={{ fontFamily: 'Inter_600SemiBold' }}>OTP</Text>
                        </Text>
                    </View>
                    <View style={{ alignItems: 'center', marginBottom: 30 }}>
                        <Text style={{ fontSize: 14, color: '#666', fontFamily: 'Inter_400Regular' }}>Verify OTP to sign up</Text>
                    </View>
 
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 }}>
                        {[0, 1, 2, 3].map((index) => (
                            <TextInput
                                key={index}
                                ref={(ref) => {
                                    inputs.current[index] = ref;
                                }}
                                style={{ width: 60, height: 60, borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, textAlign: 'center', fontSize: 24, fontFamily: 'Inter_600SemiBold', color: '#1A1A1A' }}
                                keyboardType="number-pad"
                                maxLength={1}
                                value={otp[index]}
                                onChangeText={(val) => handleOtpChange(val, index)}
                                onKeyPress={(e) => handleKeyPress(e, index)}
                            />
                        ))}
                    </View>
 
                    <TouchableOpacity
                        onPress={handleConfirm}
                        disabled={isLoading}
                        style={{ backgroundColor: '#F3B9BC', borderRadius: 30, paddingVertical: 18, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', marginBottom: 30 }}>
                        {isLoading ? (
                            <ActivityIndicator size="small" color="#1A1A1A" />
                        ) : (
                            <>
                                <Text style={{ fontSize: 17, color: '#1A1A1A', fontFamily: 'Inter_600SemiBold', marginRight: 10 }}>Confirm</Text>
                                <Text style={{ fontSize: 18, color: '#1A1A1A' }}>→</Text>
                            </>
                        )}
                    </TouchableOpacity>
 
                    {/* Note Box */}
                    <View style={{ marginTop: 'auto', backgroundColor: '#F9F5EF', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center' }}>
                        <View style={{ backgroundColor: '#FFFFFF', borderRadius: 12, width: 40, height: 40, justifyContent: 'center', alignItems: 'center', marginRight: 14 }}>
                            <Feather name="lock" size={16} color="#ED9A9C" />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontSize: 14, color: '#1A1A1A', fontFamily: 'Inter_600SemiBold', marginBottom: 4 }}>Note</Text>
                            <Text style={{ fontSize: 13, color: '#666666', fontFamily: 'Inter_400Regular', lineHeight: 18 }}>Your information is private and only shared with people you trust.</Text>
                        </View>
                    </View>
                </View>
 
                {/* Footer Links */}
                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 40, marginTop: 'auto' }}>
                    <TouchableOpacity><Text style={{ fontSize: 13, color: '#333', fontFamily: 'Inter_400Regular' }}>Privacy Policy</Text></TouchableOpacity>
                    <View style={{ width: 1, height: 12, backgroundColor: '#CCC', marginHorizontal: 20 }} />
                    <TouchableOpacity><Text style={{ fontSize: 13, color: '#333', fontFamily: 'Inter_400Regular' }}>Terms of Service</Text></TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};