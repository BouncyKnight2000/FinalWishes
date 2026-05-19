import { Feather, FontAwesome6, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { addDoc, collection } from 'firebase/firestore';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Dimensions, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppStackParamList } from '../../AppNavigator';
import { auth, db } from '../../firebaseConfig';

const { width } = Dimensions.get('window');

interface OccasionOption {
    id: string;
    label: string;
    iconType: 'feather' | 'material' | 'fa6';
    iconName: string;
}

const OCCASIONS: OccasionOption[] = [
    { id: 'wedding', label: 'Wedding Day', iconType: 'fa6', iconName: 'rings-wedding' },
    { id: 'graduation', label: 'Graduation', iconType: 'fa6', iconName: 'graduation-cap' },
    { id: 'birthday', label: 'Birthday', iconType: 'material', iconName: 'cake-variant-outline' },
    { id: 'child', label: 'Birth of Child', iconType: 'material', iconName: 'baby-face-outline' },
    { id: 'anniversary', label: 'Anniversary', iconType: 'material', iconName: 'ring' },
    { id: 'anytime', label: 'Open Anytime', iconType: 'material', iconName: 'email-open-outline' },
];

export const WrittenLetterScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

    // Form States
    const [recipient, setRecipient] = useState('');
    const [messageTitle, setMessageTitle] = useState('');
    const [personalMessage, setPersonalMessage] = useState('');
    const [selectedOccasion, setSelectedOccasion] = useState<string>('anytime'); // Default to "Open Anytime"
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!recipient || !messageTitle || !personalMessage) {
            Alert.alert('Error', 'Please fill in all fields (To, Title, Message).');
            return;
        }
        setIsSaving(true);
        try {
            const currentUser = auth.currentUser;
            await addDoc(collection(db, 'messages'), {
                title: messageTitle,
                recipient,
                type: 'written',
                badgeText: 'Text Document',
                content: personalMessage,
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                createdAt: new Date().toISOString(),
                occasion: selectedOccasion,
                ownerId: currentUser ? currentUser.uid : null
            });
            setIsSaving(false);
            Alert.alert('Success', 'Your letter has been saved successfully!');
            navigation.goBack();
        } catch (error) {
            console.error("Error saving written letter: ", error);
            setIsSaving(false);
            Alert.alert('Error', 'Failed to save the letter.');
        }
    };

    const handleSchedule = () => {
        if (!recipient || !messageTitle || !personalMessage) {
            Alert.alert('Error', 'Please fill in all fields (To, Title, Message) before scheduling.');
            return;
        }
        navigation.navigate('Calendar', {
            pendingMessage: {
                title: messageTitle,
                recipient,
                type: 'written',
                badgeText: 'Text Document',
                content: personalMessage,
                occasion: selectedOccasion,
                createdAt: new Date().toISOString()
            }
        });
    };

    const handleDelete = () => {
        Alert.alert(
            'Discard Letter',
            'Are you sure you want to discard this letter?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Discard',
                    style: 'destructive',
                    onPress: () => {
                        setRecipient('');
                        setMessageTitle('');
                        setPersonalMessage('');
                        setSelectedOccasion('anytime');
                    }
                }
            ]
        );
    };

    const renderOccasionIcon = (option: OccasionOption, isSelected: boolean) => {
        const iconColor = isSelected ? '#ED9A9C' : '#999999';
        const iconSize = 20;

        switch (option.iconType) {
            case 'feather':
                return <Feather name={option.iconName as any} size={iconSize} color={iconColor} />;
            case 'material':
                return <MaterialCommunityIcons name={option.iconName as any} size={iconSize} color={iconColor} />;
            case 'fa6':
                return <FontAwesome6 name={option.iconName} size={iconSize} color={iconColor} />;
            default:
                return null;
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FDF9F4' }} edges={['top', 'bottom']}>

            {/* Elegant Figma Header */}
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 20, marginTop: 12, paddingVertical: 18, backgroundColor: '#FFFFFF', borderRadius: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.02, shadowRadius: 10, elevation: 2 }}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{ width: 40, height: 40, marginLeft: 16, borderRadius: 20, borderWidth: 1, borderColor: '#FEEBEB', backgroundColor: '#FFFDFB', justifyContent: 'center', alignItems: 'center' }}
                >
                    <Feather name="arrow-left" size={18} color="#ED9A9C" />
                </TouchableOpacity>

                <Text style={{ fontSize: 18, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Written letter</Text>

                <TouchableOpacity
                    onPress={() => Alert.alert('Information', 'Write a letter to be delivered to your loved ones at a designated future event.')}
                    style={{ width: 40, height: 40, marginRight: 12, justifyContent: 'center', alignItems: 'center' }}
                >
                    <Feather name="info" size={20} color="#ED9A9C" />
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 80 }}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Leave a Lasting Memory Card */}
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2, marginBottom: 12 }}>
                        <View style={{ width: 46, height: 46, borderRadius: 12, backgroundColor: '#FFF5F5', borderWidth: 1, borderColor: '#FEEBEB', justifyContent: 'center', alignItems: 'center', marginRight: 16 }}>
                            <Feather name="mail" size={20} color="#ED9A9C" />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontSize: 15, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginBottom: 4 }}>Leave a Lasting Memory</Text>
                            <Text style={{ fontSize: 12, fontFamily: 'InterRegular', color: '#666666', lineHeight: 18 }}>
                                This message will be securely stored and delivered to your loved one at the time you specify.
                            </Text>
                        </View>
                    </View>

                    {/* Form Fields Card */}
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2, marginBottom: 12 }}>
                        {/* To Field */}
                        <View style={{ marginBottom: 20 }}>
                            <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>To</Text>
                            <TextInput
                                placeholder="e.g., Happy 18th Birthday, Sarah"
                                placeholderTextColor="#C7C7CD"
                                value={recipient}
                                onChangeText={setRecipient}
                                style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB' }}
                            />
                        </View>

                        {/* Message Title Field */}
                        <View>
                            <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>Message Title</Text>
                            <TextInput
                                placeholder="Enter recipient's name"
                                placeholderTextColor="#C7C7CD"
                                value={messageTitle}
                                onChangeText={setMessageTitle}
                                style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB' }}
                            />
                        </View>
                    </View>

                    {/* Occasion Selection Card */}
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2, marginBottom: 12 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>WHEN SHOULD THIS BE OPENED?</Text>
                            <TouchableOpacity style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                                <Feather name="minus" size={14} color="#ED9A9C" />
                            </TouchableOpacity>
                        </View>

                        {/* Occasions Grid */}
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                            {OCCASIONS.map((option) => {
                                const isSelected = selectedOccasion === option.id;
                                return (
                                    <TouchableOpacity
                                        key={option.id}
                                        onPress={() => setSelectedOccasion(option.id)}
                                        style={{
                                            width: '48%',
                                            backgroundColor: isSelected ? '#FEEBEB' : '#F9F5EF',
                                            borderWidth: 1,
                                            borderColor: isSelected ? '#F9C7C9' : 'transparent',
                                            borderRadius: 16,
                                            paddingVertical: 16,
                                            paddingHorizontal: 12,
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            marginBottom: 12,
                                            shadowColor: isSelected ? '#ED9A9C' : '#000',
                                            shadowOffset: { width: 0, height: isSelected ? 4 : 0 },
                                            shadowOpacity: isSelected ? 0.08 : 0,
                                            shadowRadius: 6,
                                        }}
                                    >
                                        <View style={{
                                            width: 32,
                                            height: 32,
                                            borderRadius: 10,
                                            backgroundColor: '#FFFFFF',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            marginRight: 10,
                                            shadowColor: '#000',
                                            shadowOffset: { width: 0, height: 2 },
                                            shadowOpacity: 0.03,
                                            shadowRadius: 4,
                                            elevation: 1
                                        }}>
                                            {renderOccasionIcon(option, isSelected)}
                                        </View>
                                        <Text style={{
                                            fontSize: 12,
                                            fontFamily: isSelected ? 'InterSemiBold' : 'InterMedium',
                                            color: isSelected ? '#ED9A9C' : '#1A1A1A',
                                            flex: 1
                                        }}>
                                            {option.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>

                    {/* Personal Message Card */}
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2, marginBottom: 10 }}>
                        <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>Personal Message</Text>
                        <TextInput
                            placeholder="Write your heartfelt message here..."
                            placeholderTextColor="#C7C7CD"
                            multiline={true}
                            numberOfLines={6}
                            value={personalMessage}
                            onChangeText={setPersonalMessage}
                            textAlignVertical="top"
                            style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, padding: 16, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB', height: 130 }}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            {/* Bottom Actions Floating Bar */}
            <View style={{ position: 'absolute', bottom: 20, left: 20, right: 20, height: 74, backgroundColor: '#FFFFFF', borderRadius: 37, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.06, shadowRadius: 15, elevation: 10 }}>
                {/* Save Button */}
                <TouchableOpacity
                    onPress={handleSave}
                    disabled={isSaving}
                    style={{ flex: 1, height: 50, borderRadius: 25, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#EDE8E0' }}
                >
                    {isSaving ? (
                        <ActivityIndicator size="small" color="#1A1A1A" />
                    ) : (
                        <Text style={{ fontSize: 15, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Save</Text>
                    )}
                </TouchableOpacity>

                {/* Schedule Button */}
                <TouchableOpacity
                    onPress={handleSchedule}
                    style={{ flex: 1, height: 50, borderRadius: 25, overflow: 'hidden', justifyContent: 'center', alignItems: 'center', shadowColor: '#F3B9BC', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, marginLeft: 12 }}
                >
                    <LinearGradient
                        colors={['#F2BBBD', '#F3DDD7']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0, y: 1 }}
                        style={{ height: '100%', width: '100%', justifyContent: 'center', alignItems: 'center' }}
                    >
                        <Text style={{ fontSize: 15, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Schedule</Text>
                    </LinearGradient>


                </TouchableOpacity>

                {/* Delete Button */}
                <TouchableOpacity
                    onPress={handleDelete}
                    style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#EDE8E0', marginLeft: 12 }}
                >
                    <Feather name="trash-2" size={18} color="#ED9A9C" />
                </TouchableOpacity>
            </View>

        </SafeAreaView >
    );
};
