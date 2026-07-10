import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { NDMA_COLORS } from '@/constants/theme';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const ACTIVITIES: { id: string; icon: IoniconName; label: string; bg: string; color: string; route: string }[] = [
  { id: 'risk',       icon: 'shield-half-outline',  label: 'Risk\nReduction',  bg: NDMA_COLORS.primaryFixed,  color: NDMA_COLORS.primary,   route: '/disasters' },
  { id: 'capacity',   icon: 'school-outline',        label: 'Capacity\nBuilding', bg: '#ffdbcb',               color: NDMA_COLORS.secondary, route: '/activities' },
  { id: 'awareness',  icon: 'megaphone-outline',     label: 'Awareness\nProgram', bg: '#8df8b7',               color: '#00522f',             route: '/dos-donts' },
  { id: 'research',   icon: 'analytics-outline',     label: 'Research\n& Data',   bg: NDMA_COLORS.primaryFixedDim + '80', color: NDMA_COLORS.primary, route: '/resources' },
];

export function CoreActivitiesGrid() {
  return (
    <View>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Core Activities</Text>
          <Text style={styles.subtitle}>Our pillars of disaster management</Text>
        </View>
      </View>
      <View style={styles.grid}>
        {ACTIVITIES.map(a => (
          <TouchableOpacity
            key={a.id}
            style={styles.item}
            onPress={() => router.push(a.route as never)}
            activeOpacity={0.75}>
            <View style={[styles.iconBox, { backgroundColor: a.bg, borderColor: a.color + '20' }]}>
              <Ionicons name={a.icon} size={26} color={a.color} />
            </View>
            <Text style={styles.label}>{a.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 14 },
  title: { fontSize: 18, fontWeight: '700', color: NDMA_COLORS.primary },
  subtitle: { fontSize: 13, color: NDMA_COLORS.onSurfaceVariant, marginTop: 2 },
  grid: { flexDirection: 'row', justifyContent: 'space-between' },
  item: { flex: 1, alignItems: 'center', gap: 6 },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
  },
  label: { fontSize: 10, fontWeight: '600', color: NDMA_COLORS.onSurfaceVariant, textAlign: 'center', lineHeight: 14 },
});
