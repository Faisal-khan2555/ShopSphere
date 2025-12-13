import { StyleSheet, Text, View, Pressable, Alert } from 'react-native';

export default function AccountScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AL</Text>
        </View>
        <Text style={styles.name}>Alex Lee</Text>
        <Text style={styles.email}>alex@example.com</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Orders</Text>
        <OrderItem label="#QF-4201" status="Delivered" amount="$129.99" />
        <OrderItem label="#QF-4186" status="Shipped" amount="$59.00" />
        <OrderItem label="#QF-4171" status="Processing" amount="$249.00" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Saved Addresses</Text>
        <Text style={styles.note}>1. 221B Baker Street, London</Text>
        <Text style={styles.note}>2. 72 Market Ave, New York</Text>
      </View>

      <Pressable 
        style={styles.signOutBtn} 
        onPress={() => Alert.alert("Logout", "Signed out successfully! (Simulator)")}
      >
        <Text style={styles.signOutText}>Sign Out</Text>
      </Pressable>
    </View>
  );
}

function OrderItem({ label, status, amount }: { label: string; status: string; amount: string }) {
  return (
    <View style={styles.orderRow}>
      <View>
        <Text style={styles.orderId}>{label}</Text>
        <Text style={styles.orderStatus}>{status}</Text>
      </View>
      <Text style={styles.orderAmount}>{amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 18,
    gap: 14,
  },
  profileCard: {
    alignItems: 'center',
    borderRadius: 22,
    backgroundColor: '#111827',
    paddingVertical: 24,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#fb923c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
  },
  name: {
    marginTop: 10,
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
  },
  email: {
    marginTop: 2,
    color: '#cbd5e1',
    fontSize: 13,
  },
  section: {
    borderRadius: 16,
    backgroundColor: '#fff',
    padding: 14,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f172a',
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  orderId: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  orderStatus: {
    marginTop: 2,
    fontSize: 12,
    color: '#64748b',
  },
  orderAmount: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0f766e',
  },
  note: {
    fontSize: 13,
    color: '#475569',
  },
  signOutBtn: {
    marginTop: 20,
    backgroundColor: '#fee2e2',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  signOutText: {
    color: '#dc2626',
    fontWeight: '800',
    fontSize: 15,
  }
});
