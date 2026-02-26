import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronRight, SwatchBook, Target, Zap } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 60 }}
      >
        <LinearGradient
          colors={["#010610", "#051F4C"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            height: 220,
            borderBottomLeftRadius: 50,
            borderBottomRightRadius: 50,
            justifyContent: "center",
            paddingHorizontal: 30,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
            <Image
              source={require("./../../assets/myImage/udin.jpg")}
              style={{
                width: 85,
                height: 85,
                borderRadius: 100,
                borderWidth: 2,
                borderColor: "#FFD700",
              }}
            />
            <View style={{ flex: 1 }}>
              <Text style={{ color: "#fff", fontSize: 20, fontWeight: "bold" }}>
                Udin
              </Text>
              <Text style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
                Kopi kat
              </Text>
            </View>
            <TouchableOpacity>
              <Text style={{ color: "#FFF", fontSize: 12 }}>Ubah</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={{ padding: 25 }}>
          <Text
            style={{
              color: "#BB1A1A",
              fontWeight: "bold",
              fontSize: 18,
              marginBottom: 20,
            }}
          >
            Statistik
          </Text>

          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 15,
            }}
          >
            <View
              style={{
                width: "47%",
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                marginBottom: 15,
              }}
            >
              <View
                style={{
                  backgroundColor: "#BB1A1A",
                  padding: 10,
                  borderRadius: 100,
                }}
              >
                <SwatchBook size={30} color="#fff" />
              </View>
              <View>
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>10</Text>
                <Text style={{ color: "#7a7a7a", fontSize: 12 }}>Lesson</Text>
              </View>
            </View>

            <View
              style={{
                width: "47%",
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                marginBottom: 15,
              }}
            >
              <View
                style={{
                  backgroundColor: "#BB1A1A",
                  padding: 10,
                  borderRadius: 100,
                }}
              >
                <Zap size={30} color="#fff" />
              </View>
              <View>
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>20</Text>
                <Text style={{ color: "#7a7a7a", fontSize: 12 }}>Streak</Text>
              </View>
            </View>

            <View
              style={{
                width: "47%",
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                marginBottom: 15,
              }}
            >
              <View
                style={{
                  backgroundColor: "#BB1A1A",
                  padding: 10,
                  borderRadius: 100,
                }}
              >
                <Image
                  source={require("./../../assets/myImage/home/xp.png")}
                  style={{ width: 25, height: 25 }}
                  contentFit="contain"
                />
              </View>
              <View>
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>120</Text>
                <Text style={{ color: "#7a7a7a", fontSize: 12 }}>XP</Text>
              </View>
            </View>

            <View
              style={{
                width: "47%",
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                marginBottom: 15,
              }}
            >
              <View
                style={{
                  backgroundColor: "#BB1A1A",
                  padding: 10,
                  borderRadius: 100,
                }}
              >
                <Target size={30} color="#fff" />
              </View>
              <View>
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>70%</Text>
                <Text style={{ color: "#7a7a7a", fontSize: 12 }}>Akurasi</Text>
              </View>
            </View>
          </View>

          {["Akun", "Tentang"].map((title, idx) => (
            <View key={idx} style={{ marginTop: 25 }}>
              <Text
                style={{
                  color: "#BB1A1A",
                  fontWeight: "bold",
                  fontSize: 18,
                  marginBottom: 15,
                }}
              >
                {title}
              </Text>

              {(title === "Akun"
                ? ["Detail Bisnis", "Ubah Kata Sandi"]
                : [
                    "Keuntungan Belajar di Saraya",
                    "Syarat dan Ketentuan",
                    "Kebijakan Privasi",
                  ]
              ).map((item, i) => (
                <TouchableOpacity
                  key={i}
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingVertical: 12,
                    borderBottomWidth: 0.5,
                    borderBottomColor: "#eee",
                  }}
                >
                  <Text
                    style={{ fontSize: 15, color: "#333", fontWeight: "500" }}
                  >
                    {item}
                  </Text>
                  <ChevronRight size={20} color="#333" />
                </TouchableOpacity>
              ))}
            </View>
          ))}

          <TouchableOpacity
            style={{
              backgroundColor: "#6A89CC",
              height: 55,
              borderRadius: 15,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 40,
              flexDirection: "row",
              gap: 10,
              shadowColor: "#6A89CC",
              shadowOpacity: 0.3,
              shadowRadius: 10,
              elevation: 5,
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
              Keluar
            </Text>
          </TouchableOpacity>

          <View
            style={{
              marginTop: 30,
              alignItems: "center",
              flexDirection: "row",
              gap: 5,
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                textAlign: "center",
                color: "#ccc",
                fontSize: 10,
                marginTop: 20,
              }}
            >
              Version 1.1
            </Text>
            <Text
              style={{
                textAlign: "center",
                color: "#ccc",
                fontSize: 10,
                marginTop: 20,
              }}
            >
              #TogetherWeShapeTheFuture
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
