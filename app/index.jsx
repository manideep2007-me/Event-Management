import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

export default function SplashScreen() {
  const router = useRouter();

  const handleStart = () => {
    router.push("/login");
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.content}>
        {/* Logo Container with Animation */}
        <Animated.View 
          entering={FadeInUp.delay(200).duration(800).springify()}
          style={styles.logoContainer}
        >
          <MaterialCommunityIcons
            name="calendar-check"
            size={60}
            color="#007AFF"
          />
        </Animated.View>

        {/* App Title */}
        <Animated.Text 
          entering={FadeInUp.delay(400).duration(800)}
          style={styles.title}
        >
          Event Manager
        </Animated.Text>

        {/* Tagline */}
        <Animated.Text 
          entering={FadeInUp.delay(600).duration(800)}
          style={styles.tagline}
        >
          Create, Discover & Manage Events
        </Animated.Text>
      </View>

      {/* Bottom Button with Animation */}
      <Animated.View 
        entering={FadeInDown.delay(800).duration(800)}
        style={styles.footer}
      >
        <TouchableOpacity 
          style={styles.button} 
          onPress={handleStart}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Get Started</Text>
          <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  logoContainer: {
    width: 110,
    height: 110,
    borderRadius: 28,
    backgroundColor: "#F5F8FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 36,
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
    borderWidth: 1,
    borderColor: "rgba(0, 122, 255, 0.08)",
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#1C1C1E",
    textAlign: "center",
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 17,
    fontWeight: "400",
    color: "#8E8E93",
    textAlign: "center",
    letterSpacing: 0.3,
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  button: {
    height: 56,
    backgroundColor: "#007AFF",
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
});
