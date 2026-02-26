import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";

const { height } = Dimensions.get("window");

export default function congrats() {
  const router = useRouter();
  const { username } = useLocalSearchParams();

  return (
    <LinearGradient
      colors={["#e01a2a", "#000"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 0.9 }}
      style={{ flex: 1 }}
    >
      <View style={{ flex: 1 }} />

      <View
        style={{
          width: "100%",
          height: height * 0.8,
          backgroundColor: "#fff",
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          paddingHorizontal: 25,
          paddingBottom: 40,
          alignItems: "center",
        }}
      >
        <Image
          source={require("./../../assets/myImage/congrats.png")}
          style={{
            width: 280,
            height: 280,
            alignSelf: "center",
            marginTop: -170,
          }}
          contentFit="contain"
        />

        <View
          style={{
            flex: 1,
            width: "100%",
            justifyContent: "space-between",
            paddingVertical: 20,
          }}
        >
          <View style={{ alignItems: "center" }}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                textAlign: "center",
                color: "#e01a2a",
              }}
            >
              Congratulations!
            </Text>
            <Text
              style={{
                fontSize: 16,
                textAlign: "center",
                marginTop: 15,
                color: "#444",
                lineHeight: 24,
              }}
            >
              Terima kasih sudah mengisi survei.{"\n"}
              Mari mulai belajar dan raih hadiah untuk berkembang lebih cepat!
            </Text>
          </View>

          <View style={{ alignItems: "center", gap: 15 }}>
            <Text style={{ textAlign: "center", color: "#999", fontSize: 13 }}>
              Rekomendasi kelas untuk kamu sudah siap
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                router.replace({
                  pathname: "/(tabs)",
                  params: { username: username },
                })
              }
              style={{
                backgroundColor: "#BB1A1A",
                paddingVertical: 16,
                borderRadius: 30,
                width: "100%",
                alignItems: "center",
              }}
            >
              <Text
                style={{ color: "white", fontSize: 16, fontWeight: "bold" }}
              >
                Belajar Sekarang!
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}
