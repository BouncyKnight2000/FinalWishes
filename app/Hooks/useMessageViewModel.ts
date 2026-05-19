import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { collection, onSnapshot, query, limit, where } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';
import { useAuthContext } from '../AuthContext';

export const useMessageViewModel = () => {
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

    return {
        navigation,
        authData,
        recentMessages,
        loading
    };
};
