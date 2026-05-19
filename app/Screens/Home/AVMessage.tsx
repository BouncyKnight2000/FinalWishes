import { useAudioMessageViewModel } from '@/app/Hooks/useAudioMessageViewModel';
import { homeImages } from '@/app/image';
import { Feather, FontAwesome6, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ResizeMode, Video } from 'expo-av';
import React from 'react';
import { ActivityIndicator, Alert, Dimensions, Image, ScrollView, Text, TextInput, TouchableOpacity, View, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface OccasionOption {
    id: string;
    label: string;
    iconType: 'feather' | 'material' | 'fa6';
    iconName: string;
}

const OCCASIONS: OccasionOption[] = [
    { id: 'wedding', label: 'Wedding Day', iconType: 'material', iconName: 'ring' },
    { id: 'graduation', label: 'Graduation', iconType: 'material', iconName: 'school-outline' },
    { id: 'birthday', label: 'Birthday', iconType: 'material', iconName: 'cake-variant-outline' },
    { id: 'child', label: 'Birth of Child', iconType: 'material', iconName: 'baby-carriage' },
    { id: 'anniversary', label: 'Anniversary', iconType: 'feather', iconName: 'gift' },
    { id: 'anytime', label: 'Open Anytime', iconType: 'material', iconName: 'email-open-outline' },
];

export const AVMessage = () => {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const vm = useAudioMessageViewModel();
    const mode = route.params?.mode ?? 'audio'; // 'audio' or 'video'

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


            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 12 }}
                    showsVerticalScrollIndicator={false}
                >
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, paddingVertical: 18, backgroundColor: '#FFFFFF', borderRadius: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.02, shadowRadius: 10, elevation: 2, marginBottom: 12 }}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={{ width: 40, height: 40, marginLeft: 16, borderRadius: 20, borderWidth: 1, borderColor: '#FEEBEB', backgroundColor: '#FFFDFB', justifyContent: 'center', alignItems: 'center' }}
                    >
                        <Image source={require('@/assets/icons/arrow-left.png')} style={{ width: 18, height: 18, tintColor: '#ED9A9C' }} resizeMode="contain" />
                    </TouchableOpacity>

                    <Text style={{ fontSize: 18, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>{mode === 'video' ? 'Video message' : 'Audio message'}</Text>

                    <TouchableOpacity
                        onPress={() => Alert.alert('Information', mode === 'video' ? 'Record a video message to be delivered to your loved ones at a designated future event.' : 'Record an audio message to be delivered to your loved ones at a designated future event.')}
                        style={{ width: 40, height: 40, marginRight: 12, justifyContent: 'center', alignItems: 'center' }}
                    >
                        <Image source={require('@/assets/icons/info-circle.png')} style={{ width: 20, height: 20, tintColor: '#ED9A9C' }} resizeMode="contain" />
                    </TouchableOpacity>
                </View>
                {/* Voice/Video Message Info Card */}
                <View style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2, marginBottom: 12 }}>
                    <View style={{ width: 46, height: 46, borderRadius: 12, backgroundColor: '#FFF5F5', borderWidth: 1, borderColor: '#FEEBEB', justifyContent: 'center', alignItems: 'center', marginRight: 16 }}>
                        <Image source={require('@/assets/icons/heart.png')} style={{ width: 20, height: 20, tintColor: '#ED9A9C' }} resizeMode="contain" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 15, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginBottom: 4 }}>{'Leave a Lasting Memory'}</Text>
                        <Text style={{ fontSize: 12, fontFamily: 'InterRegular', color: '#666666', lineHeight: 18 }}>
                            {'This message will be securely stored and delivered to your loved one at the time you specify.'}
                        </Text>
                    </View>
                </View>

                {/* Form Fields Card */}
                <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2, marginBottom: 12 }}>
                    {/* To Field */}
                    <View style={{ marginBottom: 20 }}>
                        <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>To</Text>
                        <TextInput
                            placeholder="Enter recipient's name"
                            placeholderTextColor="#C7C7CD"
                            value={vm.recipient}
                            onChangeText={vm.setRecipient}
                            style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB' }}
                        />
                    </View>

                    {/* Message Title Field */}
                    <View>
                        <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>Message Title</Text>
                        <TextInput
                            placeholder="e.g., Happy Graduation, Michael"
                            placeholderTextColor="#C7C7CD"
                            value={vm.messageTitle}
                            onChangeText={vm.setMessageTitle}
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
                            const isSelected = vm.selectedOccasion === option.id;
                            return (
                                <TouchableOpacity
                                    key={option.id}
                                    onPress={() => vm.setSelectedOccasion(option.id)}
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

                {/* Gorgeous Audio Player Preview Card / Start Recording (Figma Screenshot Accurate) */}
                {vm.hasRecordedAudio ? (
                    mode === 'video' ? (
                        /* ==================== HIGH-FIDELITY VIDEO MESSAGING SAVED LAYOUT (TWO CARDS) ==================== */
                        <View style={{ marginBottom: 16 }}>
                            {/* Card 1: Large Video Thumbnail with Concentric Play Button */}
                            <View
                                style={{
                                    width: '100%',
                                    height: 220,
                                    borderRadius: 28,
                                    overflow: 'hidden',
                                    backgroundColor: '#000000',
                                    position: 'relative',
                                    borderWidth: 1,
                                    borderColor: '#FAF0E6',
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 8 },
                                    shadowOpacity: 0.02,
                                    shadowRadius: 12,
                                    elevation: 2,
                                    marginBottom: 16
                                }}
                            >
                                {vm.recordedURI ? (
                                    <Video
                                        source={{ uri: vm.recordedURI }}
                                        style={{ width: '100%', height: '100%' }}
                                        resizeMode={ResizeMode.COVER}
                                        shouldPlay={vm.isReplaying}
                                        isLooping
                                        useNativeControls={false}
                                        onPlaybackStatusUpdate={(status) => {
                                            if (status.isLoaded) {
                                                vm.setReplayTime(Math.floor(status.positionMillis / 1000));
                                                if (status.didJustFinish) {
                                                    vm.setIsReplaying(false);
                                                }
                                            }
                                        }}
                                    />
                                ) : (
                                    <Image
                                        source={homeImages.single_person}
                                        style={{ width: '100%', height: '100%', opacity: 0.9 }}
                                        resizeMode="cover"
                                    />
                                )}

                                {/* Concentric Play Button Overlay matching screenshot perfectly */}
                                <TouchableOpacity
                                    onPress={vm.toggleReplay}
                                    activeOpacity={0.85}
                                    style={{
                                        position: 'absolute',
                                        alignSelf: 'center',
                                        top: '50%',
                                        marginTop: -30,
                                        width: 60,
                                        height: 60,
                                        borderRadius: 30,
                                        borderWidth: 1.5,
                                        borderColor: '#FFFFFF',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        shadowColor: '#000',
                                        shadowOffset: { width: 0, height: 4 },
                                        shadowOpacity: 0.15,
                                        shadowRadius: 6,
                                        elevation: 5
                                    }}
                                >
                                    <View
                                        style={{
                                            width: 42,
                                            height: 42,
                                            borderRadius: 21,
                                            backgroundColor: '#FFFFFF',
                                            justifyContent: 'center',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <Feather
                                            name={vm.isReplaying ? "pause" : "play"}
                                            size={16}
                                            color="#1A1A1A"
                                            style={{ marginLeft: vm.isReplaying ? 0 : 2 }}
                                        />
                                    </View>
                                </TouchableOpacity>
                            </View>

                            {/* Card 2: Pill Progress Container */}
                            <View
                                style={{
                                    backgroundColor: '#FFFFFF',
                                    borderRadius: 36,
                                    paddingHorizontal: 20,
                                    paddingVertical: 14,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 8 },
                                    shadowOpacity: 0.02,
                                    shadowRadius: 12,
                                    elevation: 2,
                                    borderWidth: 1,
                                    borderColor: '#FAF0E6'
                                }}
                            >
                                {/* Left Concentric Video Icon */}
                                <View
                                    style={{
                                        width: 58,
                                        height: 58,
                                        borderRadius: 29,
                                        backgroundColor: '#FFFFFF',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        borderWidth: 1,
                                        borderColor: '#FEEBEB',
                                        shadowColor: '#000',
                                        shadowOffset: { width: 0, height: 2 },
                                        shadowOpacity: 0.03,
                                        shadowRadius: 4,
                                    }}
                                >
                                    <View
                                        style={{
                                            width: 36,
                                            height: 36,
                                            borderRadius: 18,
                                            backgroundColor: '#FAF5EE',
                                            justifyContent: 'center',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <Feather name="video" size={16} color="#ED9A9C" />
                                    </View>
                                </View>

                                {/* Recorded Timeline and duration */}
                                <View style={{ flex: 1, marginLeft: 16 }}>
                                    <Text style={{ fontSize: 15, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginBottom: 6 }}>Recorded</Text>
                                    <View style={{ height: 4, backgroundColor: '#FAF0E6', borderRadius: 2, width: '90%', overflow: 'hidden', position: 'relative' }}>
                                        <View style={{
                                            position: 'absolute',
                                            left: 0,
                                            top: 0,
                                            bottom: 0,
                                            width: `${vm.recordedDuration > 0 ? (vm.replayTime / vm.recordedDuration) * 100 : 0}%`,
                                            backgroundColor: '#ED9A9C',
                                            borderRadius: 2
                                        }} />
                                    </View>
                                    <Text style={{ fontSize: 11, fontFamily: 'InterRegular', color: '#888888', marginTop: 6 }}>
                                        {vm.isReplaying ? vm.formatTime(vm.replayTime) : vm.formatTime(vm.recordedDuration)}
                                    </Text>
                                </View>

                                {/* Right Delete trash button inside circular container */}
                                <TouchableOpacity
                                    onPress={vm.deleteRecordedAudio}
                                    activeOpacity={0.8}
                                    style={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: 24,
                                        backgroundColor: '#FDE1E2',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        shadowColor: '#FDE1E2',
                                        shadowOffset: { width: 0, height: 3 },
                                        shadowOpacity: 0.2,
                                        shadowRadius: 6,
                                        elevation: 2
                                    }}
                                >
                                    <Feather name="trash-2" size={16} color="#FF4D4D" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ) : (
                        /* ==================== ORIGINAL AUDIO MESSAGE SAVED LAYOUT ==================== */
                        <View
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderRadius: 36,
                                paddingHorizontal: 24,
                                paddingVertical: 18,
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 8 },
                                shadowOpacity: 0.02,
                                shadowRadius: 12,
                                elevation: 2,
                                marginBottom: 16,
                                borderWidth: 1,
                                borderColor: '#FAF0E6'
                            }}
                        >
                            {/* Concentric Replay Circles */}
                            <TouchableOpacity
                                onPress={vm.toggleReplay}
                                activeOpacity={0.8}
                                style={{
                                    width: 72,
                                    height: 72,
                                    borderRadius: 36,
                                    backgroundColor: '#FFFFFF',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderWidth: 1,
                                    borderColor: '#FEEBEB',
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 2 },
                                    shadowOpacity: 0.03,
                                    shadowRadius: 4,
                                }}
                            >
                                <View style={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: 22,
                                    backgroundColor: '#FAF5EE',
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}>
                                    <Feather name={vm.isReplaying ? "pause" : "play"} size={16} color="#ED9A9C" style={{ marginLeft: vm.isReplaying ? 0 : 2 }} />
                                </View>
                            </TouchableOpacity>

                            {/* Recorded Waveform / Video Progress & Timestamps */}
                            <View style={{ flex: 1, marginLeft: 18 }}>
                                <Text style={{ fontSize: 16, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginBottom: 6 }}>Recorded</Text>

                                <View style={{ flexDirection: 'row', alignItems: 'center', height: 20 }}>
                                    {[6, 12, 8, 16, 10, 22, 14, 20, 12, 18, 8, 14, 6, 12, 18, 8, 14, 10, 16, 8, 12].map((height, idx) => {
                                        const totalBars = 21;
                                        const progressPercent = vm.recordedDuration > 0 ? (vm.replayTime / vm.recordedDuration) : 0;
                                        const isActive = idx < progressPercent * totalBars;

                                        return (
                                            <View
                                                key={idx}
                                                style={{
                                                    width: 3,
                                                    height: height,
                                                    borderRadius: 1.5,
                                                    backgroundColor: isActive ? '#ED9A9C' : '#FAF0E6',
                                                    marginHorizontal: 1.2
                                                }}
                                            />
                                        );
                                    })}
                                </View>

                                <Text style={{ fontSize: 13, fontFamily: 'InterRegular', color: '#888888', marginTop: 6 }}>
                                    {vm.isReplaying ? vm.formatTime(vm.replayTime) : vm.formatTime(vm.recordedDuration)}
                                </Text>
                            </View>

                            {/* Right Delete Button inside Pink Circle (Diameter 58) */}
                            <TouchableOpacity
                                onPress={vm.deleteRecordedAudio}
                                activeOpacity={0.8}
                                style={{
                                    width: 58,
                                    height: 58,
                                    borderRadius: 29,
                                    backgroundColor: '#FDE1E2',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    shadowColor: '#FDE1E2',
                                    shadowOffset: { width: 0, height: 3 },
                                    shadowOpacity: 0.2,
                                    shadowRadius: 6,
                                    elevation: 2
                                }}
                            >
                                <Feather name="trash-2" size={18} color="#1A1A1A" />
                            </TouchableOpacity>
                        </View>
                    )
                ) : (
                    /* 4a. Start Recording Card (Figma Screenshot Accurate) */
                    <TouchableOpacity
                        onPress={() => (navigation as any).navigate('Record', { mode })}
                        style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: 36,
                            paddingHorizontal: 24,
                            paddingVertical: 18,
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.02,
                            shadowRadius: 12,
                            elevation: 2,
                            marginBottom: 16,
                            borderWidth: 1,
                            borderColor: '#FAF0E6'
                        }}
                    >
                        {/* Concentric Microphone / Video Circles */}
                        <View style={{
                            width: 72,
                            height: 72,
                            borderRadius: 36,
                            backgroundColor: '#FFFFFF',
                            justifyContent: 'center',
                            alignItems: 'center',
                            borderWidth: 1,
                            borderColor: '#FEEBEB',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.03,
                            shadowRadius: 4,
                        }}>
                            <View style={{
                                width: 44,
                                height: 44,
                                borderRadius: 22,
                                backgroundColor: '#FAF5EE',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}>
                                <Feather name={mode === 'video' ? 'video' : 'mic'} size={18} color="#ED9A9C" />
                            </View>
                        </View>

                        {/* Start Recording Text */}
                        <View style={{ flex: 1, marginLeft: 18 }}>
                            <Text style={{ fontSize: 16, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginBottom: 4 }}>Start Recording</Text>
                            <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666' }}>Not recorded yet</Text>
                        </View>

                        {/* Start Pill Button */}
                        <View
                            style={{
                                width: 80,
                                height: 48,
                                borderRadius: 24,
                                backgroundColor: '#F3B9BC',
                                justifyContent: 'center',
                                alignItems: 'center',
                                shadowColor: '#F3B9BC',
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: 0.3,
                                shadowRadius: 8
                            }}
                        >
                            <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Start</Text>
                        </View>
                    </TouchableOpacity>
                )}
                {/* Bottom Actions Floating Bar */}
                <View style={{ height: 74, backgroundColor: '#FAF6F0', borderRadius: 37, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.06, shadowRadius: 15, elevation: 10 }}>
                    {/* Save Button */}
                    <TouchableOpacity
                        onPress={() => vm.handleSave(mode)}
                        disabled={vm.isSaving}
                        style={{ width: width * 0.26, height: 50, borderRadius: 25, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#EDE8E0' }}
                    >
                        {vm.isSaving ? (
                            <ActivityIndicator size="small" color="#1A1A1A" />
                        ) : (
                            <Text style={{ fontSize: 15, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Save</Text>
                        )}
                    </TouchableOpacity>

                    {/* Schedule Button */}
                    <TouchableOpacity
                        onPress={() => vm.handleSchedule(mode)}
                        style={{ width: width * 0.40, height: 50, borderRadius: 25, overflow: 'hidden', backgroundColor: '#F3B9BC', justifyContent: 'center', alignItems: 'center', shadowColor: '#F3B9BC', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }}
                    >
                        <Text style={{ fontSize: 15, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Schedule</Text>
                    </TouchableOpacity>

                    {/* Delete Button */}
                    <TouchableOpacity
                        onPress={vm.handleDelete}
                        style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#EDE8E0' }}
                    >
                        <Feather name="trash-2" size={18} color="#ED9A9C" />
                    </TouchableOpacity>
                </View>
            </ScrollView>
            </KeyboardAvoidingView>



        </SafeAreaView>
    );
};
export default AVMessage;
