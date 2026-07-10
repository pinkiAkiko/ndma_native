import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NewsCard } from '@/components/news/NewsCard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorView } from '@/components/common/ErrorView';
import { EmptyView } from '@/components/common/EmptyView';
import { NDMA_COLORS } from '@/constants/theme';
import { useNewsList } from '@/hooks/useNews';
import { useAppSettings } from '@/context/SettingsContext';
import { useDrawer } from '@/context/DrawerContext';
import type { NewsCategory } from '@/types/news';

const CATEGORIES: NewsCategory[] = ['All', 'Preparedness', 'Response', 'Technology', 'Training', 'Policy'];

export default function NewsScreen() {
  const { t } = useAppSettings();
  const { openDrawer } = useDrawer();
  const { articles, isLoading, error, refresh } = useNewsList();
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('All');

  const filtered = activeCategory === 'All'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  if (isLoading) return <LoadingSpinner fullScreen message={t.common.loading} />;
  if (error) return <ErrorView message={error} onRetry={refresh} />;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.hamBtn} onPress={openDrawer}>
          <Text style={styles.hamIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t.news.title}</Text>
      </View>

      {/* Category filter chips */}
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
              {t.news.categories[cat]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={a => a.id}
        renderItem={({ item }) => <NewsCard article={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyView message={t.news.noNews} icon="📰" />}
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
    paddingTop: 14,
    paddingBottom: 12,
    backgroundColor: NDMA_COLORS.primary,
    gap: 12,
  },
  hamBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  hamIcon: { color: NDMA_COLORS.white, fontSize: 18 },
  title: { fontSize: 20, fontWeight: '700', color: NDMA_COLORS.white },
  filterBar: { backgroundColor: NDMA_COLORS.white, borderBottomWidth: 1, borderBottomColor: NDMA_COLORS.border },
  filterContent: { paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: NDMA_COLORS.border,
    backgroundColor: NDMA_COLORS.white,
  },
  chipActive: { backgroundColor: NDMA_COLORS.primary, borderColor: NDMA_COLORS.primary },
  chipText: { fontSize: 13, color: NDMA_COLORS.text.secondary, fontWeight: '500' },
  chipTextActive: { color: NDMA_COLORS.white, fontWeight: '700' },
  list: { padding: 16, paddingBottom: 120 },
});
