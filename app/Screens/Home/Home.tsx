import { AppColors } from "@/app/color";
import Header from "@/app/components/Header";
import HeroBanner from "@/app/components/HeroBanner";
import { useHomeViewModel } from "@/app/Hooks/useHomeViewModel";
import { homeImages } from "@/app/image";
import { fonts } from "@/FontFamily/Fonts";
import React from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function Home() {
    const {
        handleNavigateToAbout,
        handleNavigateToTrustedContacts,
        handleNavigateToMessages,
        handleNavigateToHealthcare,
        handleNavigateToFuneral,
        handleNavigateToLegalFinancial,
        handleNavigateToSummary,
        handleNavigateToUpgrade
    } = useHomeViewModel();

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
                    onPress={handleNavigateToTrustedContacts}
                    activeOpacity={0.7}
                >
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
                </TouchableOpacity>
            </HeroBanner>

            {/* ACTION CARDS */}
            <TouchableOpacity
                activeOpacity={0.8}
                style={styles.actionCard}
                onPress={handleNavigateToTrustedContacts}
            >
                <View style={styles.actionLeft}>
                    <View style={styles.iconBox}>
                        <Image
                            source={homeImages.notification}
                            style={styles.actionIcon}
                        />
                    </View>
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
                    onPress={handleNavigateToTrustedContacts}
                    activeOpacity={0.7}
                >
                    <Text style={styles.updateText}>Update</Text>
                </TouchableOpacity>
            </TouchableOpacity>

            <TouchableOpacity
                activeOpacity={0.8}
                style={styles.actionCard}
                onPress={handleNavigateToUpgrade}
            >
                <View style={styles.actionLeft}>
                    <View style={styles.iconBox}>
                        <Image
                            source={homeImages.notificationBing}
                            style={styles.actionIcon}
                        />
                    </View>
                    <View style={styles.actionTextContainer}>
                        <Text style={styles.actionTitle}>
                            Upgrade to premium
                        </Text>
                        <Text style={styles.actionSubtitle}>
                            Access all premium features.
                        </Text>
                    </View>
                </View>
                <TouchableOpacity
                    style={[styles.updateButton, { backgroundColor: '#E4B5B6' }]}
                    onPress={handleNavigateToUpgrade}
                    activeOpacity={0.7}
                >
                    <Text style={[styles.updateText, { color: '#000' }]}>Upgrade</Text>
                </TouchableOpacity>

            </TouchableOpacity >

            {/* GRID */}
            < View style={styles.gridContainer} >
                <TouchableOpacity
                    style={styles.gridCard}
                    onPress={handleNavigateToAbout}
                    activeOpacity={0.7}
                >
                    <View style={styles.gridTop}>
                        <View style={styles.iconBox}>
                            <Image
                                source={homeImages.single_person}
                                style={styles.gridIcon}
                            />
                        </View>
                        <View style={styles.freeTag}>
                            <Text style={styles.freeTagText}>Free</Text>
                        </View>
                    </View>
                    <View style={styles.gridBottom}>
                        <Text style={styles.gridTitle}>About Me</Text>
                        <Image source={homeImages.Right_Arrow} style={styles.gridArrow} />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.gridCard}
                    onPress={handleNavigateToTrustedContacts}
                    activeOpacity={0.7}
                >
                    <View style={styles.gridTop}>
                        <View style={styles.iconBox}>
                            <Image
                                source={homeImages.two_person}
                                style={styles.gridIcon}
                            />
                        </View>
                    </View>
                    <View style={styles.gridBottom}>
                        <Text style={styles.gridTitle}>Trusted Contacts</Text>
                        <Image source={homeImages.Right_Arrow} style={styles.gridArrow} />
                    </View>
                </TouchableOpacity>
            </View >

            {/* EXTRAS SECTION */}
            < Text style={styles.sectionTitle} >
                EXTRAS
            </Text >

            <TouchableOpacity
                activeOpacity={0.8}
                style={styles.actionCard}
                onPress={handleNavigateToMessages}
            >
                <View style={styles.actionLeft}>
                    <View style={styles.iconBox}>
                        <Image
                            source={homeImages.lock}
                            style={styles.actionIcon}
                        />
                    </View>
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
            </TouchableOpacity>

                {/* YOUR WISHES SECTION */}
                <Text style={styles.sectionTitle}>
                    YOUR WISHES
                </Text>

                <TouchableOpacity
                    style={[styles.listContainer, { marginBottom: 16 }]}
                    onPress={handleNavigateToHealthcare}
                    activeOpacity={0.7}
                >
                    <View style={styles.listItem}>
                        <View style={styles.iconBox}>
                            <Image
                                source={homeImages.health}
                                style={styles.listIcon}
                            />
                        </View>
                        <View style={{ flex: 1, paddingRight: 10 }}>
                            <Text style={styles.listTitle}>Healthcare</Text>
                            <Text style={styles.listSubtitle}>Directives and wishes.</Text>
                        </View>
                        <Image
                            source={homeImages.Right_Arrow}
                            style={styles.listArrow}
                        />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.listContainer, { marginBottom: 16 }]}
                    onPress={handleNavigateToFuneral}
                    activeOpacity={0.7}
                >
                    <View style={styles.listItem}>
                        <View style={styles.iconBox}>
                            <Image
                                source={homeImages.Funeral}
                                style={styles.listIcon}
                            />
                        </View>
                        <View style={{ flex: 1, paddingRight: 10 }}>
                            <Text style={styles.listTitle}>Funeral</Text>
                            <Text style={styles.listSubtitle}>Arrangements and preferences</Text>
                        </View>
                        <Image
                            source={homeImages.Right_Arrow}
                            style={styles.listArrow}
                        />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.listContainer, { marginBottom: 16 }]}
                    onPress={handleNavigateToLegalFinancial}
                    activeOpacity={0.7}
                >
                    <View style={styles.listItem}>
                        <View style={styles.iconBox}>
                            <Image
                                source={homeImages.bank}
                                style={styles.listIcon}
                            />
                        </View>
                        <View style={{ flex: 1, paddingRight: 10 }}>
                            <Text style={styles.listTitle}>Legal & Financial</Text>
                            <Text style={styles.listSubtitle}>Documents and accounts</Text>
                        </View>
                        <Image
                            source={homeImages.Right_Arrow}
                            style={styles.listArrow}
                        />
                    </View>
                </TouchableOpacity>

                {/* REVIEW SECTION */}
                <Text style={styles.sectionTitle}>
                    REVIEW
                </Text>

                <TouchableOpacity
                    style={[styles.listContainer, { marginBottom: 16 }]}
                    onPress={handleNavigateToSummary}
                    activeOpacity={0.7}
                >
                    <View style={styles.listItem}>
                        <View style={styles.iconBox}>
                            <Image
                                source={homeImages.about}
                                style={styles.listIcon}
                            />
                        </View>
                        <View style={{ flex: 1, paddingRight: 10 }}>
                            <Text style={styles.listTitle}>Summary</Text>
                            <Text style={styles.listSubtitle}>Review your complete plan</Text>
                        </View>
                        <Image
                            source={homeImages.Right_Arrow}
                            style={styles.listArrow}
                        />
                    </View>
                </TouchableOpacity>

        </ScrollView >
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
        paddingTop: 10,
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
        fontSize: 16,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterBold,
    },
    progressContent: {
        flex: 1,
    },
    progressTitle: {
        fontSize: 16,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
    },
    progressSubTitle: {
        fontSize: 14,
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
        backgroundColor: "#fff",
        borderRadius: 24,
        padding: 16,
        marginTop: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    actionLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    iconBox: {
        width: 54,
        height: 54,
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
    actionTextContainer: {
        flex: 1,
        paddingRight: 10,
    },
    actionTitle: {
        fontSize: 16,
        fontFamily: fonts.InterSemiBold,
        color: AppColors.lightBlack,
    },
    actionSubtitle: {
        fontSize: 14,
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
        marginTop: 16,
    },
    gridCard: {
        width: "48%",
        backgroundColor: "#fff",
        borderRadius: 24,
        padding: 16,
        height: 160,
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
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
        width: 26,
        height: 26,
        tintColor: AppColors.babyPink,
    },
    gridBottom: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    gridTitle: {
        fontSize: 16,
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
        marginTop: 24,
        marginBottom: 12,
        fontSize: 14,
        letterSpacing: 1,
        color: "#888",
        fontFamily: fonts.InterSemiBold,
    },
    listContainer: {
        backgroundColor: "#fff",
        borderRadius: 24,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    listItem: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
    },
    listIcon: {
        width: 26,
        height: 26,
        tintColor: AppColors.babyPink,
    },
    listTitle: {
        fontSize: 16,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
    },
    listSubtitle: {
        fontSize: 14,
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