import { AppColors } from "@/app/color";
import { homeImages } from "@/app/image";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import About from "./About";
import Home from "./Home";
import Message from "./Message";
import MoreStack from "./MoreStack";

const Tab = createBottomTabNavigator();

export default function MainTabBar() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: AppColors.bgColor }}>
      <StatusBar backgroundColor="white" barStyle="dark-content" />
      <View style={{ flex: 1 }}>
        <Tab.Navigator
          initialRouteName="Home"
          screenOptions={{ headerShown: false }}
          tabBar={(props) => <CustomTabBar {...props} />} // 🔥 custom tab
        >
          <Tab.Screen name="Home" component={Home} />
          <Tab.Screen name="About" component={About} />
          <Tab.Screen name="Messages" component={Message} />
          <Tab.Screen name="More" component={MoreStack} />
        </Tab.Navigator>
      </View>
    </SafeAreaView>
  );
}


const tabs = [
  {
    name: "Home",
    icon: homeImages.home,
  },
  {
    name: "About",
    icon: homeImages.about,
  },
  {
    name: "Messages",
    icon: homeImages.message,
  },
  {
    name: "More",
    icon: homeImages.more,
  },
];

function CustomTabBar({ state, navigation }: any) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrapper,
        // {
        //   paddingBottom: insets.bottom > 0 ? insets.bottom : 12,
        // },
      ]}
    >
      <View style={styles.container}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;

          const tab = tabs.find((t) => t.name === route.name);

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate({ name: route.name, merge: true });
            }
            // else if (isFocused) {
            //   if (route.name === "More") {
            //     // If it is the MoreStack, reset/navigate back to the main 'More' dashboard screen
            //     navigation.navigate("More", { screen: "More" });
            //   }
            // }
          };

          return (
            <TouchableOpacity
              key={route.key}
              activeOpacity={0.8}
              style={styles.tabButton}
              onPress={onPress}
            >
              <Image
                source={tab?.icon}
                resizeMode="contain"
                style={[
                  styles.icon,
                  {
                    tintColor: isFocused
                      ? AppColors.babyPink
                      : "#D9CFCB",
                  },
                ]}
              />
              <Text
                style={[
                  styles.label,
                  {
                    color: isFocused
                      ? AppColors.lightBlack
                      : "#D9CFCB",
                  },
                ]}
              >
                {route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "transparent",
    paddingHorizontal: 16,
  },

  container: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    height: 84,
    paddingVertical: 0,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 10,

    elevation: 8,
  },

  tabButton: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  icon: {
    width: 22,
    height: 22,
    marginBottom: 6,
  },

  label: {
    fontSize: 12,
    fontWeight: "500",
  },
});