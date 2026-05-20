import { fonts } from '@/FontFamily/Fonts';
import { Feather, FontAwesome6 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ActivityIndicator, Dimensions, Image, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuthContext } from '../../AuthContext';
import { AppColors } from '../../color';
import CircularProgress from '../../components/CircularProgress';
import Header from '../../components/Header';
import PrimaryButton from '../../components/PrimaryButton';
import { useAboutViewModel } from '../../Hooks/useAboutViewModel';
import { homeImages, Images } from '../../image';

const { width } = Dimensions.get('window');
const PROFILE_TOTAL_FIELDS = 11;

const hasText = (value: unknown) => typeof value === 'string' && value.trim().length > 0;
const hasItems = (value: unknown) => Array.isArray(value) && value.length > 0;

export default function About() {
    const { authData } = useAuthContext();
    const navigation = useNavigation<any>();
    const {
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
    } = useAboutViewModel();

    const profileCompletedFields = React.useMemo(() => {
        return [
            hasText(fullName || authData?.name),
            hasText(location),
            hasText(dob),
            hasText(lifeStory),
            hasItems(mementos),
            hasItems(people),
            hasText(proudMoments),
            hasText(whatYouLoved),
            hasText(favoriteMemories),
            hasText(legacyStatement),
            hasText(adviceFuture),
        ].filter(Boolean).length;
    }, [
        fullName,
        authData?.name,
        location,
        dob,
        lifeStory,
        mementos,
        people,
        proudMoments,
        whatYouLoved,
        favoriteMemories,
        legacyStatement,
        adviceFuture,
    ]);
    const profileCompletionPercentage = Math.round((profileCompletedFields / PROFILE_TOTAL_FIELDS) * 100);

    const renderDatePickerModal = () => {
        const today = new Date();
        const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
        const maxYear = maxDate.getFullYear();

        const currentYear = pickerDate.getFullYear();
        const currentMonth = pickerDate.getMonth();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const startOffset = firstDay === 0 ? 6 : firstDay - 1;

        const calendarDays = Array(startOffset).fill(null).concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));

        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const years = Array.from({ length: 120 }, (_, i) => maxYear - i);

        const nextMonthDate = new Date(currentYear, currentMonth + 1, 1);
        const isNextMonthDisabled = nextMonthDate > maxDate;

        return (
            <Modal visible={isDatePickerVisible} transparent animationType="fade">
                <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' }}>
                    <View style={{ backgroundColor: '#FFF', borderRadius: 24, width: width * 0.9, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 5 }}>
                        {!isYearPicker ? (
                            <>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                                    <TouchableOpacity onPress={() => setPickerDate(new Date(currentYear, currentMonth - 1, 1))} style={{ padding: 5 }}>
                                        <Feather name="chevron-left" size={24} color="#1A1A1A" />
                                    </TouchableOpacity>

                                    <TouchableOpacity onPress={() => setIsYearPicker(true)} style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <Text style={{ fontSize: 16, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginRight: 4 }}>
                                            {monthNames[currentMonth]} {currentYear}
                                        </Text>
                                        <Feather name="chevron-down" size={16} color="#1A1A1A" />
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        onPress={() => !isNextMonthDisabled && setPickerDate(nextMonthDate)}
                                        disabled={isNextMonthDisabled}
                                        style={{ padding: 5, opacity: isNextMonthDisabled ? 0.3 : 1 }}
                                    >
                                        <Feather name="chevron-right" size={24} color="#1A1A1A" />
                                    </TouchableOpacity>
                                </View>

                                <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                                    {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day, idx) => (
                                        <Text key={idx} style={{ flex: 1, textAlign: 'center', fontSize: 13, fontFamily: 'InterMedium', color: '#888888' }}>
                                            {day}
                                        </Text>
                                    ))}
                                </View>

                                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                                    {calendarDays.map((day, idx) => {
                                        const isDayDisabled = !day || new Date(currentYear, currentMonth, day) > maxDate;
                                        return (
                                            <TouchableOpacity
                                                key={idx}
                                                disabled={isDayDisabled}
                                                onPress={() => day && handleDateSelect(day)}
                                                style={{
                                                    width: `${100 / 7}%`,
                                                    aspectRatio: 1,
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                    opacity: isDayDisabled ? 0.3 : 1,
                                                }}>
                                                {day && (
                                                    <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                                                        <Text style={{ fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A' }}>{day}</Text>
                                                    </View>
                                                )}
                                            </TouchableOpacity>
                                        );
                                    })}
                                </View>
                            </>
                        ) : (
                            <View style={{ height: 300 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                                    <Text style={{ fontSize: 16, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Select Year</Text>
                                    <TouchableOpacity onPress={() => setIsYearPicker(false)}>
                                        <Feather name="x" size={24} color="#1A1A1A" />
                                    </TouchableOpacity>
                                </View>
                                <ScrollView showsVerticalScrollIndicator={false}>
                                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                                        {years.map(year => (
                                            <TouchableOpacity
                                                key={year}
                                                onPress={() => {
                                                    setPickerDate(new Date(year, currentMonth, 1));
                                                    setIsYearPicker(false);
                                                }}
                                                style={{ width: '30%', paddingVertical: 12, alignItems: 'center', marginBottom: 10, backgroundColor: currentYear === year ? '#ED9A9C' : '#FFF5F5', borderRadius: 12 }}
                                            >
                                                <Text style={{ fontSize: 14, fontFamily: 'InterMedium', color: currentYear === year ? '#FFF' : '#1A1A1A' }}>{year}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </ScrollView>
                            </View>
                        )}
                        <TouchableOpacity
                            onPress={() => setIsDatePickerVisible(false)}
                            style={{ marginTop: 20, alignItems: 'center', paddingVertical: 14, backgroundColor: '#FAF6F0', borderRadius: 16 }}
                        >
                            <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        );
    };

    const renderPersonModal = () => {
        return (
            <Modal visible={isPersonModalVisible} transparent animationType="fade">
                <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
                    <TouchableOpacity
                        style={{ flex: 1 }}
                        activeOpacity={1}
                        onPress={() => {
                            setIsPersonModalVisible(false);
                            setIsRelationDropdownOpen(false);
                        }}
                    />
                    <View style={{
                        backgroundColor: '#FFF',
                        borderTopLeftRadius: 24,
                        borderTopRightRadius: 24,
                        padding: 24,
                        paddingBottom: Platform.OS === 'ios' ? 40 : 24,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: -10 },
                        shadowOpacity: 0.1,
                        shadowRadius: 15,
                        elevation: 10
                    }}>
                        {/* Header */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <Text style={{ fontSize: 16, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>
                                {editingPersonId ? 'EDIT PERSON' : 'CREATE PERSON'}
                            </Text>
                            <TouchableOpacity
                                onPress={() => {
                                    setIsPersonModalVisible(false);
                                    setIsRelationDropdownOpen(false);
                                    setEditingPersonId(null);
                                }}
                                style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}
                            >
                                <Feather name="x" size={16} color="#1A1A1A" />
                            </TouchableOpacity>
                        </View>

                        {/* Name Input */}
                        <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>Name</Text>
                        <TextInput
                            placeholder="Name"
                            placeholderTextColor="#A0A0A0"
                            value={newPersonName}
                            onChangeText={setNewPersonName}
                            style={{
                                borderWidth: 1,
                                borderColor: '#F2C9CB',
                                borderRadius: 16,
                                paddingHorizontal: 16,
                                paddingVertical: 14,
                                fontSize: 14,
                                fontFamily: 'InterRegular',
                                color: '#1A1A1A',
                                backgroundColor: '#FFFDFB',
                                marginBottom: 16
                            }}
                        />

                        {/* Relation Input */}
                        <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>Relation</Text>
                        <TouchableOpacity
                            onPress={() => setIsRelationDropdownOpen(!isRelationDropdownOpen)}
                            activeOpacity={0.8}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                borderWidth: 1,
                                borderColor: '#F2C9CB',
                                borderRadius: 16,
                                paddingHorizontal: 16,
                                paddingVertical: 14,
                                backgroundColor: '#FFFDFB',
                                marginBottom: 16
                            }}
                        >
                            <Text style={{
                                fontSize: 14,
                                fontFamily: 'InterRegular',
                                color: newPersonRelation ? '#1A1A1A' : '#C7C7CD'
                            }}>
                                {newPersonRelation || 'Relation'}
                            </Text>
                            <Feather name="chevron-down" size={18} color="#ED9A9C" />
                        </TouchableOpacity>

                        {/* Submit Button */}
                        <TouchableOpacity
                            onPress={handlePersonSubmit}
                            activeOpacity={0.8}
                            style={{
                                flexDirection: 'row',
                                backgroundColor: '#F5D0D2',
                                borderRadius: 25,
                                paddingVertical: 15,
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginTop: 10
                            }}
                        >
                            <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginRight: 8 }}>Submit</Text>
                            <Feather name="arrow-right" size={16} color="#1A1A1A" />
                        </TouchableOpacity>

                        {/* Dropdown list rendered as direct child of the Modal view */}
                        {isRelationDropdownOpen && (
                            <View style={{
                                position: 'absolute',
                                bottom: Platform.OS === 'ios' ? 164 : 148,
                                left: 24,
                                right: 24,
                                backgroundColor: '#FFFFFF',
                                borderRadius: 16,
                                borderWidth: 1,
                                borderColor: '#F2C9CB',
                                maxHeight: 180,
                                overflow: 'hidden',
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: -4 },
                                shadowOpacity: 0.05,
                                shadowRadius: 8,
                                elevation: 5,
                                zIndex: 100
                            }}>
                                <ScrollView nestedScrollEnabled={true} keyboardShouldPersistTaps="handled">
                                    {relations.map((rel, idx) => (
                                        <TouchableOpacity
                                            key={idx}
                                            onPress={() => {
                                                setNewPersonRelation(rel);
                                                setIsRelationDropdownOpen(false);
                                            }}
                                            style={{
                                                padding: 14,
                                                backgroundColor: '#FFF9F9',
                                                borderBottomWidth: idx === relations.length - 1 ? 0 : 1,
                                                borderBottomColor: '#FDF0F1'
                                            }}
                                        >
                                            <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#1A1A1A' }}>{rel}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>
                        )}
                    </View>
                </View>
            </Modal>
        );
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={50}
            style={{ flex: 1 }}
        >
            <ScrollView
                contentContainerStyle={{ paddingHorizontal: 16, backgroundColor: AppColors.bgColor, paddingBottom: 40 }}
                showsVerticalScrollIndicator={false}
            >
                <Header />
                {/* HERO SECTION */}
                <View style={styles.heroSection}>
                    <Image source={Images.ProfileBG} style={styles.heroImage} resizeMode="cover" />
                    <View style={styles.profileCircleWrapper}>
                        <Image source={authData?.profilePic ? { uri: authData.profilePic } : homeImages.single_person} style={styles.heroProfile} />
                    </View>
                    <Text style={styles.heroName}>{authData?.name || 'Eleanor'}</Text>
                    <Text style={styles.heroSubtitle}>
                        A safe space to preserve your{'\n'}memories, accomplishments, and love.
                    </Text>
                </View>
                {/* 3. PROFILE COMPLETION PROGRESS */}
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate("More", { screen: "TrustedContacts" })}
                    style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.02, shadowRadius: 10, elevation: 1, marginBottom: 20 }}
                >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        {/* Circular visual progress indicator */}
                        <CircularProgress percentage={profileCompletionPercentage} size={44} strokeWidth={4} />
                        <View>
                            <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Profile completion</Text>
                            <Text style={{ fontSize: 12, fontFamily: 'InterRegular', color: '#888888', marginTop: 2 }}>{profileCompletedFields}/{PROFILE_TOTAL_FIELDS} profile fields complete.</Text>
                        </View>
                    </View>
                    <Feather name="chevron-right" size={16} color="#CCCCCC" />
                </TouchableOpacity>
                {/* 4. PERSONAL DETAILS */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: expandedSections.personal ? 16 : 0 }}>
                            <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>PERSONAL DETAILS</Text>
                            <TouchableOpacity onPress={() => toggleSection('personal')} style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                                <Feather name={expandedSections.personal ? "minus" : "plus"} size={13} color="#ED9A9C" />
                            </TouchableOpacity>
                        </View>
                        {expandedSections.personal && (
                            <View>
                                <TextInput
                                    placeholder="Sarah Jenkins"
                                    placeholderTextColor="#A0A0A0"
                                    value={fullName}
                                    onChangeText={setFullName}
                                    style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB', marginBottom: 14 }}
                                />
                                <View style={{ marginBottom: 14 }}>
                                    <TextInput
                                        placeholder="Location"
                                        placeholderTextColor="#C7C7CD"
                                        value={location}
                                        onChangeText={setLocation}
                                        style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB' }}
                                    />
                                    {locationSuggestions && locationSuggestions.length > 0 && (
                                        <View style={{ backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#F2C9CB', marginTop: 8, maxHeight: 150, overflow: 'hidden' }}>
                                            <ScrollView nestedScrollEnabled={true} keyboardShouldPersistTaps="handled">
                                                {locationSuggestions.map((loc, idx) => (
                                                    <TouchableOpacity
                                                        key={idx}
                                                        onPress={() => handleSelectLocation(loc)}
                                                        style={{ padding: 14, backgroundColor: '#FFF9F9', borderBottomWidth: idx === locationSuggestions.length - 1 ? 0 : 1, borderBottomColor: '#F2C9CB' }}
                                                    >
                                                        <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#1A1A1A' }}>{loc}</Text>
                                                    </TouchableOpacity>
                                                ))}
                                            </ScrollView>
                                        </View>
                                    )}
                                </View>
                                <TouchableOpacity
                                    onPress={() => setIsDatePickerVisible(true)}
                                    activeOpacity={0.8}
                                    style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16, backgroundColor: '#FFFDFB' }}
                                >
                                    <TextInput
                                        placeholder="Date of birth"
                                        placeholderTextColor="#C7C7CD"
                                        value={dob}
                                        editable={false}
                                        pointerEvents="none"
                                        style={{ flex: 1, paddingVertical: 14, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A' }}
                                    />
                                    <Feather name="calendar" size={18} color="#ED9A9C" />
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
                {/* 5. YOUR LIFE STORY */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: expandedSections.lifeStory ? 16 : 0 }}>
                            <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>YOUR LIFE STORY</Text>
                            <TouchableOpacity onPress={() => toggleSection('lifeStory')} style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                                <Feather name={expandedSections.lifeStory ? "minus" : "plus"} size={13} color="#ED9A9C" />
                            </TouchableOpacity>
                        </View>
                        {expandedSections.lifeStory && (
                            <View>
                                <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>The chapters that defined me...</Text>
                                <TextInput
                                    placeholder="Introduce yourself, your journey..."
                                    placeholderTextColor="#C7C7CD"
                                    multiline={true}
                                    numberOfLines={5}
                                    value={lifeStory}
                                    onChangeText={setLifeStory}
                                    textAlignVertical="top"
                                    style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, padding: 16, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB', height: 110, marginBottom: 16 }}
                                />
                                <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginBottom: 10 }}>Voice memo</Text>
                                <Text style={{ fontSize: 12, fontFamily: 'InterMedium', color: '#888888', marginBottom: 12 }}>Mementos Captured</Text>
                                {/* Horizontal scroll of captured audio mementos */}
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    {mementos.map((memo, idx) => (
                                        <TouchableOpacity
                                            key={idx}
                                            style={{ width: 68, height: 68, borderRadius: 16, backgroundColor: '#F9F5EF', borderWidth: 1, borderColor: '#EDE8E0', justifyContent: 'center', alignItems: 'center', marginRight: 12 }}
                                        >
                                            <Feather name="mic" size={18} color="#ED9A9C" />
                                            <Text style={{ fontSize: 11, fontFamily: 'InterSemiBold', color: '#1A1A1A', marginTop: 4 }}>{memo}</Text>
                                        </TouchableOpacity>
                                    ))}
                                    {/* Add Memento Button */}
                                    <TouchableOpacity
                                        onPress={handleAddMemento}
                                        style={{ width: 68, height: 68, borderRadius: 16, borderStyle: 'dashed', borderWidth: 1.5, borderColor: '#F2C9CB', justifyContent: 'center', alignItems: 'center' }}
                                    >
                                        <Feather name="plus" size={20} color="#ED9A9C" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}
                    </View>
                </View>
                {/* 6. PEOPLE WHO MATTERED MOST */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: expandedSections.people ? 16 : 0 }}>
                            <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>PEOPLE WHO MATTERED MOST</Text>
                            <TouchableOpacity onPress={() => toggleSection('people')} style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                                <Feather name={expandedSections.people ? "minus" : "plus"} size={13} color="#ED9A9C" />
                            </TouchableOpacity>
                        </View>
                        {expandedSections.people && (
                            <View>
                                {people.map((person) => (
                                    <TouchableOpacity
                                        key={person.id}
                                        onPress={() => {
                                            setEditingPersonId(person.id);
                                            setNewPersonName(person.name);
                                            setNewPersonRelation(person.relationship);
                                            setIsPersonModalVisible(true);
                                        }}
                                        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#FDF9F4', paddingVertical: 14, marginBottom: 14 }}
                                    >
                                        <View>
                                            <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>{person.name}</Text>
                                            <Text style={{ fontSize: 12, fontFamily: 'InterRegular', color: '#888888', marginTop: 2 }}>{person.relationship}</Text>
                                        </View>
                                        <Feather name="chevron-right" size={15} color="#CCCCCC" />
                                    </TouchableOpacity>
                                ))}
                                {/* Add Person Dashed Button */}
                                <TouchableOpacity
                                    onPress={() => {
                                        setEditingPersonId(null);
                                        setNewPersonName('');
                                        setNewPersonRelation('');
                                        setIsPersonModalVisible(true);
                                    }}
                                    style={{ borderStyle: 'dashed', borderWidth: 1.5, borderColor: '#F2C9CB', borderRadius: 20, paddingVertical: 14, alignItems: 'center', justifyContent: 'center', marginTop: 4 }}
                                >
                                    <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#ED9A9C' }}>+ Add Person</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
                {/* 7. ACCOMPLISHMENTS */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: expandedSections.accomplishments ? 16 : 0 }}>
                            <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>ACCOMPLISHMENTS</Text>
                            <TouchableOpacity onPress={() => toggleSection('accomplishments')} style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                                <Feather name={expandedSections.accomplishments ? "minus" : "plus"} size={13} color="#ED9A9C" />
                            </TouchableOpacity>
                        </View>
                        {expandedSections.accomplishments && (
                            <View>
                                <View style={{ marginBottom: 16 }}>
                                    <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>Proud Moments</Text>
                                    <TextInput
                                        placeholder="Achievements, milestones..."
                                        placeholderTextColor="#C7C7CD"
                                        multiline={true}
                                        numberOfLines={3}
                                        value={proudMoments}
                                        onChangeText={setProudMoments}
                                        textAlignVertical="top"
                                        style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, padding: 14, fontSize: 13, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB', height: 74 }}
                                    />
                                </View>
                                <View style={{ marginBottom: 16 }}>
                                    <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>What You Loved</Text>
                                    <TextInput
                                        placeholder="Hobbies, passions, lifestyles..."
                                        placeholderTextColor="#C7C7CD"
                                        multiline={true}
                                        numberOfLines={3}
                                        value={whatYouLoved}
                                        onChangeText={setWhatYouLoved}
                                        textAlignVertical="top"
                                        style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, padding: 14, fontSize: 13, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB', height: 74 }}
                                    />
                                </View>
                                <View>
                                    <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>Favorite Memories</Text>
                                    <TextInput
                                        placeholder="Moments you never want to be forgotten..."
                                        placeholderTextColor="#C7C7CD"
                                        multiline={true}
                                        numberOfLines={3}
                                        value={favoriteMemories}
                                        onChangeText={setFavoriteMemories}

                                        textAlignVertical="top"
                                        style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, padding: 14, fontSize: 13, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB', height: 74 }}
                                    />
                                </View>
                            </View>
                        )}
                    </View>
                </View>

                {/* 8. ADVICE & WISDOM */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: expandedSections.advice ? 16 : 0 }}>
                            <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>ADVICE & WISDOM</Text>
                            <TouchableOpacity onPress={() => toggleSection('advice')} style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                                <Feather name={expandedSections.advice ? "minus" : "plus"} size={13} color="#ED9A9C" />
                            </TouchableOpacity>
                        </View>
                        {expandedSections.advice && (
                            <View>
                                <View style={{ marginBottom: 16 }}>
                                    <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>Legacy Statement</Text>
                                    <TextInput
                                        placeholder="Messages you wish to be remembered by..."
                                        placeholderTextColor="#C7C7CD"
                                        multiline={true}
                                        numberOfLines={3}
                                        value={legacyStatement}
                                        onChangeText={setLegacyStatement}
                                        textAlignVertical="top"
                                        style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, padding: 14, fontSize: 13, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB', height: 74 }}
                                    />
                                </View>

                                <View>
                                    <Text style={{ fontSize: 13, fontFamily: 'InterMedium', color: '#666666', marginBottom: 8 }}>Advice for the Future</Text>
                                    <TextInput
                                        placeholder="What would you tell the next generation?"
                                        placeholderTextColor="#C7C7CD"
                                        multiline={true}
                                        numberOfLines={3}
                                        value={adviceFuture}
                                        onChangeText={setAdviceFuture}
                                        textAlignVertical="top"
                                        style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, padding: 14, fontSize: 13, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB', height: 74 }}
                                    />
                                </View>
                            </View>
                        )}
                    </View>
                </View>

                {/* 9. OBITUARY BUILDER GRADIENT CARD */}
                <LinearGradient
                    colors={['#F3B9BC', '#ED9A9C', '#FCD7D8']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{ borderRadius: 24, padding: 20, shadowColor: '#ED9A9C', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.15, shadowRadius: 15, elevation: 5 }}
                >
                    {/* Title with magic star icon */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                        <FontAwesome6 name="wand-magic-sparkles" size={16} color="#FFFFFF" style={{ marginRight: 10 }} />
                        <Text style={{ fontSize: 15, fontFamily: 'InterSemiBold', color: '#FFFFFF', letterSpacing: 0.5 }}>OBITUARY BUILDER</Text>
                    </View>

                    <Text style={{ fontSize: 12, fontFamily: 'InterRegular', color: '#FFFFFF', lineHeight: 18, marginBottom: 20 }}>
                        Select a style of your life story layout. Our AI generator will build a dedicated, customized obituary based on the details you entered.
                    </Text>

                    {/* Interactive Selection List */}

                    {/* Style 1: Warm & Personal */}
                    <TouchableOpacity
                        onPress={() => setObituaryStyle('warm')}
                        style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}
                    >
                        <View>
                            <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Warm & Personal</Text>
                            <Text style={{ fontSize: 11, fontFamily: 'InterMedium', color: '#888888', marginTop: 2 }}>Heartfelt and intimate</Text>
                        </View>
                        <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#ED9A9C', justifyContent: 'center', alignItems: 'center' }}>
                            {obituaryStyle === 'warm' && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#ED9A9C' }} />}
                        </View>
                    </TouchableOpacity>

                    {/* Style 2: Formal & Traditional */}
                    <TouchableOpacity
                        onPress={() => setObituaryStyle('formal')}
                        style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}
                    >
                        <View>
                            <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Formal & Traditional</Text>
                            <Text style={{ fontSize: 11, fontFamily: 'InterMedium', color: '#888888', marginTop: 2 }}>Professional and dignified</Text>
                        </View>
                        <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#ED9A9C', justifyContent: 'center', alignItems: 'center' }}>
                            {obituaryStyle === 'formal' && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#ED9A9C' }} />}
                        </View>
                    </TouchableOpacity>

                    {/* Style 3: Celebratory & Uplifting */}
                    <TouchableOpacity
                        onPress={() => setObituaryStyle('celebratory')}
                        style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}
                    >
                        <View>
                            <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Celebratory & Uplifting</Text>
                            <Text style={{ fontSize: 11, fontFamily: 'InterMedium', color: '#888888', marginTop: 2 }}>Joyful and festive tribute</Text>
                        </View>
                        <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#ED9A9C', justifyContent: 'center', alignItems: 'center' }}>
                            {obituaryStyle === 'celebratory' && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#ED9A9C' }} />}
                        </View>
                    </TouchableOpacity>

                    {/* Main Generate Button */}
                    <TouchableOpacity
                        onPress={handleGenerateObituary}
                        style={{ backgroundColor: '#FFFFFF', borderRadius: 25, paddingVertical: 15, alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}
                    >
                        <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#ED9A9C' }}>Generate My Obituary  ➔</Text>
                    </TouchableOpacity>

                    {/* Edit Button */}
                    <TouchableOpacity style={{ borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.3)', backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 25, paddingVertical: 15, alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                        <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#FFFFFF' }}>Edit</Text>
                    </TouchableOpacity>


                    {/* Privacy Pill */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', borderRadius: 20, paddingVertical: 10, paddingHorizontal: 12 }}>
                        <Feather name="shield" size={13} color="#ED9A9C" style={{ marginRight: 8 }} />
                        <Text style={{ fontSize: 11, fontFamily: 'InterMedium', color: '#666666' }}>Your information is private and only shared.</Text>
                    </View>
                </LinearGradient>

                <View style={{ height: 74, backgroundColor: '#FAF6F0', borderRadius: 37, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.06, shadowRadius: 15, elevation: 10, marginTop: 20, marginBottom: 12 }}>
                    {/* Save Button */}
                    <TouchableOpacity
                        onPress={handleSave}
                        disabled={isSaving}
                        style={{ width: width * 0.38, height: 50, borderRadius: 25, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#EDE8E0' }}
                    >
                        {isSaving ? (
                            <ActivityIndicator size="small" color="#1A1A1A" />
                        ) : (
                            <Text style={{ fontSize: 15, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Save</Text>
                        )}
                    </TouchableOpacity>

                    {/* Draft Button */}
                    <PrimaryButton
                        title="Draft"
                        onPress={() => console.log('Draft')}
                        style={{ width: width * 0.44, height: 50, borderRadius: 25, elevation: 0, shadowOpacity: 0 }}
                        textStyle={{ fontSize: 15, fontFamily: 'InterSemiBold' }}
                    />
                </View>
                {renderDatePickerModal()}
                {renderPersonModal()}
            </ScrollView>
        </KeyboardAvoidingView >
    );
}

const styles = StyleSheet.create({

    heroSection: {
        backgroundColor: "#fff",
        borderRadius: 24,
        paddingBottom: 24,
        alignItems: "center",
        marginBottom: 20,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    heroImage: {
        width: "100%",
        height: 140,
    },
    profileCircleWrapper: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
        marginTop: -40,
        borderWidth: 4,
        borderColor: "#fff",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
    },
    heroProfile: {
        width: 72,
        height: 72,
        borderRadius: 36,
    },
    heroName: {
        fontSize: 20,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
        marginTop: 12,
    },
    heroSubtitle: {
        fontSize: 14,
        fontFamily: fonts.InterRegular,
        color: "#666",
        textAlign: "center",
        marginTop: 8,
        lineHeight: 20,
        paddingHorizontal: 20,
    }
})
