import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { openBrowserAsync } from 'expo-web-browser';
import type { VideoItem } from '@/types/resources';
import { NDMA_COLORS } from '@/constants/theme';

function VideoCard({ item }: { item: VideoItem }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => openBrowserAsync(item.videoUrl)}>
      <View style={styles.thumb}>
        <Text style={styles.playIcon}>▶</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );
}

interface VideosSectionProps {
  videos: VideoItem[];
}

export function VideosSection({ videos }: VideosSectionProps) {
  return (
    <FlatList
      data={videos}
      keyExtractor={v => v.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <VideoCard item={item} />}
      contentContainerStyle={{ gap: 12, paddingHorizontal: 16 }}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    width: 210,
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  thumb: {
    height: 118,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: { color: NDMA_COLORS.white, fontSize: 36 },
  info: { padding: 10 },
  title: { fontSize: 13, color: NDMA_COLORS.text.primary, lineHeight: 18, fontWeight: '500' },
});
