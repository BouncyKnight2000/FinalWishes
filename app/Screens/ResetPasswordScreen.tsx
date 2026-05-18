import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { Images } from '../image';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../AppNavigator';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { BreeSerif_400Regular } from '@expo-google-fonts/bree-serif';
import { useResetPasswordViewModel } from '../Hooks/useResetPasswordViewModel';

const { height } = Dimensions.get('window');
type Props = NativeStackScreenProps<AuthStackParamList, 'ResetPassword'>;

export const ResetPasswordScreen = ({ navigation }: Props) => {
    const [fontsLoaded] = useFonts({
        BreeSerif_400Regular,
        Inter_400Regular,
        Inter_500Medium,
        Inter_600SemiBold,
    });

    const {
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
    } = useResetPasswordViewModel();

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
                            Forgot your <Text style={{ fontFamily: 'Inter_600SemiBold' }}>password ?</Text>
                        </Text>
                    </View>
                    <View style={{ alignItems: 'center', marginBottom: 30 }}>
                        <Text style={{ fontSize: 14, color: '#666', fontFamily: 'Inter_400Regular' }}>Enter your email address to get reset link.</Text>
                    </View>

                    <View style={{ marginBottom: 20 }}>
                        <Text style={{ fontSize: 13, color: '#333', fontFamily: 'Inter_500Medium', marginBottom: 8 }}>Create New Password</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16 }}>
                            <TextInput 
                                placeholder="••••••••"
                                placeholderTextColor="#E0E0E0"
                                secureTextEntry={!showPassword1}
                                value={password}
                                onChangeText={setPassword}
                                style={{ flex: 1, paddingVertical: 16, fontSize: 15, fontFamily: 'Inter_400Regular', color: '#1A1A1A' }}
                            />
                            <TouchableOpacity onPress={() => setShowPassword1(!showPassword1)} style={{ padding: 8 }}>
                                <Feather name={showPassword1 ? "eye" : "eye-off"} size={20} color="#E0E0E0" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={{ marginBottom: 30 }}>
                        <Text style={{ fontSize: 13, color: '#333', fontFamily: 'Inter_500Medium', marginBottom: 8 }}>Confirm New Password</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16 }}>
                            <TextInput 
                                placeholder="••••••••"
                                placeholderTextColor="#E0E0E0"
                                secureTextEntry={!showPassword2}
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                style={{ flex: 1, paddingVertical: 16, fontSize: 15, fontFamily: 'Inter_400Regular', color: '#1A1A1A' }}
                            />
                            <TouchableOpacity onPress={() => setShowPassword2(!showPassword2)} style={{ padding: 8 }}>
                                <Feather name={showPassword2 ? "eye" : "eye-off"} size={20} color="#E0E0E0" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity 
                        onPress={handleResetPassword}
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
