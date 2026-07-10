import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { NDMA_COLORS } from '@/constants/theme';

interface StatCardProps {
  value: string;
  label: string;
  bg: string;
  textColor: string;
  onPress?: () => void;
}

function StatCard({ value, label, bg, textColor, onPress }: StatCardProps) {
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: bg }]} onPress={onPress} activeOpacity={0.85}>
      <Text style={[styles.value, { color: textColor }]}>{value}</Text>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
}

interface QuickStatsProps {
  alertCount: number;
}

export function QuickStats({ alertCount }: QuickStatsProps) {
  return (
    <View style={styles.row}>
      <StatCard
        value={String(alertCount)}
        label="Active Alerts"
        bg="#FFF3E0"
        textColor="#E65100"
        onPress={() => router.push('/(tabs)/alerts' as never)}
      />
      <StatCard
        value="36"
        label="States & UTs Covered"
        bg="#E8F5E9"
        textColor="#2E7D32"
      />
      <StatCard
        value="1L+"
        label="Aapda Mitra Volunteers"
        bg="#E3F2FD"
        textColor="#1565C0"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  card: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
    alignItems: 'flex-start',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  value: { fontSize: 22, fontWeight: '800', lineHeight: 26 },
  label: { fontSize: 11, fontWeight: '500', marginTop: 4, lineHeight: 15 },
});
