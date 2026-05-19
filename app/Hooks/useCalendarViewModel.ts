import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { addDoc, collection } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';
import { AppStackParamList } from '../AppNavigator';

export interface CalendarDay {
    day: number;
    currentMonth: boolean;
}

export const DAYS_DATA: CalendarDay[] = [
    // Row 1
    { day: 1, currentMonth: true },
    { day: 2, currentMonth: true },
    { day: 3, currentMonth: true },
    { day: 4, currentMonth: true },
    { day: 5, currentMonth: true },
    { day: 6, currentMonth: true },
    { day: 7, currentMonth: true },
    // Row 2
    { day: 8, currentMonth: true },
    { day: 9, currentMonth: true },
    { day: 10, currentMonth: true },
    { day: 11, currentMonth: true },
    { day: 12, currentMonth: true },
    { day: 13, currentMonth: true },
    { day: 14, currentMonth: true },
    // Row 3
    { day: 15, currentMonth: true },
    { day: 16, currentMonth: true },
    { day: 17, currentMonth: true },
    { day: 18, currentMonth: true }, // Will be selected by default
    { day: 19, currentMonth: true },
    { day: 20, currentMonth: true },
    { day: 21, currentMonth: true },
    // Row 4
    { day: 22, currentMonth: true },
    { day: 23, currentMonth: true },
    { day: 24, currentMonth: true },
    { day: 25, currentMonth: true },
    { day: 26, currentMonth: true },
    { day: 27, currentMonth: true },
    { day: 28, currentMonth: true },
    // Row 5
    { day: 29, currentMonth: true },
    { day: 30, currentMonth: true },
    { day: 31, currentMonth: true },
    { day: 1, currentMonth: false }, // Next month greyed out
    { day: 2, currentMonth: false },
    { day: 3, currentMonth: false },
    { day: 4, currentMonth: false },
];

export const useCalendarViewModel = () => {
    const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
    const route = useRoute<any>();
    const pendingMessage = route.params?.pendingMessage;
    const [selectedDay, setSelectedDay] = useState<number>(18);
    const [isSaving, setIsSaving] = useState(false);

    const handleSelectDay = (day: CalendarDay) => {
        if (day.currentMonth) {
            setSelectedDay(day.day);
        }
    };

    const handleScheduleConfirm = () => {
        if (!pendingMessage) {
            Alert.alert('Error', 'No message data received to schedule.');
            return;
        }

        Alert.alert(
            'Confirm Schedule',
            `Are you sure you want to schedule this message for May ${selectedDay}, 2025?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Confirm',
                    onPress: async () => {
                        setIsSaving(true);
                        try {
                            const formattedDate = `May ${selectedDay}`;
                            const currentUser = auth.currentUser;
                            await addDoc(collection(db, 'messages'), {
                                ...pendingMessage,
                                date: formattedDate,
                                ownerId: currentUser ? currentUser.uid : null
                            });
                            Alert.alert('Success', `Message successfully scheduled for May ${selectedDay}, 2025!`);
                            navigation.navigate('MainTabBar', { screen: 'Messages' });
                        } catch (e) {
                            console.error('Error saving scheduled message:', e);
                            Alert.alert('Error', 'Failed to schedule the message.');
                        } finally {
                            setIsSaving(false);
                        }
                    }
                }
            ]
        );
    };

    return {
        selectedDay,
        setSelectedDay,
        isSaving,
        handleSelectDay,
        handleScheduleConfirm,
        pendingMessage,
        navigation
    };
};
