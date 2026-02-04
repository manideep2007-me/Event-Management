import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const EventContext = createContext();

export function EventProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const stored = await AsyncStorage.getItem("EVENTS");
    setEvents(stored ? JSON.parse(stored) : []);
    setLoading(false);
  };

  const persist = async (updatedEvents) => {
    setEvents(updatedEvents);
    await AsyncStorage.setItem(
      "EVENTS",
      JSON.stringify(updatedEvents)
    );
  };

  /* ➕ CREATE */
  const createEvent = async (event) => {
    const stored = await AsyncStorage.getItem("EVENTS");
    const list = stored ? JSON.parse(stored) : [];
    const updated = [event, ...list];
    await persist(updated);
  };

  /* ✏️ UPDATE (LIKE / REGISTER / EDIT) */
  const updateEvent = async (updatedEvent) => {
    const stored = await AsyncStorage.getItem("EVENTS");
    const list = stored ? JSON.parse(stored) : [];

    const updated = list.map((e) =>
      e.id === updatedEvent.id ? updatedEvent : e
    );

    await persist(updated);
  };

  return (
    <EventContext.Provider
      value={{ events, createEvent, updateEvent, loading }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  return useContext(EventContext);
}
