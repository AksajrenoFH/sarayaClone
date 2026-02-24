import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function start() {
  const router = useRouter();
  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={["#e01a2a", "#000"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 1, y: 2 }}
        style={{
          borderBottomLeftRadius: 180,
          height: "40%",
        }}
      />
      <View
        style={{
          flex: 1,
          alignItems: "center",
          gap: 20,
        }}
      >
        <LinearGradient
          colors={["#e01a2a", "#000"]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 2, y: 1 }}
          style={{
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 100,
            height: 110,
            width: 110,
            marginTop: -60,
          }}
        >
          <Image
            source={require("./../../assets/myImage/logo/saraya.png")}
            style={{ width: 55, height: 75 }}
          />
        </LinearGradient>
        <Text style={{ fontSize: 30, fontFamily: "serif" }}>SARAYA</Text>
        <Text style={{ fontSize: 20, textAlign: "center" }}>
          Master Finance, Earn Rewards, Grow Faster!
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/(start)/login")}
          style={{
            backgroundColor: "#BB1A1A",
            width: "90%",
            alignItems: "center",
            paddingVertical: 10,
            borderRadius: 20,
            marginTop: 40,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 18 }}>Mulai Sekarang!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
