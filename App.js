import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AutoScreen from "./src/screens/AutoScreen";
import VehicleDetailsScreen from "./src/screens/VehicleDetailsScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import AddScreen from "./src/screens/AddScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import { colors } from "./src/theme";
import { Text } from "react-native";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: colors.bg } };

function Icon({ label, focused }) {
  return <Text style={{ fontSize: 13, opacity: focused ? 1 : 0.6 }}>{label}</Text>;
}

// стек для вкладки Auto
function AutoStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="AutoMain" component={AutoScreen} options={{ headerShown:false }} />
      <Stack.Screen name="VehicleDetails" component={VehicleDetailsScreen} options={({ route })=>({
        title: route?.params?.title || "Vehicle details",
      })}/>
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={theme}>
        <StatusBar style="dark" />
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: { height: 78, paddingBottom: 18, paddingTop: 8 }, // выше, не конфликтует с home-indicator
            tabBarLabelStyle: { fontSize: 12, marginTop: 2 },
          }}
        >
          <Tab.Screen name="Auto" component={AutoStack}
            options={{ tabBarIcon: ({ focused }) => <Icon label="🚗" focused={focused} /> }} />
          <Tab.Screen name="History" component={HistoryScreen}
            options={{ tabBarIcon: ({ focused }) => <Icon label="🕘" focused={focused} /> }} />
          <Tab.Screen name="Add" component={AddScreen}
            options={{ tabBarIcon: ({ focused }) => <Icon label="📷" focused={focused} /> }} />
          <Tab.Screen name="Profile" component={ProfileScreen}
            options={{ tabBarIcon: ({ focused }) => <Icon label="👤" focused={focused} /> }} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
