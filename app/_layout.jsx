import { Stack } from "expo-router";
import { UserProvider } from "../context/UserContext";
import { EventProvider } from "../context/EventContext";


export default function RootLayout() {
  return (
    <UserProvider>
      <EventProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </EventProvider>
    </UserProvider>
  );
}
