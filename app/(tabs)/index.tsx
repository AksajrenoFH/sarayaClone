import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Bell, Play, X, Zap } from "lucide-react-native";
import React, { useState } from "react";
import { Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();
  const { username } = useLocalSearchParams();
  const [showStreak, setShowStreak] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F9FA" }}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 20,
          }}
        >
          <View>
            <Text style={{ fontSize: 24, fontWeight: "bold", color: "#333" }}>
              Selamat datang,
            </Text>
            <Text style={{ fontSize: 20, color: "#7a7a7a" }}>
              {username || "Udin"}!
            </Text>
          </View>
          <View style={{ flexDirection: "row", gap: 15 }}>
            <TouchableOpacity onPress={() => setShowStreak(true)}>
              <Zap size={26} color={"#7a7a7a"} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/notification")}>
              <Bell size={26} color={"#7a7a7a"} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Banner Utama (Rina) */}
        <View
          style={{
            backgroundColor: "#BB1A1A",
            marginHorizontal: 20,
            borderRadius: 25,
            flexDirection: "row",
            height: 160,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <View
            style={{
              position: "absolute",
              width: 100,
              height: 100,
              backgroundColor: "rgba(255,255,255,0.1)",
              borderRadius: 20,
              top: -20,
              left: -20,
              transform: [{ rotate: "15deg" }],
            }}
          />
          <View
            style={{
              width: "40%",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <Image
              source={require("./../../assets/myImage/home/rina.png")}
              style={{ width: "110%", height: "95%" }}
              contentFit="contain"
            />
          </View>
          <View
            style={{ flex: 1, padding: 15, justifyContent: "space-between" }}
          >
            <View>
              <Text style={{ fontSize: 17, fontWeight: "bold", color: "#fff" }}>
                Dasar Keuangan Bisnis
              </Text>
              <Text style={{ fontSize: 11, color: "#FFDADA", marginTop: 5 }}>
                Sukses butuh perjuangan, Rina siap menemani!
              </Text>
            </View>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                alignItems: "center",
                alignSelf: "flex-end",
                gap: 5,
              }}
            >
              <Text style={{ fontSize: 12, fontWeight: "bold", color: "#fff" }}>
                Lanjut Belajar
              </Text>
              <View
                style={{
                  backgroundColor: "#fff",
                  padding: 5,
                  borderRadius: 10,
                }}
              >
                <Play size={10} fill={"#BB1A1A"} color={"#BB1A1A"} />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Section */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: 20,
            marginTop: 15,
            gap: 15,
          }}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: "#5FA1D5",
              borderRadius: 15,
              padding: 12,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Image
              source={require("./../../assets/myImage/home/xp.png")}
              style={{ width: 35, height: 35 }}
            />
            <View>
              <Text
                style={{ color: "white", fontWeight: "bold", fontSize: 16 }}
              >
                1000
              </Text>
              <Text style={{ color: "white", fontSize: 10 }}>Total Poin</Text>
            </View>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: "#E35D5D",
              borderRadius: 15,
              padding: 12,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Image
              source={require("./../../assets/myImage/home/koin.png")}
              style={{ width: 35, height: 35 }}
            />
            <View>
              <Text
                style={{ color: "white", fontWeight: "bold", fontSize: 16 }}
              >
                200
              </Text>
              <Text style={{ color: "white", fontSize: 10 }}>Koin</Text>
            </View>
          </View>
        </View>

        {/* Layanan Bisnis */}
        <Text
          style={{
            marginHorizontal: 20,
            marginTop: 25,
            fontSize: 18,
            fontWeight: "bold",
            color: "#444",
          }}
        >
          Layanan Bisnis
        </Text>
        <View
          style={{
            flexDirection: "row",
            marginHorizontal: 20,
            marginTop: 10,
            gap: 15,
          }}
        >
          {/* Card Chat Elve */}
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: "#fff",
              padding: 20,
              borderRadius: 20,
              alignItems: "center",
              elevation: 3,
              shadowColor: "#000",
              shadowOpacity: 0.1,
              shadowRadius: 5,
            }}
            onPress={() => router.push("/chatElve")}
          >
            <View
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                backgroundColor: "#FFD700",
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ fontSize: 8, fontWeight: "bold", color: "#856404" }}
              >
                Pro
              </Text>
            </View>
            <Image
              source={require("./../../assets/myImage/home/elve.png")}
              style={{ width: 60, height: 60 }}
              contentFit="contain"
            />
            <Text
              style={{
                marginTop: 10,
                fontWeight: "600",
                fontSize: 12,
                color: "#555",
              }}
            >
              Chat Elve
            </Text>
          </TouchableOpacity>

          {/* Card Track Keuangan */}
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: "#fff",
              padding: 20,
              borderRadius: 20,
              alignItems: "center",
              elevation: 3,
              shadowColor: "#000",
              shadowOpacity: 0.1,
              shadowRadius: 5,
            }}
          >
            <View
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                backgroundColor: "#FFD700",
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ fontSize: 8, fontWeight: "bold", color: "#856404" }}
              >
                Pro
              </Text>
            </View>
            <Image
              source={require("./../../assets/myImage/home/track.png")}
              style={{ width: 60, height: 60 }}
              contentFit="contain"
            />
            <Text
              style={{
                marginTop: 10,
                fontWeight: "600",
                fontSize: 12,
                color: "#555",
              }}
            >
              Track Keuangan
            </Text>
          </TouchableOpacity>
        </View>

        {/* Special Untuk Kamu */}
        <Text
          style={{
            marginHorizontal: 20,
            marginTop: 25,
            fontSize: 18,
            fontWeight: "bold",
            color: "#444",
          }}
        >
          Special Untuk Kamu
        </Text>
        <TouchableOpacity style={{ marginHorizontal: 20, marginTop: 10 }}>
          <Image
            source={require("./../../assets/myImage/home/banner.png")}
            style={{ width: "100%", height: 150, borderRadius: 20 }}
            contentFit="cover"
          />
        </TouchableOpacity>
      </ScrollView>

      {/* POPUP STREAK BELAJAR */}
      <Modal visible={showStreak} transparent={true} animationType="slide">
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: "85%",
              backgroundColor: "#fff",
              borderRadius: 30,
              padding: 25,
              elevation: 10,
            }}
          >
            <TouchableOpacity
              style={{ alignSelf: "flex-end", marginBottom: -10 }}
              onPress={() => setShowStreak(false)}
            >
              <X size={20} color="#333" />
            </TouchableOpacity>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <View>
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                  Streak Belajar Kamu
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "baseline",
                    marginTop: 5,
                  }}
                >
                  <Text style={{ fontSize: 40, fontWeight: "bold" }}>20</Text>
                  <Text style={{ fontSize: 16, marginLeft: 5, color: "#666" }}>
                    Hari
                  </Text>
                </View>
              </View>
              <Zap
                size={60}
                color="#E35D5D"
                fill="#E35D5D"
                style={{ marginTop: 10 }}
              />
            </View>

            {/* Container Hari Merah */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                backgroundColor: "#BB1A1A",
                padding: 15,
                borderRadius: 20,
                marginTop: 15,
              }}
            >
              {["S", "S", "R", "K", "J", "S", "M"].map((day, i) => (
                <View key={i} style={{ alignItems: "center", gap: 8 }}>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: "bold",
                      color: i === 0 ? "#FFDADA" : "white",
                    }}
                  >
                    {day}
                  </Text>
                  <View
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 9,
                      backgroundColor:
                        i === 0 ? "#FFDADA" : "rgba(255,255,255,0.3)",
                      borderWidth: i === 0 ? 2 : 0,
                      borderColor: "white",
                    }}
                  />
                </View>
              ))}
            </View>

            <Text
              style={{
                textAlign: "center",
                color: "#666",
                fontSize: 12,
                marginTop: 15,
              }}
            >
              Reward untuk kamu!
            </Text>
            <View
              style={{
                backgroundColor: "#FFD700",
                alignSelf: "center",
                flexDirection: "row",
                paddingHorizontal: 15,
                paddingVertical: 5,
                borderRadius: 10,
                gap: 5,
                marginTop: 10,
              }}
            >
              <Image
                source={require("./../../assets/myImage/home/xp.png")}
                style={{ width: 20, height: 20 }}
              />
              <Text style={{ fontWeight: "bold", color: "#856404" }}>30</Text>
            </View>

            <Text
              style={{
                textAlign: "center",
                fontSize: 11,
                color: "#999",
                marginVertical: 10,
              }}
            >
              Kumpulkan poin dan dapatkan hadiahnya
            </Text>

            <TouchableOpacity
              style={{
                backgroundColor: "#BB1A1A",
                padding: 15,
                borderRadius: 20,
                alignItems: "center",
                marginTop: 10,
              }}
              onPress={() => setShowStreak(false)}
            >
              <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
                Klaim Sekarang!
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
