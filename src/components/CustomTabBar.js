import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
  LayoutAnimation,
  UIManager,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../ThemeContext";

// Habilita animações de layout fluidas no Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width } = Dimensions.get("window");

const TAB_CONFIG = {
  PainelTab: { label: "Home", icon: "home" },
  AgendaTab: { label: "Agenda", icon: "calendar" },
  HistóricoTab: { label: "Relatórios", icon: "time" },
  ConfigTab: { label: "Ajustes", icon: "settings" },
};

export default function CustomTabBar({ state, descriptors, navigation }) {
  const { isDarkMode } = useTheme();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.tabBar,
          {
            backgroundColor: isDarkMode ? "#1E293B" : "#FFFFFF",
            shadowColor: isDarkMode ? "#000000" : "#0F172A",
          },
        ]}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          if (options.tabBarVisible === false) return null;

          const isFocused = state.index === index;
          const config = TAB_CONFIG[route.name] || {
            label: route.name,
            icon: "square",
          };

          const activeBgColor = "#0F4C81";
          // Retornando para o azul escuro/ardósia original nos ícones inativos
          const inactiveIconColor = isDarkMode ? "#94A3B8" : "#334155";

          const onPress = () => {
            // Gatilho da magia: suaviza qualquer alteração de tamanho na tela
            LayoutAnimation.configureNext(
              LayoutAnimation.Presets.easeInEaseOut,
            );

            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate({ name: route.name, merge: true });
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              // O Segredo: O item focado ganha 2x mais espaço (flex 2) que os outros (flex 1)
              style={[styles.tabItem, { flex: isFocused ? 2 : 1 }]}
              activeOpacity={0.8}
            >
              {isFocused ? (
                <View
                  style={[
                    styles.activePill,
                    { backgroundColor: activeBgColor },
                  ]}
                >
                  <Ionicons name={config.icon} size={20} color="#FFFFFF" />
                  {/* numberOfLines garante que nunca vá para a linha de baixo */}
                  <Text style={styles.activeLabel} numberOfLines={1}>
                    {config.label}
                  </Text>
                </View>
              ) : (
                <View style={styles.inactiveIconContainer}>
                  <Ionicons
                    name={`${config.icon}-outline`}
                    size={24}
                    color={inactiveIconColor}
                  />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 32 : 24,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  tabBar: {
    flexDirection: "row",
    width: width * 0.92,
    height: 66, // Altura refinada
    borderRadius: 33, // Exatamente metade da altura
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8, // Mantém os itens longe das quinas
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08, // Sombra ligeiramente mais difusa e natural
    shadowRadius: 16,
    elevation: 8,
  },
  tabItem: {
    // Flex gerenciado dinamicamente no componente inline
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  activePill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 46, // Altura estática para a pílula interna não deformar
    paddingHorizontal: 16, // Garante folga para o texto
    borderRadius: 23,
  },
  inactiveIconContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 46,
    width: 46,
  },
  activeLabel: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
    marginLeft: 6,
    letterSpacing: 0.3,
  },
});
