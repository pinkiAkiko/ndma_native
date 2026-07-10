import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { openBrowserAsync } from 'expo-web-browser';
import { NDMA_COLORS } from '@/constants/theme';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const PLATFORMS: {
  id: string;
  icon: IoniconName;
  bg: string;
  color: string;
  url: string;
}[] = [
  { id: 'x',        icon: 'logo-twitter',  bg: '#1a1a1a', color: '#ffffff', url: 'https://x.com/ndmaindia' },
  { id: 'facebook', icon: 'logo-facebook', bg: '#1877F2', color: '#ffffff', url: 'https://www.facebook.com/ndmaindia' },
  { id: 'youtube',  icon: 'logo-youtube',  bg: '#FF0000', color: '#ffffff', url: 'https://www.youtube.com/@ndmaindiagoi/playlists' },
  { id: 'linkedin', icon: 'logo-linkedin', bg: '#0A66C2', color: '#ffffff', url: 'https://www.linkedin.com/company/ndma-india' },
];

export function SocialMediaSection() {
  return (
    <View style={styles.card}>
      {/* Header row */}
      <View style={styles.header}>
        <Ionicons name="share-social" size={18} color={NDMA_COLORS.white} />
        <Text style={styles.title}>Social Media</Text>
      </View>

      {/* Platform icon buttons */}
      <View style={styles.iconsRow}>
        {PLATFORMS.map(p => (
          <TouchableOpacity
            key={p.id}
            style={[styles.iconBtn, { backgroundColor: 'rgba(255,255,255,0.12)' }]}
            onPress={() => openBrowserAsync(p.url)}
            activeOpacity={0.75}>
            <View style={[styles.iconInner, { backgroundColor: p.bg }]}>
              <Ionicons name={p.icon} size={22} color={p.color} />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NDMA_COLORS.primaryContainer,
    borderRadius: 16,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: NDMA_COLORS.white,
  },
  iconsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  iconBtn: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  iconInner: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
