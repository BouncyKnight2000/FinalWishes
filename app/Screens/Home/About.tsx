import { fonts } from '@/FontFamily/Fonts';
import { Feather, FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ActivityIndicator, Dimensions, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { AppColors } from '../../color';
import Header from '../../components/Header';
import { useAuthContext } from '../../AuthContext';
import { useAboutViewModel } from '../../Hooks/useAboutViewModel';
import { homeImages, Images } from '../../image';

const { width } = Dimensions.get('window');

export default function About() {
    const { authData } = useAuthContext();
    const {
        fullName,
        setFullName,
        location,
        setLocation,
        dob,
        setDob,
        lifeStory,
        setLifeStory,
        mementos,
        people,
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
    } = useAboutViewModel();

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
        >
            <ScrollView
                contentContainerStyle={{ paddingHorizontal: 16, backgroundColor: AppColors.bgColor, paddingTop: 10 }}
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
                <View style={{ backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.02, shadowRadius: 10, elevation: 1, marginBottom: 20 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        {/* Circular visual progress indicator */}
                        <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF5F5', borderWidth: 2, borderColor: '#F3B9BC', justifyContent: 'center', alignItems: 'center', marginRight: 16 }}>
                            <Text style={{ fontSize: 11, fontFamily: 'InterSemiBold', color: '#ED9A9C' }}>35%</Text>
                        </View>
                        <View>
                            <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Profile completion</Text>
                            <Text style={{ fontSize: 12, fontFamily: 'InterRegular', color: '#888888', marginTop: 2 }}>Add your trusted contacts.</Text>
                        </View>
                    </View>
                    <Feather name="chevron-right" size={16} color="#CCCCCC" />
                </View>
                {/* 4. PERSONAL DETAILS */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>PERSONAL DETAILS</Text>
                        <TouchableOpacity style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                            <Feather name="minus" size={13} color="#ED9A9C" />
                        </TouchableOpacity>
                    </View>
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2 }}>
                        <TextInput
                            placeholder="Sarah Jenkins"
                            placeholderTextColor="#A0A0A0"
                            value={fullName}
                            onChangeText={setFullName}
                            style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB', marginBottom: 14 }}
                        />
                        <TextInput
                            placeholder="Location"
                            placeholderTextColor="#C7C7CD"
                            value={location}
                            onChangeText={setLocation}
                            style={{ borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A', backgroundColor: '#FFFDFB', marginBottom: 14 }}
                        />
                        <View style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#F2C9CB', borderRadius: 16, paddingHorizontal: 16, backgroundColor: '#FFFDFB' }}>
                            <TextInput
                                placeholder="Date of birth"
                                placeholderTextColor="#C7C7CD"
                                value={dob}
                                onChangeText={setDob}
                                style={{ flex: 1, paddingVertical: 14, fontSize: 14, fontFamily: 'InterRegular', color: '#1A1A1A' }}
                            />
                            <Feather name="calendar" size={18} color="#ED9A9C" />
                        </View>
                    </View>
                </View>
                {/* 5. YOUR LIFE STORY */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>YOUR LIFE STORY</Text>
                        <TouchableOpacity style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                            <Feather name="minus" size={13} color="#ED9A9C" />
                        </TouchableOpacity>
                    </View>
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2 }}>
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
                </View>
                {/* 6. PEOPLE WHO MATTERED MOST */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>PEOPLE WHO MATTERED MOST</Text>
                        <TouchableOpacity style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                            <Feather name="minus" size={13} color="#ED9A9C" />
                        </TouchableOpacity>
                    </View>
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2 }}>
                        {people.map((person) => (
                            <View
                                key={person.id}
                                style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#FDF9F4', paddingVertical: 14, marginBottom: 14 }}
                            >
                                <View>
                                    <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>{person.name}</Text>
                                    <Text style={{ fontSize: 12, fontFamily: 'InterRegular', color: '#888888', marginTop: 2 }}>{person.relationship}</Text>
                                </View>
                                <Feather name="chevron-right" size={15} color="#CCCCCC" />
                            </View>
                        ))}
                        {/* Add Person Dashed Button */}
                        <TouchableOpacity
                            onPress={handleAddPerson}
                            style={{ borderStyle: 'dashed', borderWidth: 1.5, borderColor: '#F2C9CB', borderRadius: 20, paddingVertical: 14, alignItems: 'center', justifyContent: 'center', marginTop: 4 }}
                        >
                            <Text style={{ fontSize: 14, fontFamily: 'InterSemiBold', color: '#ED9A9C' }}>+ Add Person</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                {/* 7. ACCOMPLISHMENTS */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>ACCOMPLISHMENTS</Text>
                        <TouchableOpacity style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                            <Feather name="minus" size={13} color="#ED9A9C" />
                        </TouchableOpacity>
                    </View>
                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2 }}>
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
                </View>

                {/* 8. ADVICE & WISDOM */}
                <View style={{ marginBottom: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <Text style={{ fontSize: 13, fontFamily: 'InterSemiBold', color: '#1A1A1A', letterSpacing: 0.5 }}>ADVICE & WISDOM</Text>
                        <TouchableOpacity style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center' }}>
                            <Feather name="minus" size={13} color="#ED9A9C" />
                        </TouchableOpacity>
                    </View>

                    <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.02, shadowRadius: 12, elevation: 2 }}>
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

                {/* 10. BOTTOM ACTIONS BAR (SCROLLABLE & NON-FLOATING) */}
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
                    <TouchableOpacity
                        onPress={handleSave}
                        style={{ width: width * 0.44, height: 50, borderRadius: 25, backgroundColor: '#F3B9BC', justifyContent: 'center', alignItems: 'center', shadowColor: '#F3B9BC', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }}
                    >
                        <Text style={{ fontSize: 15, fontFamily: 'InterSemiBold', color: '#1A1A1A' }}>Draft</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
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