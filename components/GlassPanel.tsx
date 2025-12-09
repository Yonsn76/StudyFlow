import React from 'react';
import { View, ViewProps, Platform } from 'react-native';

interface GlassPanelProps extends ViewProps {
  className?: string;
  intensity?: number;
}

export function GlassPanel({ children, className = '', style, ...props }: GlassPanelProps) {
  const backdropFilterStyle = Platform.OS === 'web' ? { backdropFilter: 'blur(24px)' } as any : {};

  return (
    <View
      className={`bg-white/5 border border-white/10 ${className}`}
      style={[
        backdropFilterStyle,
        style
      ]}
      {...props}
    >
      {children}
    </View>
  );
}
