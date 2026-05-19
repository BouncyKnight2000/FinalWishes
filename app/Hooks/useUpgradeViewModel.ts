import { useState } from 'react';
import { Alert } from 'react-native';

export const useUpgradeViewModel = () => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleUpgrade = () => {
    setModalVisible(true);
  };

  const handleConfirmPurchase = () => {
    setModalVisible(false);
    Alert.alert('Success', 'Thank you for upgrading to Premium! Full access unlocked.');
  };

  return {
    modalVisible,
    setModalVisible,
    handleUpgrade,
    handleConfirmPurchase,
  };
};
