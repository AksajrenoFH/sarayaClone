import { Image } from "expo-image";
import { ChevronLeft } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Reward() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F9FA" }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 }}
      >
        {/* HEADER SECTION - Dark Red & Black Palette */}
        <View
          style={{
            backgroundColor: "#BB1624",
            height: 300,
            borderBottomLeftRadius: 50,
            borderBottomRightRadius: 50,
            paddingHorizontal: 20,
            paddingTop: 10,
            alignItems: "center",
          }}
        >
          {/* Custom Header Nav */}
          <View
            style={{
              flexDirection: "row",
              width: "100%",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <TouchableOpacity
              style={{
                padding: 8,
                backgroundColor: "rgba(255,255,255,0.1)",
                borderRadius: 12,
              }}
            >
              <ChevronLeft color="#fff" size={24} />
            </TouchableOpacity>
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>
              Reward
            </Text>
            <View style={{ width: 40 }} />
          </View>

          {/* Coin Display Card */}
          <View
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.3)",
              width: "90%",
              borderRadius: 30,
              padding: 25,
              marginTop: 30,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: 13,
                fontWeight: "600",
              }}
            >
              Koin Kamu
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                marginVertical: 8,
              }}
            >
              <Text style={{ color: "#fff", fontSize: 48, fontWeight: "bold" }}>
                200
              </Text>
              <Image
                source={require("./../../assets/myImage/home/koin.png")}
                style={{ width: 40, height: 40 }}
              />
            </View>
            <TouchableOpacity
              style={{
                backgroundColor: "#EF980CE8",
                paddingVertical: 12,
                paddingHorizontal: 35,
                borderRadius: 20,
                marginTop: 10,
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
                Klaim Hadiah
              </Text>
            </TouchableOpacity>
          </View>

          <Text
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: 12,
              marginTop: 15,
            }}
          >
            Ikuti tantangan dan dapatkan hadiahnya!
          </Text>
        </View>

        {/* CONTENT SECTION */}
        <View style={{ paddingHorizontal: 20, marginTop: 25 }}>
          {/* TANTANGAN HARIAN CARD */}
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 25,
              padding: 20,
              elevation: 4,
              shadowColor: "#000",
              shadowOpacity: 0.05,
              shadowRadius: 10,
              marginBottom: 20,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "bold", color: "#000" }}>
                Tantangan Harian
              </Text>
              <View
                style={{ flexDirection: "row", gap: 8, alignItems: "center" }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "#F8F9FA",
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 10,
                  }}
                >
                  <Image
                    source={require("./../../assets/myImage/home/xp.png")}
                    style={{ width: 14, height: 14, marginRight: 4 }}
                  />
                  <Text
                    style={{ fontSize: 12, fontWeight: "bold", color: "#666" }}
                  >
                    50
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "#F8F9FA",
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 10,
                  }}
                >
                  <Image
                    source={require("./../../assets/myImage/home/koin.png")}
                    style={{ width: 14, height: 14, marginRight: 4 }}
                  />
                  <Text
                    style={{ fontSize: 12, fontWeight: "bold", color: "#666" }}
                  >
                    1
                  </Text>
                </View>
              </View>
            </View>

            {/* Task List */}
            {[
              { label: "Dapatkan 30 XP", progress: 1.0 },
              { label: "Selesaikan 10 pertanyaan kuis", progress: 0.6 },
              { label: "Belajar selama 5 menit", progress: 0.4 },
            ].map((task, index) => (
              <View key={index} style={{ marginBottom: 15 }}>
                <Text
                  style={{
                    fontSize: 14,
                    color: "#444",
                    marginBottom: 8,
                    fontWeight: "500",
                  }}
                >
                  {task.label}
                </Text>
                <View
                  style={{
                    height: 10,
                    backgroundColor: "#F0F0F0",
                    borderRadius: 10,
                    overflow: "hidden",
                  }}
                >
                  <View
                    style={{
                      width: `${task.progress * 100}%`,
                      height: "100%",
                      backgroundColor: "#BB1624",
                    }}
                  />
                </View>
              </View>
            ))}
          </View>

          {/* KUIS MINGGUAN CARD */}
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 25,
              padding: 20,
              elevation: 4,
              shadowColor: "#000",
              shadowOpacity: 0.05,
              shadowRadius: 10,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 15,
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "bold", color: "#000" }}>
                Kuis Mingguan
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#F8F9FA",
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 10,
                }}
              >
                <Image
                  source={require("./../../assets/myImage/home/xp.png")}
                  style={{ width: 14, height: 14, marginRight: 4 }}
                />
                <Text
                  style={{ fontSize: 12, fontWeight: "bold", color: "#666" }}
                >
                  150
                </Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "#FDFDFD",
                padding: 15,
                borderRadius: 20,
                borderWidth: 1,
                borderColor: "#F0F0F0",
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  color: "#666",
                  flex: 1,
                  marginRight: 10,
                }}
              >
                Ikut kuis, dapatkan tambahan XP!
              </Text>
              <View
                style={{
                  backgroundColor: "#BB1624",
                  flexDirection: "row",
                  alignItems: "center",
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: 12,
                  gap: 5,
                }}
              >
                <Image
                  source={require("./../../assets/myImage/home/koin.png")}
                  style={{ width: 18, height: 18 }}
                />
                <Text style={{ fontWeight: "bold", color: "#fff" }}>10</Text>
              </View>
            </View>
          </View>

          <Text
            style={{
              textAlign: "center",
              color: "#AAA",
              fontSize: 11,
              marginTop: 30,
              paddingHorizontal: 20,
              lineHeight: 16,
            }}
          >
            Disclaimer: Konten ini bersifat edukasi dan bukan saran keuangan.
            Untuk keputusan finansial, harap konsultasikan dengan profesional.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
