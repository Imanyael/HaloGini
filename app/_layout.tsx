import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AgentProvider } from "@/providers/AgentProvider";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5000,
    },
  },
});

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ 
      headerBackTitle: "Back",
      headerStyle: {
        backgroundColor: '#0A0A0F',
      },
      headerTintColor: '#FFFFFF',
      headerTitleStyle: {
        fontWeight: '600',
      },
    }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="session/[id]" 
        options={{ 
          title: "Session Details",
          presentation: "modal",
          headerStyle: {
            backgroundColor: '#1A1A2E',
          },
        }} 
      />
      <Stack.Screen 
        name="payment/[id]" 
        options={{ 
          title: "Payment Details",
          presentation: "modal",
          headerStyle: {
            backgroundColor: '#1A1A2E',
          },
        }} 
      />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AgentProvider>
          <RootLayoutNav />
        </AgentProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}