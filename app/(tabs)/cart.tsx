import { Image } from 'expo-image';
import { StyleSheet, Text, View, Pressable, ScrollView, Alert } from 'react-native';

import { formatCurrency } from '@/constants/shop-data';
import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const { items, cartTotal, updateQuantity, removeFromCart } = useCart();
  const shipping = cartTotal > 0 ? 8 : 0;
  const total = cartTotal + shipping;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Cart</Text>
      <Text style={styles.subtitle}>{items.length === 0 ? 'Your cart is empty' : 'Order summary'}</Text>

      <View style={styles.list}>
        {items.map((item) => (
          <View key={item.product.id} style={styles.row}>
            <Image source={item.product.image} style={styles.image} contentFit="cover" />     
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={1}>{item.product.name}</Text>
              
              <View style={styles.qtyControls}>
                <Pressable onPress={() => updateQuantity(item.product.id, -1)} style={styles.qtyBtn}>
                  <Text style={styles.qtyBtnText}>-</Text>
                </Pressable>
                <Text style={styles.meta}>{item.quantity}</Text>
                <Pressable onPress={() => updateQuantity(item.product.id, 1)} style={styles.qtyBtn}>
                  <Text style={styles.qtyBtnText}>+</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.actions}>
              <Text style={styles.price}>{formatCurrency(item.product.price * item.quantity)}</Text>
              <Pressable onPress={() => removeFromCart(item.product.id)} style={styles.removeBtn}>
                <Text style={styles.removeText}>Remove</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.summary}>
        <SummaryLine label="Subtotal" value={formatCurrency(cartTotal)} />
        <SummaryLine label="Shipping" value={formatCurrency(shipping)} />
        <View style={styles.divider} />
        <SummaryLine label="Total" value={formatCurrency(total)} isStrong />
      </View>

      <Pressable 
        style={[styles.cta, cartTotal === 0 && { opacity: 0.5 }]} 
        onPress={() => cartTotal > 0 && Alert.alert("Checkout", "Ready to proceed to checkout!")}
      >
        <Text style={styles.ctaText}>Proceed to Checkout</Text>
      </Pressable>
    </ScrollView>
  );
}

function SummaryLine({
  label,
  value,
  isStrong,
}: {
  label: string;
  value: string;
  isStrong?: boolean;
}) {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, isStrong && styles.strong]}>{label}</Text>
      <Text style={[styles.summaryValue, isStrong && styles.strong]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 18,
    paddingBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 40,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#64748b',
    marginBottom: 16,
  },
  list: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 12,
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 12,
  },
  qtyBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#475569',
  },
  meta: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
  },
  actions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 70,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: '#dc2626',
  },
  removeBtn: {
    padding: 4,
  },
  removeText: {
    fontSize: 12,
    color: '#ef4444',
    fontWeight: '600',
  },
  summary: {
    marginTop: 18,
    borderRadius: 16,
    backgroundColor: '#fff',
    padding: 14,
    gap: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#475569',
  },
  summaryValue: {
    fontSize: 14,
    color: '#475569',
  },
  strong: {
    color: '#0f172a',
    fontWeight: '800',
  },
  divider: {
    marginTop: 4,
    marginBottom: 2,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  cta: {
    marginTop: 16,
    borderRadius: 999,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    paddingVertical: 14,
  },
  ctaText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});