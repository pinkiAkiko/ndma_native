import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { openBrowserAsync } from 'expo-web-browser';
import { NDMA_COLORS } from '@/constants/theme';

export function SachetPromoCard() {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.badgeDownload}>
          <Text style={styles.badgeText}>Download Now</Text>
        </View>
      </View>

      <Text style={styles.headline}>Preparedness{'\n'}in Your Pocket</Text>
      <Text style={styles.appName}>Download NDMA{'\n'}"SACHET"</Text>
      <Text style={styles.desc}>
        Real-time geo-targeted alerts for floods, cyclones, earthquakes and more
        from the Indian Meteorological Department.
      </Text>

      <View style={styles.storeRow}>
        <TouchableOpacity
          style={styles.storeBtn}
          onPress={() => openBrowserAsync('https://play.google.com/store/apps/details?id=in.ndma.sachet')}>
          <Text style={styles.storeBtnText}>▶  Google Play</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.storeBtn, styles.storeBtnDark]}
          onPress={() => openBrowserAsync('https://apps.apple.com/in/app/sachet-ndma/id1439956757')}>
          <Text style={[styles.storeBtnText, { color: NDMA_COLORS.white }]}>🍎  App Store</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: NDMA_COLORS.secondary,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  topRow: { marginBottom: 10 },
  badgeDownload: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: { color: NDMA_COLORS.white, fontSize: 11, fontWeight: '600' },
  headline: { color: NDMA_COLORS.white, fontSize: 15, fontWeight: '700', lineHeight: 20, marginBottom: 4 },
  appName: { color: 'rgba(255,255,255,0.80)', fontSize: 12, lineHeight: 17, marginBottom: 10 },
  desc: { color: 'rgba(255,255,255,0.70)', fontSize: 11, lineHeight: 16, marginBottom: 14 },
  storeRow: { gap: 7 },
  storeBtn: {
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  storeBtnDark: { backgroundColor: 'rgba(0,0,0,0.35)' },
  storeBtnText: { fontSize: 12, fontWeight: '700', color: NDMA_COLORS.secondary },
});
