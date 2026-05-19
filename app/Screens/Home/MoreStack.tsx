import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import FuneralPreferences from "../More/FuneralPreferences";
import HelthCareWishes from "../More/HelthCareWishes";
import LeagalFinancialInfo from "../More/LeagalFinancialInfo";
import More from "../More/More";
import SelectMusic from "../More/SelectMusic";
import SelectReading from "../More/SelectReading";
import Upgrade from "../More/Upgrade";
import Summary from "../More/Summary";
import TrustedContacts from "../More/TrustedContacts";
import TermsAndConditions from "../More/TermsAndConditions";

const Stack = createNativeStackNavigator();

export default function MoreStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen
                name="MoreMain"
                component={More}
            />

            <Stack.Screen
                name="HelthCareWishes"
                component={HelthCareWishes}
            />

            <Stack.Screen
                name="FuneralPreferences"
                component={FuneralPreferences}
            />

            <Stack.Screen
                name="LeagalFinancialInfo"
                component={LeagalFinancialInfo}
            />

            <Stack.Screen
                name="Upgrade"
                component={Upgrade}
            />

            <Stack.Screen
                name="Summary"
                component={Summary}
            />

            <Stack.Screen
                name="TrustedContacts"
                component={TrustedContacts}
            />

            <Stack.Screen
                name="SelectMusic"
                component={SelectMusic}
            />

            <Stack.Screen
                name="SelectReading"
                component={SelectReading}
            />

            <Stack.Screen
                name="TermsAndConditions"
                component={TermsAndConditions}
            />

        </Stack.Navigator>
    );
}