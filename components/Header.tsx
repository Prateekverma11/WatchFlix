import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Platform } from 'react-native';
import * as themeModule from '../lib/theme';
import { JSX } from 'react';

// safe theme fallback (works if theme is named or default export)
const theme: any =
  (themeModule as any)?.theme ?? (themeModule as any)?.default ?? (themeModule as any) ?? {
    colors: {
      primary: '#E50914',
      background: '#141414',
      backgroundLight: '#1F1F1F',
      textPrimary: '#FFFFFF',
      textTertiary: '#999999',
      border: 'rgba(255,255,255,0.06)',
    },
    spacing: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 },
    radius: { full: 9999, md: 8 },
    fonts: { size: { sm: 12, base: 14, lg: 18 } },
  };

interface HeaderProps {
  onSearchChange?: (query: string) => void;
  onAvatarPress?: () => void;
}

export function Header({ onSearchChange, onAvatarPress }: HeaderProps): JSX.Element {
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleSearchChange = useCallback(
    (text: string) => {
      setSearchQuery(text);
      onSearchChange?.(text);
    },
    [onSearchChange],
  );

return (
  <View style={styles.container}>
    <Text style={styles.logo}>WatchFlix</Text>
    <View style={styles.searchContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search..."
        placeholderTextColor={theme?.colors?.textTertiary ?? '#999999'}
        value={searchQuery}
        onChangeText={handleSearchChange}
      />
    </View>
    <TouchableOpacity style={styles.avatar} onPress={onAvatarPress}>
      <Text style={styles.avatarText}>👤</Text>
    </TouchableOpacity>
  </View>
);
}

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme?.spacing?.lg ?? 16,
    paddingVertical: theme?.spacing?.sm ?? 8,
    backgroundColor: theme?.colors?.background ?? '#141414',
    borderBottomWidth: 1,
    borderBottomColor: theme?.colors?.border ?? 'rgba(255,255,255,0.06)',
  },
  logo: {
    color: theme?.colors?.primary ?? '#E50914',
    fontSize: theme?.fonts?.size?.lg ?? 18,
    fontWeight: '700' as any,
    marginRight: theme?.spacing?.md ?? 12,
    letterSpacing: 1,
  },
  searchContainer: {
    flex: 1,
    marginHorizontal: theme?.spacing?.md ?? 12,
  },
  searchInput: {
    height: 40,
    backgroundColor: theme?.colors?.backgroundLight ?? '#1F1F1F',
    borderRadius: theme?.radius?.full ?? 9999,
    paddingHorizontal: theme?.spacing?.lg ?? 16,
    paddingVertical: Platform.OS === 'ios' ? (theme?.spacing?.sm ?? 8) : 0,
    color: theme?.colors?.textPrimary ?? '#FFFFFF',
    fontSize: theme?.fonts?.size?.sm ?? 12,
    borderWidth: 1,
    borderColor: theme?.colors?.border ?? 'rgba(255,255,255,0.06)',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: theme?.radius?.full ?? 9999,
    backgroundColor: theme?.colors?.backgroundLight ?? '#1F1F1F',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme?.colors?.primary ?? '#E50914',
    marginLeft: theme?.spacing?.md ?? 12,
  },
  avatarText: {
    color: theme?.colors?.textPrimary ?? '#FFFFFF',
    fontSize: 16,
  },
});