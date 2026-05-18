import { AppColors } from "@/app/color";
import Header from "@/app/components/Header";
import HeroBanner from "@/app/components/HeroBanner";
import { fonts } from "@/FontFamily/Fonts";
import { Feather, Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState, useEffect } from 'react';
import { Alert, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Reading {
  id: string;
  title: string;
  artist: string;
}

const MOCK_READINGS_LIST: Reading[] = [
  { id: 'r1', title: 'Do Not Stand at My Grave and Weep', artist: 'Mary Elizabeth Frye' },
  { id: 'r2', title: 'Remember Me', artist: 'Christina Rossetti' },
  { id: 'r3', title: 'Time to Say Goodbye', artist: 'Andrea Bocelli' },
  { id: 'r4', title: 'Amazing Grace', artist: 'Artist Name' }
];

export default function SelectReading() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // State for currently selected readings (inside hero banner card)
  const [selectedReadings, setSelectedReadings] = useState<Reading[]>([
    { id: 'r1', title: 'Do Not Stand at My Grave...', artist: 'Mary Elizabeth Frye' },
    { id: 'r2', title: 'Remember Me', artist: 'Mary Elizabeth Frye' }
  ]);

  // If there are pre-selected readings passed from parent, use them
  useEffect(() => {
    if (route.params?.currentReadings) {
      setSelectedReadings(route.params.currentReadings);
    }
  }, [route.params?.currentReadings]);

  // State for collapsible manual input block
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newArtist, setNewArtist] = useState('');

  const handleSelectReading = (reading: Reading) => {
    if (selectedReadings.some(r => r.id === reading.id)) {
      Alert.alert('Info', 'This reading is already selected.');
      return;
    }
    if (selectedReadings.length >= 5) {
      Alert.alert('Limit Reached', 'You can select up to 5 readings.');
      return;
    }
    setSelectedReadings([...selectedReadings, reading]);
  };

  const handleDeselectReading = (id: string) => {
    setSelectedReadings(selectedReadings.filter(r => r.id !== id));
  };

  const handleAddNewReading = () => {
    if (!newTitle.trim()) {
      Alert.alert('Error', 'Please enter a name.');
      return;
    }
    const createdReading: Reading = {
      id: `custom_${Date.now()}`,
      title: newTitle.trim(),
      artist: newArtist.trim() || 'Unknown Author'
    };
    handleSelectReading(createdReading);
    setNewTitle('');
    setNewArtist('');
    setShowAddForm(false);
  };

  const handleContinue = () => {
    // Navigate back to FuneralPreferences and merge the selected readings list
    navigation.navigate({
      name: 'FuneralPreferences',
      params: {
        selectedReadings: selectedReadings
      },
      merge: true,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Navigation Bar */}
        <View style={styles.navBar}>
          <TouchableOpacity style={styles.navCircleBtn} onPress={() => navigation.goBack()}>
            <Feather name="chevron-left" size={20} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Select Reading</Text>
          <TouchableOpacity style={styles.navCircleBtn}>
            <Feather name="info" size={16} color="#E3A3A4" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Reusable Hero Banner with embed children */}
          <HeroBanner
            titleLight="Popular Readings,"
            titleBold="Poems & Scriptures"
            subtitle="Choose reading that reflect your life and memories."
          >
            {/* Selected readings list container inside hero banner */}
            <View style={styles.selectedWrapper}>
              {selectedReadings.map(reading => (
                <View key={reading.id} style={styles.selectedCard}>
                  <View style={styles.selectedTextWrapper}>
                    <Text style={styles.selectedTitle} numberOfLines={1}>{reading.title}</Text>
                    <Text style={styles.selectedSubtitle} numberOfLines={1}>{reading.artist}</Text>
                  </View>
                  <TouchableOpacity style={styles.selectedCloseBtn} onPress={() => handleDeselectReading(reading.id)}>
                    <Feather name="x" size={12} color="#1A1A1A" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </HeroBanner>

          {/* ADD READING Section header */}
          <View style={styles.listHeaderRow}>
            <Text style={styles.listHeaderTitle}>ADD READING</Text>
            <TouchableOpacity style={styles.addPillBtn} onPress={() => setShowAddForm(!showAddForm)}>
              <Text style={styles.addPillBtnText}>Add +</Text>
            </TouchableOpacity>
          </View>

          {/* Collapsible Add Form */}
          {showAddForm && (
            <View style={styles.addFormContainer}>
              <TextInput
                style={styles.formInput}
                placeholder="Readings and Speakers name"
                placeholderTextColor="#A0A0A0"
                value={newTitle}
                onChangeText={setNewTitle}
              />
              <TextInput
                style={styles.formInput}
                placeholder="Artist name"
                placeholderTextColor="#A0A0A0"
                value={newArtist}
                onChangeText={setNewArtist}
              />
              <View style={styles.formActions}>
                <TouchableOpacity style={styles.discardBtn} onPress={() => { setNewTitle(''); setNewArtist(''); setShowAddForm(false); }}>
                  <Text style={styles.discardBtnText}>Discard</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleAddNewReading} style={styles.addBtnContainer}>
                  <LinearGradient
                    colors={['#F5C7C8', '#E3A3A4']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.addBtnGradient}
                  >
                    <Text style={styles.addBtnText}>Add</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Readings List */}
          <View style={styles.readingsList}>
            {MOCK_READINGS_LIST.map(reading => (
              <View key={reading.id} style={styles.itemCard}>
                <TouchableOpacity style={styles.plusIconCircle} onPress={() => handleSelectReading(reading)}>
                  <Feather name="plus" size={14} color="#1A1A1A" />
                </TouchableOpacity>
                <View style={styles.itemTextWrapper}>
                  <Text style={styles.itemTitle}>{reading.title}</Text>
                  <Text style={styles.itemSubtitle}>{reading.artist}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Info Footer Note */}
          <View style={styles.infoNoteContainer}>
            <Ionicons name="information-circle-outline" size={18} color="#E3A3A4" style={styles.infoNoteIcon} />
            <Text style={styles.infoNoteText}>
              Lorem ipsum dolor sit amet consectetur. In nec nisl fringilla egestas. Massa ac non quam elit tellus consequat tempus et.
            </Text>
          </View>

          {/* Bottom Action Row */}
          <View style={styles.bottomActions}>
            <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
              <LinearGradient
                colors={['#F5C7C8', '#E3A3A4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.continueBtnGradient}
              >
                <Text style={styles.continueBtnText}>Continue</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.undoCircleBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="return-up-back" size={24} color={AppColors.lightBlack} />
            </TouchableOpacity>
          </View>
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
  navBar: {
    height: 56,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "transparent",
  },
  navCircleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFF5F2",
    justifyContent: "center",
    alignItems: "center",
  },
  navTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 18,
    color: "#1A1A1A",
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
  selectedWrapper: {
    marginTop: 15,
    gap: 10,
  },
  selectedCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#F5C7C8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  selectedTextWrapper: {
    flex: 1,
    marginRight: 10,
  },
  selectedTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 14,
    color: "#1A1A1A",
  },
  selectedSubtitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 12,
    color: "#666666",
    marginTop: 2,
  },
  selectedCloseBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#F9EAE6",
    justifyContent: 'center',
    alignItems: 'center',
  },
  listHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 15,
  },
  listHeaderTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 12,
    color: "#666666",
    letterSpacing: 0.5,
  },
  addPillBtn: {
    backgroundColor: "#FCEEEA",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  addPillBtnText: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 12,
    color: AppColors.lightBlack,
  },
  addFormContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#FDF0EC",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.01,
    shadowRadius: 6,
    elevation: 1,
  },
  formInput: {
    borderWidth: 1,
    borderColor: "#FDF0EC",
    borderRadius: 16,
    padding: 15,
    backgroundColor: "#FFFFFF",
    fontFamily: fonts.InterLight,
    fontSize: 13,
    color: AppColors.lightBlack,
    marginBottom: 12,
  },
  formActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 5,
    gap: 12,
  },
  discardBtn: {
    borderWidth: 1,
    borderColor: "#FDF0EC",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  discardBtnText: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: "#888888",
  },
  addBtnContainer: {
    width: 80,
    height: 38,
    borderRadius: 20,
    overflow: "hidden",
  },
  addBtnGradient: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  addBtnText: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: AppColors.lightBlack,
  },
  readingsList: {
    gap: 12,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: "#FDF0EC",
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
    shadowColor: "#F5C7C8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  plusIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F7F3ED",
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  itemTextWrapper: {
    flex: 1,
  },
  itemTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 15,
    color: "#1A1A1A",
  },
  itemSubtitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: "#666666",
    marginTop: 4,
  },
  infoNoteContainer: {
    flexDirection: "row",
    backgroundColor: "#FFF9F6",
    padding: 15,
    borderRadius: 16,
    marginTop: 25,
    marginBottom: 20,
    alignItems: "flex-start",
  },
  infoNoteIcon: {
    marginRight: 10,
    marginTop: 1,
  },
  infoNoteText: {
    flex: 1,
    fontFamily: fonts.InterRegular,
    fontSize: 11,
    color: "#A0A0A0",
    lineHeight: 16,
  },
  bottomActions: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  continueBtn: {
    flex: 1,
    height: 54,
    borderRadius: 27,
    marginRight: 12,
    overflow: "hidden",
  },
  continueBtnGradient: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  continueBtnText: {
    fontFamily: fonts.InterMedium,
    fontSize: 14,
    color: AppColors.lightBlack,
  },
  undoCircleBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0EBE6",
  },
});
