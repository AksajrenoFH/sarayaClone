import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const usernameRef = React.useRef<TextInput>(null);
  const emailRef = React.useRef<TextInput>(null);
  const passwordRef = React.useRef<TextInput>(null);

  const trueName = name.length > 0;
  const trueUsername = username.length > 0;
  const trueEmail = email.includes("@") && email.includes(".");
  const truePassword = password.length >= 8;

  const isInvalid = !trueEmail || !truePassword;

  const handleLogin = () => {
    if (isInvalid) {
      alert("Email atau password kurang dari 3 karakter");
      return;
    }

    router.push({
      pathname: "/(welcome)/start",
      params: { username: username },
    });
  };

  return (
    <SafeAreaView>
      <View
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-evenly",
          gap: 16,
          height: "100%",
        }}
      >
        <View
          style={{
            width: "80%",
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
              height: 60,
              width: 60,
              marginTop: -60,
              alignSelf: "center",
              marginBottom: 10,
            }}
          >
            <Image
              source={require("./../../assets/myImage/logo/saraya.png")}
              style={{ width: 25, height: 45 }}
            />
          </LinearGradient>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "bold",
              color: "#b4b4b4",
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            Sign Up
          </Text>
          <View style={{ marginVertical: 16, gap: 16 }}>
            <TextInput
              placeholder="Masukkan Nama"
              placeholderTextColor="#cfcfcf"
              value={name}
              onChangeText={setName}
              returnKeyType="next"
              onSubmitEditing={() => {
                usernameRef.current?.focus();
              }}
              style={{
                borderWidth: 1,
                borderRadius: 8,
                padding: 12,
                borderColor: !trueName ? "#BB1A1A" : "#b6b6b6",
                color: "#000",
              }}
            />
            <TextInput
              ref={usernameRef}
              placeholder="Masukkan Username"
              placeholderTextColor="#cfcfcf"
              value={username}
              onChangeText={setUsername}
              returnKeyType="next"
              onSubmitEditing={() => {
                emailRef.current?.focus();
              }}
              style={{
                borderWidth: 1,
                borderRadius: 8,
                padding: 12,
                borderColor: !trueUsername ? "#BB1A1A" : "#b6b6b6",
                color: "#000",
              }}
            />
            <TextInput
              ref={emailRef}
              placeholder="Masukkan Email"
              placeholderTextColor="#cfcfcf"
              value={email}
              onChangeText={setEmail}
              returnKeyType="next"
              onSubmitEditing={() => {
                passwordRef.current?.focus();
              }}
              style={{
                borderWidth: 1,
                borderRadius: 8,
                padding: 12,
                borderColor: !trueEmail ? "#BB1A1A" : "#b6b6b6",
                color: "#000",
              }}
            />
            <TextInput
              ref={passwordRef}
              placeholder="Masukkan Password"
              placeholderTextColor="#cfcfcf"
              value={password}
              onChangeText={setPassword}
              style={{
                borderWidth: 1,
                borderRadius: 8,
                padding: 12,
                borderColor: !truePassword ? "#BB1A1A" : "#b6b6b6",
                color: "#000",
              }}
            />
          </View>
          <View
            style={{
              flexDirection: "column",
              gap: 8,
            }}
          >
            <TouchableOpacity
              onPress={handleLogin}
              style={{
                backgroundColor: isInvalid ? "#d6d6d6" : "#BB1A1A",
                paddingHorizontal: 24,
                paddingVertical: 16,
                borderRadius: 8,
              }}
            >
              <Text
                style={{
                  textAlign: "center",
                  color: isInvalid ? "#000" : "#fff",
                }}
              >
                Daftar
              </Text>
            </TouchableOpacity>
            <View
              style={{ flexDirection: "row", justifyContent: "center", gap: 8 }}
            >
              <Text>Sudah punya akun?</Text>
              <TouchableOpacity onPress={() => router.push("/(start)/login")}>
                <Text style={{ color: "#0086FF", fontWeight: "bold" }}>
                  Masuk
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={{ marginVertical: 24 }}>
            <View style={{ gap: 16 }}>
              <Text
                style={{
                  textAlign: "center",
                  borderBottomWidth: 1,
                  borderColor: "#b6b6b6",
                  padding: 12,
                  borderRadius: 8,
                  color: "#b6b6b6",
                }}
              >
                atau masuk dengan
              </Text>
              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  padding: 8,
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  borderWidth: 1,
                  borderRadius: 8,
                  borderColor: "#b6b6b6",
                }}
                onPress={() => alert("Masih dalam pengembangan")}
              >
                <Image
                  source={require("./../../assets/myImage/google.png")}
                  style={{ width: 30, height: 30 }}
                />
                <Text>Masuk dengan Google</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  padding: 8,
                  justifyContent: "space-evenly",
                  alignItems: "center",
                  borderWidth: 1,
                  borderRadius: 8,
                  borderColor: "#b6b6b6",
                }}
                onPress={() => alert("Masih dalam pengembangan")}
              >
                <Image
                  source={require("./../../assets/myImage/facebook.png")}
                  style={{ width: 30, height: 30 }}
                />
                <Text>Masuk dengan Facebook</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
