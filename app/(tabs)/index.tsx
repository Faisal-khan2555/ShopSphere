import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { formatCurrency, products } from '@/constants/shop-data';

const featured = products.filter((product) => product.isFeatured);
const newest = products.filter((product) => product.isNew);

export default function ShopHomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <Text style={styles.heroEyebrow}>Spring Collection</Text>
        <Text style={styles.heroTitle}>Street-ready essentials for your everyday rotation</Text>
        <Text style={styles.heroSubtext}>Sample storefront UI using local data only.</Text>
      </View>

      <SectionTitle title="Featured picks" subtitle="Popular this week" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rowGap}>
        {featured.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => router.push(`/product/${item.id}` as never)}
            style={styles.featuredCard}>
            <View>
              <Image source={item.image} style={styles.featuredImage} contentFit="cover" />
              <View style={styles.featuredMeta}>
                <Text style={styles.productName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.productBrand}>{item.brand}</Text>
                <Text style={styles.productPrice}>{formatCurrency(item.price)}</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <SectionTitle title="New arrivals" subtitle="Fresh drops" />
      <View style={styles.grid}>
        {newest.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => router.push(`/product/${item.id}` as never)}
            style={styles.tile}>
            <View>
              <Image source={item.image} style={styles.tileImage} contentFit="cover" />
              <View style={styles.tileBody}>
                <Text style={styles.tileName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.tilePrice}>{formatCurrency(item.price)}</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f4f6f8',
  },
  content: {
    padding: 18,
    paddingBottom: 32,
    gap: 16,
  },
  heroCard: {
    borderRadius: 24,
    backgroundColor: '#111827',
    padding: 20,
    gap: 8,
  },
  heroEyebrow: {
    color: '#fdba74',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  heroTitle: {
    color: '#f9fafb',
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 30,
  },
  heroSubtext: {
    color: '#cbd5e1',
    fontSize: 14,
  },
  sectionHeader: {
    gap: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#64748b',
  },
  rowGap: {
    gap: 12,
    paddingRight: 12,
  },
  featuredCard: {
    width: 236,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  featuredImage: {
    width: '100%',
    height: 148,
  },
  featuredMeta: {
    padding: 12,
    gap: 3,
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  productBrand: {
    fontSize: 12,
    color: '#64748b',
  },
  productPrice: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: '800',
    color: '#ed4f2e',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  tile: {
    width: '48%',
    borderRadius: 18,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  tileImage: {
    width: '100%',
    height: 122,
  },
  tileBody: {
    padding: 10,
    gap: 2,
  },
  tileName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  tilePrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f766e',
  },
});
