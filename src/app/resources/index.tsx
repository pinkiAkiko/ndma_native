import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { openBrowserAsync } from 'expo-web-browser';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorView } from '@/components/common/ErrorView';
import { EmptyView } from '@/components/common/EmptyView';
import { Badge } from '@/components/common/Badge';
import { NDMA_COLORS } from '@/constants/theme';
import { useResources } from '@/hooks/useResources';
import { useAppSettings } from '@/context/SettingsContext';
import type { Resource, ResourceCategory } from '@/types/resources';
import { formatDateShort } from '@/utils/date';

const CATEGORIES: Array<ResourceCategory | 'All'> = ['All', 'Guidelines', 'Reports', 'Policies', 'Publications', 'SOP'];

const FILE_ICONS: Record<string, string> = { pdf: '📄', video: '🎬', link: '🔗', image: '🖼️', doc: '📝' };

function ResourceRow({ item }: { item: Resource }) {
  const { t } = useAppSettings();
  return (
    <View style={styles.row}>
      <View style={styles.rowIcon}>
        <Text style={styles.rowIconText}>{FILE_ICONS[item.type] ?? '📁'}</Text>
      </View>
      <View style={styles.rowBody}>
        <Badge label={item.category} small />
        <Text style={styles.rowTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.rowDesc} numberOfLines={2}>{item.description}</Text>
        <View style={styles.rowMeta}>
          <Text style={styles.rowDate}>{formatDateShort(item.createdAt)}</Text>
          {item.fileSize && <Text style={styles.rowSize}>{item.fileSize}</Text>}
        </View>
      </View>
      {item.fileUrl && (
        <TouchableOpacity
          style={styles.downloadBtn}
          onPress={() => item.fileUrl && openBrowserAsync(item.fileUrl)}>
          <Text style={styles.downloadText}>{t.resources.download}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function ResourcesScreen() {
  const { t } = useAppSettings();
  const [activeCategory, setActiveCategory] = useState<ResourceCategory | 'All'>('All');
  const { resources, isLoading, error, refresh } = useResources(
    activeCategory !== 'All' ? activeCategory : undefined,
  );

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error) return <ErrorView message={error} onRetry={refresh} />;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Category tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
        contentContainerStyle={styles.filterContent}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, activeCategory === cat && styles.chipActive]}
            onPress={() => setActiveCategory(cat)}>
            <Text style={[styles.chipText, activeCategory === cat && styles.chipTextActive]}>
              {t.resources.categories[cat as ResourceCategory] ?? cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={resources}
        keyExtractor={r => r.id}
        renderItem={({ item }) => <ResourceRow item={item} />}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyView message={t.resources.noResources} icon="📁" />}
        onRefresh={refresh}
        refreshing={isLoading}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: NDMA_COLORS.background },
  filterBar: { backgroundColor: NDMA_COLORS.white, borderBottomWidth: 1, borderBottomColor: NDMA_COLORS.border },
  filterContent: { paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: NDMA_COLORS.border, backgroundColor: NDMA_COLORS.white },
  chipActive: { backgroundColor: NDMA_COLORS.primary, borderColor: NDMA_COLORS.primary },
  chipText: { fontSize: 13, color: NDMA_COLORS.text.secondary, fontWeight: '500' },
  chipTextActive: { color: NDMA_COLORS.white, fontWeight: '700' },
  list: { padding: 16, paddingBottom: 40 },
  sep: { height: 1, backgroundColor: NDMA_COLORS.border },
  row: { flexDirection: 'row', backgroundColor: NDMA_COLORS.white, padding: 14, gap: 12, alignItems: 'flex-start' },
  rowIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: NDMA_COLORS.backgroundLight, justifyContent: 'center', alignItems: 'center' },
  rowIconText: { fontSize: 22 },
  rowBody: { flex: 1, gap: 4 },
  rowTitle: { fontSize: 14, fontWeight: '600', color: NDMA_COLORS.text.primary, lineHeight: 20 },
  rowDesc: { fontSize: 13, color: NDMA_COLORS.text.secondary, lineHeight: 18 },
  rowMeta: { flexDirection: 'row', gap: 10 },
  rowDate: { fontSize: 11, color: NDMA_COLORS.text.muted },
  rowSize: { fontSize: 11, color: NDMA_COLORS.text.muted },
  downloadBtn: { backgroundColor: NDMA_COLORS.primary, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 6, justifyContent: 'center' },
  downloadText: { color: NDMA_COLORS.white, fontSize: 12, fontWeight: '600' },
});
