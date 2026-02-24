import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ChevronLeft, Play } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Lesson() {
  const router = useRouter();

  // Kita kasih tipenya di sini biar TS nggak galau
  const lessons: {
    title: string;
    desc: string;
    img: any;
    colors: readonly [string, string, ...string[]]; // Ini kuncinya bebz
    btn: string;
  }[] = [
    {
      title: "Dasar Keuangan Bisnis",
      desc: "Sukses butuh perjuangan, jangan sendirian. Rina siap menemani, ayo lanjutkan belajar!",
      img: require("./../../assets/myImage/home/rina.png"),
      colors: ["#BB1A1A", "#770c0c"],
      btn: "Lanjut Belajar",
    },
    {
      title: "Cashflow",
      desc: "Sukses butuh perjuangan, jangan sendirian. Lina siap menemani, ayo lanjutkan belajar!",
      img: require("./../../assets/myImage/lesson/lina.png"),
      colors: ["#f0afaf", "#993e3e"],
      btn: "Mulai Belajar",
    },
    {
      title: "Pajak Usaha",
      desc: "Sukses butuh perjuangan, jangan sendirian. Mina siap menemani, ayo lanjutkan belajar!",
      img: require("./../../assets/myImage/lesson/mina.png"),
      colors: ["#b8a4a0", "#805246"],
      btn: "Mulai Belajar",
    },
    {
      title: "Investasi",
      desc: "Sukses butuh perjuangan, jangan sendirian. Nina siap menemani, ayo lanjutkan belajar!",
      img: require("./../../assets/myImage/lesson/nina.png"),
      colors: ["#8a7878", "#422727"],
      btn: "Mulai Belajar",
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F9FA" }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 15,
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ padding: 5, marginLeft: -5 }}
        >
          <ChevronLeft size={28} color="#333" />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: "#333",
            marginLeft: 10,
            flex: 1,
            textAlign: "center",
            marginRight: 40,
          }}
        >
          Explore Lesson
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        {lessons.map((item, index) => (
          <TouchableOpacity key={index} activeOpacity={0.9}>
            <LinearGradient
              colors={item.colors} // Sekarang aman, TS nggak bakal marah lagi
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0.5 }}
              style={{
                borderRadius: 25,
                flexDirection: "row",
                height: 160,
                overflow: "hidden",
                marginBottom: 20,
                elevation: 5,
                shadowColor: "#000",
                shadowOpacity: 0.2,
                shadowRadius: 5,
                shadowOffset: { width: 0, height: 4 },
              }}
            >
              <View
                style={{
                  width: "40%",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                <Image
                  source={item.img}
                  style={{ width: "115%", height: "95%" }}
                  contentFit="contain"
                />
              </View>

              <View
                style={{
                  flex: 1,
                  padding: 15,
                  justifyContent: "space-between",
                }}
              >
                <View>
                  <Text
                    style={{ fontSize: 17, fontWeight: "bold", color: "#fff" }}
                  >
                    {item.title}
                  </Text>
                  <Text
                    style={{
                      fontSize: 10,
                      color: "rgba(255,255,255,0.8)",
                      marginTop: 5,
                      lineHeight: 14,
                    }}
                  >
                    {item.desc}
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    alignSelf: "flex-end",
                    gap: 8,
                  }}
                >
                  <Text
                    style={{ fontSize: 12, fontWeight: "bold", color: "#fff" }}
                  >
                    {item.btn}
                  </Text>
                  <View
                    style={{
                      backgroundColor: "#fff",
                      padding: 6,
                      borderRadius: 12,
                    }}
                  >
                    <Play
                      size={12}
                      fill={item.colors[0]}
                      color={item.colors[0]}
                    />
                  </View>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
