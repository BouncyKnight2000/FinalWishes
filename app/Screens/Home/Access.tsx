import { AppColors } from "@/app/color";
import { fonts } from "@/FontFamily/Fonts";
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { homeImages } from "@/app/image";
import { useAuthContext } from "../../AuthContext";

export default function Access() {
    const navigation = useNavigation();
    const { authData } = useAuthContext();

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: AppColors.bgColor }} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor="#FAF6F0" />
            
            <View style={{ flex: 1 }}>
                <ScrollView 
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.container}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity 
                            style={styles.headerButton}
                            onPress={() => navigation.goBack()}
                            activeOpacity={0.8}
                        >
                            <Feather name="arrow-left" size={20} color="#ED9A9C" />
                        </TouchableOpacity>
                        
                        <Text style={styles.headerTitle}>Access</Text>
                        
                        <TouchableOpacity 
                            style={styles.headerButtonTransparent}
                            activeOpacity={0.8}
                        >
                            <Feather name="info" size={22} color="#ED9A9C" />
                        </TouchableOpacity>
                    </View>

                    {/* User Card */}
                    <View style={styles.userCard}>
                        <Image 
                            source={authData?.profilePic ? { uri: authData.profilePic } : homeImages.single_person} 
                            style={styles.avatar} 
                            resizeMode="cover"
                        />
                        <View style={styles.userDetails}>
                            <Text style={styles.userName}>{authData?.name || 'Elianor Montaz'}</Text>
                            <Text style={styles.userRole}>Mother</Text>
                        </View>
                        <View style={styles.badgeContainer}>
                            <Text style={styles.badgeText}>Passed Away</Text>
                        </View>
                    </View>

                    {/* Granted Access Section */}
                    <Text style={styles.sectionTitle}>GRANTED ACCESS</Text>

                    <View style={styles.listCard}>
                        {/* Healthcare Item */}
                        <TouchableOpacity style={styles.listItem} activeOpacity={0.7}>
                            <View style={styles.listIconBox}>
                                <Feather name="activity" size={18} color="#ED9A9C" />
                            </View>
                            <View style={styles.listTextContainer}>
                                <Text style={styles.listTitle}>Healthcare</Text>
                                <Text style={styles.listSubtitle}>Directives and wishes.</Text>
                            </View>
                            <Feather name="chevron-right" size={20} color="#ED9A9C" />
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        {/* Funeral Item */}
                        <TouchableOpacity style={styles.listItem} activeOpacity={0.7}>
                            <View style={styles.listIconBox}>
                                <Feather name="aperture" size={18} color="#ED9A9C" />
                            </View>
                            <View style={styles.listTextContainer}>
                                <Text style={styles.listTitle}>Funeral</Text>
                                <Text style={styles.listSubtitle}>Arrangements and preferences</Text>
                            </View>
                            <Feather name="chevron-right" size={20} color="#ED9A9C" />
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        {/* Legal & Financial Item */}
                        <TouchableOpacity style={styles.listItem} activeOpacity={0.7}>
                            <View style={styles.listIconBox}>
                                <MaterialIcons name="account-balance" size={18} color="#ED9A9C" />
                            </View>
                            <View style={styles.listTextContainer}>
                                <Text style={styles.listTitle}>Legal & Financial</Text>
                                <Text style={styles.listSubtitle}>Documents and accounts</Text>
                            </View>
                            <Feather name="chevron-right" size={20} color="#ED9A9C" />
                        </TouchableOpacity>
                    </View>

                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 40,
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
    headerButtonTransparent: {
        width: 42,
        height: 42,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    userCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.02,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 24,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F5F5F5',
        marginRight: 14,
    },
    userDetails: {
        flex: 1,
    },
    userName: {
        fontSize: 16,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
        marginBottom: 4,
    },
    userRole: {
        fontSize: 13,
        fontFamily: fonts.InterRegular,
        color: '#666666',
    },
    badgeContainer: {
        backgroundColor: '#F7EFE9',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 16,
    },
    badgeText: {
        fontSize: 12,
        fontFamily: fonts.InterSemiBold,
        color: '#4A3D36',
    },
    sectionTitle: {
        fontSize: 12,
        fontFamily: fonts.InterMedium,
        color: '#888888',
        letterSpacing: 1.2,
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    listCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        paddingHorizontal: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.02,
        shadowRadius: 8,
        elevation: 2,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 20,
    },
    listIconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#FFF5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    listTextContainer: {
        flex: 1,
    },
    listTitle: {
        fontSize: 15,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
        marginBottom: 4,
    },
    listSubtitle: {
        fontSize: 13,
        fontFamily: fonts.InterRegular,
        color: '#666666',
    },
    divider: {
        height: 1,
        backgroundColor: '#F5F5F5',
        marginLeft: 60,
    }
});
