import { AppColors } from "@/app/color";
import Card from "@/app/components/Card";
import CircularProgress from "@/app/components/CircularProgress";
import Header from "@/app/components/Header";
import HeroBanner from "@/app/components/HeroBanner";
import IconBox from "@/app/components/IconBox";
import PrimaryButton from "@/app/components/PrimaryButton";
import { useHomeViewModel } from "@/app/Hooks/useHomeViewModel";
import { homeImages } from "@/app/image";
import { fonts } from "@/FontFamily/Fonts";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

const CARD_GAP = 16;
const SECTION_TOP_GAP = 8;

export default function Home() {
    const {
        handleNavigateToAbout,
        handleNavigateToMessages,
        profileCompletedFields,
        profileTotalFields,
        profileCompletionPercentage,
    } = useHomeViewModel();
    const navigation = useNavigation<any>();
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.contentContainer}
        >
            {/* HEADER */}
            <Header />

            {/* HERO CARD */}
            <HeroBanner
                titleLight="Leave a Legacy of"
                titleBold="Love, Not Confusion"
                subtitle="Organize your wishes so your loved ones never have to guess."
            >
                {/* PROGRESS CARD */}
                <TouchableOpacity
                    style={styles.progressCard}
                    onPress={handleNavigateToAbout}
                    activeOpacity={0.7}
                >
                    {/* PROGRESS */}
                    <CircularProgress percentage={profileCompletionPercentage} />

                    {/* TEXT */}
                    <View style={styles.progressContent}>
                        <Text style={styles.progressTitle}>
                            Profile completion
                        </Text>
                        <Text style={styles.progressSubTitle}>
                            {profileCompletedFields}/{profileTotalFields} profile fields complete.
                        </Text>
                    </View>

                    {/* ARROW */}
                    <Image
                        source={homeImages.Right_Arrow}
                        resizeMode="contain"
                        style={styles.arrow}
                    />
                </TouchableOpacity>
            </HeroBanner>

            {/* ACTION CARDS */}
            <Card
                style={styles.actionCard}
                onPress={() => navigation.navigate("More", { screen: "TrustedContacts" })}
            >
                <View style={styles.actionLeft}>
                    <IconBox style={{ marginRight: 14 }}>
                        <Image
                            source={homeImages.notification}
                            style={styles.actionIcon}
                        />
                    </IconBox>
                    <View style={styles.actionTextContainer}>
                        <Text style={styles.actionTitle}>
                            Incomplete Information
                        </Text>
                        <Text style={styles.actionSubtitle}>
                            Add your trusted contacts.
                        </Text>
                    </View>
                </View>
                <TouchableOpacity
                    style={styles.updateButton}
                    onPress={() => navigation.navigate("More", { screen: "TrustedContacts" })}
                    activeOpacity={0.7}
                >
                    <Text style={styles.updateText}>Update</Text>
                </TouchableOpacity>
            </Card>

            <Card
                style={styles.actionCard}
                onPress={() => navigation.navigate("More", { screen: "Upgrade" })}
            >
                <View style={styles.actionLeft}>
                    <IconBox style={{ marginRight: 14 }}>
                        <Image
                            source={homeImages.notificationBing}
                            style={styles.actionIcon}
                        />
                    </IconBox>
                    <View style={styles.actionTextContainer}>
                        <Text style={styles.actionTitle}>
                            Upgrade to premium
                        </Text>
                        <Text style={styles.actionSubtitle}>
                            Access all premium features.
                        </Text>
                    </View>
                </View>
                <PrimaryButton
                    title="Upgrade"
                    onPress={() => navigation.navigate("More", { screen: "Upgrade" })}
                    style={{ height: 32, borderRadius: 16, minWidth: 80, shadowOpacity: 0, elevation: 0 }}
                    textStyle={{ fontSize: 12 }}
                />

            </Card >

            {/* GRID */}
            <View style={styles.gridContainer}>
                <Card
                    style={styles.gridCard}
                    onPress={handleNavigateToAbout}
                >
                    <View style={styles.gridTop}>
                        <IconBox>
                            <Image
                                source={homeImages.single_person}
                                style={styles.gridIcon}
                            />
                        </IconBox>
                        <View style={styles.freeTag}>
                            <Text style={styles.freeTagText}>Free</Text>
                        </View>
                    </View>
                    <View style={styles.gridBottom}>
                        <Text style={styles.gridTitle}>About Me</Text>
                        <Image source={homeImages.Right_Arrow} style={styles.gridArrow} />
                    </View>
                </Card>

                <Card
                    style={styles.gridCard}
                    onPress={() => navigation.navigate("More", { screen: "TrustedContacts" })}
                >
                    <View style={styles.gridTop}>
                        <IconBox>
                            <Image
                                source={homeImages.two_person}
                                style={styles.gridIcon}
                            />
                        </IconBox>
                    </View>
                    <View style={styles.gridBottom}>
                        <Text style={styles.gridTitle}>Trusted Contacts</Text>
                        <Image source={homeImages.Right_Arrow} style={styles.gridArrow} />
                    </View>
                </Card>
            </View>

            {/* EXTRAS SECTION */}
            <Text style={styles.sectionTitle}>
                EXTRAS
            </Text>

            <Card
                style={styles.actionCard}
                onPress={handleNavigateToMessages}
            >
                <View style={styles.actionLeft}>
                    <IconBox style={{ marginRight: 14 }}>
                        <Image
                            source={homeImages.lock}
                            style={styles.actionIcon}
                        />
                    </IconBox>
                    <View style={styles.actionTextContainer}>
                        <Text style={styles.actionTitle}>
                            Personal Messages
                        </Text>
                        <Text style={styles.actionSubtitle}>
                            Notes for loved ones.
                        </Text>
                    </View>
                </View>
                <TouchableOpacity
                    style={styles.updateButton}
                    onPress={handleNavigateToMessages}
                    activeOpacity={0.7}
                >
                    <Text style={styles.updateText}>Update</Text>
                </TouchableOpacity>
            </Card>

            {/* YOUR WISHES SECTION */}
            <Text style={styles.sectionTitle}>
                YOUR WISHES
            </Text>

            <Card
                style={styles.listContainer}
                onPress={() => navigation.navigate("More", { screen: "HelthCareWishes" })}
            >
                <View style={styles.listItem}>
                    <IconBox style={{ marginRight: 14 }}>
                        <Image
                            source={homeImages.health}
                            style={styles.listIcon}
                        />
                    </IconBox>
                    <View style={{ flex: 1, paddingRight: 10 }}>
                        <Text style={styles.listTitle}>Healthcare</Text>
                        <Text style={styles.listSubtitle}>Directives and wishes.</Text>
                    </View>
                    <Image
                        source={homeImages.Right_Arrow}
                        style={styles.listArrow}
                    />
                </View>
            </Card>

            <Card
                style={styles.listContainer}
                onPress={() => navigation.navigate("More", { screen: "FuneralPreferences" })}
            >
                <View style={styles.listItem}>
                    <IconBox style={{ marginRight: 14 }}>
                        <Image
                            source={homeImages.Funeral}
                            style={styles.listIcon}
                        />
                    </IconBox>
                    <View style={{ flex: 1, paddingRight: 10 }}>
                        <Text style={styles.listTitle}>Funeral</Text>
                        <Text style={styles.listSubtitle}>Arrangements and preferences</Text>
                    </View>
                    <Image
                        source={homeImages.Right_Arrow}
                        style={styles.listArrow}
                    />
                </View>
            </Card>

            <Card
                style={styles.listContainer}
                onPress={() => navigation.navigate("More", { screen: "LeagalFinancialInfo" })}
            >
                <View style={styles.listItem}>
                    <IconBox style={{ marginRight: 14 }}>
                        <Image
                            source={homeImages.bank}
                            style={styles.listIcon}
                        />
                    </IconBox>
                    <View style={{ flex: 1, paddingRight: 10 }}>
                        <Text style={styles.listTitle}>Legal & Financial</Text>
                        <Text style={styles.listSubtitle}>Documents and accounts</Text>
                    </View>
                    <Image
                        source={homeImages.Right_Arrow}
                        style={styles.listArrow}
                    />
                </View>
            </Card>

            {/* REVIEW SECTION */}
            <Text style={styles.sectionTitle}>
                REVIEW
            </Text>

            <Card
                style={styles.listContainer}
                onPress={() => navigation.navigate("More", { screen: "Summary" })}
            >
                <View style={styles.listItem}>
                    <IconBox style={{ marginRight: 14 }}>
                        <Image
                            source={homeImages.about}
                            style={styles.listIcon}
                        />
                    </IconBox>
                    <View style={{ flex: 1, paddingRight: 10 }}>
                        <Text style={styles.listTitle}>Summary</Text>
                        <Text style={styles.listSubtitle}>Review your complete plan</Text>
                    </View>
                    <Image
                        source={homeImages.Right_Arrow}
                        style={styles.listArrow}
                    />
                </View>
            </Card>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: AppColors.lightPink,
    },
    contentContainer: {
        paddingHorizontal: 16,
        backgroundColor: AppColors.bgColor,
        paddingBottom: 20,
    },
    heroCard: {
        borderRadius: 20,
        paddingHorizontal: 24,
        paddingVertical: 30,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 16,
        elevation: 4,
        overflow: "hidden",
    },
    heroTitleLight: {
        fontSize: 30,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterRegular,
        letterSpacing: -1,
    },
    heroTitleBold: {
        fontSize: 30,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
        letterSpacing: -1,
        marginTop: -4,
    },
    heroSubtitle: {
        fontSize: 14,
        lineHeight: 22,
        marginTop: 10,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterRegular,
        maxWidth: "95%",
    },
    progressCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 26,
        marginTop: 30,
        paddingHorizontal: 18,
        paddingVertical: 18,
        flexDirection: "row",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.04,
        shadowRadius: 10,
        elevation: 2,
    },
    progressContent: {
        flex: 1,
    },
    progressTitle: {
        fontSize: 15,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
    },
    progressSubTitle: {
        fontSize: 13,
        color: "#7F7F7F",
        marginTop: 4,
        fontFamily: fonts.InterRegular,
    },
    arrow: {
        width: 12,
        height: 12,
        tintColor: AppColors.lightBlack,
        resizeMode: "contain",
    },
    actionCard: {
        padding: 16,
        marginBottom: CARD_GAP,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    actionLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    actionIcon: {
        width: 22,
        height: 22,
        tintColor: AppColors.babyPink,
        resizeMode: "contain",
    },
    actionTextContainer: {
        flex: 1,
        paddingRight: 10,
    },
    actionTitle: {
        fontSize: 15,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
    },
    actionSubtitle: {
        fontSize: 13,
        marginTop: 4,
        color: "#777",
        fontFamily: fonts.InterRegular,
    },
    updateButton: {
        backgroundColor: "#F5EDED",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 16,
    },
    updateText: {
        fontSize: 14,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
    },
    gridContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: CARD_GAP,
    },
    gridCard: {
        width: "48%",
        padding: 16,
        height: 160,
        justifyContent: "space-between",
    },
    gridTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    freeTag: {
        backgroundColor: "#F5EDED",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    freeTagText: {
        fontSize: 12,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
    },
    gridIcon: {
        width: 22,
        height: 22,
        tintColor: AppColors.babyPink,
        resizeMode: "contain",
    },
    gridBottom: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    gridTitle: {
        fontSize: 15,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
    },
    gridArrow: {
        width: 12,
        height: 12,
        tintColor: "#D3B0B0",
        resizeMode: "contain",
    },
    sectionTitle: {
        marginTop: SECTION_TOP_GAP,
        marginBottom: 12,
        fontSize: 12,
        letterSpacing: 1.2,
        color: "#888",
        fontFamily: fonts.InterRegular,
    },
    listContainer: {
        marginBottom: CARD_GAP,
        overflow: "hidden",
    },
    listItem: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
    },
    listIcon: {
        width: 22,
        height: 22,
        tintColor: AppColors.babyPink,
        resizeMode: "contain",
    },
    listTitle: {
        fontSize: 15,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
    },
    listSubtitle: {
        fontSize: 13,
        marginTop: 4,
        color: "#777",
        fontFamily: fonts.InterRegular,
    },
    listArrow: {
        width: 12,
        height: 12,
        tintColor: AppColors.babyPink,
        resizeMode: "contain",
    },
});
