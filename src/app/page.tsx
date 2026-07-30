import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';
import { HtmlContent } from '@/components/common/HtmlContent';
import { ErrorView } from '@/components/common/ErrorView';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { NDMA_COLORS, Spacing } from '@/constants/theme';
import { fetchPageByPath, normalizePath, type PageContent } from '@/services/api/pagesService';

type LoadState =
  | { status: 'loading' }
  | { status: 'ready'; page: PageContent }
  | { status: 'notfound' }
  | { status: 'error'; message: string };

// Generic Drupal page viewer. Any nav link pointing at an ndma.gov.in page
// path lands here and is rendered natively instead of opening the website.
export default function DynamicPageScreen() {
  const { path, title } = useLocalSearchParams<{ path?: string; title?: string }>();

  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const content = await fetchPageByPath(path ?? '');
        if (cancelled) return;
        setState(content ? { status: 'ready', page: content } : { status: 'notfound' });
      } catch {
        if (!cancelled) {
          setState({
            status: 'error',
            message: 'This page could not be loaded. Check your connection and try again.',
          });
        }
      } finally {
        if (!cancelled) setIsRefreshing(false);
      }
    })();

    return () => { cancelled = true; };
  }, [path, reloadKey]);

  const reload = () => setReloadKey(key => key + 1);
  const page = state.status === 'ready' ? state.page : null;
  const headerTitle = page?.title || title || 'NDMA';

  return (
    <>
      <Stack.Screen options={{ title: headerTitle }} />

      {state.status === 'loading' ? (
        <LoadingSpinner fullScreen />
      ) : state.status === 'notfound' ? (
        // Content that isn't a renderable node (listing views, microsites)
        // still has to be reachable — offer the website as a fallback.
        <ErrorView
          message={`"${title || normalizePath(path ?? '')}" isn't available in the app yet.`}
          onRetry={() => openBrowserAsync(`https://ndma.gov.in${normalizePath(path ?? '')}`)}
        />
      ) : state.status === 'error' ? (
        <ErrorView message={state.message} onRetry={reload} />
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => {
                setIsRefreshing(true);
                reload();
              }}
              tintColor={NDMA_COLORS.primary}
            />
          }>
          <Text style={styles.title}>{page?.title}</Text>
          <View style={styles.divider} />
          {page?.body?.trim() ? (
            <HtmlContent html={page.body} />
          ) : (
            <Text style={styles.empty}>This page has no content yet.</Text>
          )}
        </ScrollView>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: NDMA_COLORS.background },
  content: { padding: Spacing.base, paddingBottom: 48 },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: NDMA_COLORS.primary,
    marginBottom: Spacing.md,
  },
  divider: {
    height: 3,
    width: 48,
    borderRadius: 2,
    backgroundColor: NDMA_COLORS.secondaryContainer,
    marginBottom: Spacing.base,
  },
  empty: { fontSize: 14, color: NDMA_COLORS.text.muted, fontStyle: 'italic' },
});
