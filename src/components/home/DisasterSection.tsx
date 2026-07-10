import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { DisasterType } from '@/types/resources';
import { NDMA_COLORS } from '@/constants/theme';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const SLUG_ICON: Record<string, IoniconName> = {
  natural:  'thunderstorm-outline',
  manmade:  'construct-outline',
  sdmas:    'business-outline',
  global:   'globe-outline',
};

function DisasterCard({ item }: { item: DisasterType }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/disasters?type=${item.slug}` as never)}
      activeOpacity={0.85}>
      <View style={[styles.strip, { backgroundColor: item.accentColor }]} />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <View style={[styles.iconBox, { backgroundColor: item.accentColor + '18' }]}>
            <Ionicons name={SLUG_ICON[item.slug] ?? 'warning-outline'} size={18} color={item.accentColor} />
          </View>
          <Text style={[styles.title, { color: item.accentColor }]} numberOfLines={2}>
            {item.title}
          </Text>
        </View>
        {item.items.slice(0, 5).map((point, i) => (
          <View key={i} style={styles.bullet}>
            <View style={[styles.bulletDot, { backgroundColor: item.accentColor }]} />
            <Text style={styles.bulletText} numberOfLines={1}>{point}</Text>
          </View>
        ))}
        {item.items.length > 5 && (
          <Text style={[styles.more, { color: item.accentColor }]}>
            +{item.items.length - 5} more
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

interface DisasterSectionProps {
  items: DisasterType[];
}

export function DisasterSection({ items }: DisasterSectionProps) {
  return (
    <View style={styles.grid}>
      {items.map(item => (
        <View key={item.id} style={styles.col}>
          <DisasterCard item={item} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  col: { width: '47.5%' },
  card: {
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
  },
  strip: { height: 4 },
  body: { padding: 12 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  title: { flex: 1, fontSize: 12, fontWeight: '700', lineHeight: 16 },
  bullet: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 5 },
  bulletDot: { width: 5, height: 5, borderRadius: 3, flexShrink: 0 },
  bulletText: { flex: 1, fontSize: 11, color: NDMA_COLORS.text.secondary, lineHeight: 15 },
  more: { fontSize: 11, fontWeight: '600', marginTop: 2 },
});
