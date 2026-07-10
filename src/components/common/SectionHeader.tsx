import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NDMA_COLORS } from '@/constants/theme';

interface SectionHeaderProps {
  title: string;
  onViewAll?: () => void;
  viewAllLabel?: string;
  light?: boolean;  // white text for dark-background sections
}

export function SectionHeader({ title, onViewAll, viewAllLabel = 'See All', light }: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <Text style={[styles.title, light && styles.titleLight]}>{title}</Text>
      {onViewAll && (
        <TouchableOpacity onPress={onViewAll} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={[styles.viewAll, light && styles.viewAllLight]}>{viewAllLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: NDMA_COLORS.text.primary,
  },
  titleLight: { color: NDMA_COLORS.white },
  viewAll: {
    fontSize: 13,
    color: NDMA_COLORS.secondary,
    fontWeight: '600',
  },
  viewAllLight: { color: 'rgba(255,255,255,0.85)' },
});
