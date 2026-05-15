import { BreeSerif_400Regular } from "@expo-google-fonts/bree-serif";
import { Inter_400Regular, Inter_600SemiBold, useFonts } from "@expo-google-fonts/inter";
import { Image } from "expo-image";
import { Dimensions, FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Images } from "../image";
 
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../AppNavigator';
 
const { width, height } = Dimensions.get('window');
 
const ITEM_WIDTH = width * 0.75;
const ITEM_SPACING = 20;
const SNAP_INTERVAL = ITEM_WIDTH + ITEM_SPACING;
 
// Infinite loop data
const actualData = [1, 2, 3];
const data = Array.from({ length: 300 }, (_, i) => actualData[i % 3]);
const INITIAL_INDEX = 150; // Start in the middle
 
type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;
 
export const OnboardingScreen = ({ navigation }: Props) => {
    const [fontsLoaded] = useFonts({
        BreeSerif_400Regular,
        Inter_400Regular,
        Inter_600SemiBold,
    });
 
    if (!fontsLoaded) {
        return null;
    }
 
    const getItemLayout = (_: any, index: number) => {
        const paddingLeft = (width - ITEM_WIDTH - 60) / 2;
        return {
            length: SNAP_INTERVAL,
            offset: SNAP_INTERVAL * index - paddingLeft,
            index,
        };
    };
 
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FCF7F3' }} edges={['top', 'bottom']}>
            <View style={{ marginTop: 20, alignItems: 'center' }}>
                <Text style={{ fontSize: 42, color: '#F2AAB1', fontFamily: 'BreeSerif_400Regular' }}>Final Wishes</Text>
            </View>
 
            <View style={{ flex: 1, justifyContent: 'center', marginTop: 20 }}>
                <FlatList
                    data={data}
                    keyExtractor={(item, index) => index.toString()}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={SNAP_INTERVAL}
                    decelerationRate="fast"
                    initialScrollIndex={INITIAL_INDEX}
                    getItemLayout={getItemLayout}
                    contentContainerStyle={{
                        paddingLeft: (width - ITEM_WIDTH - 30) / 2,
                    }}
                    renderItem={({ item }) => (
                        <View style={{
                            width: ITEM_WIDTH,
                            marginRight: ITEM_SPACING,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.1,
                            shadowRadius: 10,
                            elevation: 5
                        }}>
                            <Image
                                source={Images.heroBanner}
                                style={{ width: '100%', height: height * 0.54, borderRadius: 20 }}
                                contentFit="cover"
                            />
                        </View>
                    )}
                />
            </View>
 
            <View style={{ marginTop: 20, alignItems: "center" }}>
                <Text style={{ fontSize: 24, color: '#1A1A1A', fontFamily: 'Inter_400Regular' }}>Get started with</Text>
                <Text style={{ fontSize: 24, color: '#1A1A1A', fontFamily: 'Inter_600SemiBold' }}>Final Wishes</Text>
                <Text style={{ marginTop: 10, fontSize: 14, color: '#666666', fontFamily: 'Inter_400Regular' }}>Explore at your convenience.</Text>
            </View>
 
            <TouchableOpacity
                onPress={() => navigation.replace('Auth')}
                style={{
                    backgroundColor: '#F5C6C9', // Soft pink to match the button
                    marginHorizontal: 40,
                    marginTop: 40,
                    marginBottom: 20,
                    paddingVertical: 18,
                    borderRadius: 30,
                    alignItems: 'center',
                    flexDirection: 'row',
                    justifyContent: 'center',
                }}>
                <Text style={{ fontSize: 18, color: '#1A1A1A', fontFamily: 'Inter_600SemiBold', marginRight: 10 }}>Continue</Text>
                <Text style={{ fontSize: 20, color: '#1A1A1A' }}>→</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}