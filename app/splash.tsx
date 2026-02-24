import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Image } from "react-native";

export default function splash() {
  const router = useRouter();

  const timer = setTimeout(() => {
    router.replace("/(start)/start");

    return () => clearTimeout(timer);
  }, 5000);
  return (
    <LinearGradient
      colors={["#e01a2a", "#000"]}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 2, y: 1 }}
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image source={require("./../assets/myImage/logo/saraya.png")} />
    </LinearGradient>
  );
}
