import { StyleSheet, Text, View } from 'react-native';
import type { AlertSeverity } from '@/types/alerts';
import { NDMA_COLORS } from '@/constants/theme';

interface BadgeProps {
  label: string;
  severity?: AlertSeverity;
  color?: string;
  small?: boolean;
}

export function Badge({ label, severity, color, small }: BadgeProps) {
  const bg = color ?? (severity ? NDMA_COLORS.severity[severity] : NDMA_COLORS.secondary);
  return (
    <View style={[styles.badge, { backgroundColor: bg }, small && styles.small]}>
      <Text style={[styles.label, small && styles.smallLabel]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  label: { color: NDMA_COLORS.white, fontSize: 12, fontWeight: '600' },
  small: { paddingHorizontal: 6, paddingVertical: 2 },
  smallLabel: { fontSize: 10 },
});
