import { GlassPanel } from '@/components/GlassPanel';
import { MaterialSymbols } from '@/components/MaterialSymbols';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 16) + 120;
  const { t } = useLanguage();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('goodMorning');
    if (hour < 18) return t('goodAfternoon');
    return t('goodEvening');
  };

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark relative">
      {/* Background Decoration */}
      <View className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <View className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] opacity-40" />
        <View className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[100px] opacity-30" />
        <View className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] opacity-20" />
      </View>

      <View className="flex-1">
        {/* TopAppBar */}
        <GlassPanel className="flex-row items-center justify-between px-6 py-4 pt-12 border-b-0 rounded-b-3xl bg-background-dark/30">
          <View className="flex-row items-center gap-2">
            <View className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
              <MaterialSymbols name="school" size={20} color="#ccff00" />
            </View>
            <Text className="text-white text-lg font-bold tracking-tight">StudyFlow</Text>
          </View>
          <TouchableOpacity className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10">
            <Image
              source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpD8xrJBuqj6r3gHzHKHM2vwr5CPcbO_N0gEKQc3C17Zqgo9DtQpONpnIT-er7S9rq1dVoIPiGVvtt94Xm1sVYKEb_1VqHrfQRQYguwnouqsyBKMEUu_gLUuUm4NjuLhxwIoxCxySYY2Gn8CzZkI4ZkWCBhFEwcoPePTC1AYakaqBymQSVvqZTaX4p9VmWUYPcSpA4gK1tUn7BzXWQiMLca5teCjMxKo-zRdjnT4KZCkhbSHOuDdwR9qwWkiACIJh3_vl7W_pKUHM" }}
              className="h-full w-full"
            />
          </TouchableOpacity>
        </GlassPanel>

        <ScrollView className="flex-1 px-4 pt-6" contentContainerStyle={{ paddingBottom: bottomPadding }} showsVerticalScrollIndicator={false}>
          {/* HeadlineText: Greeting */}
          <View className="mb-8 px-2">
            <Text className="text-white text-3xl font-bold leading-tight tracking-tight mb-2">
              {getGreeting()}, <Text className="text-primary">Alex</Text>
            </Text>
            <Text className="text-white/60 text-base font-normal">
              {t('welcomeMessage')}
            </Text>
          </View>

          {/* Bento Grid Layout */}
          <View className="gap-4">
            {/* Quick Actions - Full Width */}
            <GlassPanel className="w-full rounded-2xl p-4">
              <Text className="text-white/90 text-sm font-semibold mb-3">{t('quickActions')}</Text>
              <View className="flex-row justify-between gap-3">
                <QuickActionButton icon="mic" label={t('record')} onPress={() => router.push('/record')} />
                <QuickActionButton icon="summarize" label={t('summaries')} onPress={() => router.push('/library')} />
                <QuickActionButton icon="quiz" label={t('quiz')} onPress={() => {}} />
                <QuickActionButton icon="chat" label={t('chat')} onPress={() => router.push('/chat')} />
              </View>
            </GlassPanel>

            {/* Card 3: Recent Summaries */}
            <GlassPanel className="w-full rounded-2xl p-5">
              <View className="flex-row items-center justify-between mb-4">
                <Text className="text-white font-bold text-lg">{t('recentSummaries')}</Text>
                <TouchableOpacity className="px-2 py-1 rounded-full bg-primary/10">
                  <Text className="text-primary text-xs font-semibold">{t('viewAll')}</Text>
                </TouchableOpacity>
              </View>
              <View className="gap-3">
                 <SummaryItem
                    icon="biotech"
                    iconColor="text-blue-400"
                    iconBg="bg-blue-500/20"
                    iconBorder="border-blue-500/30"
                    title="Biology: Cell Structure"
                    subtitle="2 min ago • 35 cards"
                 />
                 <SummaryItem
                    icon="history_edu"
                    iconColor="text-orange-400"
                    iconBg="bg-orange-500/20"
                    iconBorder="border-orange-500/30"
                    title="History: WW2 Timeline"
                    subtitle="1 hour ago • 12 pages"
                 />
              </View>
            </GlassPanel>

          </View>
        </ScrollView>

        {/* Floating Action Button */}
        <View className="absolute bottom-24 right-1/2 translate-x-1/2 z-40 pointer-events-none w-14 h-14" style={{ transform: [{ translateX: 28 }] }}>
            {/* Note: React Native positioning is different. center is 50%. The HTML used translate-x-1/2.
                Here I will put it above the tab bar.
            */}
        </View>
         <View className="absolute bottom-28 self-center z-50 shadow-[0_0_20px_rgba(204,255,0,0.4)]">
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.push('/record')}
                className="h-14 w-14 rounded-full bg-primary items-center justify-center">
                <MaterialSymbols name="play_arrow" size={32} color="#1f230f" />
            </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}

function QuickActionButton({ icon, label, onPress }: { icon: string, label: string, onPress: () => void }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.7}
            className="items-center justify-center rounded-lg bg-white/5 border border-white/5 flex-1 py-2 mx-0.5">
            <MaterialSymbols name={icon} size={18} color="white" />
            <Text className="text-[8px] text-white/70 font-medium mt-0.5" numberOfLines={1}>{label}</Text>
        </TouchableOpacity>
    );
}

function SummaryItem({ icon, iconColor, iconBg, iconBorder, title, subtitle }: any) {
    // Need to parse tailwind classes for iconColor since MaterialSymbols expects a hex color string typically,
    // but here I passed classnames. I'll just hardcode colors for this demo or use a helper.
    let color = 'white';
    if (iconColor.includes('blue')) color = '#60a5fa';
    if (iconColor.includes('orange')) color = '#fb923c';

    return (
        <TouchableOpacity className="flex-row items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
            <View className={`h-10 w-10 shrink-0 rounded-full items-center justify-center border ${iconBg} ${iconBorder}`}>
                <MaterialSymbols name={icon} size={20} color={color} />
            </View>
            <View className="flex-1 min-w-0">
                <Text className="text-white text-sm font-semibold truncate" numberOfLines={1}>{title}</Text>
                <Text className="text-white/50 text-xs">{subtitle}</Text>
            </View>
            <MaterialSymbols name="chevron_right" size={18} color="rgba(255,255,255,0.3)" />
        </TouchableOpacity>
    );
}
