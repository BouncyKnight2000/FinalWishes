import { AppColors } from "@/app/color";
import { homeImages } from "@/app/image";
import { fonts } from "@/FontFamily/Fonts";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

export default function Home() {
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.contentContainer}
        >
            {/* HEADER */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.welcome}>Welcome back</Text>
                    <Text style={styles.name}>Hi, Eleanor</Text>
                </View>

                <Image
                    source={homeImages.single_person}
                    style={styles.profileImage}
                />
            </View>

            {/* HERO CARD */}
            <LinearGradient
                colors={["#E4B5B6", "#EBC9C4", "#F3DDD7"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroCard}
            >
                {/* TITLE */}
                <View>
                    <Text style={styles.heroTitleLight}>
                        Leave a Legacy of
                    </Text>

                    <Text style={styles.heroTitleBold}>
                        Love, Not Confusion
                    </Text>
                </View>

                {/* SUBTITLE */}
                <Text style={styles.heroSubtitle}>
                    Organize your wishes so your loved ones never have to guess.
                </Text>

                {/* PROGRESS CARD */}
                <View style={styles.progressCard}>
                    {/* PROGRESS */}
                    <View style={styles.progressWrapper}>
                        <View style={styles.progressOuter}>
                            <View style={styles.progressInner}>
                                <Text style={styles.progressText}>35%</Text>
                            </View>
                        </View>
                    </View>

                    {/* TEXT */}
                    <View style={styles.progressContent}>
                        <Text style={styles.progressTitle}>
                            Profile completion
                        </Text>

                        <Text style={styles.progressSubTitle}>
                            Add your trusted contacts.
                        </Text>
                    </View>

                    {/* ARROW */}
                    <Image
                        source={homeImages.Right_Arrow}
                        resizeMode="contain"
                        style={styles.arrow}
                    />
                </View>
            </LinearGradient>

            {/* ACTION CARD */}
            <View style={styles.actionCard}>
                <View style={styles.actionLeft}>
                    <View style={styles.iconBox}>
                        <Image
                            source={homeImages.notification}
                            style={styles.actionIcon}
                        />
                    </View>

                    <View>
                        <Text style={styles.actionTitle}>
                            Incomplete Information
                        </Text>

                        <Text style={styles.actionSubtitle}>
                            Add your trusted contacts.
                        </Text>
                    </View>
                </View>

                <View style={styles.updateButton}>
                    <Text style={styles.updateText}>Update</Text>
                </View>
            </View>

            {/* GRID */}
            <View style={styles.gridContainer}>
                <View style={styles.gridCard}>
                    <View style={styles.iconBox}>
                        <Image
                            source={homeImages.single_person}
                            style={styles.gridIcon}
                        />
                    </View>

                    <Text style={styles.gridTitle}>About Me</Text>
                </View>

                <View style={styles.gridCard}>
                    <View style={styles.iconBox}>
                        <Image
                            source={homeImages.two_person}
                            style={styles.gridIcon}
                        />
                    </View>

                    <Text style={styles.gridTitle}>
                        Trusted Contacts
                    </Text>
                </View>
            </View>

            {/* SECTION */}
            <Text style={styles.sectionTitle}>
                YOUR WISHES
            </Text>

            {/* LIST CARD */}
            <View style={styles.listContainer}>
                <View style={styles.listItem}>
                    <View style={styles.iconBox}>
                        <Image
                            source={homeImages.health}
                            style={styles.listIcon}
                        />
                    </View>

                    <View style={{ flex: 1 }}>
                        <Text style={styles.listTitle}>
                            Healthcare
                        </Text>

                        <Text style={styles.listSubtitle}>
                            Directives and wishes.
                        </Text>
                    </View>

                    <Image
                        source={homeImages.Right_Arrow}
                        style={styles.listArrow}
                    />
                </View>
            </View>

            <View style={{ height: 120 }} />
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
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        height: 44,
        marginBottom: 15,
    },

    welcome: {
        fontSize: 13,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterRegular,
    },

    name: {
        fontSize: 20,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
        marginTop: 4,
    },

    profileImage: {
        width: 44,
        height: 44,
        borderRadius: 22,
    },

    heroCard: {
        borderRadius: 20,
        paddingHorizontal: 24,
        paddingVertical: 30,

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 10,
        },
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
        lineHeight: 28,
        marginTop: 10,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterRegular,

        maxWidth: "100%",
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
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.04,
        shadowRadius: 10,

        elevation: 2,
    },

    progressWrapper: {
        marginRight: 16,
    },

    progressOuter: {
        width: 64,
        height: 64,
        borderRadius: 32,

        borderWidth: 4,
        borderColor: "#F2E8E5",

        justifyContent: "center",
        alignItems: "center",

        position: "relative",
    },

    progressInner: {
        width: 48,
        height: 48,
        borderRadius: 24,

        justifyContent: "center",
        alignItems: "center",

        backgroundColor: "#FFFFFF",
    },

    progressText: {
        fontSize: 18,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterBold,
    },

    progressContent: {
        flex: 1,
    },

    progressTitle: {
        fontSize: 18,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
    },

    progressSubTitle: {
        fontSize: 15,
        color: "#7F7F7F",
        marginTop: 4,
        fontFamily: fonts.InterRegular,
    },

    arrow: {
        width: 16,
        height: 16,
        tintColor: AppColors.lightBlack,
    },

    heroTitle: {
        fontSize: 34,
        color: AppColors.lightBlack,
        fontFamily: fonts.BreeSerifRegular,
    },

   

    progressCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 4,
        borderColor: AppColors.babyPink,

        justifyContent: "center",
        alignItems: "center",

        marginRight: 16,
    },

    actionCard: {
        backgroundColor: "#fff",
        borderRadius: 24,
        padding: 18,
        marginTop: 20,

        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    actionLeft: {
        flexDirection: "row",
        alignItems: "center",
    },

    iconBox: {
        width: 58,
        height: 58,
        borderRadius: 18,
        backgroundColor: "#FFF5F5",

        justifyContent: "center",
        alignItems: "center",

        marginRight: 14,
    },

    actionIcon: {
        width: 24,
        height: 24,
        tintColor: AppColors.babyPink,
    },

    actionTitle: {
        fontSize: 18,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
    },

    actionSubtitle: {
        fontSize: 15,
        marginTop: 4,
        color: "#777",
        fontFamily: fonts.InterRegular,
    },

    updateButton: {
        backgroundColor: "#F5EDED",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 16,
    },

    updateText: {
        fontSize: 16,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
    },

    gridContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20,
    },

    gridCard: {
        width: "48%",
        backgroundColor: "#fff",
        borderRadius: 24,
        padding: 20,
        height: 180,
        justifyContent: "space-between",
    },

    gridIcon: {
        width: 28,
        height: 28,
        tintColor: AppColors.babyPink,
    },

    gridTitle: {
        fontSize: 22,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
    },

    sectionTitle: {
        marginTop: 30,
        marginBottom: 14,
        fontSize: 16,
        letterSpacing: 1,
        color: "#888",
        fontFamily: fonts.InterSemiBold,
    },

    listContainer: {
        backgroundColor: "#fff",
        borderRadius: 28,
        overflow: "hidden",
    },

    listItem: {
        flexDirection: "row",
        alignItems: "center",
        padding: 18,
    },

    listIcon: {
        width: 26,
        height: 26,
        tintColor: AppColors.babyPink,
    },

    listTitle: {
        fontSize: 20,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
    },

    listSubtitle: {
        fontSize: 15,
        marginTop: 4,
        color: "#777",
        fontFamily: fonts.InterRegular,
    },

    listArrow: {
        width: 18,
        height: 18,
        tintColor: AppColors.babyPink,
    },
});