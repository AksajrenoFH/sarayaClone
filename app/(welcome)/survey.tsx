import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface SurveyStep {
  id: number;
  type: string;
  question: string;
  key: string;
  placeholder?: string;
  options?: any[];
}

const SURVEY_DATA: SurveyStep[] = [
  {
    id: 1,
    type: "text",
    question: "Nama bisnis kamu apa?",
    placeholder: "Nama bisnis...",
    key: "name",
  },
  {
    id: 2,
    type: "options",
    question: "Bisnis kamu di bidang apa?",
    options: [
      "Makanan/Minuman",
      "Pakaian",
      "Kerajinan",
      "Retail",
      "Jasa",
      "Lainnya",
    ],
    key: "category",
  },
  {
    id: 3,
    type: "options",
    question: "Tantangan terbesar yang kamu hadapi saat ini?",
    options: [
      "Manajemen Keuangan",
      "Pemasaran",
      "Operasional",
      "Modal Usaha",
      "Lainnya",
    ],
    key: "challenge",
  },
  {
    id: 4,
    type: "grid",
    question: "Apa jenis aset industri yang paling anda butuhkan?",
    options: [
      {
        label: "Kelola Keuangan",
        icon: require("./../../assets/myImage/assets/satu.png"),
      },
      {
        label: "Akses Modal",
        icon: require("./../../assets/myImage/assets/dua.png"),
      },
      {
        label: "Investasi",
        icon: require("./../../assets/myImage/assets/tiga.png"),
      },
      {
        label: "Tabungan",
        icon: require("./../../assets/myImage/assets/empat.png"),
      },
      {
        label: "Kelola Arus Kas",
        icon: require("./../../assets/myImage/assets/lima.png"),
      },
      {
        label: "Perencanaan Pajak",
        icon: require("./../../assets/myImage/assets/enam.png"),
      },
      {
        label: "Asuransi Bisnis",
        icon: require("./../../assets/myImage/assets/tujuh.png"),
      },
      {
        label: "Menyusun Anggaran",
        icon: require("./../../assets/myImage/assets/delapan.png"),
      },
      {
        label: "Perencanaan Ekspansi",
        icon: require("./../../assets/myImage/assets/sembilan.png"),
      },
      {
        label: "Pemasaran Konten",
        icon: require("./../../assets/myImage/assets/sepuluh.png"),
      },
      {
        label: "Strategi KOL",
        icon: require("./../../assets/myImage/assets/sebelas.png"),
      },
      {
        label: "Pemasaran Digital",
        icon: require("./../../assets/myImage/assets/duabelas.png"),
      },
    ],
    key: "assets",
  },
  {
    id: 5,
    type: "options",
    question: "Kemampuan finansial bisnis saat ini paling mendekati...",
    options: ["Rp0 - Rp100 Juta", "Rp100 Juta - Rp500 Juta", "> Rp500 Juta"],
    key: "financial",
  },
];

export default function SurveyScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Record<string, any>>({});
  const { username } = useLocalSearchParams();

  const currentData = SURVEY_DATA[step];

  const handleNext = () => {
    if (step < SURVEY_DATA.length - 1) {
      setStep(step + 1);
    } else {
      router.push({
        pathname: "/(welcome)/congrats",
        params: { username: username },
      });
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const updateForm = (val: string) => {
    setForm({ ...form, [currentData.key]: val });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* showsVerticalScrollIndicator={true} adalah default, jadi kita biarkan saja */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View style={styles.logoBadge}>
            <Image
              source={require("./../../assets/myImage/logo/saraya.png")}
              style={styles.logoIcon}
            />
          </View>
        </View>

        <Text style={styles.questionText}>{currentData.question}</Text>

        <View style={styles.inputArea}>
          {currentData.type === "text" && (
            <TextInput
              style={styles.input}
              placeholder={currentData.placeholder}
              onChangeText={updateForm}
              value={form[currentData.key] || ""}
            />
          )}

          {currentData.type === "options" &&
            currentData.options?.map((opt, index) => (
              <View key={index} style={styles.optView}>
                <Text style={styles.optText}>{opt}</Text>
              </View>
            ))}

          {currentData.type === "grid" && (
            <View style={styles.gridWrapper}>
              {currentData.options?.map((opt, index) => (
                <View key={index} style={styles.gridItem}>
                  <Image source={opt.icon} style={styles.gridIcon} />
                  <Text style={styles.gridLabel}>{opt.label}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Footer Navigasi */}
      <View style={styles.footer}>
        {step > 0 && (
          <TouchableOpacity style={styles.btnBack} onPress={handleBack}>
            <Text style={styles.btnBackText}>Kembali</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.btnNext, { flex: step > 0 ? 2 : 1 }]}
          onPress={handleNext}
        >
          <Text style={styles.btnNextText}>
            {step === SURVEY_DATA.length - 1 ? "Selesai" : "Lanjut"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  scrollContent: { padding: 24, paddingBottom: 40 }, // Supaya konten gak mepet bawah pas di-scroll
  header: { alignItems: "center", marginTop: 10, marginBottom: 30 },
  logoBadge: {
    width: 60,
    height: 60,
    backgroundColor: "#A31D1D",
    borderRadius: 30,
    padding: 10,
  },
  logoIcon: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  questionText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#333",
  },
  inputArea: { width: "100%" },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#A31D1D",
    paddingVertical: 10,
    fontSize: 16,
  },

  // List opsi statis
  optView: {
    borderWidth: 1,
    borderColor: "#EEE",
    borderRadius: 15,
    padding: 16,
    marginBottom: 10,
    backgroundColor: "#FAFAFA",
  },
  optText: { color: "#444", fontSize: 14, fontWeight: "500" },

  // Grid 2x6 untuk key 'assets'
  gridWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridItem: {
    width: "48%", // 2 kolom dengan sedikit gap di tengah
    backgroundColor: "#A31D1D",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    marginBottom: 15,
    // Tambahin shadow biar cakep
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  gridIcon: { width: "60%", height: 60, marginBottom: 12 },
  gridLabel: {
    color: "#FFF",
    fontSize: 12,
    textAlign: "center",
    fontWeight: "600",
  },

  footer: {
    flexDirection: "row",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#F5F5F5",
    gap: 12,
  },
  btnNext: {
    backgroundColor: "#A31D1D",
    borderRadius: 25,
    padding: 16,
    alignItems: "center",
  },
  btnNextText: { color: "#FFF", fontWeight: "bold", fontSize: 16 },
  btnBack: {
    flex: 1,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#A31D1D",
    borderRadius: 25,
    padding: 16,
    alignItems: "center",
  },
  btnBackText: { color: "#A31D1D", fontWeight: "bold", fontSize: 16 },
});
