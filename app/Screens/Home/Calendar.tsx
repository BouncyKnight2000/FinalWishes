import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Alert, Dimensions, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collection, addDoc } from 'firebase/firestore';
import { db, auth } from '../../firebaseConfig';
import { AppStackParamList } from '../../AppNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const { width } = Dimensions.get('window');

interface CalendarDay {
    day: number;
    currentMonth: boolean;
}

const DAYS_DATA: CalendarDay[] = [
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

export default function Calendar() {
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

    const cellWidth = (width - 80) / 7;

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FAF6F0' }} edges={['top', 'bottom']}>
            {/* 1. HEADER CARD */}
            <View style={styles.headerCard}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <Feather name="arrow-left" size={18} color="#ED9A9C" />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Schedule</Text>

                <TouchableOpacity
                    onPress={() => Alert.alert('Information', 'Select a date from the calendar to schedule your letter release.')}
                    style={styles.infoButton}
                >
                    <Feather name="info" size={20} color="#ED9A9C" />
                </TouchableOpacity>
            </View>

            {/* 2. CALENDAR BODY CARD */}
            <View style={styles.calendarCard}>
                {/* Month/Year selector header */}
                <View style={styles.monthHeaderRow}>
                    <Text style={styles.monthLabel}>MAY 2025</Text>
                    <View style={styles.navigationRow}>
                        <TouchableOpacity style={{ marginRight: 24 }}>
                            <Feather name="chevron-left" size={20} color="#1A1A1A" />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Feather name="chevron-right" size={20} color="#D9D9D9" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Weekday labels */}
                <View style={styles.weekLabelsRow}>
                    {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((label, idx) => (
                        <Text key={idx} style={[styles.weekLabelText, { width: cellWidth }]}>
                            {label}
                        </Text>
                    ))}
                </View>

                {/* Grid of Days */}
                <View style={styles.daysGrid}>
                    {DAYS_DATA.map((dayItem, idx) => {
                        const isSelected = dayItem.currentMonth && dayItem.day === selectedDay;
                        return (
                            <TouchableOpacity
                                key={idx}
                                activeOpacity={dayItem.currentMonth ? 0.7 : 1}
                                onPress={() => handleSelectDay(dayItem)}
                                style={[
                                    styles.dayCell,
                                    {
                                        width: cellWidth,
                                        height: (cellWidth * 4) / 3,
                                    },
                                    isSelected && styles.dayCellSelected,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.dayText,
                                        !dayItem.currentMonth && styles.dayTextDisabled,
                                        isSelected && styles.dayTextSelected,
                                    ]}
                                >
                                    {dayItem.day}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>

            {/* 3. BOTTOM ACTIONS CARD */}
            <View style={styles.bottomCard}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.cancelButton}
                >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={handleScheduleConfirm}
                    disabled={isSaving}
                    style={styles.scheduleButtonContainer}
                >
                    <LinearGradient
                        colors={['#F5C7C8', '#E3A3A4']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.scheduleGradient}
                    >
                        {isSaving ? (
                            <ActivityIndicator size="small" color="#FFFFFF" />
                        ) : (
                            <Text style={styles.scheduleButtonText}>Schedule</Text>
                        )}
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    headerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: 20,
        marginTop: 12,
        paddingVertical: 16,
        paddingHorizontal: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.02,
        shadowRadius: 10,
        elevation: 2,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FDF3F1',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: 'InterSemiBold',
        color: '#1A1A1A',
        textAlign: 'center',
    },
    infoButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    calendarCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        paddingHorizontal: 20,
        paddingVertical: 24,
        marginHorizontal: 20,
        marginTop: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.02,
        shadowRadius: 12,
        elevation: 2,
    },
    monthHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    monthLabel: {
        fontSize: 15,
        fontFamily: 'InterBold',
        color: '#1A1A1A',
        letterSpacing: 0.5,
    },
    navigationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    weekLabelsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    weekLabelText: {
        fontSize: 13,
        fontFamily: 'InterMedium',
        color: '#888888',
        textAlign: 'center',
    },
    daysGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    dayCell: {
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 0.5,
        borderColor: '#F7ECE6',
        backgroundColor: '#FFFFFF',
    },
    dayCellSelected: {
        backgroundColor: '#F3D2D3',
        borderColor: '#1A1A1A',
        borderWidth: 1.5,
    },
    dayText: {
        fontSize: 14,
        fontFamily: 'InterRegular',
        color: '#1A1A1A',
    },
    dayTextDisabled: {
        color: '#E6E0DB',
    },
    dayTextSelected: {
        fontFamily: 'InterSemiBold',
        color: '#1A1A1A',
    },
    bottomCard: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        height: 84,
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.04,
        shadowRadius: 15,
        elevation: 8,
    },
    cancelButton: {
        width: '46%',
        height: 50,
        borderRadius: 25,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EDE8E0',
    },
    cancelButtonText: {
        fontSize: 15,
        fontFamily: 'InterSemiBold',
        color: '#1A1A1A',
    },
    scheduleButtonContainer: {
        width: '48%',
        height: 50,
        borderRadius: 25,
        overflow: 'hidden',
        shadowColor: '#E3A3A4',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 4,
    },
    scheduleGradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    scheduleButtonText: {
        fontSize: 15,
        fontFamily: 'InterSemiBold',
        color: '#1A1A1A',
    },
});
