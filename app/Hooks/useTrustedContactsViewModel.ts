import { useState, useCallback } from 'react';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';

export interface TrustedContact {
  id: string;
  name: string;
  phone: string;
  email: string;
  relation: string;
  selectedModules: string[];
  isLegacy: boolean;
  notes: string;
}

export const useTrustedContactsViewModel = () => {
  const navigation = useNavigation();
  const [contacts, setContacts] = useState<TrustedContact[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchContacts = useCallback(async () => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    setIsLoading(true);
    try {
      const userRef = doc(db, 'users', currentUser.uid);
      const docSnap = await getDoc(userRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (Array.isArray(data.trustedContacts)) {
          setContacts(data.trustedContacts);
        } else {
          setContacts([]);
        }
      }
    } catch (error) {
      console.error('Error fetching trusted contacts:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchContacts();
    }, [fetchContacts])
  );

  return {
    navigation,
    contacts,
    isLoading,
    refetch: fetchContacts,
  };
};
