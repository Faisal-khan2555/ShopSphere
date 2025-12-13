import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { categories, formatCurrency, products } from '@/constants/shop-data';

export default function DiscoverScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Discover</Text>
      <Text style={styles.subtitle}>Explore curated products by category</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <Pressable
              key={category}
              onPress={() => setActiveCategory(category)}
              style={[styles.categoryChip, isActive && styles.categoryChipActive]}>
              <Text style={[styles.categoryChipText, isActive && styles.categoryChipTextActive]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.list}>
        {filteredProducts.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => router.push(`/product/${item.id}` as never)}
            style={styles.itemCard}>
            <View>
              <Image source={item.image} style={styles.itemImage} contentFit="cover" />
              <View style={styles.itemBody}>
                <View style={styles.itemRow}>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.itemPrice}>{formatCurrency(item.price)}</Text>
                </View>
                <Text style={styles.itemBrand}>{item.brand}</Text>
                <Text style={styles.itemMeta}>
                  {item.rating.toFixed(1)} star • {item.reviews} reviews
                </Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 18,
    paddingBottom: 36,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 14,
    fontSize: 14,
    color: '#64748b',
  },
  categoryRow: {
    gap: 10,
    paddingBottom: 6,
    paddingRight: 10,
  },
  categoryChip: {
    borderRadius: 99,
    borderWidth: 1,
    borderColor: '#d1d5db',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  categoryChipActive: {
    borderColor: '#0f172a',
    backgroundColor: '#0f172a',
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  categoryChipTextActive: {
    color: '#fff',
  },
  list: {
    marginTop: 14,
    gap: 10,
  },
  itemCard: {
    flexDirection: 'row',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  itemImage: {
    width: 106,
    height: 106,
  },
  itemBody: {
    flex: 1,
    padding: 10,
    gap: 3,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    flex: 1,
    marginRight: 8,
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#ea580c',
  },
  itemBrand: {
    fontSize: 13,
    color: '#64748b',
  },
  itemMeta: {
    marginTop: 8,
    fontSize: 12,
    color: '#334155',
  },
});
