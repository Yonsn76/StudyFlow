import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { GlassPanel } from '@/components/GlassPanel';
import { MaterialSymbols } from '@/components/MaterialSymbols';
import { useRouter } from 'expo-router';

export default function SearchScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background-light dark:bg-[#0a0a0a]">
      <View className="flex-1 pt-14 px-4">
        <GlassPanel className="h-12 w-full rounded-xl flex-row items-center mb-6">
            <View className="pl-4">
                <MaterialSymbols name="search" size={20} color="rgba(255,255,255,0.4)" />
            </View>
            <TextInput
                className="flex-1 pl-3 pr-4 text-white text-base h-full"
                placeholder="Search..."
                placeholderTextColor="rgba(255,255,255,0.3)"
                autoFocus
            />
            <TouchableOpacity onPress={() => router.back()} className="pr-4">
                 <Text className="text-white/60">Cancel</Text>
            </TouchableOpacity>
        </GlassPanel>

        <View className="flex-1 items-center justify-center">
            <Text className="text-white/40">Type to search notes and recordings</Text>
        </View>
      </View>
    </View>
  );
}
