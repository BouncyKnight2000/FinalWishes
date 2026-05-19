import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../AppNavigator';

export const useHomeViewModel = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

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
