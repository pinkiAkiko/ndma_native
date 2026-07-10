import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { openBrowserAsync } from 'expo-web-browser';
import type { Alert } from '@/types/alerts';
import { NDMA_COLORS } from '@/constants/theme';
import { Badge } from '@/components/common/Badge';
import { formatRelativeDate } from '@/utils/date';

interface AlertCardProps {
  alert: Alert;
}

export function AlertCard({ alert }: AlertCardProps) {
  const borderColor = NDMA_COLORS.severity[alert.severity] ?? NDMA_COLORS.secondary;

  return (
    <View style={[styles.card, { borderLeftColor: borderColor }]}>
      <View style={styles.header}>
        <View style={styles.badges}>
          <Badge label={alert.severity} severity={alert.severity} small />
          <Badge label={alert.category} color={NDMA_COLORS.text.muted} small />
        </View>
        <Text style={styles.date}>{formatRelativeDate(alert.pubDate)}</Text>
      </View>
      <Text style={styles.title}>{alert.title}</Text>
      <Text style={styles.desc} numberOfLines={3}>{alert.description}</Text>
      {alert.state && (
        <View style={styles.footer}>
          <Text style={styles.location}>📍 {alert.state}{alert.district ? `, ${alert.district}` : ''}</Text>
          <TouchableOpacity style={styles.viewDetailsBtn} onPress={() => openBrowserAsync(alert.link)}>
            <Text style={styles.viewDetails}>View Details</Text>
            <Ionicons name="open-outline" size={13} color={NDMA_COLORS.secondary} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 10,
    borderLeftWidth: 5,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  badges: { flexDirection: 'row', gap: 6, flex: 1, flexWrap: 'wrap' },
  date: { fontSize: 11, color: NDMA_COLORS.text.muted, marginLeft: 8 },
  title: { fontSize: 15, fontWeight: '700', color: NDMA_COLORS.text.primary, lineHeight: 21, marginBottom: 6 },
  desc: { fontSize: 13, color: NDMA_COLORS.text.secondary, lineHeight: 19, marginBottom: 10 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  location: { fontSize: 12, color: NDMA_COLORS.text.secondary },
  viewDetailsBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  viewDetails: { fontSize: 12, color: NDMA_COLORS.secondary, fontWeight: '600' },
});
