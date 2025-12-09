import { GlassPanel } from '@/components/GlassPanel';
import { MaterialSymbols } from '@/components/MaterialSymbols';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LibraryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 16) + 120;
  const { t } = useLanguage();

  return (
    <View className="flex-1 bg-background-light dark:bg-[#0a0a0a]">
       {/* Ambient Background Effects */}
      <View className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <View className="absolute top-[-10%] right-[-20%] w-[600px] h-[600px] bg-[#ccff00]/10 rounded-full blur-[120px] opacity-40" />
        <View className="absolute bottom-[-10%] left-[-20%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] opacity-30" />
      </View>

      <View className="flex-1 pt-14">
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pb-4">
            <View>
                <Text className="text-xs font-semibold text-primary tracking-wider uppercase mb-1">StudyFlow</Text>
                <View className="flex-row items-center gap-2">
                    <MaterialSymbols name="graphic_eq" size={24} color="white" />
                    <Text className="text-white text-lg font-bold">{t('recordings')}</Text>
                </View>
            </View>
            <TouchableOpacity className="w-10 h-10 rounded-full bg-white/5 border border-white/10 items-center justify-center">
                 <MaterialSymbols name="settings" size={20} color="white" />
            </TouchableOpacity>
        </View>

        {/* Headline */}
        <View className="px-5 pb-4">
             <Text className="text-white text-[32px] font-bold leading-tight tracking-tight">{t('library')}</Text>
        </View>

        {/* Search Bar */}
        <View className="px-5 mb-6">
            <View className="relative w-full">
                <View className="absolute inset-y-0 left-0 pl-4 h-12 justify-center z-10 pointer-events-none">
                     <MaterialSymbols name="search" size={20} color="rgba(255,255,255,0.4)" />
                </View>
                <GlassPanel className="h-12 w-full rounded-xl flex-row items-center">
                    <TextInput
                        className="flex-1 pl-12 pr-4 text-white text-base h-full"
                        placeholder={t('searchPlaceholder')}
                        placeholderTextColor="rgba(255,255,255,0.3)"
                    />
                </GlassPanel>
            </View>
        </View>

        {/* Filter Chips */}
        <View className="mb-6">
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}>
                <FilterChip label={t('all')} active />
                <FilterChip label={t('lectures')} />
                <FilterChip label={t('ideas')} />
                <FilterChip label={t('seminars')} />
            </ScrollView>
        </View>

        {/* Recordings List */}
        <ScrollView className="flex-1 px-5" contentContainerStyle={{ paddingBottom: bottomPadding, gap: 16 }}>
            {/* Active Playing Card */}
            <View className="bg-[rgba(204,255,0,0.03)] border border-[rgba(204,255,0,0.3)] rounded-2xl p-4 gap-4 overflow-hidden relative">
                 {/* Glowing corner accent */}
                 <View className="absolute -top-10 -right-10 w-20 h-20 bg-primary/20 blur-xl rounded-full" />

                 <View className="flex-row items-center gap-4 relative z-10">
                    <Image
                        source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBC9clN3tzaFISZknCkRNay77Oy01-X04dmr7xY10I4JxWYmqEqdspeHj4ZI_K5DyjnRtm6hubyBXjbqVBZiYVPBigNp9_o7lqAfnFoz9lrEdDqGA43z7jL1i9t6L5k16cMtDM-hG129RvhXDOVRlXcJf6-Zq2QFW-AV5x5wId4H769wtPo89FKORsPsARsIonefu6eEisG43UVqKFeB7rVoR7gcK_6NLup0Zv7exJ7CrrRXCEJjOwMydCrHDgLonbH_DnriW0FEjg" }}
                        className="w-14 h-14 rounded-xl bg-gray-800"
                    />
                    <View className="flex-1">
                        <Text className="text-white text-lg font-bold leading-tight" numberOfLines={1}>Intro to Biology 101</Text>
                        <Text className="text-primary text-xs font-medium uppercase tracking-wide mt-1">Recording • Lecture</Text>
                    </View>
                    <TouchableOpacity className="w-8 h-8 items-center justify-center rounded-full hover:bg-white/10">
                        <MaterialSymbols name="more_vert" size={20} color="rgba(255,255,255,0.7)" />
                    </TouchableOpacity>
                 </View>

                 {/* Visualization Placeholder */}
                 <View className="h-8 flex-row items-center justify-center gap-[3px] px-2 opacity-90">
                    {[0.4, 0.7, 1.0, 0.6, 0.8, 0.4, 0.9, 0.5, 0.3, 0.6, 0.8, 0.5, 0.7, 0.4, 0.6, 0.8].map((h, i) => (
                        <View key={i} className="w-[3px] bg-primary rounded-full" style={{ height: h * 32 }} />
                    ))}
                 </View>

                 {/* Controls */}
                 <View className="flex-row items-center justify-between mt-1">
                    <Text className="text-xs font-medium text-white/60 tabular-nums">12:45</Text>
                    <View className="flex-row gap-6 items-center">
                        <TouchableOpacity>
                            <MaterialSymbols name="skip_previous" size={28} color="rgba(255,255,255,0.7)" />
                        </TouchableOpacity>
                        <TouchableOpacity className="w-12 h-12 rounded-full bg-primary items-center justify-center shadow-[0_0_15px_rgba(204,255,0,0.4)]">
                             <MaterialSymbols name="pause" size={28} color="#0a0a0a" filled />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <MaterialSymbols name="skip_next" size={28} color="rgba(255,255,255,0.7)" />
                        </TouchableOpacity>
                    </View>
                    <Text className="text-xs font-medium text-white/60 tabular-nums">45:00</Text>
                 </View>
            </View>

            {/* Inactive Items */}
            <InactiveItem title="Thesis Brainstorming" date="Oct 24" duration="03:12" type="Idea" />
            <InactiveItem title="History Seminar" date="Oct 22" duration="1:12:00" type="Seminar" />
            <InactiveItem title="Quick Note: Exam Dates" date="Oct 20" duration="00:45" type="Note" />
        </ScrollView>
      </View>
    </View>
  );
}

function FilterChip({ label, active }: { label: string, active?: boolean }) {
    return (
        <TouchableOpacity className={`h-9 items-center justify-center rounded-full px-5 ${active ? 'bg-primary shadow-[0_0_15px_rgba(204,255,0,0.3)]' : 'bg-white/5 border border-white/10'}`}>
            <Text className={`text-sm font-medium ${active ? 'text-[#0a0a0a] font-bold' : 'text-white/80'}`}>{label}</Text>
        </TouchableOpacity>
    )
}

function InactiveItem({ title, date, duration, type }: any) {
    return (
        <TouchableOpacity className="p-4 rounded-xl bg-white/5 border border-white/5 flex-row items-center gap-4">
            <View className="w-12 h-12 rounded-full bg-white/5 border border-white/5 items-center justify-center shrink-0">
                <MaterialSymbols name="play_arrow" size={24} color="rgba(255,255,255,0.6)" />
            </View>
            <View className="flex-1">
                <View className="flex-row justify-between items-start">
                    <Text className="text-white font-semibold text-base flex-1 pr-2" numberOfLines={1}>{title}</Text>
                    <Text className="text-xs text-white/30">{date}</Text>
                </View>
                <View className="flex-row items-center gap-2 mt-1">
                     <Text className="text-xs text-white/50">{duration}</Text>
                     <View className="w-1 h-1 rounded-full bg-white/20" />
                     <Text className="text-xs text-white/50">{type}</Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}
