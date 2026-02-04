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
        <Text style={styles.notFoundText}>Event not found</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const isAdmin = user && event.createdBy.name === user.name;
  const isLiked = user && event.likes.includes(user.id);
  const isRegistered = user && event.registrations.includes(user.id);

  const handleLike = async () => {
    if (!user) return;

    const updatedEvent = {
      ...event,
      likes: isLiked
        ? event.likes.filter((uid) => uid !== user.id)
        : [...event.likes, user.id],
    };

    await updateEvent(updatedEvent);
  };

  const handleRegister = async () => {
    if (!user) return;

    if (isRegistered) {
      Alert.alert("Already Registered", "You have already registered for this event.");
      return;
    }

    const updatedEvent = {
      ...event,
      registrations: [...event.registrations, user.id],
    };

    await updateEvent(updatedEvent);
    Alert.alert("Success", "You have successfully registered for this event! 🎉");
  };

  const handleEdit = () => {
    router.push(`/event/edit/${event.id}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: event.image }} style={styles.image} />
          <TouchableOpacity
            style={styles.backIcon}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title and Like */}
          <View style={styles.titleRow}>
            <Text style={styles.title}>{event.title}</Text>
            {!isAdmin && (
              <TouchableOpacity onPress={handleLike}>
                <Ionicons
                  name={isLiked ? "heart" : "heart-outline"}
                  size={28}
                  color={isLiked ? "#EF4444" : "#1C1C1E"}
                />
              </TouchableOpacity>
            )}
          </View>

          {/* Date & Time */}
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={20} color="#007AFF" />
            <Text style={styles.infoText}>
              {event.date} • {event.time}
            </Text>
          </View>

          {/* Location */}
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={20} color="#007AFF" />
            <Text style={styles.infoText}>{event.city}</Text>
          </View>

          {/* Price */}
          <View style={styles.infoRow}>
            <Ionicons name="pricetag-outline" size={20} color="#007AFF" />
            <Text style={styles.infoText}>
              {event.price === "Free" ? "Free Entry" : `₹${event.price}`}
            </Text>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Ionicons name="heart" size={18} color="#EF4444" />
              <Text style={styles.statText}>{event.likes.length} Likes</Text>
            </View>
            <View style={styles.statBox}>
              <Ionicons name="people" size={18} color="#007AFF" />
              <Text style={styles.statText}>
                {event.registrations.length} Registered
              </Text>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Created By */}
          <View style={styles.creatorSection}>
            <Image
              source={{ uri: event.createdBy.avatar }}
              style={styles.creatorAvatar}
            />
            <View>
              <Text style={styles.creatorLabel}>Organized by</Text>
              <Text style={styles.creatorName}>{event.createdBy.name}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          {isAdmin ? (
            <TouchableOpacity
              style={styles.editButton}
              onPress={handleEdit}
            >
              <Ionicons name="create-outline" size={20} color="#fff" />
              <Text style={styles.editButtonText}>Edit Event</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[
                styles.registerButton,
                isRegistered && styles.registeredButton,
              ]}
              onPress={handleRegister}
              disabled={isRegistered}
            >
              <Ionicons
                name={isRegistered ? "checkmark-circle" : "ticket-outline"}
                size={20}
                color="#fff"
              />
              <Text style={styles.registerButtonText}>
                {isRegistered ? "Registered" : "Register Now"}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 20,
  },
  notFoundText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1C1C1E",
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 280,
    backgroundColor: "#F5F5F5",
  },
  backIcon: {
    position: "absolute",
    top: 16,
    left: 16,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    padding: 20,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  title: {
    flex: 1,
    fontSize: 26,
    fontWeight: "700",
    color: "#1C1C1E",
    marginRight: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  infoText: {
    fontSize: 16,
    color: "#1C1C1E",
    marginLeft: 12,
    fontWeight: "500",
  },
  statsContainer: {
    flexDirection: "row",
    gap: 16,
    marginTop: 8,
    marginBottom: 20,
  },
  statBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
  },
  statText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1E",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E5EA",
    marginVertical: 20,
  },
  creatorSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  creatorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
    backgroundColor: "#F5F5F5",
  },
  creatorLabel: {
    fontSize: 13,
    color: "#8E8E93",
    marginBottom: 2,
  },
  creatorName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1C1C1E",
  },
  registerButton: {
    backgroundColor: "#007AFF",
    height: 56,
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
  registeredButton: {
    backgroundColor: "#34C759",
  },
  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
  editButton: {
    backgroundColor: "#FF9500",
    height: 56,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    shadowColor: "#FF9500",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  editButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
});
