import { useRouter } from "expo-router";
import { Bell, ChevronLeft } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Notification() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F9FA" }}>
      {/* Header  */}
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
          Notifikasi
        </Text>
      </View>

      {/* ya itulah */}
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 100,
        }}
      >
        <View style={{ marginBottom: 20 }}>
          <Bell size={120} color={"transparent"} fill={"#C4C4C4"} />
        </View>

        <Text
          style={{
            fontSize: 18,
            color: "#7a7a7a",
            fontWeight: "500",
            textAlign: "center",
          }}
        >
          Belum ada notifikasi
        </Text>
      </View>
    </SafeAreaView>
  );
}
