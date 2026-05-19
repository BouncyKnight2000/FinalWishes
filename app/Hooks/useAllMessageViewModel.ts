import { useEffect, useState, useMemo, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';

export interface MessageItem {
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

export const useAllMessageViewModel = () => {
    const navigation = useNavigation();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTab, setSelectedTab] = useState<'all' | 'written' | 'audio' | 'video'>('all');

    const [messages, setMessages] = useState<MessageItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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
    const filteredMessages = useMemo(() => {
        return messages.filter(msg => {
            const matchesTab = selectedTab === 'all' || msg.type === selectedTab;
            const titleMatch = msg.title ? msg.title.toLowerCase().includes(searchQuery.toLowerCase()) : false;
            const recipientMatch = msg.recipient ? msg.recipient.toLowerCase().includes(searchQuery.toLowerCase()) : false;
            const matchesSearch = titleMatch || recipientMatch;
            return matchesTab && matchesSearch;
        });
    }, [messages, selectedTab, searchQuery]);

    const handleCardPress = useCallback((msg: MessageItem) => {
        (navigation as any).navigate('MessageDetails', { message: msg });
    }, [navigation]);

    return {
        navigation,
        searchQuery,
        setSearchQuery,
        selectedTab,
        setSelectedTab,
        messages,
        loading,
        filteredMessages,
        handleCardPress
    };
};
