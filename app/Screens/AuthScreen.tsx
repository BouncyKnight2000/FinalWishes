import { Feather } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image } from 'expo-image';
import React from 'react';
import { Dimensions, ScrollView, Text, TextInput, TouchableOpacity, View, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthStackParamList } from '../AppNavigator';
import { Images } from '../image';
import { useAuthViewModel } from '../Hooks/useAuthViewModel';

const { height } = Dimensions.get('window');

type Props = NativeStackScreenProps<AuthStackParamList, 'Auth'>;

export const AuthScreen = ({ navigation }: Props) => {
    const {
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
    } = useAuthViewModel();

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FDF9F4' }} edges={['top', 'bottom']}>
            {/* Background Image Overlay */}
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 196, opacity: 1 }}>
                <Image
                    source={Images.authbg}
                    style={{ width: '100%', height: '100%' }}
                    contentFit="cover"
                />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 60 }} showsVerticalScrollIndicator={false}>

                    {/* White Card Container */}
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 5, marginBottom: 30, marginTop: 80 }}>

                        {/* Tabs */}
                        <View style={{ flexDirection: 'row', backgroundColor: '#F9F6F2', borderRadius: 30, padding: 4, marginBottom: 30 }}>
                            <TouchableOpacity
                                style={{ flex: 1, paddingVertical: 12, borderRadius: 26, backgroundColor: isSignUp ? '#FFFFFF' : 'transparent', alignItems: 'center', shadowColor: isSignUp ? '#000' : 'transparent', shadowOffset: { width: 0, height: 2 }, shadowOpacity: isSignUp ? 0.05 : 0, shadowRadius: 4, elevation: isSignUp ? 2 : 0 }}
                                onPress={() => setIsSignUp(true)}
                            >
                                <Text style={{ fontSize: 15, fontFamily: isSignUp ? 'Inter_600SemiBold' : 'Inter_400Regular', color: '#1A1A1A' }}>Sign Up</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={{ flex: 1, paddingVertical: 12, borderRadius: 26, backgroundColor: !isSignUp ? '#FFFFFF' : 'transparent', alignItems: 'center', shadowColor: !isSignUp ? '#000' : 'transparent', shadowOffset: { width: 0, height: 2 }, shadowOpacity: !isSignUp ? 0.05 : 0, shadowRadius: 4, elevation: !isSignUp ? 2 : 0 }}
                                onPress={() => setIsSignUp(false)}
                            >
                                <Text style={{ fontSize: 15, fontFamily: !isSignUp ? 'Inter_600SemiBold' : 'Inter_400Regular', color: '#1A1A1A' }}>Sign In</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Form Fields */}
                        {isSignUp && (
                            <View style={{ marginBottom: 20 }}>
                                <Text style={{ fontSize: 14, color: '#333', fontFamily: 'Inter_500Medium', marginBottom: 8 }}>Full Name</Text>
                                <TextInput
                                    placeholder="Sarah Jenkins"
                                    placeholderTextColor="#A0A0A0"
                                    value={fullName}
                                    onChangeText={setFullName}
                                    style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, padding: 16, fontSize: 15, fontFamily: 'Inter_400Regular', color: '#1A1A1A' }}
                                />
                            </View>
                        )}

                        <View style={{ marginBottom: 20 }}>
                            <Text style={{ fontSize: 14, color: '#333', fontFamily: 'Inter_500Medium', marginBottom: 8 }}>Email</Text>
                            <TextInput
                                placeholder="sarah@example.com"
                                placeholderTextColor="#E0E0E0"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                                style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, padding: 16, fontSize: 15, fontFamily: 'Inter_400Regular', color: '#1A1A1A' }}
                            />
                        </View>

                        <View style={{ marginBottom: 10 }}>
                            <Text style={{ fontSize: 14, color: '#333', fontFamily: 'Inter_500Medium', marginBottom: 8 }}>Password</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16 }}>
                                <TextInput
                                    placeholder="••••••••"
                                    placeholderTextColor="#E0E0E0"
                                    secureTextEntry={!showPassword}
                                    value={password}
                                    onChangeText={setPassword}
                                    style={{ flex: 1, paddingVertical: 16, fontSize: 15, fontFamily: 'Inter_400Regular', color: '#1A1A1A' }}
                                />
                                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ padding: 8 }}>
                                    <Feather name={showPassword ? "eye" : "eye-off"} size={20} color="#E0E0E0" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {!isSignUp && (
                            <TouchableOpacity 
                                onPress={handleForgotPasswordNavigation}
                                style={{ alignSelf: 'flex-end', marginBottom: 20 }}
                            >
                                <Text style={{ fontSize: 13, color: '#1A1A1A', fontFamily: 'Inter_500Medium' }}>Forgot Password?</Text>
                            </TouchableOpacity>
                        )}

                        {isSignUp && <View style={{ height: 10 }} />}

                        {/* Action Button */}
                        <TouchableOpacity 
                            onPress={handleAuth}
                            disabled={isLoading}
                            style={{ backgroundColor: '#F3B9BC', borderRadius: 30, paddingVertical: 18, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', marginTop: 10, marginBottom: 30 }}
                        >
                            {isLoading ? (
                                <ActivityIndicator size="small" color="#1A1A1A" />
                            ) : (
                                <>
                                    <Text style={{ fontSize: 17, color: '#1A1A1A', fontFamily: 'Inter_600SemiBold', marginRight: 10 }}>{isSignUp ? 'Create Account' : 'Sign In'}</Text>
                                    <Text style={{ fontSize: 18, color: '#1A1A1A' }}>→</Text>
                                </>
                            )}
                        </TouchableOpacity>

                        {/* Note Box */}
                        <View style={{ backgroundColor: '#F9F5EF', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center' }}>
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
                        <TouchableOpacity>
                            <Text style={{ fontSize: 13, color: '#333', fontFamily: 'Inter_400Regular' }}>Privacy Policy</Text>
                        </TouchableOpacity>
                        <View style={{ width: 1, height: 12, backgroundColor: '#CCC', marginHorizontal: 20 }} />
                        <TouchableOpacity>
                            <Text style={{ fontSize: 13, color: '#333', fontFamily: 'Inter_400Regular' }}>Terms of Service</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};
