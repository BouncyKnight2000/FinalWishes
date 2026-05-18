import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useState } from 'react';
import { Alert } from 'react-native';
import { AuthStackParamList } from '../AppNavigator';
import { useAuthContext } from '../AuthContext';
import { auth, db } from '../firebaseConfig';

export const useAuthViewModel = () => {
    const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
    const { setAuthState, setShowConfirmation } = useAuthContext();

    const [isSignUp, setIsSignUp] = useState(true);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleForgotPasswordNavigation = () => {
        navigation.navigate('ForgotPassword');
    };

    const handleAuth = async () => {
        if (isSignUp && !fullName.trim()) {
            Alert.alert('Error', 'Please enter your full name.');
            return;
        }

        if (!email.trim()) {
            Alert.alert('Error', 'Please enter your email.');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            Alert.alert('Error', 'Please enter a valid email address.');
            return;
        }

        if (!password) {
            Alert.alert('Error', 'Please enter your password.');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters long.');
            return;
        }

        try {
            setIsLoading(true);
            if (isSignUp) {
                // 1. Register the user with Firebase Auth
                const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
                const user = userCredential.user;

                // 2. Set their visual display name in Firebase Auth
                await updateProfile(user, { displayName: fullName.trim() });

                // 3. Save user profile info to Firestore
                const userRef = doc(db, 'users', user.uid);
                await setDoc(userRef, {
                    id: user.uid,
                    name: fullName.trim(),
                    email: email.trim(),
                    password: password, // NOTE: Stored as requested, but generally not recommended for production
                    profilePic: null,
                    createdAt: new Date().toISOString()
                });

                // 4. Activate the confirmation screen overlay in AppNavigator
                setShowConfirmation(true);

                // 4. Locally sync state instantly
                const token = await user.getIdToken();
                await setAuthState(token, user.email || '', fullName.trim());
            } else {
                // Log the user in with Firebase Auth
                const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
                const user = userCredential.user;

                const token = await user.getIdToken();
                await setAuthState(token, user.email || '', user.displayName || '');

                Alert.alert('Success', 'Signed in successfully!');
            }
        } catch (error: any) {
            let userFriendlyMessage = 'An error occurred during authentication.';
            if (error.code === 'auth/email-already-in-use') {
                userFriendlyMessage = 'This email address is already in use by another account.';
            } else if (error.code === 'auth/invalid-credential') {
                userFriendlyMessage = 'Invalid email or password. Please try again.';
            } else if (error.code === 'auth/weak-password') {
                userFriendlyMessage = 'The password is too weak.';
            } else if (error.code === 'auth/invalid-email') {
                userFriendlyMessage = 'The email address is badly formatted.';
            }
            Alert.alert('Error', userFriendlyMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        isSignUp,
        setIsSignUp,
        fullName,
        setFullName,
        email,
        setEmail,
        password,
        setPassword,
        showPassword,
        setShowPassword,
        isLoading,
        handleForgotPasswordNavigation,
        handleAuth,
    };
};
