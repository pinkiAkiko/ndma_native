import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NewsCard } from '@/components/news/NewsCard';
import { EmptyView } from '@/components/common/EmptyView';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { NDMA_COLORS } from '@/constants/theme';
import { useNewsList } from '@/hooks/useNews';
import { useAppSettings } from '@/context/SettingsContext';

export default function SearchScreen() {
  const { t } = useAppSettings();
  const [query, setQuery] = useState('');
  const { articles, isLoading } = useNewsList();

  const results = query.trim().length > 1
    ? articles.filter(a =>
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.summary.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Search input */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder={t.common.searchPlaceholder}
          placeholderTextColor={NDMA_COLORS.text.muted}
          autoFocus
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {isLoading ? (
        <LoadingSpinner />
      ) : query.trim().length < 2 ? (
        <EmptyView message="Type at least 2 characters to search." icon="🔍" />
      ) : results.length === 0 ? (
        <EmptyView message={`No results for "${query}"`} icon="🔍" />
      ) : (
        <FlatList
          data={results}
          keyExtractor={a => a.id}
          renderItem={({ item }) => <NewsCard article={item} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <Text style={styles.resultCount}>{results.length} result{results.length !== 1 ? 's' : ''}</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: NDMA_COLORS.background },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NDMA_COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: NDMA_COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 10,
  },
  searchIcon: { fontSize: 18 },
  input: {
    flex: 1,
    fontSize: 16,
    color: NDMA_COLORS.text.primary,
    paddingVertical: 4,
  },
  clearBtn: { fontSize: 16, color: NDMA_COLORS.text.muted, paddingHorizontal: 4 },
  list: { padding: 16, paddingBottom: 40 },
  resultCount: {
    fontSize: 13,
    color: NDMA_COLORS.text.muted,
    marginBottom: 12,
    fontWeight: '500',
  },
});
