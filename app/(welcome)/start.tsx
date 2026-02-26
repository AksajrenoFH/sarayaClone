import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function start() {
  const router = useRouter();
  const { username } = useLocalSearchParams();
  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        gap: 20,
      }}
    >
      <View style={{ alignItems: "center", gap: 10, marginBottom: 20 }}>
        <LinearGradient
          colors={["#e01a2a", "#000"]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 2, y: 1 }}
          style={{
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 100,
            height: 90,
            width: 90,
            marginTop: -60,
            alignSelf: "center",
            marginBottom: 10,
          }}
        >
          <Image
            source={require("./../../assets/myImage/logo/saraya.png")}
            style={{ width: 40, height: 65 }}
          />
        </LinearGradient>
        <Text style={{ fontSize: 30, fontFamily: "serif" }}>SARAYA</Text>
      </View>
      <View style={{ width: "100%", alignItems: "center", gap: 10 }}>
        <Text style={{ fontSize: 21, textAlign: "center", marginTop: 10 }}>
          Selamat datang di Saraya, {username || "Udin"}!
        </Text>
        <Text style={{ fontSize: 14, textAlign: "center", marginTop: 10 }}>
          Mari kita mulai untuk mempersiapkan konten pilihan sesuai dengan
          kebutuhan kamu!
        </Text>
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: "/(welcome)/survey",
              params: { username: username },
            })
          }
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
    </SafeAreaView>
  );
}
