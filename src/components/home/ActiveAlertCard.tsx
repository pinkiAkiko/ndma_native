import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { Alert } from '@/types/alerts';
import { NDMA_COLORS } from '@/constants/theme';

interface ActiveAlertCardProps {
  alert: Alert;
}

export function ActiveAlertCard({ alert }: ActiveAlertCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push('/(tabs)/alerts' as never)}
      activeOpacity={0.8}>
      <View style={styles.iconWrap}>
        <Ionicons name="warning" size={22} color={NDMA_COLORS.error} />
      </View>
      <View style={styles.body}>
        <Text style={styles.label}>ACTIVE ALERT</Text>
        <Text style={styles.text} numberOfLines={1}>{alert.title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={NDMA_COLORS.outline} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NDMA_COLORS.surfaceLowest,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    elevation: 4,
    shadowColor: NDMA_COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: NDMA_COLORS.outlineVariant,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: NDMA_COLORS.errorContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  body: { flex: 1 },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: NDMA_COLORS.error,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  text: { fontSize: 14, color: NDMA_COLORS.onSurface, fontWeight: '500' },
});
