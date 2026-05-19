import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { collection, addDoc } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../AppNavigator';

export const useWrittenLetterViewModel = () => {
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

    return {
        navigation,
        recipient,
        setRecipient,
        messageTitle,
        setMessageTitle,
        personalMessage,
        setPersonalMessage,
        selectedOccasion,
        setSelectedOccasion,
        isSaving,
        handleSave,
        handleSchedule,
        handleDelete
    };
};
