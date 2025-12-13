import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View, Alert } from 'react-native';

import { formatCurrency, products } from '@/constants/shop-data';
import { useCart } from '@/context/CartContext';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === id);

  if (!product) {

    return (
      <View style={styles.centered}>
        <Text style={styles.notFoundTitle}>Product not found</Text>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: product.name, headerBackTitle: 'Shop' }} />
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Image source={product.image} style={styles.heroImage} contentFit="cover" />

        <View style={styles.headerRow}>
          <View style={styles.headerTextWrap}>
            <Text style={styles.brand}>{product.brand}</Text>
            <Text style={styles.title}>{product.name}</Text>
          </View>
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>
        </View>

        <Text style={styles.rating}>
          {product.rating.toFixed(1)} stars • {product.reviews} reviews
        </Text>

        <Text style={styles.description}>{product.description}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available colors</Text>
          <View style={styles.tagRow}>
            {product.colors.map((color) => (
              <View key={color} style={styles.tag}>
                <Text style={styles.tagText}>{color}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Highlights</Text>
          <View style={styles.tagRow}>
            {product.tags.map((tag) => (
              <View key={tag} style={styles.tagMuted}>
                <Text style={styles.tagMutedText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <Pressable 
          style={styles.ctaBtn} 
          onPress={() => {
            addToCart(product);
            Alert.alert("Success", "Added to your cart!");
          }}
        >
          <Text style={styles.ctaText}>Add to Cart</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    gap: 10,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  backBtn: {
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#0f172a',
  },
  backBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
  heroImage: {
    width: '100%',
    height: 290,
    borderRadius: 20,
    backgroundColor: '#e2e8f0',
  },
  headerRow: {
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  headerTextWrap: {
    flex: 1,
    marginRight: 8,
  },
  brand: {
    fontSize: 13,
    color: '#64748b',
  },
  title: {
    marginTop: 2,
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '800',
    color: '#0f172a',
  },
  price: {
    fontSize: 22,
    fontWeight: '900',
    color: '#ea580c',
  },
  rating: {
    fontSize: 13,
    color: '#475569',
  },
  description: {
    marginTop: 6,
    fontSize: 15,
    lineHeight: 22,
    color: '#334155',
  },
  section: {
    marginTop: 8,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    borderRadius: 999,
    backgroundColor: '#fff7ed',
    borderWidth: 1,
    borderColor: '#fdba74',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  tagText: {
    color: '#9a3412',
    fontSize: 12,
    fontWeight: '700',
  },
  tagMuted: {
    borderRadius: 999,
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  tagMutedText: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '700',
  },
  ctaBtn: {
    marginTop: 10,
    borderRadius: 999,
    backgroundColor: '#111827',
    paddingVertical: 14,
    alignItems: 'center',
  },
  ctaText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },
});
