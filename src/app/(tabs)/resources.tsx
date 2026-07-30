import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { openBrowserAsync } from 'expo-web-browser';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorView } from '@/components/common/ErrorView';
import { EmptyView } from '@/components/common/EmptyView';
import { Badge } from '@/components/common/Badge';
import { NDMA_COLORS } from '@/constants/theme';
import { useResources } from '@/hooks/useResources';
import { useDrawer } from '@/context/DrawerContext';
import { useAppSettings } from '@/context/SettingsContext';
import type { Resource, ResourceCategory } from '@/types/resources';
import { formatDateShort } from '@/utils/date';

const CATEGORIES: Array<ResourceCategory | 'All'> = [
  'All', 'Guidelines', 'Reports', 'Policies', 'Publications', 'SOP',
];

const FILE_ICONS: Record<string, string> = {
  pdf: 'document-text-outline',
  video: 'videocam-outline',
  link: 'link-outline',
  image: 'image-outline',
  doc: 'document-outline',
};

function ResourceRow({ item }: { item: Resource }) {
  // Drupal pages render natively; only real file downloads leave the app.
  const open = () => {
    if (item.pagePath) {
      router.push({ pathname: '/page', params: { path: item.pagePath, title: item.title } });
    } else if (item.fileUrl) {
      openBrowserAsync(item.fileUrl);
    } else {
      router.push(`/resources/${item.id}` as never);
    }
  };

  return (
    <TouchableOpacity style={styles.row} onPress={open} activeOpacity={0.7}>
      <View style={styles.rowIcon}>
        <Ionicons
          name={(FILE_ICONS[item.type] ?? 'document-outline') as any}
          size={22}
          color={NDMA_COLORS.primary}
        />
      </View>
      <View style={styles.rowBody}>
        <Text style={styles.rowCategory}>{item.category}</Text>
        <Text style={styles.rowTitle} numberOfLines={2}>{item.title}</Text>
        <View style={styles.rowMeta}>
          <Text style={styles.rowDate}>{formatDateShort(item.createdAt)}</Text>
          {item.fileSize && <Text style={styles.rowSize}>{item.fileSize}</Text>}
        </View>
      </View>
      <View style={styles.downloadBtn}>
        <Ionicons
          name={item.fileUrl ? 'download-outline' : 'chevron-forward'}
          size={16}
          color={NDMA_COLORS.primary}
        />
      </View>
    </TouchableOpacity>
  );
}

export default function ResourcesTab() {
  const { t } = useAppSettings();
  const { openDrawer } = useDrawer();
  const [activeCategory, setActiveCategory] = useState<ResourceCategory | 'All'>('All');
  const { resources, isLoading, error, refresh } = useResources(
    activeCategory !== 'All' ? activeCategory : undefined,
  );

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error) return <ErrorView message={error} onRetry={refresh} />;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.hamBtn} onPress={openDrawer}>
          <Ionicons name="menu" size={22} color={NDMA_COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.title}>{t.resources.title}</Text>
      </View>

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: NDMA_COLORS.primary,
    gap: 12,
  },
  hamBtn: {
    width: 36, height: 36, borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center', alignItems: 'center',
  },
  title: { fontSize: 20, fontWeight: '700', color: NDMA_COLORS.white },
  filterBar: {
    backgroundColor: NDMA_COLORS.surfaceLowest,
    borderBottomWidth: 1,
    borderBottomColor: NDMA_COLORS.outlineVariant,
    maxHeight: 52,
  },
  filterContent: { paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1,
    borderColor: NDMA_COLORS.outlineVariant,
    backgroundColor: NDMA_COLORS.surfaceLowest,
  },
  chipActive: { backgroundColor: NDMA_COLORS.primary, borderColor: NDMA_COLORS.primary },
  chipText: { fontSize: 13, color: NDMA_COLORS.onSurfaceVariant, fontWeight: '500' },
  chipTextActive: { color: NDMA_COLORS.white, fontWeight: '700' },
  list: { paddingBottom: 120 },
  sep: { height: 1, backgroundColor: NDMA_COLORS.outlineVariant, marginHorizontal: 16 },
  row: {
    flexDirection: 'row',
    backgroundColor: NDMA_COLORS.surfaceLowest,
    padding: 14, gap: 12, alignItems: 'center',
  },
  rowIcon: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: NDMA_COLORS.primaryFixed,
    justifyContent: 'center', alignItems: 'center',
  },
  rowBody: { flex: 1, gap: 3 },
  rowCategory: { fontSize: 10, color: NDMA_COLORS.secondary, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4 },
  rowTitle: { fontSize: 14, fontWeight: '600', color: NDMA_COLORS.onSurface, lineHeight: 19 },
  rowMeta: { flexDirection: 'row', gap: 10 },
  rowDate: { fontSize: 11, color: NDMA_COLORS.onSurfaceVariant },
  rowSize: { fontSize: 11, color: NDMA_COLORS.onSurfaceVariant },
  downloadBtn: {
    width: 36, height: 36, borderRadius: 8,
    backgroundColor: NDMA_COLORS.primaryFixed,
    justifyContent: 'center', alignItems: 'center',
  },
});
