import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialSymbols } from '@/components/MaterialSymbols';
import { useRouter } from 'expo-router';
import Svg, { Defs, LinearGradient, Stop, Path } from 'react-native-svg';

export default function RecordScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background-light dark:bg-background-dark relative">
      {/* Ambient Background Glows */}
      <View className="absolute inset-0 overflow-hidden pointer-events-none">
        <View className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[100px]" />
        <View className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-[120px]" />
      </View>

      <View className="flex-1 max-w-md mx-auto w-full">
         {/* Header */}
         <View className="flex-row items-center justify-between p-6 pt-12 z-20">
            <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-white/60 text-base font-medium">Cancel</Text>
            </TouchableOpacity>
            <Text className="text-white text-lg font-bold">Record Audio</Text>
            <TouchableOpacity onPress={() => router.back()}>
                 <Text className="text-primary text-base font-bold">Save</Text>
            </TouchableOpacity>
         </View>

         <View className="flex-1 items-center justify-between px-6 py-4">
             {/* Audio Visualization Section */}
            <View className="w-full items-center gap-2 mt-8">
                <View className="flex-row items-center gap-2 mb-4">
                    <View className="w-2 h-2 rounded-full bg-primary" /> {/* Animate pulse if possible */}
                    <Text className="text-primary text-xs font-semibold uppercase tracking-wider">Live Input</Text>
                </View>

                {/* Waveform SVG */}
                <View className="w-full h-32 items-center justify-center opacity-90">
                    <Svg width="100%" height="100%" viewBox="0 0 400 100" preserveAspectRatio="none">
                        <Defs>
                            <LinearGradient id="waveformGradient" x1="0" y1="0" x2="0" y2="1">
                                <Stop offset="0" stopColor="#ccff00" stopOpacity="0.8" />
                                <Stop offset="1" stopColor="#ccff00" stopOpacity="0" />
                            </LinearGradient>
                        </Defs>
                        <Path
                            d="M0 50 L10 45 L20 55 L30 40 L40 60 L50 30 L60 70 L70 45 L80 55 L90 50 L100 50 L110 50 L120 45 L130 55 L140 30 L150 70 L160 40 L170 60 L180 20 L190 80 L200 50 L210 50 L220 50 L230 45 L240 55 L250 30 L260 70 L270 40 L280 60 L290 50 L300 50 L310 45 L320 55 L330 30 L340 70 L350 40 L360 60 L370 50 L380 50 L390 50 L400 50 V 100 H 0 Z"
                            fill="url(#waveformGradient)"
                        />
                        <Path
                            d="M0 50 L10 45 L20 55 L30 40 L40 60 L50 30 L60 70 L70 45 L80 55 L90 50 L100 50 L110 50 L120 45 L130 55 L140 30 L150 70 L160 40 L170 60 L180 20 L190 80 L200 50 L210 50 L220 50 L230 45 L240 55 L250 30 L260 70 L270 40 L280 60 L290 50 L300 50 L310 45 L320 55 L330 30 L340 70 L350 40 L360 60 L370 50 L380 50 L390 50 L400 50"
                            stroke="#ccff00"
                            strokeLinejoin="round"
                            strokeWidth="2"
                        />
                    </Svg>
                </View>
            </View>

            {/* Timer Display */}
            <View className="items-center justify-center my-8">
                <Text className="text-white text-[56px] font-black leading-none tracking-tight tabular-nums shadow-lg shadow-primary/10">00:00:00</Text>
            </View>

            {/* Controls Area */}
            <View className="relative items-center justify-end pb-8 w-full">
                {/* Secondary Actions */}
                <View className="flex-row justify-between w-full px-8 mb-8 opacity-60">
                    <TouchableOpacity className="items-center gap-1 group">
                        <View className="w-12 h-12 rounded-full bg-white/10 border border-white/10 items-center justify-center">
                            <MaterialSymbols name="flag" size={20} color="white" />
                        </View>
                        <Text className="text-[10px] font-medium text-white/80">Flag</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="items-center gap-1 group">
                        <View className="w-12 h-12 rounded-full bg-white/10 border border-white/10 items-center justify-center">
                            <MaterialSymbols name="pause" size={20} color="white" />
                        </View>
                        <Text className="text-[10px] font-medium text-white/80">Pause</Text>
                    </TouchableOpacity>
                </View>

                {/* Primary Record Trigger */}
                <View className="relative items-center justify-center">
                    {/* Outer Glow Ring */}
                    <View className="absolute w-64 h-64 bg-primary rounded-full blur-[60px] opacity-10" />

                    {/* Glass Container */}
                    <View className="w-48 h-48 rounded-full items-center justify-center bg-white/5 border border-white/10 relative z-10 backdrop-blur-xl">
                        {/* Ripple Effect Ring (Static for design) */}
                        <View className="absolute inset-2 border border-white/5 rounded-full" />
                        <View className="absolute inset-4 border border-white/5 rounded-full" />

                        {/* Actual Button */}
                        <TouchableOpacity className="w-24 h-24 bg-primary rounded-full items-center justify-center shadow-[0_0_30px_rgba(204,255,0,0.4)]">
                             <MaterialSymbols name="mic" size={40} color="#1f230f" style={{ fontWeight: 'bold' }} />
                        </TouchableOpacity>
                    </View>
                </View>

                <Text className="text-primary/80 text-sm font-medium mt-8 text-center">Tap to start recording</Text>
            </View>
         </View>
         <View className="h-6 w-full" />
      </View>
    </View>
  );
}
