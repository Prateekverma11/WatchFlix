import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Platform,
  Animated,
  Easing,
} from 'react-native';
import * as themeModule from '../lib/theme';

// safe theme fallback
const theme: any =
  (themeModule as any)?.theme ??
  (themeModule as any)?.default ??
  (themeModule as any) ?? {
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

export function Header({ onSearchChange, onAvatarPress }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // animations
  const headerAnim = useRef(new Animated.Value(0)).current;
  const searchFocusAnim = useRef(new Animated.Value(0)).current;
  const avatarPressAnim = useRef(new Animated.Value(1)).current;

  // entrance animation
  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 450,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [headerAnim]);

  const handleSearchChange = useCallback(
    (text: string) => {
      setSearchQuery(text);
      onSearchChange?.(text);
    },
    [onSearchChange],
  );

  // search focus animations
  const onSearchFocus = () => {
    Animated.spring(searchFocusAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const onSearchBlur = () => {
    Animated.spring(searchFocusAnim, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  // avatar press animations
  const onAvatarPressIn = () => {
    Animated.spring(avatarPressAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const onAvatarPressOut = () => {
    Animated.spring(avatarPressAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  // animated styles
  const headerAnimatedStyle = {
    opacity: headerAnim,
    transform: [
      {
        translateY: headerAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [-12, 0],
        }),
      },
    ],
  };

  const searchAnimatedStyle = {
    transform: [
      {
        scale: searchFocusAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.03],
        }),
      },
    ],
  };

  return (
    <Animated.View style={[styles.container, headerAnimatedStyle]}>
      <Text style={styles.logo}>WatchFlix</Text>

      <Animated.View style={[styles.searchContainer, searchAnimatedStyle]}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          placeholderTextColor={theme.colors.textTertiary}
          value={searchQuery}
          onChangeText={handleSearchChange}
          onFocus={onSearchFocus}
          onBlur={onSearchBlur}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          clearButtonMode="while-editing"
          keyboardAppearance="dark"
        />
      </Animated.View>

      <Animated.View style={{ transform: [{ scale: avatarPressAnim }] }}>
        <TouchableOpacity
          style={styles.avatar}
          onPress={onAvatarPress}
          onPressIn={onAvatarPressIn}
          onPressOut={onAvatarPressOut}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.avatarText}>👤</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

export default React.memo(Header);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  logo: {
    color: theme.colors.primary,
    fontSize: theme.fonts.size.lg,
    fontWeight: '700',
    marginRight: theme.spacing.md,
    letterSpacing: 1,
  },
  searchContainer: {
    flex: 1,
    marginHorizontal: theme.spacing.md,
  },
  searchInput: {
    height: 40,
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.radius.full,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: Platform.OS === 'ios' ? theme.spacing.sm : 0,
    color: theme.colors.textPrimary,
    fontSize: theme.fonts.size.base,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.primary,
    marginLeft: theme.spacing.md,
  },
  avatarText: {
    color: theme.colors.textPrimary,
    fontSize: 16,
  },
});
