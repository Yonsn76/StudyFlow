import { MaterialSymbols } from '@/components/MaterialSymbols';
import { useLanguage } from '@/contexts/LanguageContext';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 16) + 100;
  const { t } = useLanguage();
  const [message, setMessage] = useState('');

  const handleSuggestion = (text: string) => {
    setMessage(text);
  };

  return (
    <View className="flex-1 bg-[#0a0a0a]">
      {/* Background Effects */}
      <View className="absolute inset-0 overflow-hidden pointer-events-none">
        <View className="absolute -top-20 -right-20 w-80 h-80 bg-primary/15 rounded-full blur-3xl" />
        <View className="absolute top-1/3 -left-20 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl" />
        <View className="absolute bottom-1/4 right-0 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
      </View>

      {/* Header */}
      <View className="pt-14 pb-4 px-5 bg-black/40 border-b border-white/5">
        <View className="flex-row items-center gap-4">
          <View className="w-12 h-12 rounded-2xl bg-primary/20 items-center justify-center border border-primary/30">
            <MaterialSymbols name="smart_toy" size={26} color="#ccff00" />
          </View>
          <View className="flex-1">
            <Text className="text-white text-lg font-bold tracking-tight">{t('aiAssistant')}</Text>
            <View className="flex-row items-center gap-1.5 mt-0.5">
              <View className="w-2 h-2 rounded-full bg-green-500" />
              <Text className="text-white/50 text-xs">{t('askAnything')}</Text>
            </View>
          </View>
          <TouchableOpacity className="w-10 h-10 rounded-xl bg-white/5 items-center justify-center border border-white/10">
            <MaterialSymbols name="more_vert" size={20} color="rgba(255,255,255,0.6)" />
          </TouchableOpacity>
        </View>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Messages Area */}
        <ScrollView 
          className="flex-1 px-5" 
          contentContainerStyle={{ paddingBottom: 20, paddingTop: 24 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Welcome Card */}
          <View className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-6">
            <View className="items-center">
              <View className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 items-center justify-center mb-4 border border-primary/20">
                <MaterialSymbols name="auto_awesome" size={32} color="#ccff00" />
              </View>
              <Text className="text-white text-xl font-bold mb-2 text-center">{t('chatWelcome')}</Text>
              <Text className="text-white/50 text-sm text-center leading-5">{t('chatDescription')}</Text>
            </View>
          </View>

          {/* Suggestions */}
          <View className="mb-4">
            <View className="flex-row items-center gap-2 mb-3">
              <MaterialSymbols name="lightbulb" size={16} color="rgba(204,255,0,0.7)" />
              <Text className="text-primary/70 text-xs font-semibold uppercase tracking-wider">{t('suggestions')}</Text>
            </View>
            
            <View className="gap-3">
              <TouchableOpacity 
                onPress={() => handleSuggestion(t('suggestion1'))}
                className="flex-row items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 active:bg-white/10"
              >
                <View className="w-9 h-9 rounded-xl bg-blue-500/20 items-center justify-center">
                  <MaterialSymbols name="summarize" size={18} color="#60a5fa" />
                </View>
                <Text className="text-white/80 text-sm flex-1">{t('suggestion1')}</Text>
                <MaterialSymbols name="arrow_forward" size={16} color="rgba(255,255,255,0.3)" />
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={() => handleSuggestion(t('suggestion2'))}
                className="flex-row items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 active:bg-white/10"
              >
                <View className="w-9 h-9 rounded-xl bg-green-500/20 items-center justify-center">
                  <MaterialSymbols name="key" size={18} color="#4ade80" />
                </View>
                <Text className="text-white/80 text-sm flex-1">{t('suggestion2')}</Text>
                <MaterialSymbols name="arrow_forward" size={16} color="rgba(255,255,255,0.3)" />
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={() => handleSuggestion(t('suggestion3'))}
                className="flex-row items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 active:bg-white/10"
              >
                <View className="w-9 h-9 rounded-xl bg-purple-500/20 items-center justify-center">
                  <MaterialSymbols name="style" size={18} color="#a78bfa" />
                </View>
                <Text className="text-white/80 text-sm flex-1">{t('suggestion3')}</Text>
                <MaterialSymbols name="arrow_forward" size={16} color="rgba(255,255,255,0.3)" />
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Input Area */}
        <View className="px-4 pb-4" style={{ paddingBottom: bottomPadding }}>
          <View className="flex-row items-end gap-2">
            <View className="flex-1 bg-white/5 border border-white/10 rounded-2xl flex-row items-end">
              <TextInput
                className="flex-1 px-4 py-3 text-white text-base max-h-32"
                placeholder={t('typeMessage')}
                placeholderTextColor="rgba(255,255,255,0.3)"
                value={message}
                onChangeText={setMessage}
                multiline
              />
              <TouchableOpacity className="p-3">
                <MaterialSymbols name="attach_file" size={22} color="rgba(255,255,255,0.4)" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity 
              className={`w-12 h-12 rounded-2xl items-center justify-center ${message.trim() ? 'bg-primary' : 'bg-white/10'}`}
              activeOpacity={0.7}
              disabled={!message.trim()}
            >
              <MaterialSymbols name="send" size={22} color={message.trim() ? '#1f230f' : 'rgba(255,255,255,0.3)'} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
