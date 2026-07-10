import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { openBrowserAsync } from 'expo-web-browser';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyView } from '@/components/common/EmptyView';
import { NDMA_COLORS } from '@/constants/theme';
import { useVideos } from '@/hooks/useResources';

export default function VideosScreen() {
  const { data: videos, isLoading } = useVideos();

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <View style={styles.container}>
      <FlatList
        data={videos}
        keyExtractor={v => v.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => openBrowserAsync(item.videoUrl)}>
            <View style={styles.thumb}>
              <Text style={styles.playIcon}>▶</Text>
              <View style={styles.durationBadge}>
                <Text style={styles.durationText}>{item.duration}</Text>
              </View>
            </View>
            <View style={styles.body}>
              <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
              {item.views && <Text style={styles.views}>{item.views} views</Text>}
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyView message="No videos available." />}
        ListFooterComponent={
          <TouchableOpacity
            style={styles.youtubeBtn}
            onPress={() => openBrowserAsync('https://www.youtube.com/@ndmaindiagoi/playlists')}>
            <Text style={styles.youtubeBtnText}>▶  View All Videos on YouTube</Text>
          </TouchableOpacity>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: NDMA_COLORS.background },
  list: { padding: 16, paddingBottom: 40 },
  card: {
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  thumb: {
    height: 200,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: { color: NDMA_COLORS.white, fontSize: 52 },
  durationBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.75)',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  durationText: { color: NDMA_COLORS.white, fontSize: 12, fontWeight: '600' },
  body: { padding: 14 },
  title: { fontSize: 15, fontWeight: '600', color: NDMA_COLORS.text.primary, lineHeight: 21 },
  views: { fontSize: 12, color: NDMA_COLORS.text.muted, marginTop: 6 },
  youtubeBtn: {
    backgroundColor: '#FF0000',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  youtubeBtnText: { color: NDMA_COLORS.white, fontSize: 15, fontWeight: '700' },
});
