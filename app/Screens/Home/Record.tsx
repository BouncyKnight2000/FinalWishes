import { useRecordViewModel } from '@/app/Hooks/useRecordViewModel';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { Alert, Dimensions, Text, TouchableOpacity, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { homeImages } from '@/app/image';
import { CameraView } from 'expo-camera';
import { Video, ResizeMode } from 'expo-av';

const { width, height } = Dimensions.get('window');

export const RecordScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const vm = useRecordViewModel();

    // Generate path points dynamically based on phase to create animated wave flowing effect (Audio Mode)
    const drawSineWave = (amplitude: number, frequency: number, phase: number) => {
        const points: string[] = [];
        const waveWidth = width * 0.8;
        const centerY = 30; // center of Svg box

        for (let x = 0; x <= waveWidth; x += 2) {
            const y = centerY + Math.sin((x * frequency) + phase) * amplitude;
            if (x === 0) {
                points.push(`M ${x} ${y}`);
            } else {
                points.push(`L ${x} ${y}`);
            }
        }
        return points.join(' ');
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FDF9F4' }} edges={['top', 'bottom']}>

            {/* Header matching other screens */}
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 20, marginTop: 12, paddingVertical: 18, backgroundColor: '#FFFFFF', borderRadius: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.02, shadowRadius: 10, elevation: 2 }}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{ width: 40, height: 40, marginLeft: 16, borderRadius: 20, borderWidth: 1, borderColor: '#FEEBEB', backgroundColor: '#FFFDFB', justifyContent: 'center', alignItems: 'center' }}
                >
                    <Feather name="arrow-left" size={18} color="#ED9A9C" />
                </TouchableOpacity>

                <Text style={{ fontSize: 18, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Record</Text>

                <TouchableOpacity
                    onPress={() => Alert.alert('Information', vm.mode === 'video' ? 'Frame yourself clearly. Your video memo will be securely stored.' : 'Speak clearly. Your voice memo will be processed and securely stored.')}
                    style={{ width: 40, height: 40, marginRight: 12, justifyContent: 'center', alignItems: 'center' }}
                >
                    <Feather name="info" size={20} color="#ED9A9C" />
                </TouchableOpacity>
            </View>

            {/* DYNAMIC SCREEN LAYOUT SPECIFIC TO AUDIO / VIDEO MODE */}
            {vm.mode === 'video' ? (
                /* ==================== VIDEO MODE RECORDING (IMAGE 1 & IMAGE 2) ==================== */
                <View style={{ flex: 1, justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, paddingBottom: 24 }}>

                    {/* Camera Preview Container (Figma Portrait View) */}
                    <View
                        style={{
                            width: width - 40,
                            height: height * 0.58,
                            borderRadius: 36,
                            overflow: 'hidden',
                            backgroundColor: '#000000',
                            borderWidth: 1,
                            borderColor: '#FAF0E6',
                            position: 'relative',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 10 },
                            shadowOpacity: 0.05,
                            shadowRadius: 12,
                            elevation: 5
                        }}
                    >
                        {vm.isCompleted ? (
                            /* Completed State plays back the actual recorded video or displays mockup if not available */
                            vm.recordedVideoURI ? (
                                <Video
                                    source={{ uri: vm.recordedVideoURI }}
                                    style={{ width: '100%', height: '100%' }}
                                    resizeMode={ResizeMode.COVER}
                                    shouldPlay={vm.isVideoPlaying}
                                    isLooping
                                    useNativeControls={false}
                                />
                            ) : (
                                <Image
                                    source={homeImages.single_person}
                                    style={{ width: '100%', height: '100%', opacity: vm.isVideoPlaying ? 0.95 : 0.85 }}
                                    resizeMode="cover"
                                />
                            )
                        ) : vm.cameraPermissionGranted ? (
                            /* Live camera viewfinder stream so user can see themselves */
                            <CameraView
                                ref={vm.cameraRef}
                                mode="video"
                                style={{ width: '100%', height: '100%' }}
                                facing="front"
                            />
                        ) : (
                            /* Fallback portrait if permission isn't granted yet */
                            <Image
                                source={homeImages.single_person}
                                style={{ width: '100%', height: '100%' }}
                                resizeMode="cover"
                            />
                        )}

                        {/* Top Overlay: Recording pulsing red dot & time indicator */}
                        {vm.isRecording && (
                            <View
                                style={{
                                    position: 'absolute',
                                    top: 20,
                                    left: 20,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    backgroundColor: 'rgba(0, 0, 0, 0.45)',
                                    paddingHorizontal: 12,
                                    paddingVertical: 6,
                                    borderRadius: 16
                                }}
                            >
                                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF4D4D', marginRight: 8 }} />
                                <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#FFFFFF' }}>
                                    {vm.formatTime(vm.seconds)}
                                </Text>
                            </View>
                        )}

                        {/* Image 2 overlay: Center Play / Pause button when completed */}
                        {vm.isCompleted && (
                            <TouchableOpacity
                                onPress={vm.toggleVideoPlay}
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
                                        name={vm.isVideoPlaying ? "pause" : "play"}
                                        size={16}
                                        color="#1A1A1A"
                                        style={{ marginLeft: vm.isVideoPlaying ? 0 : 2 }}
                                    />
                                </View>
                            </TouchableOpacity>
                        )}
                    </View>

                    {/* Bottom Controls Specific to Video Recording Lifecycle */}
                    <View style={{ width: '100%', alignItems: 'center', paddingBottom: 10 }}>
                        {vm.isCompleted ? (
                            /* Image 2 bottom state: Completed (Delete vs. Save) */
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', width: '80%' }}>
                                {/* Delete Button */}
                                <View style={{ alignItems: 'center' }}>
                                    <TouchableOpacity
                                        onPress={vm.deleteRecording}
                                        style={{ width: 58, height: 58, borderRadius: 29, borderWidth: 1, borderColor: '#FAF0E6', justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}
                                    >
                                        <Feather name="trash-2" size={20} color="#ED9A9C" />
                                    </TouchableOpacity>
                                    <Text style={{ fontSize: 12, fontFamily: 'InterMedium', color: '#666666', marginTop: 8 }}>Delete</Text>
                                </View>

                                {/* Save Button */}
                                <View style={{ alignItems: 'center' }}>
                                    <TouchableOpacity
                                        onPress={vm.saveRecording}
                                        style={{ width: 58, height: 58, borderRadius: 29, borderWidth: 1, borderColor: '#FAF0E6', justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}
                                    >
                                        <Feather name="check" size={22} color="#4CD964" />
                                    </TouchableOpacity>
                                    <Text style={{ fontSize: 12, fontFamily: 'InterMedium', color: '#666666', marginTop: 8 }}>Save</Text>
                                </View>
                            </View>
                        ) : vm.isRecording ? (
                            /* Active Recording bottom state: Stop Button */
                            <View style={{ alignItems: 'center' }}>
                                <TouchableOpacity
                                    onPress={vm.stopRecordingVideo}
                                    activeOpacity={0.8}
                                    style={{
                                        width: 100,
                                        height: 100,
                                        borderRadius: 50,
                                        backgroundColor: '#FDE1E2',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        shadowColor: '#ED9A9C',
                                        shadowOffset: { width: 0, height: 4 },
                                        shadowOpacity: 0.2,
                                        shadowRadius: 10,
                                        elevation: 5
                                    }}
                                >
                                    <View style={{ width: 28, height: 28, borderRadius: 4, backgroundColor: '#FF4D4D' }} />
                                </TouchableOpacity>
                                <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginTop: 12 }}>Stop</Text>
                            </View>
                        ) : (
                            /* Image 1 bottom state: Start Ready (Gallery, Start, Save/Flip) */
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', width: '90%' }}>
                                {/* Gallery Button */}
                                <View style={{ alignItems: 'center' }}>
                                    <TouchableOpacity
                                        onPress={() => Alert.alert('Gallery', 'Browse your device videos to upload.')}
                                        style={{ width: 58, height: 58, borderRadius: 29, borderWidth: 1, borderColor: '#FAF0E6', justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}
                                    >
                                        <Feather name="image" size={20} color="#666666" />
                                    </TouchableOpacity>
                                    <Text style={{ fontSize: 12, fontFamily: 'InterMedium', color: '#666666', marginTop: 8 }}>Gallery</Text>
                                </View>

                                {/* Start Recording Button */}
                                <View style={{ alignItems: 'center' }}>
                                    <TouchableOpacity
                                        onPress={vm.startRecording}
                                        activeOpacity={0.8}
                                        style={{
                                            width: 100,
                                            height: 100,
                                            borderRadius: 50,
                                            backgroundColor: '#FDE1E2',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            shadowColor: '#ED9A9C',
                                            shadowOffset: { width: 0, height: 4 },
                                            shadowOpacity: 0.2,
                                            shadowRadius: 10,
                                            elevation: 5
                                        }}
                                    >
                                        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFFFFF' }} />
                                    </TouchableOpacity>
                                    <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginTop: 12 }}>Start</Text>
                                </View>

                                {/* Flip / Sync Button */}
                                <View style={{ alignItems: 'center' }}>
                                    <TouchableOpacity
                                        onPress={() => Alert.alert('Flip Camera', 'Successfully toggled between front and rear cameras!')}
                                        style={{ width: 58, height: 58, borderRadius: 29, borderWidth: 1, borderColor: '#FAF0E6', justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}
                                    >
                                        <Feather name="refresh-cw" size={18} color="#666666" />
                                    </TouchableOpacity>
                                    <Text style={{ fontSize: 12, fontFamily: 'InterMedium', color: '#666666', marginTop: 8 }}>Save</Text>
                                </View>
                            </View>
                        )}
                    </View>

                </View>
            ) : (
                /* ==================== ORIGINAL AUDIO MODE RECORDING ==================== */
                <View style={{ flex: 1, justifyContent: 'space-between', alignItems: 'center', paddingVertical: 50 }}>

                    {/* Subtitle Indicator */}
                    <View style={{ marginTop: 20 }}>
                        <Text style={{ fontSize: 16, fontFamily: 'InterMedium', color: '#666666', textAlign: 'center' }}>
                            {vm.isRecording ? (
                                vm.isPaused ? "Paused" : (vm.soundDetected ? "Recording... (Voice detected)" : "Recording... (Silence)")
                            ) : "Record"}
                        </Text>
                    </View>

                    {/* Wave / Middle Divider Section */}
                    <View style={{ width: '100%', height: 60, justifyContent: 'center', alignItems: 'center' }}>
                        {vm.isRecording && vm.soundDetected && !vm.isPaused ? (
                            <View style={{ width: width * 0.8, height: 60, justifyContent: 'center' }}>
                                <Svg width={width * 0.8} height={60}>
                                    {/* Wave 1 - Main high amplitude wave */}
                                    <Path
                                        d={drawSineWave(12, 0.03, vm.wavePhase)}
                                        fill="none"
                                        stroke="#ED9A9C"
                                        strokeWidth={2}
                                        opacity={0.85}
                                    />
                                    {/* Wave 2 - Overlapping shifted secondary wave */}
                                    <Path
                                        d={drawSineWave(8, 0.02, vm.wavePhase + Math.PI * 0.6)}
                                        fill="none"
                                        stroke="#ED9A9C"
                                        strokeWidth={1.5}
                                        opacity={0.35}
                                    />
                                </Svg>
                            </View>
                        ) : (
                            // Static thin line divider from Image 1 when silent or paused
                            <View style={{ width: '80%', height: 1, backgroundColor: '#F9EDE9' }} />
                        )}
                    </View>

                    {/* Large Time Indicator */}
                    <View>
                        <Text style={{ fontSize: 44, fontFamily: 'InterMedium', color: '#1A1A1A', letterSpacing: 1 }}>
                            {vm.formatTime(vm.seconds)}
                        </Text>
                    </View>

                    {/* Bottom Controls Area */}
                    <View style={{ width: '100%', alignItems: 'center', paddingBottom: 20 }}>
                        {!vm.isRecording ? (
                            // Image 1: Start Button State
                            <View style={{ alignItems: 'center' }}>
                                <TouchableOpacity
                                    onPress={vm.startRecording}
                                    activeOpacity={0.8}
                                    style={{
                                        width: 100,
                                        height: 100,
                                        borderRadius: 50,
                                        backgroundColor: '#FDE1E2',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        shadowColor: '#ED9A9C',
                                        shadowOffset: { width: 0, height: 4 },
                                        shadowOpacity: 0.2,
                                        shadowRadius: 10,
                                        elevation: 5
                                    }}
                                >
                                    <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFFFFF' }} />
                                </TouchableOpacity>
                                <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginTop: 12 }}>
                                    Start
                                </Text>
                            </View>
                        ) : (
                            // Image 2: Recording State Controls (Delete, Pause, Save)
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', width: '80%' }}>
                                {/* Delete Control */}
                                <View style={{ alignItems: 'center' }}>
                                    <TouchableOpacity
                                        onPress={vm.deleteRecording}
                                        style={{
                                            width: 58,
                                            height: 58,
                                            borderRadius: 29,
                                            backgroundColor: '#FFFFFF',
                                            borderWidth: 1,
                                            borderColor: '#FAF0E6',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            shadowColor: '#000',
                                            shadowOffset: { width: 0, height: 3 },
                                            shadowOpacity: 0.04,
                                            shadowRadius: 6,
                                            elevation: 2
                                        }}
                                    >
                                        <Feather name="trash-2" size={20} color="#1A1A1A" />
                                    </TouchableOpacity>
                                    <Text style={{ fontSize: 12, fontFamily: 'InterMedium', color: '#666666', marginTop: 8 }}>
                                        Delete
                                    </Text>
                                </View>

                                {/* Pause/Resume Control */}
                                <View style={{ alignItems: 'center' }}>
                                    <TouchableOpacity
                                        onPress={vm.togglePause}
                                        activeOpacity={0.8}
                                        style={{
                                            width: 100,
                                            height: 100,
                                            borderRadius: 50,
                                            backgroundColor: '#FDE1E2',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            shadowColor: '#ED9A9C',
                                            shadowOffset: { width: 0, height: 4 },
                                            shadowOpacity: 0.2,
                                            shadowRadius: 10,
                                            elevation: 5
                                        }}
                                    >
                                        <Feather name={vm.isPaused ? "play" : "pause"} size={28} color="#FFFFFF" />
                                    </TouchableOpacity>
                                    <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginTop: 12 }}>
                                        {vm.isPaused ? "Resume" : "Pause"}
                                    </Text>
                                </View>

                                {/* Save Control */}
                                <View style={{ alignItems: 'center' }}>
                                    <TouchableOpacity
                                        onPress={vm.saveRecording}
                                        style={{
                                            width: 58,
                                            height: 58,
                                            borderRadius: 29,
                                            backgroundColor: '#FFFFFF',
                                            borderWidth: 1,
                                            borderColor: '#FAF0E6',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            shadowColor: '#000',
                                            shadowOffset: { width: 0, height: 3 },
                                            shadowOpacity: 0.04,
                                            shadowRadius: 6,
                                            elevation: 2
                                        }}
                                    >
                                        <Feather name="check" size={22} color="#1A1A1A" />
                                    </TouchableOpacity>
                                    <Text style={{ fontSize: 12, fontFamily: 'InterMedium', color: '#666666', marginTop: 8 }}>
                                        Save
                                    </Text>
                                </View>
                            </View>
                        )}
                    </View>

                </View>
            )}

        </SafeAreaView>
    );
};
export default RecordScreen;
