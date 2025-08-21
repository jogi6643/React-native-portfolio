import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar, View, Text } from "react-native";
// Screens
import AboutScreen from "./src/screens/AboutScreen";
import ResumeScreen from './src/screens/ResumeScreen';
import BlogsScreen from './src/screens/BlogsScreen';
import ContactScreen from './src/screens/ContactScreen';
// Components
import ProfileCard from "./src/components/layout/ProfileCard";
import { dummyUserProfile } from "./src/data/dummyData";

import { COLORS, SIZES,SHADOWS  } from "./src/utils/constants";

const Tab = createBottomTabNavigator();

// Tab icons as text (can be replaced with vector icons)
const TabIcon = ({ icon, focused }: { icon: string; focused: boolean }) => (
  <Text
    style={{
      fontSize: 24,
      color: focused ? COLORS.primary : COLORS.gray[400],
    }}
  >
    {icon}
  </Text>
);

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background.primary}
      />
      <NavigationContainer>
        <View style={{ flex: 1, flexDirection: "row" }}>
          {/* Left Sidebar - Profile Card (Only on tablet/larger screens) */} 
           {/* <View
            style={{ width: 300, backgroundColor: COLORS.background.primary }}
          >
            <ProfileCard profile={dummyUserProfile} />
          </View> */}
          {/* Main Content Area */}
          <View style={{ flex: 1 }}>
            <Tab.Navigator
              screenOptions={{
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.gray[500],
                tabBarStyle: {
                  backgroundColor: COLORS.white,
                  borderTopWidth: 1,
                  borderTopColor: COLORS.gray[200],
                  height: 60,
                  paddingBottom: 8,
                },
                headerShown: false,
              }}
            >
              <Tab.Screen
                name="About"
                component={AboutScreen}
                options={{
                  tabBarIcon: ({ focused }) => (
                    <TabIcon icon="👤" focused={focused} />
                  ),
                }}
              />
                <Tab.Screen
                name="Resume"
                component={ResumeScreen}
                options={{
                  tabBarIcon: ({ focused }) => (
                    <TabIcon icon="📄" focused={focused} />
                  ),
                }}
              />
              <Tab.Screen
                name="Blogs"
                component={BlogsScreen}
                options={{
                  tabBarIcon: ({ focused }) => (
                    <TabIcon icon="📝" focused={focused} />
                  ),
                }}
              />
                 <Tab.Screen
                name="Contact"
                component={ContactScreen}
                options={{
                  tabBarIcon: ({ focused }) => (
                    <TabIcon icon="📧" focused={focused} />
                  ),
                }}
              />
            </Tab.Navigator>
          </View>
        </View>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
