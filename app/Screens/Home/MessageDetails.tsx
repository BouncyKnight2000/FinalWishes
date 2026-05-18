import { AppColors } from "@/app/color";
import { fonts } from "@/FontFamily/Fonts";
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState, useRef, useEffect } from 'react';
import { Audio, Video, ResizeMode } from 'expo-av';
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    StatusBar,
    Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { homeImages } from "@/app/image";

const { width } = Dimensions.get('window');

export default function MessageDetails() {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const { message } = route.params ?? {
        message: {
            title: 'Words of Wisdom for College',
            recipient: 'Michael Jenkins',
            type: 'written',
        }
    };

    const soundRef = useRef<Audio.Sound | null>(null);
    const videoRef = useRef<Video | null>(null);
    const [isReplaying, setIsReplaying] = useState(false);
    const [replayTime, setReplayTime] = useState(0);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);

    // Clean up playback resources on unmount
    useEffect(() => {
        return () => {
            if (soundRef.current) {
                soundRef.current.unloadAsync().catch(() => {});
            }
        };
    }, []);

    const formatTime = (secs: number) => {
        const minutes = Math.floor(secs / 60);
        const seconds = Math.floor(secs % 60);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const togglePlayback = async () => {
        if (!message.mediaUri) {
            Alert.alert('No Media', 'No audio recording found for this message.');
            return;
        }

        try {
            if (isReplaying) {
                if (soundRef.current) {
                    await soundRef.current.pauseAsync();
                }
                setIsReplaying(false);
            } else {
                if (soundRef.current) {
                    await soundRef.current.playAsync();
                    setIsReplaying(true);
                } else {
                    await Audio.setAudioModeAsync({
                        allowsRecordingIOS: false,
                        playsInSilentModeIOS: true,
                    });

                    const { sound } = await Audio.Sound.createAsync(
                        { uri: message.mediaUri },
                        { shouldPlay: true }
                    );
                    soundRef.current = sound;
                    setIsReplaying(true);

                    sound.setOnPlaybackStatusUpdate((status) => {
                        if (status.isLoaded) {
                            if (status.didJustFinish) {
                                setIsReplaying(false);
                                setReplayTime(0);
                                sound.unloadAsync();
                                soundRef.current = null;
                            } else {
                                setReplayTime(Math.floor(status.positionMillis / 1000));
                            }
                        }
                    });
                }
            }
        } catch (e) {
            console.error('Error playing sound:', e);
            Alert.alert('Error', 'Failed to play recorded voice message.');
        }
    };

    // Get initials for MJ avatar bubble
    const initials = message.recipient
        ? message.recipient.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()
        : 'MJ';

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: AppColors.bgColor }} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor="#FAF6F0" />
            
            <View style={{ flex: 1 }}>
                <ScrollView 
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.container}
                >
                    {/* Header matching screenshot */}
                    <View style={styles.header}>
                        <TouchableOpacity 
                            style={styles.headerButton}
                            onPress={() => navigation.goBack()}
                            activeOpacity={0.8}
                        >
                            <Feather name="arrow-left" size={20} color="#ED9A9C" />
                        </TouchableOpacity>
                        
                        <Text style={styles.headerTitle}>Written letter Details</Text>
                        
                        <TouchableOpacity 
                            style={styles.headerButton}
                            activeOpacity={0.8}
                            onPress={() => Alert.alert('Details', 'This screen displays the preserved details of your secure family message.')}
                        >
                            <Feather name="info" size={20} color="#ED9A9C" />
                        </TouchableOpacity>
                    </View>

                    {/* Description Card (Leave a Lasting Memory) */}
                    <View style={styles.descCard}>
                        <View style={styles.descIconBox}>
                            <Feather name="heart" size={20} color="#ED9A9C" />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.descTitle}>Leave a Lasting Memory</Text>
                            <Text style={styles.descBody}>
                                This message will be securely stored and delivered to your loved one at the time you specify.
                            </Text>
                        </View>
                    </View>

                    {/* Middle Main Content Card */}
                    <View style={styles.mainCard}>
                        {/* Section Icon & Title */}
                        <View style={styles.cardHeaderRow}>
                            <View style={styles.bookIconBox}>
                                <Feather name="book-open" size={16} color="#ED9A9C" />
                            </View>
                            <Text style={styles.cardHeaderTitle}>
                                {message.title || (message.type === 'written' ? 'Words of Wisdom for College' : 'Voice of Wisdom for College')}
                            </Text>
                        </View>

                        {/* Recipient Details Bubble */}
                        <View style={styles.recipientBubble}>
                            <View style={styles.avatar}>
                                <Text style={styles.avatarText}>{initials}</Text>
                            </View>
                            <View>
                                <Text style={styles.recipientLabel}>To</Text>
                                <Text style={styles.recipientName}>{message.recipient}</Text>
                            </View>
                        </View>

                        {/* Render Conditional Content Details */}
                        {message.type === 'written' && (
                            /* IMAGE 1 DETAILS: Written Letter Body */
                            <View style={styles.letterBodyContainer}>
                                {message.content ? (
                                    <Text style={styles.letterText}>
                                        {message.content}
                                    </Text>
                                ) : (
                                    <>
                                        <Text style={styles.letterTextBold}>Dear {message.recipient ? message.recipient.split(' ')[0] : 'Michael'},</Text>
                                        <Text style={styles.letterText}>
                                            As you embark on this new journey, I want you to remember a few things. College is not just about the grades you get, but the people you meet and the experiences you have.
                                        </Text>
                                    </>
                                )}
                            </View>
                        )}

                        {message.type === 'audio' && (
                            /* IMAGE 2 DETAILS: Custom Audio Player Capsule Card */
                            <View style={styles.audioPlayerContainer}>
                                <TouchableOpacity 
                                    style={styles.audioPlayButton}
                                    activeOpacity={0.8}
                                    onPress={togglePlayback}
                                >
                                    <Feather 
                                        name={isReplaying ? "pause" : "play"} 
                                        size={14} 
                                        color="#ED9A9C" 
                                        style={{ marginLeft: isReplaying ? 0 : 2 }}
                                    />
                                </TouchableOpacity>

                                <View style={styles.audioMeta}>
                                    <Text style={styles.audioRecordedLabel}>Recorded</Text>
                                    {/* Mock Waveform Dots/Bars */}
                                    <View style={styles.waveformDotsRow}>
                                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((dot, idx) => (
                                            <View 
                                                key={idx}
                                                style={[
                                                    styles.waveformBar, 
                                                    { 
                                                        height: 6 + Math.sin(idx * 0.5) * 6,
                                                        backgroundColor: idx < 12 ? '#ED9A9C' : '#FFF0F0'
                                                    }
                                                ]}
                                            />
                                        ))}
                                    </View>
                                    <Text style={styles.audioTimer}>
                                        {isReplaying ? formatTime(replayTime) : (message.duration || '00:00')}
                                    </Text>
                                </View>
                            </View>
                        )}

                        {message.type === 'video' && (
                            /* IMAGE 3 DETAILS: Full-width Video Thumbnail with Concentric Play overlay */
                            <View style={styles.videoPlayerContainer}>
                                {message.mediaUri ? (
                                    <>
                                        <Video
                                            ref={videoRef}
                                            source={{ uri: message.mediaUri }}
                                            style={styles.videoThumbnail}
                                            useNativeControls={isVideoPlaying}
                                            resizeMode={ResizeMode.COVER}
                                            shouldPlay={isVideoPlaying}
                                            onPlaybackStatusUpdate={(status) => {
                                                if (status.isLoaded && status.didJustFinish) {
                                                    setIsVideoPlaying(false);
                                                }
                                            }}
                                        />
                                        
                                        {!isVideoPlaying && (
                                            /* Concentric Play Button Overlay */
                                            <TouchableOpacity
                                                activeOpacity={0.85}
                                                style={styles.concentricPlayButton}
                                                onPress={() => setIsVideoPlaying(true)}
                                            >
                                                <View style={styles.concentricPlayInner}>
                                                    <Feather
                                                        name="play"
                                                        size={16}
                                                        color="#1A1A1A"
                                                        style={{ marginLeft: 2 }}
                                                    />
                                                </View>
                                            </TouchableOpacity>
                                        )}
                                    </>
                                ) : (
                                    <Image
                                        source={homeImages.single_person}
                                        style={styles.videoThumbnail}
                                        resizeMode="cover"
                                    />
                                )}
                            </View>
                        )}
                    </View>
                </ScrollView>

                {/* Bottom action bar */}
                <View style={styles.bottomBarContainer}>
                    <View style={styles.bottomBar}>
                        <TouchableOpacity 
                            style={styles.editButton}
                            activeOpacity={0.85}
                            onPress={() => Alert.alert('Edit Message', 'The edit feature is currently locked for secure delivery.')}
                        >
                            <Text style={styles.editButtonText}>Edit</Text>
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={styles.deleteButton}
                            activeOpacity={0.85}
                            onPress={() => Alert.alert('Delete Message', 'The delete feature is currently locked for secure delivery.')}
                        >
                            <Feather name="trash-2" size={20} color="#1A1A1A" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 110, // room for floating bottom bar
    },
    header: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        paddingHorizontal: 14,
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.02,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 16,
    },
    headerButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#FFF5F5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    descCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.02,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 16,
    },
    descIconBox: {
        width: 46,
        height: 46,
        borderRadius: 12,
        backgroundColor: '#FFF5F5',
        borderWidth: 1,
        borderColor: '#FEEBEB',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    descTitle: {
        fontSize: 15,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
        marginBottom: 4,
    },
    descBody: {
        fontSize: 12,
        fontFamily: fonts.InterRegular,
        color: '#666666',
        lineHeight: 18,
    },
    mainCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.02,
        shadowRadius: 8,
        elevation: 2,
    },
    cardHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
    },
    bookIconBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: '#FFF5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    cardHeaderTitle: {
        fontSize: 16,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    recipientBubble: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#FAF0E6',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFF5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    avatarText: {
        fontSize: 13,
        fontFamily: fonts.InterSemiBold,
        color: '#ED9A9C',
    },
    recipientLabel: {
        fontSize: 12,
        fontFamily: fonts.InterRegular,
        color: '#666666',
        marginBottom: 2,
    },
    recipientName: {
        fontSize: 14,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    letterBodyContainer: {
        paddingTop: 4,
    },
    letterTextBold: {
        fontSize: 15,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
        marginBottom: 16,
    },
    letterText: {
        fontSize: 14,
        fontFamily: fonts.InterRegular,
        color: '#444444',
        lineHeight: 22,
        marginBottom: 18,
    },
    audioPlayerContainer: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#FAF0E6',
        borderRadius: 24,
        paddingHorizontal: 18,
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        height: 68,
    },
    audioPlayButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFF5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    audioMeta: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    audioRecordedLabel: {
        fontSize: 12,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
        marginRight: 8,
    },
    waveformDotsRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        marginRight: 8,
    },
    waveformBar: {
        width: 3,
        borderRadius: 1.5,
    },
    audioTimer: {
        fontSize: 12,
        fontFamily: fonts.InterMedium,
        color: '#666666',
    },
    videoPlayerContainer: {
        width: '100%',
        height: 220,
        borderRadius: 24,
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#000000',
    },
    videoThumbnail: {
        width: '100%',
        height: '100%',
        opacity: 0.9,
    },
    concentricPlayButton: {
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
        elevation: 5,
    },
    concentricPlayInner: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomBarContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'transparent',
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    bottomBar: {
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        height: 72,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.04,
        shadowRadius: 10,
        elevation: 4,
    },
    editButton: {
        flex: 1,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FDE1E2',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    editButtonText: {
        fontSize: 15,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    deleteButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#FAF0E6',
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    }
});
