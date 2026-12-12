import { UsersProvider } from "@/context/UsersContext";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { SelectedProvider } from "@/context/SelectedContext";
import { KeyboardProvider } from "react-native-keyboard-controller"

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [titleLoaded, titleError] = useFonts({ "titlehex": require("@/assets/fonts/hexgon.ttf") });
  const [bodyLoaded, bodyError] = useFonts({ "bodytext": require("@/assets/fonts/bodytext.ttf") });

  useEffect(() => {
    if (titleLoaded || titleError) {
      SplashScreen.hideAsync();
    }
    if (bodyLoaded || bodyError) {
      SplashScreen.hideAsync();
    }
  }, [titleLoaded, titleError, bodyLoaded, bodyError]);

  return (
    <KeyboardProvider>
      <SelectedProvider>
        <UsersProvider>
          <Stack screenOptions={{ gestureEnabled: false, headerLeft: () => { }, headerBackVisible: false, headerTransparent: true, headerShown: false }} />
        </UsersProvider>
      </SelectedProvider>
    </KeyboardProvider>

  );
}
