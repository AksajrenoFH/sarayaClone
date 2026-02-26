import { ChevronLeft, Send, SquarePen } from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Msg = {
  id: string;
  text: string;
  sender: "user" | "elve";
};

export default function ChatElve() {
  const scrollRef = useRef<ScrollView>(null);
  // Message
  // text input
  const [msg, setMsg] = useState("");
  // list msg
  const [msgs, setMsgs] = useState<Msg[]>([]);

  const handleSend = () => {
    if (!msg.trim()) return;

    const userMsg: Msg = {
      id: Date.now().toString(),
      text: msg,
      sender: "user",
    };

    setMsgs((prev) => [...prev, userMsg]);
    setMsg("");

    setTimeout(() => {
      const replyMsg: Msg = {
        id: (Date.now() + 1).toString(),
        text: "Ya adalah pokoknya",
        sender: "elve",
      };

      setMsgs((prev) => [...prev, replyMsg]);
    }, 600);
  };
  return (
    <View style={{ flex: 1, backgroundColor: "#2D3744" }}>
      <StatusBar backgroundColor="#2D3744" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : -500}
      >
        <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right"]}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 20,
              paddingVertical: 15,
              justifyContent: "space-between",
              borderColor: "#5b636e",
              borderBottomWidth: 1,
            }}
          >
            <TouchableOpacity
              style={{
                borderColor: "#5b636e",
                borderWidth: 1.5,
                padding: 6,
                borderRadius: 10,
              }}
            >
              <ChevronLeft size={20} color="#fff" />
            </TouchableOpacity>
            <Text style={{ fontSize: 18, fontWeight: "bold", color: "#fff" }}>
              Elve
            </Text>
            <TouchableOpacity>
              <SquarePen size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          <ScrollView
            ref={scrollRef}
            onContentSizeChange={() => {
              scrollRef.current?.scrollToEnd({ animated: true });
            }}
            style={{ flex: 1, backgroundColor: "#2c3035" }}
            contentContainerStyle={{ padding: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            {msgs.map((message) => (
              <View
                key={message.id}
                style={{
                  alignSelf:
                    message.sender === "user" ? "flex-end" : "flex-start",
                  backgroundColor:
                    message.sender === "user" ? "#6385be" : "#4a5567",
                  padding: 10,
                  borderRadius: 15,
                  borderBottomRightRadius: message.sender === "user" ? 0 : 15,
                  borderBottomLeftRadius: message.sender === "elve" ? 0 : 15,
                  marginBottom: 10,
                  maxWidth: "75%",
                }}
              >
                <Text style={{ color: "#fff" }}>{message.text}</Text>
              </View>
            ))}
          </ScrollView>

          <View
            style={{
              padding: 15,
              backgroundColor: "#2D3744",
              borderTopLeftRadius: 25,
              borderTopRightRadius: 25,
              borderWidth: 1,
              borderColor: "#5b636e",
              paddingBottom: Platform.OS === "ios" ? 0 : 15,
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <View style={{ flex: 1, justifyContent: "center" }}>
                <TextInput
                  placeholder="Message Elve..."
                  placeholderTextColor="#777"
                  multiline
                  value={msg}
                  onChangeText={setMsg}
                  onSubmitEditing={handleSend}
                  blurOnSubmit={false}
                  style={{
                    backgroundColor: "#4a5567",
                    borderRadius: 20,
                    paddingVertical: 10,
                    paddingLeft: 20,
                    paddingRight: 50,
                    color: "#fff",
                    borderWidth: 1,
                    borderColor: "#777",
                    minHeight: 45,
                    maxHeight: 100,
                  }}
                />
                <TouchableOpacity
                  onPress={handleSend}
                  style={{
                    backgroundColor: "#6385be",
                    borderRadius: 12,
                    padding: 8,
                    position: "absolute",
                    right: 5,
                  }}
                >
                  <Send size={18} color="#2D3744" />
                </TouchableOpacity>
              </View>
            </View>
            <Text
              style={{
                marginTop: 10,
                color: "#777",
                fontSize: 10,
                textAlign: "center",
              }}
            >
              Elve can make mistake. Consider checking important information.
            </Text>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}
