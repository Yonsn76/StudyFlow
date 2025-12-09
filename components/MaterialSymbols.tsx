import React from 'react';
import { Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

// Using MaterialIcons as a proxy for Material Symbols since they are similar.
// In a real production app, one might use a custom font with Material Symbols.
// Mapping common symbol names to MaterialIcons names if they differ.

const ICON_MAPPING: Record<string, keyof typeof MaterialIcons.glyphMap> = {
  'school': 'school',
  'local_fire_department': 'local-fire-department',
  'add_circle': 'add-circle',
  'document_scanner': 'scanner', // close enough
  'quiz': 'quiz',
  'search': 'search',
  'biotech': 'biotech',
  'history_edu': 'history-edu',
  'chevron_right': 'chevron-right',
  'play_arrow': 'play-arrow',
  'home': 'home',
  'book_2': 'book',
  'person': 'person',
  'settings': 'settings',
  'graphic_eq': 'graphic-eq',
  'more_vert': 'more-vert',
  'skip_previous': 'skip-previous',
  'pause': 'pause',
  'skip_next': 'skip-next',
  'mic': 'mic',
  'description': 'description',
  'library_music': 'library-music',
  'arrow_back_ios_new': 'arrow-back-ios',
  'more_horiz': 'more-horiz',
  'bolt': 'bolt',
  'auto_awesome': 'auto-awesome',
  'attach_file': 'attach-file',
  'arrow_upward': 'arrow-upward',
  'edit': 'edit',
  'workspace_premium': 'workspace-premium',
  'lock': 'lock',
  'cloud_sync': 'cloud-sync', // 'cloud-sync' might not exist in MaterialIcons, checking... 'cloud-sync' exists in MaterialCommunityIcons usually.
                                // Let's try to map to something safe or use MaterialCommunityIcons if needed.
                                // For now, sticking to MaterialIcons.
  'backup': 'backup',
  'delete_sweep': 'delete-sweep',
  'folder_open': 'folder-open',
  'calendar_month': 'calendar-today',
  'flag': 'flag',
};

// Fallback map
const FALLBACK_ICON = 'help-outline';

interface MaterialSymbolsProps {
  name: string;
  size?: number;
  color?: string;
  filled?: boolean;
  style?: any;
}

export function MaterialSymbols({ name, size = 24, color = 'white', filled = false, style }: MaterialSymbolsProps) {
  const iconName = ICON_MAPPING[name] || name as any;

  // Basic handling. MaterialIcons doesn't support 'fill' variation directly like variable fonts.
  // We can just render the icon.

  return (
    <MaterialIcons
        name={iconName}
        size={size}
        color={color}
        style={style}
    />
  );
}
