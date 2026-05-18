import { fonts } from '@/FontFamily/Fonts';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState, useEffect } from 'react';
import { Alert, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { useAuthContext } from '../../AuthContext';
import { AppColors } from '../../color';
import Header from '../../components/Header';
import { homeImages, Images } from '../../image';
import * as ImagePicker from 'expo-image-picker';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db, auth } from '../../firebaseConfig';

const { width } = Dimensions.get('window');

interface MenuItem {
    id: string;
    title: string;
    icon: string;
    iconType: 'Feather' | 'MaterialCommunity';
    route?: string;
    action?: () => void;
}

export default function More() {
    const navigation = useNavigation();
    const { logout, authData } = useAuthContext();
    const [isUploading, setIsUploading] = useState(false);

    const handlePickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Sorry, we need camera roll permissions to change your profile picture.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.3, // reduce quality to save space in Firestore
            base64: true,
        });

        if (!result.canceled && result.assets && result.assets.length > 0) {
            const asset = result.assets[0];
            const base64Uri = `data:image/jpeg;base64,${asset.base64}`;
            setIsUploading(true);

            try {
                const currentUser = auth.currentUser;
                if (currentUser) {
                    const userRef = doc(db, 'users', currentUser.uid);
                    await setDoc(userRef, { profilePic: base64Uri }, { merge: true });
                    Alert.alert('Success', 'Profile picture updated successfully!');
                }
            } catch (error) {
                console.error("Error saving profile pic: ", error);
                Alert.alert('Error', 'Failed to save profile picture.');
            } finally {
                setIsUploading(false);
            }
        }
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to sign out?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await logout();
                            Alert.alert('Signed Out', 'You have been successfully signed out.');
                        } catch (error) {
                            Alert.alert('Error', 'Failed to sign out. Please try again.');
                        }
                    }
                }
            ]
        );
    };


    const MENU_ITEMS: MenuItem[] = [
        {
            id: 'about',
            title: 'About Me',
            icon: 'user',
            iconType: 'Feather',
            action: () => navigation.navigate('About' as never)
        },
        {
            id: 'messages',
            title: 'Personal Messages',
            icon: 'mail',
            iconType: 'Feather',
            action: () => navigation.navigate('Messages' as never)
        },
        {
            id: 'health',
            title: 'Healthcare',
            icon: 'activity',
            iconType: 'Feather',
            action: () => navigation.navigate('HelthCareWishes' as never)
        },
        {
            id: 'funeral',
            title: 'Funeral',
            icon: 'flower-tulip-outline',
            iconType: 'MaterialCommunity',
            action: () => navigation.navigate('FuneralPreferences' as never)
        },
        {
            id: 'legal',
            title: 'Legal & Financial',
            icon: 'scale-balance',
            iconType: 'MaterialCommunity',
            action: () => Alert.alert('Legal & Financial', 'Secure digital vaults for wills, accounts, and trusts.')
        },
        {
            id: 'contacts',
            title: 'Trusted Contacts',
            icon: 'users',
            iconType: 'Feather',
            action: () => Alert.alert('Trusted Contacts', 'Assign primary beneficiaries and key guardians.')
        },
        {
            id: 'summary',
            title: 'Summary',
            icon: 'file-text',
            iconType: 'Feather',
            action: () => Alert.alert('Summary Report', 'Review and download your complete end-of-life blueprint.')
        },
    ];

    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.contentContainer}
        >
            {/* 1. APP HEADER */}
            <Header />

            {/* 2. PROFILE BANNER HERO CARD */}
            <View style={styles.heroSection}>
                <Image source={Images.ProfileBG} style={styles.heroImage} resizeMode="cover" />

                <View style={styles.profileCircleWrapper}>
                    <View style={styles.avatarOutline}>
                        <Image 
                            source={authData?.profilePic ? { uri: authData.profilePic } : homeImages.single_person} 
                            style={styles.heroProfile} 
                        />
                    </View>
                    {/* Pencil Edit Trigger Button */}
                    <TouchableOpacity
                        onPress={handlePickImage}
                        disabled={isUploading}
                        style={styles.editPencilButton}
                    >
                        {isUploading ? (
                            <ActivityIndicator size="small" color="#1A1A1A" />
                        ) : (
                            <Feather name="edit-2" size={12} color="#1A1A1A" />
                        )}
                    </TouchableOpacity>
                </View>

                <Text style={styles.heroName}>{authData?.name || 'Elenor Richardson'}</Text>
                <Text style={styles.heroSubtitle}>{authData?.email || 'elena.r@example.com'}</Text>
            </View>

            {/* 3. MENU ITEMS SECTION */}
            <View style={styles.menuContainer}>
                {MENU_ITEMS.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.menuItemCard}
                        onPress={item.action}
                    >
                        <View style={styles.menuItemLeft}>
                            <View style={styles.menuIconBox}>
                                {item.iconType === 'Feather' ? (
                                    <Feather name={item.icon as any} size={18} color="#ED9A9C" />
                                ) : (
                                    <MaterialCommunityIcons name={item.icon as any} size={20} color="#ED9A9C" />
                                )}
                            </View>
                            <Text style={styles.menuItemTitle}>{item.title}</Text>
                        </View>
                        <Feather name="chevron-right" size={16} color="#D3B0B0" />
                    </TouchableOpacity>
                ))}
            </View>

            {/* 4. MORE OPTIONS CATEGORY */}
            <Text style={styles.categoryTitle}>MORE OPTIONS</Text>

            <View style={styles.moreOptionsCard}>
                {/* Pricing / Upgrade */}
                <TouchableOpacity
                    style={styles.moreItem}
                    onPress={() => Alert.alert('Pricing / Upgrade', 'Explore our premium plans and upgrade options.')}
                >
                    <View style={styles.moreItemLeft}>
                        <View style={styles.moreIconWrapper}>
                            <MaterialCommunityIcons name="crown" size={18} color="#ED9A9C" />
                        </View>
                        <Text style={styles.moreItemTitle}>Pricing / Upgrade</Text>
                    </View>
                    <Feather name="chevron-right" size={16} color="#D3B0B0" />
                </TouchableOpacity>

                <View style={styles.divider} />

                {/* Privacy Policy */}
                <TouchableOpacity
                    style={styles.moreItem}
                    onPress={() => Alert.alert('Privacy Policy', 'Your data security and privacy is our highest priority.')}
                >
                    <View style={styles.moreItemLeft}>
                        <View style={styles.moreIconWrapper}>
                            <Feather name="shield" size={16} color="#ED9A9C" />
                        </View>
                        <Text style={styles.moreItemTitle}>Privacy Policy</Text>
                    </View>
                    <Feather name="chevron-right" size={16} color="#D3B0B0" />
                </TouchableOpacity>

                <View style={styles.divider} />

                {/* Terms & Conditions */}
                <TouchableOpacity
                    style={styles.moreItem}
                    onPress={() => Alert.alert('Terms & Conditions', 'Please read our terms of service.')}
                >
                    <View style={styles.moreItemLeft}>
                        <View style={styles.moreIconWrapper}>
                            <Feather name="file-text" size={16} color="#ED9A9C" />
                        </View>
                        <Text style={styles.moreItemTitle}>Terms & Conditions</Text>
                    </View>
                    <Feather name="chevron-right" size={16} color="#D3B0B0" />
                </TouchableOpacity>
            </View>

            {/* 5. LOGOUT BUTTON */}
            <TouchableOpacity
                onPress={handleLogout}
                style={styles.logoutButtonContainer}
            >
                <LinearGradient
                    colors={['#F5C7C8', '#E3A3A4']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.logoutGradient}
                >
                    <View style={styles.logoutContentRow}>
                        <Text style={styles.logoutButtonText}>Logout</Text>
                        <Feather name="arrow-right" size={16} color="#1A1A1A" style={{ marginLeft: 8 }} />
                    </View>
                </LinearGradient>
            </TouchableOpacity>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    contentContainer: {
        paddingHorizontal: 16,
        backgroundColor: AppColors.bgColor,
        paddingVertical: 12
    },
    heroSection: {
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        paddingBottom: 24,
        alignItems: "center",
        marginBottom: 20,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.02,
        shadowRadius: 12,
        elevation: 2,
    },
    heroImage: {
        width: "100%",
        height: 140,
    },
    profileCircleWrapper: {
        position: 'relative',
        marginTop: -50,
        width: 100,
        height: 100,
        justifyContent: "center",
        alignItems: "center",
    },
    avatarOutline: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 4,
        borderColor: "#FFFFFF",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 4,
        overflow: 'hidden',
    },
    heroProfile: {
        width: 92,
        height: 92,
        borderRadius: 46,
    },
    editPencilButton: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: '#FFF1F1',
        borderWidth: 1,
        borderColor: '#EDE8E0',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    heroName: {
        fontSize: 18,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
        marginTop: 12,
    },
    heroSubtitle: {
        fontSize: 13,
        fontFamily: fonts.InterRegular,
        color: "#666666",
        textAlign: "center",
        marginTop: 4,
    },
    menuContainer: {
        marginBottom: 16,
    },
    menuItemCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingHorizontal: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.01,
        shadowRadius: 8,
        elevation: 1,
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIconBox: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#FFF5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    menuItemTitle: {
        fontSize: 15,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    categoryTitle: {
        fontSize: 12,
        fontFamily: fonts.InterSemiBold,
        color: '#888888',
        letterSpacing: 0.5,
        marginBottom: 12,
        marginTop: 8,
        paddingLeft: 4,
    },
    moreOptionsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 4,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.01,
        shadowRadius: 8,
        elevation: 1,
    },
    moreItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
    },
    moreItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    moreIconWrapper: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: '#FFF5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    moreItemTitle: {
        fontSize: 14,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    divider: {
        height: 0.5,
        backgroundColor: '#F5EDE9',
        marginLeft: 48,
    },
    logoutButtonContainer: {
        height: 56,
        borderRadius: 28,
        overflow: 'hidden',
        shadowColor: '#E3A3A4',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 4,
        marginVertical: 12,
    },
    logoutGradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoutContentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoutButtonText: {
        fontSize: 15,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
});