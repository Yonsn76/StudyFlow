import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { GlassPanel } from '@/components/GlassPanel';
import { MaterialSymbols } from '@/components/MaterialSymbols';
import { useRouter } from 'expo-router';

export default function ChatScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark relative">
      {/* Ambient Background Gradients */}
      <View className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <View className="absolute -top-[10%] -right-[10%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px]" />
        <View className="absolute top-[40%] -left-[20%] w-[250px] h-[250px] bg-[#424b20]/20 rounded-full blur-[80px]" />
      </View>

      {/* Top Navigation Bar */}
      <GlassPanel className="absolute top-0 left-0 right-0 z-50 flex-row items-center justify-between px-4 py-3 pt-12 border-b-0 bg-[#1f230f]/70">
        <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-full hover:bg-white/10">
            <MaterialSymbols name="arrow_back_ios_new" size={24} color="white" />
        </TouchableOpacity>
        <View className="items-center justify-center flex-1">
            <Text className="text-white text-[17px] font-semibold leading-tight tracking-tight">StudyFlow AI</Text>
            <View className="flex-row items-center gap-1.5 mt-0.5">
                <View className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#ccff00]" />
                <Text className="text-[11px] font-medium text-white/50 tracking-wide uppercase">Assistant</Text>
            </View>
        </View>
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full hover:bg-white/10">
            <MaterialSymbols name="more_horiz" size={24} color="white" />
        </TouchableOpacity>
      </GlassPanel>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView className="flex-1 px-4 pt-28" contentContainerStyle={{ paddingBottom: 20, gap: 24 }}>
             {/* Timestamp Separator */}
            <View className="items-center py-2">
                <View className="bg-black/20 px-3 py-1 rounded-full">
                    <Text className="text-[11px] font-medium text-white/20 uppercase tracking-widest">Today, 10:23 AM</Text>
                </View>
            </View>

            {/* AI Message 1 */}
            <View className="flex-row items-end gap-3">
                <Image
                    source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfPWt_wQcrPMfdJ4NZ-pNEakKFD2XylCQAyWN9lXeJn_GyB09t62lkKZSEMR8ztM2UVDv4iSqG0P33PctISCGreEA86nXG7lVsjLfSJQ3J_zWV05P7jWNWBAzliRt79kvENuh9OGdD_hr6eJBErRfPDrP2GiNG42ua-4MsREzeHH6ChbAf5tJjyeqpKgqLQM1KRV6gRIIerk1GwKEFYHExH9QxcK84xIc46VZw_2snDa6Sccg2z3aM9c2bUhTXEuez27IXYN32Ico" }}
                    className="w-9 h-9 rounded-full border border-white/10"
                />
                <View className="flex-1 gap-1 items-start max-w-[85%]">
                    <Text className="text-white/40 text-[11px] font-medium ml-3 mb-0.5">StudyFlow AI</Text>
                    <GlassPanel className="rounded-2xl rounded-bl-[4px] px-4 py-3 bg-white/5">
                        <Text className="text-[15px] font-normal leading-relaxed text-white/90">
                            I've analyzed your <Text className="text-primary font-medium">Biology 101</Text> notes. Ask me anything about cellular respiration.
                        </Text>
                    </GlassPanel>
                </View>
            </View>

            {/* User Message 1 */}
            <View className="flex-row items-end gap-3 justify-end">
                <View className="flex-1 gap-1 items-end max-w-[85%]">
                     <View className="bg-primary px-4 py-3 rounded-2xl rounded-br-[4px] shadow-[0_0_15px_rgba(204,255,0,0.15)]">
                        <Text className="text-[15px] font-medium leading-relaxed text-[#1f230f]">What is the role of ATP?</Text>
                     </View>
                     <Text className="text-white/30 text-[10px] font-medium mr-1 mt-0.5">Read 10:24 AM</Text>
                </View>
            </View>

             {/* AI Message 2 */}
             <View className="flex-row items-end gap-3">
                <Image
                    source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn9c5GFiQW_gBI_YH7URosCAfUMNVOVdE0HBCqs04kmWihfKr4NYiNyq5BhrvznBviRc8YUK69tJntV3rb1F4lXbVr4tcoqgdwer7Kc1b4LOBc4FYZFRFjS_iDDVYn-uBDGhW3cYi_UKhOtmXNKHBCHeDSyq6V4RqG4nM29kHmMB3X1al6RQ15lTABG_Jw8PIHwsM93CN4ZNyintvvcD7j1JhLU0d9A74DaL7RgEeV2WuAKigEYfiQyiyK9rsdyBQWfqAbc77yWRE" }}
                    className="w-9 h-9 rounded-full border border-white/10"
                />
                <View className="flex-1 gap-1 items-start max-w-[85%]">
                    <Text className="text-white/40 text-[11px] font-medium ml-3 mb-0.5">StudyFlow AI</Text>
                    <GlassPanel className="rounded-2xl rounded-bl-[4px] px-4 py-3 bg-white/5">
                        <Text className="text-[15px] font-normal leading-relaxed text-white/90">
                            <Text className="font-semibold text-white">ATP (Adenosine Triphosphate)</Text> is the primary energy carrier in all living organisms.{"\n\n"}
                            It captures chemical energy from the breakdown of food molecules and releases it to fuel other cellular processes.
                        </Text>
                    </GlassPanel>
                    <View className="flex-row gap-2 mt-1 ml-1">
                        <SuggestionChip icon="bolt" label="Key Concept" />
                        <SuggestionChip icon="quiz" label="Quiz Me" />
                    </View>
                </View>
            </View>
        </ScrollView>

        {/* Composer Input Area */}
        <View className="p-4 pb-8 w-full bg-[#1f230f]/70 border-t border-white/5 backdrop-blur-xl">
             {/* Quick Suggestion Chip (Floating) */}
             <View className="absolute -top-12 left-0 right-0 items-center pointer-events-none">
                <TouchableOpacity className="bg-black/40 border border-white/10 px-4 py-2 rounded-full shadow-lg flex-row items-center gap-2">
                    <MaterialSymbols name="auto_awesome" size={14} color="#ccff00" />
                    <Text className="text-primary text-xs font-medium">Generate Summary</Text>
                </TouchableOpacity>
             </View>

             <GlassPanel className="flex-row items-center w-full min-h-[52px] rounded-full px-2 pl-5 gap-2 relative shadow-lg bg-white/10">
                <TextInput
                    className="flex-1 text-white text-[16px] h-full"
                    placeholder="Ask about your notes..."
                    placeholderTextColor="rgba(255,255,255,0.4)"
                />
                <View className="flex-row items-center gap-1 pr-1">
                    <TouchableOpacity className="w-9 h-9 items-center justify-center rounded-full">
                        <MaterialSymbols name="mic" size={22} color="rgba(255,255,255,0.5)" />
                    </TouchableOpacity>
                    <TouchableOpacity className="w-9 h-9 items-center justify-center rounded-full">
                        <MaterialSymbols name="attach_file" size={22} color="rgba(255,255,255,0.5)" style={{ transform: [{ rotate: '45deg' }] }} />
                    </TouchableOpacity>
                    <TouchableOpacity className="ml-1 w-10 h-10 items-center justify-center rounded-full bg-primary shadow-[0_0_10px_rgba(204,255,0,0.3)]">
                         <MaterialSymbols name="arrow_upward" size={22} color="#1f230f" />
                    </TouchableOpacity>
                </View>
             </GlassPanel>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

function SuggestionChip({ icon, label }: { icon: string, label: string }) {
    return (
        <TouchableOpacity className="flex-row items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <MaterialSymbols name={icon} size={14} color="rgba(255,255,255,0.7)" />
            <Text className="text-xs font-medium text-white/70">{label}</Text>
        </TouchableOpacity>
    );
}
