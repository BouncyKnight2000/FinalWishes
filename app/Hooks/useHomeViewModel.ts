import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../AppNavigator';

export const useHomeViewModel = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const handleNavigateToAbout = () => {
    navigation.navigate('About' as any);
  };

  const handleNavigateToTrustedContacts = () => {
    navigation.navigate('TrustedContacts' as any);
  };

  const handleNavigateToMessages = () => {
    navigation.navigate('Messages' as any);
  };

  const handleNavigateToHealthcare = () => {
    navigation.navigate('HelthCareWishes' as any);
  };

  const handleNavigateToFuneral = () => {
    navigation.navigate('FuneralPreferences' as any);
  };

  const handleNavigateToLegalFinancial = () => {
    navigation.navigate('LeagalFinancialInfo' as any);
  };

  const handleNavigateToSummary = () => {
    navigation.navigate('Summary' as any);
  };

  const handleNavigateToUpgrade = () => {
    navigation.navigate('Upgrade' as any);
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
