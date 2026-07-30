import { ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { openBrowserAsync } from 'expo-web-browser';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorView } from '@/components/common/ErrorView';
import { Badge } from '@/components/common/Badge';
import { HtmlContent } from '@/components/common/HtmlContent';
import { NDMA_COLORS } from '@/constants/theme';
import { useNewsDetail } from '@/hooks/useNews';
import { formatDate } from '@/utils/date';

export default function NewsDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { article, isLoading, error } = useNewsDetail(id);

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error || !article) return <ErrorView message={error ?? 'Article not found.'} />;

  const handleShare = () => {
    Share.share({
      title: article.title,
      message: `${article.title}\n\nRead more: https://ndma.gov.in${article.path}`,
    });
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      {/* Image placeholder */}
      <View style={styles.imgPlaceholder}>
        <Text style={styles.imgIcon}>📰</Text>
      </View>

      <View style={styles.body}>
        {/* Meta */}
        <View style={styles.meta}>
          <Badge label={article.category} />
          <Text style={styles.date}>{formatDate(article.createdAt)}</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>{article.title}</Text>

        {/* Author */}
        <Text style={styles.author}>By {article.author}</Text>

        {/* Tags */}
        {article.tags.length > 0 && (
          <View style={styles.tags}>
            {article.tags.map(tag => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Body — rendered natively from Drupal's HTML */}
        {article.body?.trim() ? (
          <HtmlContent html={article.body} />
        ) : (
          !article.externalUrl && !article.attachmentUrl && (
            <Text style={styles.bodyText}>{article.summary}</Text>
          )
        )}

        {/* What's New items usually carry a press release link and/or a PDF
            instead of body text. */}
        {article.externalUrl && (
          <TouchableOpacity
            style={styles.linkBtn}
            onPress={() => openBrowserAsync(article.externalUrl!)}>
            <Ionicons name="open-outline" size={18} color={NDMA_COLORS.white} />
            <Text style={styles.linkBtnText}>Read the full release</Text>
          </TouchableOpacity>
        )}

        {article.attachmentUrl && (
          <TouchableOpacity
            style={styles.attachBtn}
            onPress={() => openBrowserAsync(article.attachmentUrl!)}>
            <Ionicons name="document-text-outline" size={18} color={NDMA_COLORS.primary} />
            <Text style={styles.attachBtnText}>Open attached document</Text>
          </TouchableOpacity>
        )}

        {/* Share */}
        <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
          <Text style={styles.shareBtnText}>Share this article</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: NDMA_COLORS.white },
  content: { paddingBottom: 40 },
  imgPlaceholder: {
    height: 200,
    backgroundColor: NDMA_COLORS.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imgIcon: { fontSize: 60 },
  body: { padding: 20 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  date: { fontSize: 13, color: NDMA_COLORS.text.muted },
  title: { fontSize: 22, fontWeight: '700', color: NDMA_COLORS.text.primary, lineHeight: 30, marginBottom: 8 },
  author: { fontSize: 13, color: NDMA_COLORS.secondary, fontWeight: '600', marginBottom: 12 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 16 },
  tag: {
    backgroundColor: NDMA_COLORS.backgroundLight,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagText: { fontSize: 12, color: NDMA_COLORS.secondary },
  bodyText: { fontSize: 16, color: NDMA_COLORS.text.primary, lineHeight: 26, marginBottom: 24 },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: NDMA_COLORS.primary,
    borderRadius: 8,
    paddingVertical: 13,
    marginBottom: 12,
  },
  linkBtnText: { color: NDMA_COLORS.white, fontWeight: '700', fontSize: 15 },
  attachBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderColor: NDMA_COLORS.primary,
    borderRadius: 8,
    paddingVertical: 12,
    marginBottom: 12,
  },
  attachBtnText: { color: NDMA_COLORS.primary, fontWeight: '600', fontSize: 15 },
  shareBtn: {
    borderWidth: 1.5,
    borderColor: NDMA_COLORS.secondary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  shareBtnText: { color: NDMA_COLORS.secondary, fontWeight: '600', fontSize: 15 },
});
