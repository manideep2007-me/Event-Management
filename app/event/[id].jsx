import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useUser } from "../../context/UserContext";
import { useEvents } from "../../context/EventContext";


export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { events, updateEvent } = useEvents();
  const { user } = useUser();

  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Event not found</Text>
      </SafeAreaView>
    );
  }

  const isLiked = event.likes.includes(user.id);
  const isRegistered = event.registrations.includes(user.id);

  /* ❤️ LIKE */
  const handleLike = async () => {
    const updatedEvent = {
      ...event,
      likes: isLiked
        ? event.likes.filter((uid) => uid !== user.id)
        : [...event.likes, user.id],
    };

    await updateEvent(updatedEvent);
  };

  /* 📝 REGISTER */
  const handleRegister = async () => {
    if (isRegistered) {
      Alert.alert("Already registered");
      return;
    }

    const updatedEvent = {
      ...event,
      registrations: [...event.registrations, user.id],
    };

    await updateEvent(updatedEvent);
    Alert.alert("Registered successfully 🎉");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView>
        {/* IMAGE */}
        <View>
          <Image source={{ uri: event.image }} style={styles.image} />
          <TouchableOpacity
            style={styles.back}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={26} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{event.title}</Text>

            <TouchableOpacity onPress={handleLike}>
              <Ionicons
                name={isLiked ? "heart" : "heart-outline"}
                size={26}
                color={isLiked ? "#EF4444" : "#111"}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.meta}>
            {event.date} • {event.time}
          </Text>
          <Text style={styles.meta}>{event.city}</Text>

          <View style={styles.stats}>
            <Text>❤️ {event.likes.length}</Text>
            <Text>👥 {event.registrations.length}</Text>
          </View>

          <View style={styles.creator}>
            <Image
              source={{ uri: event.createdBy.avatar }}
              style={styles.avatar}
            />
            <Text>Created by {event.createdBy.name}</Text>
          </View>

          <TouchableOpacity
            style={[
              styles.registerBtn,
              isRegistered && styles.disabled,
            ]}
            onPress={handleRegister}
            disabled={isRegistered}
          >
            <Text style={styles.registerText}>
              {isRegistered ? "Registered" : "Register Now"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  image: { width: "100%", height: 260 },

  back: {
    position: "absolute",
    top: 40,
    left: 16,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 20,
    padding: 6,
  },

  content: { padding: 20 },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: { fontSize: 22, fontWeight: "700", flex: 1 },

  meta: { color: "#6B7280", marginTop: 6 },

  stats: {
    flexDirection: "row",
    gap: 20,
    marginTop: 12,
  },

  creator: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    gap: 10,
  },

  avatar: { width: 32, height: 32, borderRadius: 16 },

  registerBtn: {
    marginTop: 30,
    backgroundColor: "#2563EB",
    height: 54,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  disabled: { backgroundColor: "#9CA3AF" },

  registerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
