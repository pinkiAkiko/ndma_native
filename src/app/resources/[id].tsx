import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorView } from '@/components/common/ErrorView';
import { Badge } from '@/components/common/Badge';
import { NDMA_COLORS } from '@/constants/theme';
import { useResourceDetail } from '@/hooks/useResources';
import { formatDate } from '@/utils/date';

const FILE_ICONS: Record<string, string> = { pdf: '📄', video: '🎬', link: '🔗', image: '🖼️', doc: '📝' };

export default function ResourceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { resource, isLoading, error } = useResourceDetail(id);

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error || !resource) return <ErrorView message={error ?? 'Resource not found.'} />;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      {/* Icon */}
      <View style={styles.iconSection}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>{FILE_ICONS[resource.type] ?? '📁'}</Text>
        </View>
        <Badge label={resource.category} />
      </View>

      <Text style={styles.title}>{resource.title}</Text>
      <Text style={styles.date}>{formatDate(resource.createdAt)}</Text>
      <Text style={styles.description}>{resource.description}</Text>

      {resource.fileUrl && (
        <TouchableOpacity
          style={styles.downloadBtn}
          onPress={() => resource.fileUrl && openBrowserAsync(resource.fileUrl)}>
          <Text style={styles.downloadBtnText}>
            {resource.type === 'pdf' ? '⬇ Download PDF' : '↗ Open Link'}
            {resource.fileSize ? `  (${resource.fileSize})` : ''}
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: NDMA_COLORS.white },
  content: { padding: 24, paddingBottom: 40 },
  iconSection: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: NDMA_COLORS.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: { fontSize: 34 },
  title: { fontSize: 22, fontWeight: '700', color: NDMA_COLORS.text.primary, lineHeight: 30, marginBottom: 8 },
  date: { fontSize: 13, color: NDMA_COLORS.text.muted, marginBottom: 16 },
  description: { fontSize: 16, color: NDMA_COLORS.text.secondary, lineHeight: 26, marginBottom: 28 },
  downloadBtn: {
    backgroundColor: NDMA_COLORS.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  downloadBtnText: { color: NDMA_COLORS.white, fontSize: 16, fontWeight: '700' },
});
