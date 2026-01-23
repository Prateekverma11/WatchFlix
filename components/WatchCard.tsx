import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { theme } from '../lib/theme';

export interface WatchCardProps {
  title: string;
  price: string | number;
  onPress?: () => void;
}

const WatchCard: React.FC<WatchCardProps> = ({ title, price, onPress }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.card}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
      >
        {/* Image */}
        <View style={styles.imageContainer}>
          <View style={styles.imagePlaceholder} />
        </View>

        {/* Footer */}
        <View style={styles.cardFooter}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {title}
          </Text>
          <Text style={styles.cardPrice}>₹{price}</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default WatchCard;

const styles = StyleSheet.create({
  card: {
    width: 150,
    height: 230,
    marginRight: theme.spacing.md,
    backgroundColor: '#0E0E0E',
    borderRadius: theme.radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',

    // premium shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 8,
  },

  imageContainer: {
    flex: 1,
    backgroundColor: '#151515',
  },

  imagePlaceholder: {
    flex: 1,
    backgroundColor: '#1C1C1C',
  },

  cardFooter: {
    padding: theme.spacing.sm,
    backgroundColor: '#0E0E0E',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },

  cardTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.fonts.size.sm,
    marginBottom: 6,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  cardPrice: {
    color: theme.colors.primary,
    fontSize: theme.fonts.size.base,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});
