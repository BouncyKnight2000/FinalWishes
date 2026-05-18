import { BreeSerif_400Regular } from "@expo-google-fonts/bree-serif";
import { Inter_400Regular, Inter_600SemiBold, useFonts } from "@expo-google-fonts/inter";
import { Image } from "expo-image";
import { Dimensions, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "../components/PrimaryButton";
import { Images } from "../image";

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useRef } from "react";
import {
    Animated
} from "react-native";
import { AuthStackParamList } from '../AppNavigator';

const { width, height } = Dimensions.get('window');

const ITEM_WIDTH = width * 0.74;
const ITEM_HEIGHT = height * 0.50;

const SPACING = 10;
const SNAP_INTERVAL = ITEM_WIDTH + SPACING;

// Infinite loop data
const actualData = [1, 2, 3];
const data = Array.from({ length: 30 }, (_, i) => actualData[i % 3]);
const INITIAL_INDEX = 15; // Start in the middle

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

export const OnboardingScreen = ({ navigation }: Props) => {

    const scrollX = useRef(new Animated.Value(0)).current;

    const [fontsLoaded] = useFonts({
        BreeSerif_400Regular,
        Inter_400Regular,
        Inter_600SemiBold,
    });

    if (!fontsLoaded) {
        return null;
    }



    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FCF7F3' }} edges={['top', 'bottom']}>
            <View style={{ marginTop: 20, alignItems: 'center' }}>
                <Text style={{ fontSize: 42, color: '#F2AAB1', fontFamily: 'BreeSerif_400Regular' }}>Final Wishes</Text>
            </View>

            <View
                style={{
                    marginTop: 34,
                    alignItems: "center",
                }}
            >
                <Animated.FlatList
                    data={data}
                    keyExtractor={(_, index) => index.toString()}
                    horizontal
                    pagingEnabled={false}
                    bounces={false}
                    showsHorizontalScrollIndicator={false}
                    decelerationRate="fast"
                    snapToInterval={SNAP_INTERVAL}
                    disableIntervalMomentum
                    initialScrollIndex={INITIAL_INDEX}
                    getItemLayout={(_, index) => ({
                        length: SNAP_INTERVAL,
                        offset: SNAP_INTERVAL * index,
                        index,
                    })}
                    contentContainerStyle={{
                        paddingHorizontal: (width - SNAP_INTERVAL) / 2,
                    }}
                    onScroll={Animated.event(
                        [
                            {
                                nativeEvent: {
                                    contentOffset: {
                                        x: scrollX,
                                    },
                                },
                            },
                        ],
                        {
                            useNativeDriver: true,
                        }
                    )}
                    scrollEventThrottle={16}
                    renderItem={({ item, index }) => {
                        const inputRange = [
                            (index - 1) * SNAP_INTERVAL,
                            index * SNAP_INTERVAL,
                            (index + 1) * SNAP_INTERVAL,
                        ];

                        const scale = scrollX.interpolate({
                            inputRange,
                            outputRange: [0.90, 1, 0.90],
                            extrapolate: "clamp",
                        });

                        const opacity = scrollX.interpolate({
                            inputRange,
                            outputRange: [0.60, 1, 0.60],
                            extrapolate: "clamp",
                        });

                        return (
                            <View style={{
                                width: SNAP_INTERVAL,
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}>
                                <Animated.View
                                    style={{
                                        width: ITEM_WIDTH,
                                        height: ITEM_HEIGHT,
                                        transform: [{ scale }],
                                        opacity,
                                        borderRadius: 30,
                                        backgroundColor: '#FFFFFF',

                                        shadowColor: "#000",
                                        shadowOffset: {
                                            width: 0,
                                            height: 8,
                                        },
                                        shadowOpacity: 0.12,
                                        shadowRadius: 14,

                                        elevation: 8,
                                    }}
                                >
                                    <Image
                                        source={Images.heroBanner}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            borderRadius: 30,
                                        }}
                                        contentFit="cover"
                                    />
                                </Animated.View>
                            </View>
                        );
                    }}
                />
            </View>

            <View style={{ marginTop: 20, alignItems: "center" }}>
                <Text style={{ fontSize: 24, color: '#1A1A1A', fontFamily: 'Inter_400Regular' }}>Get started with</Text>
                <Text style={{ fontSize: 24, color: '#1A1A1A', fontFamily: 'Inter_600SemiBold' }}>Final Wishes</Text>
                <Text style={{ marginTop: 10, fontSize: 14, color: '#666666', fontFamily: 'Inter_400Regular' }}>Explore at your convenience.</Text>
            </View>

            <PrimaryButton
                title="Continue"
                onPress={() => navigation.replace('Auth')}
                icon={<Text style={{ fontSize: 20, color: '#1A1A1A' }}>→</Text>}
                iconPosition="right"
                style={{
                    marginHorizontal: 40,
                    marginTop: 40,
                    marginBottom: 20,
                    height: 56,
                    borderRadius: 28,
                    elevation: 0,
                    shadowOpacity: 0
                }}
                textStyle={{ fontSize: 18, fontFamily: 'Inter_600SemiBold' }}
            />
        </SafeAreaView>
    );
}