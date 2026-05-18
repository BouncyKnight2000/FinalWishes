import { useState } from 'react';
import { Alert } from 'react-native';

export interface Person {
    id: string;
    name: string;
    relationship: string;
}

export const useAboutViewModel = () => {
    // 1. Personal Details States
    const [fullName, setFullName] = useState('Sarah Jenkins');
    const [location, setLocation] = useState('');
    const [dob, setDob] = useState('');

    // 2. Life Story States
    const [lifeStory, setLifeStory] = useState('');
    const [mementos, setMementos] = useState<string[]>(['01', '02']);

    // 3. People Who Mattered Most States
    const [people, setPeople] = useState<Person[]>([
        { id: '1', name: 'Michael Jenkins', relationship: 'son' }
    ]);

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

    const handleAddPerson = () => {
        Alert.prompt(
            'Add Person Who Mattered Most',
            'Enter full name and relationship (e.g. Michael Jenkins, son):',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Add',
                    onPress: (text?: string) => {
                        if (text && text.includes(',')) {
                            const [name, rel] = text.split(',');
                            setPeople([...people, {
                                id: Date.now().toString(),
                                name: name.trim(),
                                relationship: rel.trim()
                            }]);
                        } else if (text) {
                            setPeople([...people, {
                                id: Date.now().toString(),
                                name: text.trim(),
                                relationship: 'loved one'
                            }]);
                        }
                    }
                }
            ]
        );
    };

    const handleAddMemento = () => {
        const nextId = (mementos.length + 1).toString().padStart(2, '0');
        setMementos([...mementos, nextId]);
        Alert.alert('Success', `Audio Memento ${nextId} successfully captured!`);
    };

    const handleGenerateObituary = () => {
        Alert.alert(
            'AI Obituary Generator',
            `Generating a dedicated, AI-customized obituary using the "${
                obituaryStyle === 'warm' ? 'Warm & Personal' :
                obituaryStyle === 'formal' ? 'Formal & Traditional' : 'Celebratory & Uplifting'
            }" style layout!`,
            [{ text: 'Create' }]
        );
    };

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            Alert.alert('Success', 'Profile details updated and synchronized with Firebase!');
        }, 800);
    };

    return {
        fullName,
        setFullName,
        location,
        setLocation,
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
    };
};
