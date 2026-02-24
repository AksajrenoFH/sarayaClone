import { Tabs } from "expo-router";
import { BookOpen, Home, Medal, Trophy, User } from "lucide-react-native";
import React from "react";
import { View } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#5FA1D5",
        tabBarInactiveTintColor: "#9CA3AF",
        headerShown: false,
        tabBarStyle: {
          height: 110,
          position: "absolute",
          borderTopLeftRadius: 25,
          borderTopRightRadius: 25,
          backgroundColor: "#FFFFFF",
          paddingBottom: 20,
          paddingTop: 10,
          elevation: 10,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Home size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="leaderboard"
        options={{
          title: "Leaderboard",
          tabBarIcon: ({ color }) => <Trophy size={24} color={color} />,
        }}
      />

      {/* TOMBOL TENGAH (LESSON) - NAVBAR ILANG DI SINI */}
      <Tabs.Screen
        name="lesson"
        options={{
          title: "Lesson",
          tabBarStyle: { display: "none" },
          tabBarLabelStyle: { marginTop: 15, fontWeight: "bold", fontSize: 12 },
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                top: -25,
                width: 70,
                height: 70,
                borderRadius: 35,
                backgroundColor: "#5FA1D5",
                justifyContent: "center",
                alignItems: "center",
                borderWidth: 5,
                borderColor: "#F8F9FA",
                elevation: 5,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 4,
              }}
            >
              <BookOpen size={30} color="white" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="reward"
        options={{
          title: "Reward",
          tabBarIcon: ({ color }) => <Medal size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <User size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
