import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Crown } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function leaderboard() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient
        colors={["#000", "#051F4C", "#080A0D"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          height: "35%",
          width: "100%",
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <View
          style={{
            padding: 24,
            gap: 16,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>
            Leaderboard
          </Text>
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#ffd20ae8",
              borderRadius: 15,
              height: 65,
              width: 65,
            }}
          >
            <Crown size={34} fill="#fcf0b0" color="#fcf0b0" />
          </View>
          <Text style={{ color: "#fff", fontSize: 26, fontWeight: "bold" }}>
            Desember
          </Text>
          <Text style={{ color: "#fff", fontSize: 14 }}>
            Masuk 3 besar dan dapatkan hadiah
          </Text>
          <Text style={{ color: "#fff", fontSize: 14 }}>30:00:00</Text>
        </View>
      </LinearGradient>

      <ScrollView
        style={{ flex: 1, paddingVertical: 24, paddingHorizontal: 14, gap: 16 }}
        contentContainerStyle={{ paddingBottom: 90 }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            marginBottom: 16,
            gap: 16,
            backgroundColor: "#fff",
            borderRadius: 15,
            height: 60,
            shadowColor: "#000",
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          <Image
            source={require("./../../assets/myImage/reward/juara1.png")}
            style={{ width: 40, height: 40 }}
          />
          <View
            style={{
              gap: 4,
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                width: 40,
                height: 40,
                borderRadius: 100,
              }}
            />
            <Text>Udin</Text>
            <Text>1945 XP</Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            marginBottom: 16,
            gap: 16,
            backgroundColor: "#fff",
            borderRadius: 15,
            height: 60,
            shadowColor: "#000",
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          <Image
            source={require("./../../assets/myImage/reward/juara2.png")}
            style={{ width: 40, height: 40 }}
          />
          <View
            style={{
              gap: 4,
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                width: 40,
                height: 40,
                borderRadius: 100,
              }}
            />
            <Text>Udin</Text>
            <Text>1945 XP</Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            marginBottom: 16,
            gap: 16,
            backgroundColor: "#fff",
            borderRadius: 15,
            height: 60,
            shadowColor: "#000",
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          <Image
            source={require("./../../assets/myImage/reward/juara3.png")}
            style={{ width: 40, height: 40 }}
          />
          <View
            style={{
              gap: 4,
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                width: 40,
                height: 40,
                borderRadius: 100,
              }}
            />
            <Text>Udin</Text>
            <Text>1945 XP</Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            marginBottom: 16,
            gap: 16,
            backgroundColor: "#fff",
            borderRadius: 15,
            height: 60,
            shadowColor: "#000",
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>4</Text>
          <View
            style={{
              gap: 4,
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                width: 40,
                height: 40,
                borderRadius: 100,
              }}
            />
            <Text>Udin</Text>
            <Text>1945 XP</Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            marginBottom: 16,
            gap: 16,
            backgroundColor: "#fff",
            borderRadius: 15,
            height: 60,
            shadowColor: "#000",
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>5</Text>
          <View
            style={{
              gap: 4,
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                width: 40,
                height: 40,
                borderRadius: 100,
              }}
            />
            <Text>Udin</Text>
            <Text>1945 XP</Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            marginBottom: 16,
            gap: 16,
            backgroundColor: "#fff",
            borderRadius: 15,
            height: 60,
            shadowColor: "#000",
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>6</Text>
          <View
            style={{
              gap: 4,
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                width: 40,
                height: 40,
                borderRadius: 100,
              }}
            />
            <Text>Udin</Text>
            <Text>1945 XP</Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            marginBottom: 16,
            gap: 16,
            backgroundColor: "#fff",
            borderRadius: 15,
            height: 60,
            shadowColor: "#000",
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>7</Text>
          <View
            style={{
              gap: 4,
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                width: 40,
                height: 40,
                borderRadius: 100,
              }}
            />
            <Text>Udin</Text>
            <Text>1945 XP</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
