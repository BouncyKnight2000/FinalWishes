import { AppColors } from "@/app/color";
import Header from "@/app/components/Header";
import HeroBanner from "@/app/components/HeroBanner";
import BottomSaveActions from "@/app/components/BottomSaveActions";
import { fonts } from "@/FontFamily/Fonts";
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface MusicItem {
  id: string;
  title: string;
  artist: string;
}

interface SpeakerItem {
  id: string;
  title: string;
  artist: string;
}

const DEFAULT_FUNERAL_STATE = {
  disposition: 'cremation' as 'cremation' | 'burial' | 'natural' | 'other',
  cemeteryName: '',
  ashesDestination: '',
  serviceType: 'traditional',
  songs: [
    { id: 'm1', title: 'My Way', artist: 'Frank Sinatra' },
    { id: 'm3', title: 'You Raise Me Up', artist: 'Josh Groban' }
  ],
  speakers: [
    { id: 'r1', title: 'Do Not Stand at My Grave...', artist: 'Mary Elizabeth Frye' },
    { id: 'r2', title: 'Remember Me', artist: 'Mary Elizabeth Frye' }
  ],
  headstoneDetails: '',
  inscriptionDetails: '',
  specialRequestsDetails: '',
};

export default function FuneralPreferences() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // Expanded Accordion Card states
  const [expanded, setExpanded] = useState({
    disposition: true,
    serviceType: true,
    music: true,
    readings: true,
    headstoneDesign: true,
    inscription: true,
    specialRequests: true,
  });

  // 1. Burial or Cremation States
  const [disposition, setDisposition] = useState(DEFAULT_FUNERAL_STATE.disposition);
  const [cemeteryName, setCemeteryName] = useState(DEFAULT_FUNERAL_STATE.cemeteryName);
  const [ashesDestination, setAshesDestination] = useState(DEFAULT_FUNERAL_STATE.ashesDestination);

  // 2. Service Type States
  const [serviceType, setServiceType] = useState<string>(DEFAULT_FUNERAL_STATE.serviceType);

  // 3. Music Selections States
  const [songs, setSongs] = useState<MusicItem[]>(DEFAULT_FUNERAL_STATE.songs);

  // Listen to incoming selected songs array from SelectMusic screen
  useEffect(() => {
    if (route.params?.selectedSongs) {
      setSongs(route.params.selectedSongs);
    }
  }, [route.params?.selectedSongs]);

  // 4. Readings and Speakers States (Selected Readings)
  const [speakers, setSpeakers] = useState<SpeakerItem[]>(DEFAULT_FUNERAL_STATE.speakers);

  // Listen to incoming selected readings array from SelectReading screen
  useEffect(() => {
    if (route.params?.selectedReadings) {
      setSpeakers(route.params.selectedReadings);
    }
  }, [route.params?.selectedReadings]);

  // 5. Headstone or Memorial Marker States
  const [headstoneDetails, setHeadstoneDetails] = useState(DEFAULT_FUNERAL_STATE.headstoneDetails);

  // 6. Headstone Inscription States
  const [inscriptionDetails, setInscriptionDetails] = useState(DEFAULT_FUNERAL_STATE.inscriptionDetails);

  // 7. Special Requests States
  const [specialRequestsDetails, setSpecialRequestsDetails] = useState(DEFAULT_FUNERAL_STATE.specialRequestsDetails);

  // Determine if form state has been modified
  const isDirty = 
    disposition !== DEFAULT_FUNERAL_STATE.disposition ||
    cemeteryName !== DEFAULT_FUNERAL_STATE.cemeteryName ||
    ashesDestination !== DEFAULT_FUNERAL_STATE.ashesDestination ||
    serviceType !== DEFAULT_FUNERAL_STATE.serviceType ||
    JSON.stringify(songs) !== JSON.stringify(DEFAULT_FUNERAL_STATE.songs) ||
    JSON.stringify(speakers) !== JSON.stringify(DEFAULT_FUNERAL_STATE.speakers) ||
    headstoneDetails !== DEFAULT_FUNERAL_STATE.headstoneDetails ||
    inscriptionDetails !== DEFAULT_FUNERAL_STATE.inscriptionDetails ||
    specialRequestsDetails !== DEFAULT_FUNERAL_STATE.specialRequestsDetails;

  const toggleSection = (section: keyof typeof expanded) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleDeleteSong = (id: string) => {
    setSongs(songs.filter(song => song.id !== id));
  };

  const handleDeleteSpeaker = (id: string) => {
    setSpeakers(speakers.filter(sp => sp.id !== id));
  };

  const handleSaveAll = () => {
    Alert.alert('Success', 'Your funeral preferences have been saved successfully.');
  };

  const handleDiscardDisposition = () => {
    setDisposition('cremation');
    setCemeteryName('');
    setAshesDestination('');
  };

  const handleRevert = () => {
    Alert.alert(
      'Revert Changes',
      'Are you sure you want to discard all your edits and restore the original state?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Restore', 
          style: 'destructive',
          onPress: () => {
            setDisposition(DEFAULT_FUNERAL_STATE.disposition);
            setCemeteryName(DEFAULT_FUNERAL_STATE.cemeteryName);
            setAshesDestination(DEFAULT_FUNERAL_STATE.ashesDestination);
            setServiceType(DEFAULT_FUNERAL_STATE.serviceType);
            setSongs(DEFAULT_FUNERAL_STATE.songs);
            setSpeakers(DEFAULT_FUNERAL_STATE.speakers);
            setHeadstoneDetails(DEFAULT_FUNERAL_STATE.headstoneDetails);
            setInscriptionDetails(DEFAULT_FUNERAL_STATE.inscriptionDetails);
            setSpecialRequestsDetails(DEFAULT_FUNERAL_STATE.specialRequestsDetails);
          }
        }
      ]
    );
  };

  const RadioButton = ({ label, selected, onPress }: any) => (
    <TouchableOpacity style={[styles.radioContainer, selected && styles.radioContainerSelected]} onPress={onPress}>
      <View style={[styles.radioCircle, selected && styles.radioCircleSelected]}>
        {selected && <View style={styles.radioInnerCircle} />}
      </View>
      <Text style={styles.radioLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Header />

          {/* Hero Banner */}
          <HeroBanner
            titleLight="Funeral"
            titleBold="Preferences"
            subtitle="Share your wishes for your memorial service and final arrangements."
          />

          {/* 1. BURIAL OR CREMATION */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('disposition')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>BURIAL OR CREMATION</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.disposition ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.disposition && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>Specify your preference for final disposition</Text>

                <RadioButton
                  label="Cremation"
                  selected={disposition === 'cremation'}
                  onPress={() => setDisposition('cremation')}
                />
                {disposition === 'cremation' && (
                  <View style={styles.subInputContainer}>
                    <TextInput
                      style={styles.singleInput}
                      placeholder="Cemetery name"
                      placeholderTextColor="#A0A0A0"
                      value={cemeteryName}
                      onChangeText={setCemeteryName}
                    />
                  </View>
                )}

                <RadioButton
                  label="Burial"
                  selected={disposition === 'burial'}
                  onPress={() => setDisposition('burial')}
                />
                {disposition === 'burial' && (
                  <View style={styles.subInputContainer}>
                    <TextInput
                      style={styles.singleInput}
                      placeholder="Where should ashes go..."
                      placeholderTextColor="#A0A0A0"
                      value={ashesDestination}
                      onChangeText={setAshesDestination}
                    />
                  </View>
                )}

                <RadioButton
                  label="Natural/Green Burial"
                  selected={disposition === 'natural'}
                  onPress={() => setDisposition('natural')}
                />

                <RadioButton
                  label="Other"
                  selected={disposition === 'other'}
                  onPress={() => setDisposition('other')}
                />

                {/* Card Action Buttons */}
                <View style={styles.cardActionsRow}>
                  <TouchableOpacity style={styles.discardButton} onPress={handleDiscardDisposition}>
                    <Text style={styles.discardButtonText}>Discard</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => Alert.alert('Added', 'Preferences saved to draft')} style={styles.addButtonContainer}>
                    <LinearGradient
                      colors={['#F5C7C8', '#E3A3A4']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.addButtonGradient}
                    >
                      <Text style={styles.addButtonText}>Add</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>

          {/* 2. SERVICE TYPE */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('serviceType')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>SERVICE TYPE</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.serviceType ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.serviceType && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>What type of service do you prefer?</Text>

                <RadioButton
                  label="Traditional funeral service"
                  selected={serviceType === 'traditional'}
                  onPress={() => setServiceType('traditional')}
                />
                <RadioButton
                  label="Memorial service"
                  selected={serviceType === 'memorial'}
                  onPress={() => setServiceType('memorial')}
                />
                <RadioButton
                  label="Celebration of life"
                  selected={serviceType === 'celebration'}
                  onPress={() => setServiceType('celebration')}
                />
                <RadioButton
                  label="Private family only"
                  selected={serviceType === 'private'}
                  onPress={() => setServiceType('private')}
                />
                <RadioButton
                  label="No service"
                  selected={serviceType === 'none'}
                  onPress={() => setServiceType('none')}
                />
              </View>
            )}
          </View>

          {/* 3. MUSIC SELECTIONS */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('music')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>MUSIC SELECTIONS</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.music ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.music && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>List any specific songs or music you'd like played</Text>

                {songs.map(song => (
                  <View key={song.id} style={styles.itemCard}>
                    <View style={styles.itemCardTextWrapper}>
                      <Text style={styles.itemCardTitle}>{song.title}</Text>
                      <Text style={styles.itemCardSubtitle}>{song.artist}</Text>
                    </View>
                    <TouchableOpacity style={styles.deleteCircleButton} onPress={() => handleDeleteSong(song.id)}>
                      <Feather name="x" size={12} color="#1A1A1A" />
                    </TouchableOpacity>
                  </View>
                ))}

                {/* Redirects to separate SelectMusic screen */}
                <TouchableOpacity style={styles.dottedAddButton} onPress={() => navigation.navigate('SelectMusic', { currentSongs: songs })}>
                  <Text style={styles.dottedAddButtonText}>+ Add a Song</Text>
                  <Text style={styles.dottedAddButtonSubText}>Include a song title and optional notes</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* 4. READINGS AND SPEAKERS */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('readings')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>READINGS AND SPEAKERS</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.readings ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.readings && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>Specify any readings, poems, or people you'd like to speak</Text>

                {speakers.map(sp => (
                  <View key={sp.id} style={styles.itemCard}>
                    <View style={styles.itemCardTextWrapper}>
                      <Text style={styles.itemCardTitle}>{sp.title}</Text>
                      <Text style={styles.itemCardSubtitle}>{sp.artist}</Text>
                    </View>
                    <TouchableOpacity style={styles.deleteCircleButton} onPress={() => handleDeleteSpeaker(sp.id)}>
                      <Feather name="x" size={12} color="#1A1A1A" />
                    </TouchableOpacity>
                  </View>
                ))}

                {/* Redirects to separate SelectReading screen */}
                <TouchableOpacity style={styles.dottedAddButton} onPress={() => navigation.navigate('SelectReading', { currentReadings: speakers })}>
                  <Text style={styles.dottedAddButtonText}>+ Add a speaker</Text>
                  <Text style={styles.dottedAddButtonSubText}>Include a reading, poem, or speaker</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* 5. HEADSTONE OR MEMORIAL MARKER */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('headstoneDesign')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>HEADSTONE OR MEMORIAL MARKER</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.headstoneDesign ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.headstoneDesign && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>Any specific layout, design, or material you'd like?</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.textArea}
                    placeholder="e.g., granite upright headstone, flat bronze marker, natural stone, etc."
                    placeholderTextColor="#A0A0A0"
                    multiline
                    value={headstoneDetails}
                    onChangeText={setHeadstoneDetails}
                  />
                </View>
              </View>
            )}
          </View>

          {/* 6. HEADSTONE INSCRIPTION */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('inscription')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>HEADSTONE INSCRIPTION</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.inscription ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.inscription && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>What would you like engraved on your headstone or marker?</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.textArea}
                    placeholder="Include your name, dates, epitaph, quotes, symbols, or any specific details you'd like displayed"
                    placeholderTextColor="#A0A0A0"
                    multiline
                    value={inscriptionDetails}
                    onChangeText={setInscriptionDetails}
                  />
                </View>
              </View>
            )}
          </View>

          {/* 7. SPECIAL REQUESTS */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('specialRequests')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>SPECIAL REQUESTS</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.specialRequests ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.specialRequests && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>Any other requests for your memorial service</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.textArea}
                    placeholder="e.g., specific charity for donations, dress code, flowers, food, etc."
                    placeholderTextColor="#A0A0A0"
                    multiline
                    value={specialRequestsDetails}
                    onChangeText={setSpecialRequestsDetails}
                  />
                </View>
              </View>
            )}
          </View>

          {/* Reusable Bottom Capsule Save Actions Component! */}
          <BottomSaveActions
            saveLabel="Save Funeral Preferences"
            onSave={handleSaveAll}
            onRevert={handleRevert}
            isDirty={isDirty}
          />

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.bgColor,
    paddingTop: Platform.OS === 'android' ? 30 : 0,
  },
  container: {
    flex: 1,
    backgroundColor: AppColors.bgColor,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.02,
    shadowRadius: 12,
    elevation: 2,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 14,
    color: AppColors.lightBlack,
    letterSpacing: 0.5,
    flex: 1,
    marginRight: 10,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFF5F2",
    justifyContent: "center",
    alignItems: "center",
  },
  contentBody: {
    marginTop: 15,
  },
  questionText: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: AppColors.lightBlack,
    marginBottom: 15,
    lineHeight: 18,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: AppColors.color_F8F4ED,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  radioContainerSelected: {
    backgroundColor: "#F9EAE6",
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#E0D7D3",
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  radioCircleSelected: {
    borderColor: AppColors.babyPink,
    backgroundColor: "#FFFFFF",
  },
  radioInnerCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: AppColors.babyPink,
  },
  radioLabel: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: AppColors.lightBlack,
  },
  subInputContainer: {
    paddingLeft: 20,
    marginBottom: 10,
  },
  singleInput: {
    borderWidth: 1,
    borderColor: "#FDF0EC",
    borderRadius: 16,
    padding: 15,
    backgroundColor: "#FFFFFF",
    fontFamily: fonts.InterLight,
    fontSize: 13,
    color: AppColors.lightBlack,
  },
  cardActionsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 15,
    gap: 12,
  },
  discardButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  discardButtonText: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: "#888888",
  },
  addButtonContainer: {
    width: 90,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
  },
  addButtonGradient: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: AppColors.lightBlack,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: "#FDF0EC",
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
    marginBottom: 12,
    shadowColor: "#F5C7C8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  itemCardTextWrapper: {
    flex: 1,
    marginRight: 10,
  },
  itemCardTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 15,
    color: "#1A1A1A",
  },
  itemCardSubtitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: "#666666",
    marginTop: 4,
  },
  deleteCircleButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F9EAE6",
    justifyContent: 'center',
    alignItems: 'center',
  },
  dottedAddButton: {
    backgroundColor: "#FCF7F4",
    paddingVertical: 20,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EDE6E2",
    borderStyle: "dashed",
    marginTop: 5,
  },
  dottedAddButtonText: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 16,
    color: "#1A1A1A",
  },
  dottedAddButtonSubText: {
    fontFamily: fonts.InterRegular,
    fontSize: 12,
    color: "#666666",
    marginTop: 6,
    textAlign: "center",
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: "#FDF0EC",
    borderRadius: 16,
    padding: 15,
    backgroundColor: "#FFFFFF",
  },
  textArea: {
    fontFamily: fonts.InterLight,
    fontSize: 13,
    color: AppColors.lightBlack,
    height: 80,
    textAlignVertical: "top",
  },
});
