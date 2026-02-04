import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect } from "react";

import { useUser } from "../../context/UserContext";
import { useEvents } from "../../context/EventContext";


export default function ProfileScreen() {
  const router = useRouter();
  const { user, setUser } = useUser();
  const { events } = useEvents();

  /* 🔒 AUTHENTICATION CHECK - Moved to useEffect to prevent render-time navigation */
  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  // Show loading state while redirecting
  if (!user) {
    return null;
  }

  /* 🧠 FILTER DATA */
  const likedEvents = events.filter((e) =>
    e.likes.includes(user.id)
  );

  const yourEvents = events.filter(
    (e) => e.createdBy.id === user.id
  );

  /* 🚪 LOGOUT */
  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          setUser(null);
          router.replace("/login");
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Ionicons name="chevron-back" size={22} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <Ionicons name="ellipsis-horizontal" size={22} />
        </View>

        {/* USER INFO */}
        <View style={styles.userSection}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.bio}>
            Event enthusiast and community builder.
            {"\n"}Always looking for the next big music festival.
          </Text>

          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={handleLogout}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* LIKED EVENTS */}
        <Text style={styles.sectionTitle}>Liked Events</Text>

        {likedEvents.length === 0 ? (
          <Text style={styles.emptyText}>No liked events</Text>
        ) : (
          <FlatList
            data={likedEvents}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.likedCard}
                onPress={() =>
                  router.push(`/event/${item.id}`)
                }
              >
                <Image
                  source={{ uri: item.image }}
                  style={styles.likedImage}
                />
                <Text
                  style={styles.likedTitle}
                  numberOfLines={1}
                >
                  {item.title}
                </Text>
                <Text style={styles.likedMeta}>
                  {item.city} • {item.date}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}

        {/* YOUR EVENTS */}
        <Text style={styles.sectionTitle}>Your Events</Text>

        {yourEvents.length === 0 ? (
          <Text style={styles.emptyText}>
            You haven’t created any events
          </Text>
        ) : (
          <View style={styles.grid}>
            {yourEvents.map((event) => (
              <TouchableOpacity
                key={event.id}
                style={styles.gridCard}
                onPress={() =>
                  router.push(`/event/${event.id}`)
                }
              >
                <Image
                  source={{ uri: event.image }}
                  style={styles.gridImage}
                />
                <Text
                  style={styles.gridTitle}
                  numberOfLines={1}
                >
                  {event.title}
                </Text>
                <Text style={styles.gridMeta}>
                  {event.city} • {event.date}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

/* 🎨 STYLES */
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },

  container: {
    padding: 20,
    paddingBottom: 120,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  userSection: {
    alignItems: "center",
    marginBottom: 30,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 12,
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
  },

  bio: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 6,
    lineHeight: 18,
  },

  logoutBtn: {
    marginTop: 16,
    backgroundColor: "#2563EB",
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 24,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  emptyText: {
    fontSize: 13,
    color: "#9CA3AF",
    marginBottom: 10,
  },

  /* Liked Events */
  likedCard: {
    width: 180,
    marginRight: 14,
  },

  likedImage: {
    width: "100%",
    height: 110,
    borderRadius: 14,
  },

  likedTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
  },

  likedMeta: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },

  /* Your Events Grid */
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  gridCard: {
    width: "48%",
    marginBottom: 16,
  },

  gridImage: {
    width: "100%",
    height: 110,
    borderRadius: 14,
  },

  gridTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
  },

  gridMeta: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
});
