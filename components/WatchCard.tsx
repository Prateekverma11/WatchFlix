import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../lib/theme';

export interface WatchCardProps {
  title: string;
  price: string | number;
  onPress?: () => void;
}

const WatchCard: React.FC<WatchCardProps> = ({ title, price, onPress }) => {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.card} onPress={onPress}>
      <View style={styles.imagePlaceholder} />
      <View style={styles.cardFooter}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.cardPrice}>₹{price}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default WatchCard;

const styles = StyleSheet.create({
  card: {
    width: 140,
    height: 220,
    marginRight: theme.spacing.md,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  imagePlaceholder: {
    flex: 1,
    backgroundColor: '#0e0e0e',
  },
  cardFooter: {
    padding: theme.spacing.sm,
    backgroundColor: 'transparent',
  },
  cardTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.fonts.size.sm,
    marginBottom: 6,
    fontWeight: '700' as any,
  },
  cardPrice: {
    color: theme.colors.primary,
    fontSize: theme.fonts.size.sm,
    fontWeight: '700' as any,
  },
});