import { Stack } from "expo-router";
import React from "react";

export default function _layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade_from_bottom",
        animationDuration: 700,
      }}
    >
      <Stack.Screen name="start" />
      <Stack.Screen name="survey" />
      <Stack.Screen name="congrats" />
    </Stack>
  );
}
