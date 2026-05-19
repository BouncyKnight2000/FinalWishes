import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthContext } from '../AuthContext';
import * as ImagePicker from 'expo-image-picker';
import { doc, setDoc } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';

export const useMoreViewModel = () => {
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

    return {
        navigation,
        authData,
        isUploading,
        handlePickImage,
        handleLogout
    };
};
