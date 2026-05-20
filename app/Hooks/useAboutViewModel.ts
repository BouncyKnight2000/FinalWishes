import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useAuthContext } from '../AuthContext';
import { auth, db } from '../firebaseConfig';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export interface Person {
    id: string;
    name: string;
    relationship: string;
}

export const useAboutViewModel = () => {
    const { authData } = useAuthContext();

    // 1. Personal Details States
    const [fullName, setFullName] = useState(authData?.name || '');
    const [location, setLocation] = useState('');
    const [locationSuggestions, setLocationSuggestions] = useState<string[]>([]);

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (location.length > 2) {
                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(location)}&format=json&addressdetails=1&limit=5`,
                        {
                            headers: {
                                'User-Agent': 'FinalWishesApp/1.0 (contact@finalwishes.com)'
                            }
                        }
                    );

                    if (!response.ok) {
                        console.error('API error:', response.status);
                        throw new Error('API Error');
                    }

                    const data = await response.json();
                    let suggestions: string[] = [];

                    if (Array.isArray(data)) {
                        suggestions = data.map((item: any) => {
                            const address = item.address;
                            if (!address) return null;
                            const state = address.state || address.region || address.province;
                            const country = address.country;
                            const city = address.city || address.town || address.village || address.municipality;

                            if (city && state && country) {
                                return `${city}, ${state}, ${country}`;
                            } else if (state && country) {
                                return `${state}, ${country}`;
                            } else if (country) {
                                return country;
                            }
                            return item.display_name;
                        }).filter(Boolean) as string[];
                    }

                    const unique = Array.from(new Set(suggestions)).filter(Boolean) as string[];

                    if (unique.includes(location)) {
                        setLocationSuggestions([]);
                    } else {
                        setLocationSuggestions(unique);
                    }
                } catch (error) {
                    console.error('Location fetch error:', error);
                    setLocationSuggestions([]);
                }
            } else {
                setLocationSuggestions([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [location]);

    const handleSelectLocation = (loc: string) => {
        setLocation(loc);
        setLocationSuggestions([]);
    };

    useEffect(() => {
        const loadUserData = async () => {
            const user = auth.currentUser;
            if (!user) return;

            try {
                const userRef = doc(db, 'users', user.uid);
                const docSnap = await getDoc(userRef);
                if (docSnap.exists()) {
                    const data = docSnap.data();
                    if (data.name) setFullName(data.name);
                    if (data.location) setLocation(data.location);
                    if (data.dob) {
                        setDob(data.dob);
                        const parsedDate = new Date(data.dob);
                        if (!isNaN(parsedDate.getTime())) {
                            setPickerDate(parsedDate);
                        }
                    }
                    if (data.lifeStory) setLifeStory(data.lifeStory);
                    if (data.mementos) setMementos(data.mementos);
                    if (data.people) setPeople(data.people);
                    if (data.obituaryStyle) setObituaryStyle(data.obituaryStyle);

                    // Load accomplishments nested fields
                    if (data.accomplishments) {
                        const acc = data.accomplishments;
                        if (acc.proudMoments) setProudMoments(acc.proudMoments);
                        if (acc.whatYouLoved) setWhatYouLoved(acc.whatYouLoved);
                        if (acc.favoriteMemories) setFavoriteMemories(acc.favoriteMemories);
                    }

                    // Load advice&wisdom nested fields
                    const adviceKey = data["advice&wisdom"] || data.adviceAndWisdom || data.advice;
                    if (adviceKey) {
                        if (adviceKey.legacyStatement) setLegacyStatement(adviceKey.legacyStatement);
                        if (adviceKey.adviceFuture) setAdviceFuture(adviceKey.adviceFuture);
                    }
                }
            } catch (error) {
                console.error('Error loading user data from Firestore:', error);
            }
        };

        loadUserData();
    }, [authData]);
    const [dob, setDob] = useState('');

    // 2. Life Story States
    const [lifeStory, setLifeStory] = useState('');
    const [mementos, setMementos] = useState<string[]>([]);

    // 3. People Who Mattered Most States
    const [people, setPeople] = useState<Person[]>([]);

    // 4. Accomplishments States
    const [proudMoments, setProudMoments] = useState('');
    const [whatYouLoved, setWhatYouLoved] = useState('');
    const [favoriteMemories, setFavoriteMemories] = useState('');

    // 5. Advice & Wisdom States
    const [legacyStatement, setLegacyStatement] = useState('');
    const [adviceFuture, setAdviceFuture] = useState('');

    // 6. Obituary Style Selection
    const [obituaryStyle, setObituaryStyle] = useState<'warm' | 'formal' | 'celebratory'>('warm');

    // Saving and action states
    const [isSaving, setIsSaving] = useState(false);

    // Date Picker States
    const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
    const [pickerDate, setPickerDateRaw] = useState(() => {
        const today = new Date();
        const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
        const defaultDate = new Date(1980, 0, 1);
        return defaultDate > maxDate ? maxDate : defaultDate;
    });
    const [isYearPicker, setIsYearPicker] = useState(false);

    const setPickerDate = (date: Date) => {
        const today = new Date();
        const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
        if (date > maxDate) {
            setPickerDateRaw(maxDate);
        } else {
            setPickerDateRaw(date);
        }
    };

    // Person Modal States
    const [isPersonModalVisible, setIsPersonModalVisible] = useState(false);
    const [newPersonName, setNewPersonName] = useState('');
    const [newPersonRelation, setNewPersonRelation] = useState('');
    const [isRelationDropdownOpen, setIsRelationDropdownOpen] = useState(false);
    const [editingPersonId, setEditingPersonId] = useState<string | null>(null);

    const relations = ['Son', 'Daughter', 'Spouse', 'Partner', 'Sibling', 'Parent', 'Friend', 'Other'];

    const handlePersonSubmit = () => {
        if (!newPersonName.trim()) return;
        if (editingPersonId) {
            setPeople(people.map(p => p.id === editingPersonId ? { ...p, name: newPersonName.trim(), relationship: newPersonRelation.trim() } : p));
        } else {
            handleAddPerson(newPersonName, newPersonRelation);
        }
        setNewPersonName('');
        setNewPersonRelation('');
        setEditingPersonId(null);
        setIsPersonModalVisible(false);
    };

    const handleDateSelect = (day: number) => {
        const newDate = new Date(pickerDate.getFullYear(), pickerDate.getMonth(), day);
        const formatted = newDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        setDob(formatted);
        setIsDatePickerVisible(false);
    };

    // Section Visibility
    const [expandedSections, setExpandedSections] = useState({
        personal: true,
        lifeStory: true,
        people: true,
        accomplishments: true,
        advice: true
    });

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const handleAddPerson = (name: string, relationship: string) => {
        if (!name.trim()) return;
        setPeople(prev => [...prev, {
            id: Date.now().toString(),
            name: name.trim(),
            relationship: relationship.trim() || 'loved one'
        }]);
    };

    const handleAddMemento = () => {
        const nextId = (mementos.length + 1).toString().padStart(2, '0');
        setMementos([...mementos, nextId]);
        Alert.alert('Success', `Audio Memento ${nextId} successfully captured!`);
    };

    const handleGenerateObituary = () => {
        Alert.alert(
            'AI Obituary Generator',
            `Generating a dedicated, AI-customized obituary using the "${obituaryStyle === 'warm' ? 'Warm & Personal' :
                obituaryStyle === 'formal' ? 'Formal & Traditional' : 'Celebratory & Uplifting'
            }" style layout!`,
            [{ text: 'Create' }]
        );
    };

    const handleSave = async () => {
        const user = auth.currentUser;
        if (!user) {
            Alert.alert('Error', 'No authenticated user found!');
            return;
        }

        setIsSaving(true);
        try {
            const userRef = doc(db, 'users', user.uid);
            await setDoc(userRef, {
                name: fullName,
                location,
                dob,
                lifeStory,
                mementos,
                people,
                accomplishments: {
                    proudMoments,
                    whatYouLoved,
                    favoriteMemories
                },
                "advice&wisdom": {
                    legacyStatement,
                    adviceFuture
                },
                obituaryStyle
            }, { merge: true });

            Alert.alert('Success', 'Profile details updated and synchronized with Firebase!');
        } catch (error: any) {
            console.error('Error saving profile:', error);
            Alert.alert('Error', 'Failed to save profile details: ' + error.message);
        } finally {
            setIsSaving(false);
        }
    };

    return {
        fullName,
        setFullName,
        location,
        setLocation,
        locationSuggestions,
        handleSelectLocation,
        dob,
        setDob,
        lifeStory,
        setLifeStory,
        mementos,
        setMementos,
        people,
        setPeople,
        proudMoments,
        setProudMoments,
        whatYouLoved,
        setWhatYouLoved,
        favoriteMemories,
        setFavoriteMemories,
        legacyStatement,
        setLegacyStatement,
        adviceFuture,
        setAdviceFuture,
        obituaryStyle,
        setObituaryStyle,
        isSaving,
        handleAddPerson,
        handleAddMemento,
        handleGenerateObituary,
        handleSave,
        expandedSections,
        toggleSection,
        isDatePickerVisible,
        setIsDatePickerVisible,
        pickerDate,
        setPickerDate,
        isYearPicker,
        setIsYearPicker,
        isPersonModalVisible,
        setIsPersonModalVisible,
        newPersonName,
        setNewPersonName,
        newPersonRelation,
        setNewPersonRelation,
        isRelationDropdownOpen,
        setIsRelationDropdownOpen,
        editingPersonId,
        setEditingPersonId,
        relations,
        handlePersonSubmit,
        handleDateSelect
    };
};

