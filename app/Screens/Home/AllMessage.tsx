import { AppColors } from "@/app/color";
import { fonts } from "@/FontFamily/Fonts";
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    StatusBar,
    Alert,
    ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db, auth } from '../../firebaseConfig';

const { width } = Dimensions.get('window');

interface MessageItem {
    id: string;
    title: string;
    recipient: string;
    date: string;
    type: 'written' | 'audio' | 'video';
    badgeText: string;
    duration?: string;
    createdAt?: any;
    ownerId?: string;
}

export default function AllMessage() {
    const navigation = useNavigation();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTab, setSelectedTab] = useState<'all' | 'written' | 'audio' | 'video'>('all');

    const [messages, setMessages] = useState<MessageItem[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const currentUser = auth.currentUser;
        if (!currentUser) {
            setMessages([]);
            setLoading(false);
            return;
        }

        const q = query(
            collection(db, 'messages'),
            where('ownerId', '==', currentUser.uid)
        );
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedMessages: MessageItem[] = [];
            snapshot.forEach((doc) => {
                fetchedMessages.push({ id: doc.id, ...doc.data() } as MessageItem);
            });
            setMessages(fetchedMessages);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching messages: ", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Filter logic based on active tab and search query
    const filteredMessages = React.useMemo(() => {
        return messages.filter(msg => {
            const matchesTab = selectedTab === 'all' || msg.type === selectedTab;
            const titleMatch = msg.title ? msg.title.toLowerCase().includes(searchQuery.toLowerCase()) : false;
            const recipientMatch = msg.recipient ? msg.recipient.toLowerCase().includes(searchQuery.toLowerCase()) : false;
            const matchesSearch = titleMatch || recipientMatch;
            return matchesTab && matchesSearch;
        });
    }, [messages, selectedTab, searchQuery]);

    const handleCardPress = React.useCallback((msg: MessageItem) => {
        (navigation as any).navigate('MessageDetails', { message: msg });
    }, [navigation]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: AppColors.bgColor }} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor="#FAF6F0" />
            
            <ScrollView 
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.container}
            >
                {/* Image-accurate Banner Header */}
                <View style={styles.header}>
                    <TouchableOpacity 
                        style={styles.headerButton}
                        onPress={() => navigation.goBack()}
                        activeOpacity={0.8}
                    >
                        <Feather name="arrow-left" size={20} color="#ED9A9C" />
                    </TouchableOpacity>
                    
                    <Text style={styles.headerTitle}>Message</Text>
                    
                    <TouchableOpacity 
                        style={styles.headerButton}
                        activeOpacity={0.8}
                        onPress={() => Alert.alert('Information', 'This section lists all written, audio, and video messages securely preserved for your family.')}
                    >
                        <Feather name="info" size={20} color="#ED9A9C" />
                    </TouchableOpacity>
                </View>

                {/* Elegant Rounded Search Input */}
                <View style={styles.searchContainer}>
                    <Feather name="search" size={20} color="#C4B6B1" style={{ marginRight: 12 }} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search"
                        placeholderTextColor="#C4B6B1"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                {/* Horizontal Tab Filters Section */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.tabsRow}
                    style={{ marginBottom: 20 }}
                >
                    {/* ALL TAB */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => setSelectedTab('all')}
                        style={[
                            styles.tab,
                            selectedTab === 'all' ? styles.tabActive : styles.tabInactive
                        ]}
                    >
                        <Text style={[
                            styles.tabText,
                            selectedTab === 'all' ? styles.tabTextActive : styles.tabTextInactive
                        ]}>All</Text>
                    </TouchableOpacity>

                    {/* WRITTEN TAB */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => setSelectedTab('written')}
                        style={[
                            styles.tab,
                            selectedTab === 'written' ? styles.tabActive : styles.tabInactive,
                            styles.tabWithIcon
                        ]}
                    >
                        <Feather 
                            name="mail" 
                            size={14} 
                            color={selectedTab === 'written' ? '#1A1A1A' : '#C4B6B1'} 
                            style={{ marginRight: 6 }} 
                        />
                        <Text style={[
                            styles.tabText,
                            selectedTab === 'written' ? styles.tabTextActive : styles.tabTextInactive
                        ]}>Written</Text>
                    </TouchableOpacity>

                    {/* AUDIO TAB */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => setSelectedTab('audio')}
                        style={[
                            styles.tab,
                            selectedTab === 'audio' ? styles.tabActive : styles.tabInactive,
                            styles.tabWithIcon
                        ]}
                    >
                        <Feather 
                            name="mic" 
                            size={14} 
                            color={selectedTab === 'audio' ? '#1A1A1A' : '#ED9A9C'} 
                            style={{ marginRight: 6 }} 
                        />
                        <Text style={[
                            styles.tabText,
                            selectedTab === 'audio' ? styles.tabTextActive : styles.tabTextInactive
                        ]}>Audio</Text>
                    </TouchableOpacity>

                    {/* VIDEO TAB */}
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => setSelectedTab('video')}
                        style={[
                            styles.tab,
                            selectedTab === 'video' ? styles.tabActive : styles.tabInactive,
                            styles.tabWithIcon
                        ]}
                    >
                        <Feather 
                            name="video" 
                            size={14} 
                            color={selectedTab === 'video' ? '#1A1A1A' : '#ED9A9C'} 
                            style={{ marginRight: 6 }} 
                        />
                        <Text style={[
                            styles.tabText,
                            selectedTab === 'video' ? styles.tabTextActive : styles.tabTextInactive
                        ]}>Video</Text>
                    </TouchableOpacity>
                </ScrollView>

                {/* MESSAGES SECTION LIST */}
                <Text style={styles.sectionHeader}>MESSAGES</Text>

                {loading ? (
                    <View style={styles.emptyContainer}>
                        <ActivityIndicator size="large" color="#ED9A9C" />
                        <Text style={[styles.emptyText, { marginTop: 12 }]}>Loading messages...</Text>
                    </View>
                ) : filteredMessages.length > 0 ? (
                    filteredMessages.map((msg) => (
                        <TouchableOpacity
                            key={msg.id}
                            activeOpacity={0.9}
                            onPress={() => handleCardPress(msg)}
                            style={styles.messageCard}
                        >
                            <View style={styles.cardHeader}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.cardTitle}>{msg.title}</Text>
                                    <Text style={styles.cardSubtitle}>{msg.recipient}</Text>
                                </View>
                                <View style={styles.cardRight}>
                                    <Text style={styles.cardDate}>{msg.date}</Text>
                                    <Feather name="chevron-right" size={16} color="#1A1A1A" />
                                </View>
                            </View>

                            <View style={styles.divider} />

                            <View style={styles.cardFooter}>
                                <View style={styles.badge}>
                                    <Feather 
                                        name={
                                            msg.type === 'written' ? 'file-text' :
                                            msg.type === 'audio' ? 'mic' : 'video'
                                        } 
                                        size={13} 
                                        color="#1A1A1A" 
                                        style={{ marginRight: 6 }}
                                    />
                                    <Text style={styles.badgeText}>{msg.badgeText}</Text>
                                </View>

                                {msg.duration && (
                                    <View style={styles.badge}>
                                        <Feather 
                                            name="clock" 
                                            size={13} 
                                            color="#1A1A1A" 
                                            style={{ marginRight: 6 }}
                                        />
                                        <Text style={styles.badgeText}>{msg.duration}</Text>
                                    </View>
                                )}
                            </View>
                        </TouchableOpacity>
                    ))
                ) : (
                    <View style={styles.emptyContainer}>
                        <Feather name="inbox" size={48} color="#C4B6B1" style={{ marginBottom: 12 }} />
                        <Text style={styles.emptyText}>No messages match your search filter.</Text>
                    </View>
                )}
            </ScrollView>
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
    headerTitle: {
        fontSize: 18,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    searchContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        height: 52,
        paddingHorizontal: 18,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.02,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 16,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        fontFamily: fonts.InterRegular,
        color: '#1A1A1A',
    },
    tabsRow: {
        flexDirection: 'row',
        gap: 6,
        paddingRight: 16,
    },
    tab: {
        minWidth: 82,
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabWithIcon: {
        flexDirection: 'row',
    },
    tabActive: {
        backgroundColor: '#FDE1E2',
        borderWidth: 1,
        borderColor: '#FDE1E2',
    },
    tabInactive: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#FAF0E6',
    },
    tabText: {
        fontSize: 13,
    },
    tabTextActive: {
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    tabTextInactive: {
        fontFamily: fonts.InterMedium,
        color: '#1A1A1A',
    },
    sectionHeader: {
        fontSize: 12,
        letterSpacing: 1.2,
        fontFamily: fonts.InterSemiBold,
        color: '#888888',
        marginBottom: 16,
    },
    messageCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 18,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#FAF0E6',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.02,
        shadowRadius: 8,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 16,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    cardSubtitle: {
        fontSize: 14,
        fontFamily: fonts.InterRegular,
        color: '#777777',
        marginTop: 4,
    },
    cardRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    cardDate: {
        fontSize: 14,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
        marginRight: 8,
    },
    divider: {
        height: 1,
        backgroundColor: '#FAF0E6',
        marginVertical: 14,
    },
    cardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FDF7F2',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
        marginRight: 8,
    },
    badgeText: {
        fontSize: 13,
        fontFamily: fonts.InterSemiBold,
        color: '#1A1A1A',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 40,
    },
    emptyText: {
        fontSize: 14,
        fontFamily: fonts.InterRegular,
        color: '#888888',
        textAlign: 'center',
    }
});
