import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { openBrowserAsync } from 'expo-web-browser';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyView } from '@/components/common/EmptyView';
import { NDMA_COLORS } from '@/constants/theme';
import { useVideos } from '@/hooks/useResources';
import { useDrawer } from '@/context/DrawerContext';

export default function VideosTab() {
  const { openDrawer } = useDrawer();
  const { data: videos, isLoading } = useVideos();

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.hamBtn} onPress={openDrawer}>
          <Ionicons name="menu" size={22} color={NDMA_COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.title}>Videos</Text>
      </View>

      <FlatList
        data={videos}
        keyExtractor={v => v.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyView message="No videos available." />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => openBrowserAsync(item.videoUrl)}
            activeOpacity={0.8}>
            <View style={styles.thumb}>
              <View style={styles.playCircle}>
                <Ionicons name="play" size={22} color={NDMA_COLORS.white} />
              </View>
              <View style={styles.durationBadge}>
                <Text style={styles.durationText}>{item.duration}</Text>
              </View>
            </View>
            <View style={styles.info}>
              <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
              {item.views && (
                <View style={styles.viewsRow}>
                  <Ionicons name="eye-outline" size={11} color={NDMA_COLORS.onSurfaceVariant} />
                  <Text style={styles.views}>{item.views}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        )}
        ListFooterComponent={
          <TouchableOpacity
            style={styles.youtubeBtn}
            onPress={() => openBrowserAsync('https://www.youtube.com/@ndmaindiagoi/playlists')}>
            <Ionicons name="logo-youtube" size={18} color={NDMA_COLORS.white} />
            <Text style={styles.youtubeBtnText}>See All on YouTube</Text>
          </TouchableOpacity>
        }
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
  list: { padding: 12, paddingBottom: 120, gap: 12 },
  row: { gap: 12 },
  card: {
    flex: 1,
    backgroundColor: NDMA_COLORS.surfaceLowest,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: NDMA_COLORS.outlineVariant,
  },
  thumb: {
    height: 110,
    backgroundColor: NDMA_COLORS.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playCircle: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.20)',
    justifyContent: 'center', alignItems: 'center',
  },
  durationBadge: {
    position: 'absolute', bottom: 7, right: 7,
    backgroundColor: 'rgba(0,0,0,0.65)',
    borderRadius: 4, paddingHorizontal: 5, paddingVertical: 2,
  },
  durationText: { color: NDMA_COLORS.white, fontSize: 10, fontWeight: '600' },
  info: { padding: 10, gap: 4 },
  cardTitle: { fontSize: 12, fontWeight: '600', color: NDMA_COLORS.onSurface, lineHeight: 16 },
  viewsRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  views: { fontSize: 10, color: NDMA_COLORS.onSurfaceVariant },
  youtubeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    margin: 4,
    backgroundColor: '#FF0000',
    borderRadius: 10,
    paddingVertical: 12,
  },
  youtubeBtnText: { color: NDMA_COLORS.white, fontWeight: '700', fontSize: 14 },
});
