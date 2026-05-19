import PrimaryButton from "@/app/components/PrimaryButton";
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Alert, Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCalendarViewModel, DAYS_DATA, CalendarDay } from '../../Hooks/useCalendarViewModel';

const { width } = Dimensions.get('window');

export default function Calendar() {
    const {
        selectedDay,
        isSaving,
        handleSelectDay,
        handleScheduleConfirm,
        navigation
    } = useCalendarViewModel();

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

                <PrimaryButton
                    title="Schedule"
                    onPress={handleScheduleConfirm}
                    style={[styles.scheduleButtonContainer, { elevation: 0, shadowOpacity: 0 }]}
                    textStyle={{ fontSize: 15, fontFamily: 'InterSemiBold' }}
                />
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
