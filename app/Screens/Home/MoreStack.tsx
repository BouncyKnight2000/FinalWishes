import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import HelthCareWishes from "../More/HelthCareWishes";
import FuneralPreferences from "../More/FuneralPreferences";
import More from "../More/More";

const Stack = createNativeStackNavigator();

export default function MoreStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen
                name="More"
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

        </Stack.Navigator>
    );
}