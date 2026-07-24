import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Image,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen({ navigation }) {
  const [credencial, setCredencial] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    const credencialLimpa = credencial.trim().toLowerCase();
    const senhaLimpa = senha.trim();

    if (credencialLimpa === "" || senhaLimpa === "") {
      Alert.alert(
        "Atenção",
        "Por favor, informe seu e-mail e senha para continuar.",
      );
      return;
    }

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const userName = credencialLimpa.includes("@")
        ? credencialLimpa.split("@")[0]
        : credencialLimpa;

      navigation.replace("Main", {
        userName,
        isProfessionalArea: true,
      });
    } catch (error) {
      Alert.alert(
        "Não foi possível acessar",
        "E-mail ou senha incorretos. Verifique seus dados e tente novamente.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
        translucent
      />

      {/* Top Bar Minimalista */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.6}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        >
          <Ionicons name="chevron-back" size={26} color="#0F172A" />
        </TouchableOpacity>

        <View style={styles.brandBadge}>
          <Ionicons
            name="shield-checkmark"
            size={14}
            color="#023C8B"
            style={styles.badgeIcon}
          />
          <Text style={styles.topBarTitle}>Portal do Profissional</Text>
        </View>

        <View style={{ width: 26 }} />
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.mainContainer}>
            {/* Agrupando o conteúdo superior para evitar que se separem/esmaguem */}
            <View>
              {/* Logo */}
              <View style={styles.headerSection}>
                <Image
                  source={require("../../assets/logo-odontohub.png")}
                  style={styles.logoMain}
                  resizeMode="contain"
                />
              </View>

              {/* Boas-Vindas */}
              <View style={styles.welcomeSection}>
                <Text style={styles.welcomeTitle}>Bem-vindo(a)</Text>
                <Text style={styles.welcomeSubtitle}>
                  Acesse sua conta para gerenciar sua rotina clínica e seus
                  pacientes.
                </Text>
              </View>

              {/* Formulário */}
              <View style={styles.formSection}>
                <View style={styles.inputGroup}>
                  <TextInput
                    placeholder="Seu e-mail profissional"
                    placeholderTextColor="#94A3B8"
                    value={credencial}
                    onChangeText={setCredencial}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    style={styles.inputStyle}
                    returnKeyType="next"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <View style={styles.passwordContainer}>
                    <TextInput
                      placeholder="Sua senha"
                      placeholderTextColor="#94A3B8"
                      value={senha}
                      onChangeText={setSenha}
                      secureTextEntry={!showPassword}
                      style={[styles.inputStyle, { paddingRight: 50 }]}
                      returnKeyType="done"
                      onSubmitEditing={handleLogin}
                    />
                    <TouchableOpacity
                      style={styles.eyeIconContainer}
                      onPress={() => setShowPassword(!showPassword)}
                      activeOpacity={0.6}
                    >
                      <Ionicons
                        name={showPassword ? "eye-outline" : "eye-off-outline"}
                        size={22}
                        color="#64748B"
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.buttonContainer}>
                  <TouchableOpacity
                    style={styles.loginButton}
                    onPress={handleLogin}
                    disabled={loading}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.loginButtonText}>
                      {loading ? "Entrando..." : "Entrar no Painel"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Rodapé e Recuperação (Empurrado para baixo com marginTop: "auto") */}
            <View style={styles.footerSection}>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() =>
                  Alert.alert(
                    "Redefinir Senha",
                    "Enviaremos um link de recuperação para o seu e-mail cadastrado.",
                  )
                }
                style={styles.recoveryButton}
              >
                <Text style={styles.recoveryButtonText}>Esqueceu a senha?</Text>
                <Text style={styles.recoveryHighlight}> Redefinir acesso</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  keyboardAvoid: { flex: 1 },
  scrollContainer: { flexGrow: 1 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 12 : 12,
    paddingBottom: 12,
    backgroundColor: "#FFFFFF",
  },
  backButton: { padding: 4, marginLeft: -4 },
  brandBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeIcon: { marginRight: 4 },
  topBarTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#023C8B",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  mainContainer: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 10,
    paddingBottom: 24,
  },
  headerSection: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 24,
  },
  logoMain: { width: 180, height: 100 },
  welcomeSection: { marginBottom: 24 },
  welcomeTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 8,
  },
  welcomeSubtitle: { fontSize: 15, color: "#64748B", lineHeight: 22 },
  formSection: { width: "100%" },
  inputGroup: { marginBottom: 16 },
  inputStyle: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    color: "#0F172A",
    borderRadius: 16,
    height: 56,
    paddingHorizontal: 20,
    fontSize: 15,
  },
  passwordContainer: { position: "relative", justifyContent: "center" },
  eyeIconContainer: {
    position: "absolute",
    right: 18,
    height: "100%",
    justifyContent: "center",
  },
  buttonContainer: { marginTop: 8, marginBottom: 16 },
  loginButton: {
    backgroundColor: "#023C8B",
    borderRadius: 16,
    height: 56,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  loginButtonText: { fontSize: 16, fontWeight: "700", color: "#FFFFFF" },
  footerSection: {
    width: "100%",
    alignItems: "center",
    marginTop: "auto",
    paddingTop: 20,
  },
  recoveryButton: {
    flexDirection: "row",
    paddingVertical: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  recoveryButtonText: { fontSize: 14, fontWeight: "500", color: "#64748B" },
  recoveryHighlight: { fontSize: 14, fontWeight: "700", color: "#023C8B" },
});
