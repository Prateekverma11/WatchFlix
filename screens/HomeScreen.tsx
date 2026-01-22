import React, { JSX } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  FlatList,
  StatusBar,
  ListRenderItem,
} from 'react-native';
import Header from '../components/Header';
import WatchCard from '../components/WatchCard';
import { theme } from '../lib/theme';

type Watch = {
  id: string;
  title: string;
  price: string;
};

const sample: Record<'Titan' | 'Breitling' | 'Casio', Watch[]> = {
  Titan: [
    { id: 't1', title: 'Edge Chronograph', price: '12,999' },
    { id: 't2', title: 'Heritage Black', price: '8,999' },
    { id: 't3', title: 'Sports Pro Diver', price: '15,499' },
  ],
  Breitling: [
    { id: 'b1', title: 'Navitimer Elite', price: '89,999' },
    { id: 'b2', title: 'Superocean Heritage', price: '74,500' },
    { id: 'b3', title: 'Chronomat Steel', price: '95,000' },
  ],
  Casio: [
    { id: 'c1', title: 'G-Shock Titanium', price: '18,999' },
    { id: 'c2', title: 'Edifice Stopwatch', price: '22,499' },
    { id: 'c3', title: 'Vintage Digital', price: '3,499' },
  ],
};

const renderWatchItem: ListRenderItem<Watch> = ({ item }) => (
  <WatchCard title={item.title} price={item.price} />
);

export default function HomeScreen(): JSX.Element {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.background}
      />
      <Header />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>WATCHFLIX</Text>
          <Text style={styles.heroSubtitle}>
            Curated luxury watches • Premium brands
          </Text>
          <Text style={styles.heroBody}>
            Explore hand-picked collections from Titan, Breitling, and Casio.
            Find your perfect timepiece.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Titan</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={sample.Titan}
            keyExtractor={(item) => item.id}
            renderItem={renderWatchItem}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Breitling</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={sample.Breitling}
            keyExtractor={(item) => item.id}
            renderItem={renderWatchItem}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Casio</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={sample.Casio}
            keyExtractor={(item) => item.id}
            renderItem={renderWatchItem}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2024 WatchFlix • Premium Watch Curation
          </Text>
          <Text style={styles.footerSub}>9 watches in collection</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { padding: theme.spacing.lg, paddingBottom: 80 },
  hero: {
    marginTop: theme.spacing.sm,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  heroTitle: {
    color: theme.colors.primary,
    fontSize: theme.fonts.size.xl,
    fontWeight: '700',
    marginBottom: 8,
  },
  heroSubtitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.fonts.size.base,
    marginBottom: 6,
  },
  heroBody: {
    color: theme.colors.textSecondary,
    fontSize: theme.fonts.size.sm,
  },
  section: { marginBottom: theme.spacing.lg },
  sectionTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.fonts.size.lg,
    marginBottom: theme.spacing.sm,
    fontWeight: '700',
  },
  footer: {
    alignItems: 'center',
    marginTop: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  footerText: {
    color: theme.colors.textTertiary,
    fontSize: theme.fonts.size.sm,
  },
  footerSub: {
    color: theme.colors.textTertiary,
    fontSize: theme.fonts.size.xs,
    marginTop: theme.spacing.xs,
  },
});
