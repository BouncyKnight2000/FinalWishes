import { useCallback, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../AppNavigator';
import { auth, db } from '../firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';
import { useAuthContext } from '../AuthContext';

const PROFILE_TOTAL_FIELDS = 11;

const hasText = (value: unknown) => typeof value === 'string' && value.trim().length > 0;
const hasItems = (value: unknown) => Array.isArray(value) && value.length > 0;

export const useHomeViewModel = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { authData } = useAuthContext();
  const [profileCompletedFields, setProfileCompletedFields] = useState(0);

  const calculateProfileCompletedFields = useCallback((data: any) => {
    const accomplishments = data?.accomplishments || {};
    const advice = data?.["advice&wisdom"] || data?.adviceAndWisdom || data?.advice || {};

    return [
      hasText(data?.name || authData?.name),
      hasText(data?.location),
      hasText(data?.dob),
      hasText(data?.lifeStory),
      hasItems(data?.mementos),
      hasItems(data?.people),
      hasText(accomplishments.proudMoments),
      hasText(accomplishments.whatYouLoved),
      hasText(accomplishments.favoriteMemories),
      hasText(advice.legacyStatement),
      hasText(advice.adviceFuture),
    ].filter(Boolean).length;
  }, [authData?.name]);

  useEffect(() => {
    const loadProfileCompletion = async () => {
      const user = auth.currentUser;
      if (!user) {
        setProfileCompletedFields(0);
        return;
      }

      try {
        const userRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userRef);
        const userData = docSnap.exists() ? docSnap.data() : {};
        setProfileCompletedFields(calculateProfileCompletedFields(userData));
      } catch (error) {
        console.error('Error loading profile completion:', error);
      }
    };

    loadProfileCompletion();
    const unsubscribe = navigation.addListener('focus', loadProfileCompletion);
    return unsubscribe;
  }, [calculateProfileCompletedFields, navigation]);

  const profileCompletionPercentage = Math.round((profileCompletedFields / PROFILE_TOTAL_FIELDS) * 100);

  const handleNavigateToAbout = () => {
    navigation.navigate('About' as any);
  };

  const handleNavigateToTrustedContacts = () => {
    navigation.navigate('More' as any, { screen: 'TrustedContacts' });
  };

  const handleNavigateToMessages = () => {
    navigation.navigate('Messages' as any);
  };

  const handleNavigateToHealthcare = () => {
    navigation.navigate('More' as any, { screen: 'HelthCareWishes' });
  };

  const handleNavigateToFuneral = () => {
    navigation.navigate('More' as any, { screen: 'FuneralPreferences' });
  };

  const handleNavigateToLegalFinancial = () => {
    navigation.navigate('More' as any, { screen: 'LeagalFinancialInfo' });
  };

  const handleNavigateToSummary = () => {
    navigation.navigate('More' as any, { screen: 'Summary' });
  };

  const handleNavigateToUpgrade = () => {
    navigation.navigate('More' as any, { screen: 'Upgrade' });
  };

  return {
    navigation,
    profileCompletedFields,
    profileTotalFields: PROFILE_TOTAL_FIELDS,
    profileCompletionPercentage,
    handleNavigateToAbout,
    handleNavigateToTrustedContacts,
    handleNavigateToMessages,
    handleNavigateToHealthcare,
    handleNavigateToFuneral,
    handleNavigateToLegalFinancial,
    handleNavigateToSummary,
    handleNavigateToUpgrade
  };
};
