import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";

import { useUser } from "../context/UserContext";
import { useEvents } from "../context/EventContext";



/* Cities */
const CITIES = [
  "Hyderabad",
  "Bengaluru",
  "Chennai",
  "Mumbai",
  "Delhi",
  "Pune",
];

export default function CreateEventScreen() {
  const router = useRouter();
  const { createEvent } = useEvents();
  const { user } = useUser();

  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  /* IMAGE PICK */
  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert("Permission needed");
      return;
    }

    const res = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.8,
    });

    if (!res.canceled) {
      setImage(res.assets[0].uri);
    }
  };

  /* ✅ CREATE BUTTON LOGIC */
  const handleCreate = async () => {
    if (!title || !city || !date || !time) {
      Alert.alert("Fill all required fields");
      return;
    }

    const newEvent = {
      id: Date.now().toString(),
      title,
      city,
      date: date.toDateString(),
      time: time.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      price: price || "Free",
      image,
      createdBy: {
        id: user.id,
        name: user.name,
        avatar: user.avatar,
      },
      likes: [],
      registrations: [],
    };

    await createEvent(newEvent);

    Alert.alert("Success", "Event created");
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Event</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* TITLE */}
        <Text style={styles.label}>Event Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="Event name"
          value={title}
          onChangeText={setTitle}
        />

        {/* DATE */}
        <Text style={styles.label}>Date *</Text>
        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowDate(true)}
        >
          <Text>{date ? date.toDateString() : "Select date"}</Text>
        </TouchableOpacity>

        {/* TIME */}
        <Text style={styles.label}>Time *</Text>
        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowTime(true)}
        >
          <Text>
            {time
              ? time.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "Select time"}
          </Text>
        </TouchableOpacity>

        {/* CITY */}
        <Text style={styles.label}>City *</Text>
        <View style={styles.dropdown}>
          <Picker
            selectedValue={city}
            onValueChange={(v) => setCity(v)}
          >
            <Picker.Item label="Select city" value="" />
            {CITIES.map((c) => (
              <Picker.Item key={c} label={c} value={c} />
            ))}
          </Picker>
        </View>

        {/* PRICE */}
        <Text style={styles.label}>Price</Text>
        <TextInput
          style={styles.input}
          placeholder="Free / 499"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />

        {/* IMAGE */}
        <Text style={styles.label}>Cover Image</Text>
        <TouchableOpacity style={styles.imageBox} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} />
          ) : (
            <Ionicons name="add" size={32} />
          )}
        </TouchableOpacity>

        {/* CREATE BUTTON */}
        <TouchableOpacity
          style={styles.createBtn}
          onPress={handleCreate}
        >
          <Text style={styles.createText}>Create Event</Text>
        </TouchableOpacity>
      </ScrollView>

      {showDate && (
        <DateTimePicker
          value={date || new Date()}
          mode="date"
          onChange={(e, d) => {
            setShowDate(false);
            if (d) setDate(d);
          }}
        />
      )}

      {showTime && (
        <DateTimePicker
          value={time || new Date()}
          mode="time"
          onChange={(e, t) => {
            setShowTime(false);
            if (t) setTime(t);
          }}
        />
      )}
    </SafeAreaView>
  );
}

/* STYLES */
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { padding: 20 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  headerTitle: { fontSize: 18, fontWeight: "700" },

  label: { marginTop: 16, marginBottom: 6 },

  input: {
    height: 48,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: "center",
  },

  dropdown: {
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
  },

  imageBox: {
    height: 140,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  image: { width: "100%", height: "100%" },

  createBtn: {
    marginTop: 30,
    height: 54,
    backgroundColor: "#2563EB",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  createText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
