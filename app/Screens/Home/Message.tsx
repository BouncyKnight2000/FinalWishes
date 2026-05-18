import { AppColors, AppSpacing } from "@/app/color";
import Header from '@/app/components/Header';
import { homeImages, Images } from "@/app/image";
import { fonts } from "@/FontFamily/Fonts";
import { useNavigation } from "@react-navigation/native";
import React, { useState, useEffect } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { collection, onSnapshot, query, limit, where } from 'firebase/firestore';
import { db, auth } from '../../firebaseConfig';
import { useAuthContext } from '../../AuthContext';

export default function Message() {
    const navigation = useNavigation();
    const { authData } = useAuthContext();
    const [recentMessages, setRecentMessages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const currentUser = auth.currentUser;
        if (!currentUser) {
            setRecentMessages([]);
            setLoading(false);
            return;
        }

        // Fetch up to 3 most recent messages for the preview
        const q = query(
            collection(db, 'messages'),
            where('ownerId', '==', currentUser.uid),
            limit(3)
        );
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetched: any[] = [];
            snapshot.forEach((doc) => {
                fetched.push({ id: doc.id, ...doc.data() });
            });
            setRecentMessages(fetched);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.contentContainer}>
            <Header />

            {/* HERO SECTION */}
            <View style={styles.heroSection}>
                <Image source={Images.ProfileBG} style={styles.heroImage} resizeMode="cover" />
                <View style={styles.profileCircleWrapper}>
                    <Image source={authData?.profilePic ? { uri: authData.profilePic } : homeImages.single_person} style={styles.heroProfile} />
                </View>
                <Text style={styles.heroName}>{authData?.name || 'Eleanor'}</Text>
                <Text style={styles.heroSubtitle}>
                    A safe space to preserve your{'\n'}memories, accomplishments, and love.
                </Text>
            </View>

            {/* ACTION CARDS */}
            <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('WrittenLetter' as never)}>
                <View style={styles.actionHeader}>
                    <View style={styles.iconBox}>
                        <Image source={homeImages.written_letter} style={styles.actionIcon} resizeMode="contain" />
                    </View>
                    <View style={styles.tagFree}>
                        <Text style={styles.tagTextFree}>Free</Text>
                    </View>
                </View>
                <Text style={styles.actionTitle}>Written letter</Text>
                <Text style={styles.actionDesc}>Write a heartfelt letter they can read and cherish</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} onPress={() => (navigation as any).navigate('AVMessage', { mode: 'audio' })}>
                <View style={styles.actionHeader}>
                    <View style={styles.iconBox}>
                        <Image source={homeImages.microphone} style={styles.actionIcon} resizeMode="contain" />
                    </View>
                    <View style={styles.tagPremium}>
                        <Text style={styles.tagTextPremium}>Premium</Text>
                    </View>
                </View>
                <Text style={styles.actionTitle}>Audio message</Text>
                <Text style={styles.actionDesc}>Record a heartfelt message they can listen and cherish.</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} onPress={() => (navigation as any).navigate('AVMessage', { mode: 'video' })}>
                <View style={styles.actionHeader}>
                    <View style={styles.iconBox}>
                        <Image source={homeImages.video} style={styles.actionIcon} resizeMode="contain" />
                    </View>
                    <View style={styles.tagPremium}>
                        <Text style={styles.tagTextPremium}>Premium</Text>
                    </View>
                </View>
                <Text style={styles.actionTitle}>Video message</Text>
                <Text style={styles.actionDesc}>Record yourself speaking to them</Text>
            </TouchableOpacity>

            {/* MESSAGES SECTION */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>MESSAGES</Text>
                <TouchableOpacity onPress={() => navigation.navigate('AllMessage' as never)}>
                    <Text style={styles.viewAll}>View All</Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <View style={{ paddingVertical: 40, alignItems: 'center' }}>
                    <ActivityIndicator size="small" color="#ED9A9C" />
                </View>
            ) : recentMessages.length > 0 ? (
                recentMessages.map((msg) => (
                    <TouchableOpacity 
                        key={msg.id} 
                        style={styles.messageCard}
                        onPress={() => (navigation as any).navigate('MessageDetails', { message: msg })}
                    >
                        <View style={styles.messageTop}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.messageTitle}>{msg.title}</Text>
                                <Text style={styles.messageSubtitle}>{msg.recipient}</Text>
                            </View>
                            <View style={styles.messageDateWrapper}>
                                <Text style={styles.messageDate}>{msg.date}</Text>
                                <Image source={homeImages.Right_Arrow} style={styles.arrow} resizeMode="contain" />
                            </View>
                        </View>
                        <View style={styles.messageBottom}>
                            <View style={styles.tagDetail}>
                                <Image 
                                    source={
                                        msg.type === 'written' ? homeImages.text_document : 
                                        msg.type === 'audio' ? homeImages.audio_record : homeImages.video
                                    } 
                                    style={styles.tagIcon} 
                                    resizeMode="contain" 
                                />
                                <Text style={styles.tagDetailText}>{msg.badgeText}</Text>
                            </View>
                            {msg.duration && (
                                <View style={styles.tagDetail}>
                                    <Image source={homeImages.clock} style={styles.tagIcon} resizeMode="contain" />
                                    <Text style={styles.tagDetailText}>{msg.duration}</Text>
                                </View>
                            )}
                        </View>
                    </TouchableOpacity>
                ))
            ) : (
                <View style={{ paddingVertical: 40, alignItems: 'center' }}>
                    <Text style={{ color: '#888', fontFamily: fonts.InterRegular }}>No messages yet.</Text>
                </View>
            )}

            {/* <View style={{ height: 120 }} /> */}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    contentContainer: {
        paddingHorizontal: AppSpacing.horizontal,
        backgroundColor: AppColors.bgColor,
        paddingTop: 10,
    },
    heroSection: {
        backgroundColor: "#fff",
        borderRadius: 24,
        paddingBottom: 24,
        alignItems: "center",
        marginBottom: 20,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    heroImage: {
        width: "100%",
        height: 140,
    },
    profileCircleWrapper: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
        marginTop: -40,
        borderWidth: 4,
        borderColor: "#fff",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
    },
    heroProfile: {
        width: 72,
        height: 72,
        borderRadius: 36,
    },
    heroName: {
        fontSize: 20,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
        marginTop: 12,
    },
    heroSubtitle: {
        fontSize: 14,
        fontFamily: fonts.InterRegular,
        color: "#666",
        textAlign: "center",
        marginTop: 8,
        lineHeight: 20,
        paddingHorizontal: 20,
    },
    actionCard: {
        backgroundColor: "#fff",
        borderRadius: 24,
        padding: 18,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    actionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: 16,
        backgroundColor: "#FFF5F5",
        justifyContent: "center",
        alignItems: "center",
    },
    actionIcon: {
        width: 24,
        height: 24,
        tintColor: AppColors.babyPink,
    },
    tagFree: {
        backgroundColor: "#F5EDED",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    tagTextFree: {
        fontSize: 12,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
    },
    tagPremium: {
        backgroundColor: AppColors.bgColor,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    tagTextPremium: {
        fontSize: 12,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack, // Dark golden rod
    },
    actionTitle: {
        fontSize: 18,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
        marginBottom: 6,
    },
    actionDesc: {
        fontSize: 14,
        fontFamily: fonts.InterRegular,
        color: "#777",
        lineHeight: 20,
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 14,
        letterSpacing: 1,
        color: "#888",
        fontFamily: fonts.InterSemiBold,
    },
    viewAll: {
        fontSize: 14,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
    },
    messageCard: {
        backgroundColor: "#fff",
        borderRadius: 24,
        padding: 18,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    messageTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    messageTitle: {
        fontSize: 16,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
    },
    messageSubtitle: {
        fontSize: 14,
        fontFamily: fonts.InterRegular,
        color: "#777",
        marginTop: 4,
    },
    messageDateWrapper: {
        flexDirection: "row",
        alignItems: "center",
    },
    messageDate: {
        fontSize: 14,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
        marginRight: 8,
    },
    arrow: {
        width: 12,
        height: 12,
        tintColor: AppColors.lightBlack,
    },
    messageBottom: {
        flexDirection: "row",
        alignItems: "center",
    },
    tagDetail: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F9F5F4",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
        marginRight: 10,
    },
    tagIcon: {
        width: 14,
        height: 14,
        tintColor: AppColors.lightBlack,
        marginRight: 6,
    },
    tagDetailText: {
        fontSize: 13,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
    },
});