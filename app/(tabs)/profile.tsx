import { GlassPanel } from '@/components/GlassPanel';
import { MaterialSymbols } from '@/components/MaterialSymbols';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Modal, ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 16) + 120;
  const { language, setLanguage, t } = useLanguage();
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const languageNames: Record<string, string> = {
    en: 'English',
    es: 'Español',
  };

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark relative">
      {/* Ambient Background Glows */}
      <View className="absolute inset-0 overflow-hidden pointer-events-none">
         <View className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
         <View className="absolute bottom-[-10%] right-[-10%] h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px]" />
      </View>

      {/* Top App Bar */}
      <GlassPanel className="absolute top-0 left-0 right-0 z-50 flex-row items-center justify-between px-4 pt-12 pb-4 border-b-0 bg-background-dark/60">
        <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-full hover:bg-white/10">
            <MaterialSymbols name="arrow_back_ios_new" size={20} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-bold tracking-tight">{t('settings')}</Text>
        <View className="w-10" />
      </GlassPanel>

      <ScrollView className="flex-1 px-4 pt-28" contentContainerStyle={{ paddingBottom: bottomPadding, gap: 24 }}>
        {/* Profile Header */}
        <View className="items-center gap-5 pt-4">
            <View className="relative">
                <View className="absolute -inset-0.5 rounded-full bg-primary opacity-70 blur animate-pulse" />
                <View className="relative w-32 h-32 rounded-full p-1 bg-background-dark ring-2 ring-primary/50 overflow-hidden">
                    <Image
                        source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIv2hR2LRtVZXH0NiA-oovPserRk2rXKnY7bks6uynzWT9QNSjeCXhOHANPVwxPZ-P1KxrrfYfCEObHoKU0G_4XlY-MaMRnqGX6Y9virJW6QDIaffi0OoHwJpHxJdvLtiel_62DbILjZe8NdZxlcxXpT2eItVzrlEe7qK-Qq9b0pW3pLTZePArFxJS8erAmZGglJ-6oTRrVnyX7x_7mB8IdsLXBM-Lu4qDKR2XuxFgl7pmxSdy5WNekXMQB3_qTixUc7EIOsvbR9U" }}
                        className="w-full h-full rounded-full"
                    />
                </View>
                <TouchableOpacity className="absolute bottom-0 right-0 w-9 h-9 items-center justify-center rounded-full bg-primary border-2 border-background-dark">
                    <MaterialSymbols name="edit" size={16} color="#1f230f" />
                </TouchableOpacity>
            </View>

            <View className="items-center">
                <Text className="text-2xl font-bold tracking-tight text-white">Alex Rivera</Text>
                <Text className="text-gray-400 text-sm font-medium mt-1">Computer Science • Sophomore</Text>
            </View>

            <TouchableOpacity className="items-center justify-center rounded-full h-10 px-6 bg-white/5 border border-white/10 w-36">
                <Text className="text-primary text-sm font-bold tracking-wide">{t('editProfile')}</Text>
            </TouchableOpacity>
        </View>

        {/* Settings Glass Sheet */}
        <View className="bg-white/5 border border-white/10 rounded-xl overflow-hidden mb-8">
            {/* Group: Account */}
            <View className="px-5 py-3 border-b border-white/10">
                <Text className="text-xs font-semibold text-primary uppercase tracking-wider opacity-80">{t('account')}</Text>
            </View>
            <View>
                <SettingItem icon="person" label={t('personalInfo')} />
                <SettingItem icon="lock" label={t('changePassword')} />
            </View>

            {/* Divider Header */}
            <View className="px-5 py-3 border-y border-white/10 bg-black/10">
                 <Text className="text-xs font-semibold text-primary uppercase tracking-wider opacity-80">{t('syncData')}</Text>
            </View>
            <View>
                <SettingItem icon="cloud_sync" label={t('cloudSync')} toggle />
                <SettingItem icon="backup" label={t('backupNotes')} />
                <SettingItem icon="delete_sweep" label={t('clearCache')} destructive />
            </View>

            {/* Language Section */}
            <View className="px-5 py-3 border-y border-white/10 bg-black/10">
                 <Text className="text-xs font-semibold text-primary uppercase tracking-wider opacity-80">{t('language')}</Text>
            </View>
            <TouchableOpacity 
                onPress={() => setShowLanguageModal(true)}
                className="flex-row items-center gap-4 p-4 border-b border-white/5">
                <View className="items-center justify-center rounded-full bg-white/5 w-10 h-10 shrink-0 border border-white/5">
                    <MaterialSymbols name="translate" size={20} color="white" />
                </View>
                <View className="flex-1 flex-row justify-between items-center pr-2">
                    <Text className="text-base font-medium text-white">{t('language')}</Text>
                    <Text className="text-white/50 text-sm">{languageNames[language]}</Text>
                </View>
                <MaterialSymbols name="chevron_right" size={20} color="gray" />
            </TouchableOpacity>
        </View>

        <View className="items-center justify-center gap-4 mb-8">
            <TouchableOpacity>
                <Text className="text-red-400 font-semibold text-sm">{t('logOut')}</Text>
            </TouchableOpacity>
            <Text className="text-gray-600 text-xs">{t('version')} 2.0.1</Text>
        </View>

        {/* Language Selection Modal */}
        <Modal
          visible={showLanguageModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowLanguageModal(false)}
        >
          <TouchableOpacity 
            activeOpacity={1}
            onPress={() => setShowLanguageModal(false)}
            className="flex-1 bg-black/70 justify-center items-center px-6"
          >
            <View className="bg-[#1a1a1a] rounded-2xl w-full max-w-sm overflow-hidden border border-white/10">
              <View className="p-4 border-b border-white/10">
                <Text className="text-white text-lg font-bold text-center">{t('language')}</Text>
              </View>
              
              <TouchableOpacity
                onPress={() => { setLanguage('en'); setShowLanguageModal(false); }}
                className={`flex-row items-center justify-between p-4 border-b border-white/5 ${language === 'en' ? 'bg-primary/10' : ''}`}
              >
                <Text className="text-white text-base">English</Text>
                {language === 'en' && <MaterialSymbols name="check" size={20} color="#ccff00" />}
              </TouchableOpacity>
              
              <TouchableOpacity
                onPress={() => { setLanguage('es'); setShowLanguageModal(false); }}
                className={`flex-row items-center justify-between p-4 ${language === 'es' ? 'bg-primary/10' : ''}`}
              >
                <Text className="text-white text-base">Español</Text>
                {language === 'es' && <MaterialSymbols name="check" size={20} color="#ccff00" />}
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      </ScrollView>
    </View>
  );
}

function SettingItem({ icon, label, badge, toggle, destructive }: any) {
    const color = destructive ? 'text-red-400' : 'text-white';
    const iconColor = destructive ? '#f87171' : 'white';

    return (
        <TouchableOpacity className={`flex-row items-center gap-4 p-4 border-b border-white/5 ${destructive ? 'hover:bg-red-500/10' : 'hover:bg-white/5'}`}>
            <View className={`items-center justify-center rounded-full bg-white/5 w-10 h-10 shrink-0 border border-white/5`}>
                <MaterialSymbols name={icon} size={20} color={iconColor} />
            </View>
            <View className="flex-1 flex-row justify-between items-center pr-2">
                <Text className={`text-base font-medium ${color}`}>{label}</Text>
                {badge && (
                    <View className="px-2.5 py-0.5 rounded-full bg-primary">
                        <Text className="text-background-dark text-xs font-bold uppercase tracking-wider">{badge}</Text>
                    </View>
                )}
            </View>
            {toggle ? (
                <Switch
                    value={true}
                    trackColor={{ false: '#767577', true: '#ccff00' }}
                    thumbColor={'#f4f3f4'}
                />
            ) : !destructive && (
                <MaterialSymbols name="chevron_right" size={20} color="gray" />
            )}
        </TouchableOpacity>
    );
}
