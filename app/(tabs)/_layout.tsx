import { Tabs } from 'expo-router';
import React from 'react';
import { View, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MaterialSymbols } from '@/components/MaterialSymbols';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const insets = useSafeAreaInsets();

  // Navbar pegado a los botones del sistema
  const bottomOffset = insets.bottom;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: bottomOffset,
          left: 20,
          right: 20,
          height: 60,
          borderRadius: 16,
          backgroundColor: isDark ? 'rgba(31, 35, 15, 0.7)' : 'rgba(255, 255, 255, 0.8)',
          borderTopWidth: 0,
          elevation: 0,
          shadowColor: '#ccff00',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: isDark ? 0.3 : 0.1,
          shadowRadius: 20,
          paddingHorizontal: 8,
        },
        tabBarShowLabel: false,
        tabBarItemStyle: {
          paddingVertical: 8,
        },
        tabBarBackground: () => (
          <View style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: 16,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: 'rgba(255, 255, 255, 0.1)',
          }} />
        ),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <View className={`items-center justify-center w-12 h-12 rounded-xl ${focused ? 'text-primary' : 'text-white/50'}`}>
               <MaterialSymbols name="home" size={26} color={focused ? '#ccff00' : (isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)')} filled={focused} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
          tabBarIcon: ({ focused }) => (
            <View className={`items-center justify-center w-12 h-12 rounded-xl`}>
               <MaterialSymbols name="chat" size={26} color={focused ? '#ccff00' : (isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)')} filled={focused} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: 'Library',
          tabBarIcon: ({ focused }) => (
            <View className={`items-center justify-center w-12 h-12 rounded-xl`}>
               <MaterialSymbols name="book_2" size={26} color={focused ? '#ccff00' : (isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)')} filled={focused} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <View className={`items-center justify-center w-12 h-12 rounded-xl`}>
               <MaterialSymbols name="person" size={26} color={focused ? '#ccff00' : (isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)')} filled={focused} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
