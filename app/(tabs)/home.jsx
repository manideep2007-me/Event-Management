import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";

import { useUser } from "../../context/UserContext";
import { useEvents } from "../../context/EventContext";



export default function HomeScreen() {
  const router = useRouter();
  const { user } = useUser();
  const { events } = useEvents();

  const [searchText, setSearchText] = useState("");

  /* 🔍 search filter */
  const filteredEvents = events.filter(
    (e) =>
      e.title.toLowerCase().includes(searchText.toLowerCase()) ||
      e.city.toLowerCase().includes(searchText.toLowerCase())
  );

  const topEvents = filteredEvents.slice(0, 3);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.name}>Hello, {user?.name}!</Text>
          </View>

          <Image
            source={{ uri: user?.avatar }}
            style={styles.avatar}
          />
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#9CA3AF" />
          <TextInput
            placeholder="Search events, venues..."
            placeholderTextColor="#9CA3AF"
            value={searchText}
            onChangeText={setSearchText}
            style={styles.searchInput}
          />
        </View>

        {/* TOP EVENTS */}
        <Text style={styles.sectionTitle}>Top Events</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {topEvents.map((event) => (
            <TouchableOpacity
              key={event.id}
              style={styles.topCard}
              onPress={() =>
                router.push(`/event/${event.id}`)
              }
            >
              <Image
                source={{ uri: event.image }}
                style={styles.topImage}
              />

              <View style={styles.topInfo}>
                <Text
                  style={styles.topTitle}
                  numberOfLines={1}
                >
                  {event.title}
                </Text>
                <Text style={styles.topMeta}>
                  {event.city} • {event.date}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* EVENTS LIST */}
        <Text style={styles.sectionTitle}>Events</Text>

        {filteredEvents.map((event) => (
          <TouchableOpacity
            key={event.id}
            style={styles.eventCard}
            onPress={() =>
              router.push(`/event/${event.id}`)
            }
          >
            <Image
              source={{ uri: event.image }}
              style={styles.eventImage}
            />

            <View style={styles.eventContent}>
              <Text
                style={styles.eventTitle}
                numberOfLines={1}
              >
                {event.title}
              </Text>
              <Text style={styles.eventMeta}>
                {event.date} • {event.city}
              </Text>
            </View>

            <Text
              style={[
                styles.price,
                event.price === "Free" && styles.free,
              ]}
            >
              {event.price}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* FLOATING CREATE BUTTON */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/create-event")
}
      >
        <Ionicons name="add" size={24} color="#fff" />
        <Text style={styles.fabText}>Create</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

/* 🎨 STYLES — FIGMA MATCH */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    padding: 20,
    paddingBottom: 120,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  greeting: {
    fontSize: 14,
    color: "#6B7280",
  },

  name: {
    fontSize: 26,
    fontWeight: "700",
    marginTop: 2,
    color: "#111827",
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 44,
    marginTop: 20,
  },

  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#111827",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 28,
    marginBottom: 12,
    color: "#111827",
  },

  /* TOP EVENTS */
  topCard: {
    width: 260,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginRight: 16,
    overflow: "hidden",
    elevation: 3,
  },

  topImage: {
    width: "100%",
    height: 140,
  },

  topInfo: {
    padding: 12,
  },

  topTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  topMeta: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
  },

  /* EVENT LIST */
  eventCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
    elevation: 2,
  },

  eventImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },

  eventContent: {
    flex: 1,
    marginLeft: 12,
  },

  eventTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },

  eventMeta: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
  },

  price: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2563EB",
  },

  free: {
    color: "#16A34A",
  },

  /* FAB */
  fab: {
    position: "absolute",
    bottom: 24,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2563EB",
    borderRadius: 28,
    paddingHorizontal: 18,
    height: 56,
    elevation: 6,
  },

  fabText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "600",
  },
});
