import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import type { Resource } from '@/types/resources';
import { NDMA_COLORS } from '@/constants/theme';

const FILE_ICONS: Record<string, string> = {
  pdf: '📄',
  video: '🎬',
  link: '🔗',
  image: '🖼️',
  doc: '📝',
};

function ResourceCard({ item }: { item: Resource }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/resources/${item.id}`)}>
      <View style={styles.iconBox}>
        <Text style={styles.icon}>{FILE_ICONS[item.type] ?? '📁'}</Text>
      </View>
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.title} numberOfLines={3}>{item.title}</Text>
      {item.fileSize && <Text style={styles.size}>{item.fileSize}</Text>}
    </TouchableOpacity>
  );
}

interface ResourcesSectionProps {
  resources: Resource[];
}

export function ResourcesSection({ resources }: ResourcesSectionProps) {
  return (
    <FlatList
      data={resources}
      keyExtractor={r => r.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <ResourceCard item={item} />}
      contentContainerStyle={{ gap: 12, paddingHorizontal: 16 }}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    width: 160,
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 10,
    padding: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: NDMA_COLORS.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: { fontSize: 22 },
  category: { fontSize: 10, color: NDMA_COLORS.secondary, fontWeight: '600', marginBottom: 4 },
  title: { fontSize: 13, color: NDMA_COLORS.text.primary, lineHeight: 18, fontWeight: '500' },
  size: { fontSize: 11, color: NDMA_COLORS.text.muted, marginTop: 6 },
});
