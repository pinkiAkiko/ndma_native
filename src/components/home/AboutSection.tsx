import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { NDMA_COLORS } from '@/constants/theme';

export function AboutSection() {
  return (
    <View style={styles.card}>
      {/* Top accent bar */}
      <View style={styles.accentBar} />

      <View style={styles.body}>
        {/* Logo + tagline */}
        <View style={styles.logoRow}>
          <View style={styles.logoWrap}>
            <Image
              source={require('@/assets/images/ndma-logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <View style={styles.taglineWrap}>
            <Text style={styles.tagline}>Stronger Together,</Text>
            <Text style={styles.taglineBold}>Safer Forever.</Text>
          </View>
        </View>

        {/* Description */}
        <Text style={styles.desc}>
          The National Disaster Management Authority (NDMA), headed by the Prime
          Minister of India, is the apex body for Disaster Management in India.
          NDMA is mandated to lay down policies, plans and guidelines for DM and
          ensure timely and effective response to disasters.
        </Text>

        <TouchableOpacity
          style={styles.viewMoreBtn}
          onPress={() => router.push('/about' as never)}
          activeOpacity={0.85}>
          <Text style={styles.viewMoreText}>View More →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  accentBar: { height: 4, backgroundColor: NDMA_COLORS.secondary },
  body: { padding: 16 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  logoWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: NDMA_COLORS.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  logo: { width: 44, height: 44 },
  taglineWrap: { flex: 1 },
  tagline: { fontSize: 15, color: NDMA_COLORS.text.secondary, fontWeight: '500' },
  taglineBold: { fontSize: 17, color: NDMA_COLORS.primary, fontWeight: '800' },
  desc: {
    fontSize: 13,
    color: NDMA_COLORS.text.secondary,
    lineHeight: 20,
    marginBottom: 14,
  },
  viewMoreBtn: {
    alignSelf: 'flex-start',
    backgroundColor: NDMA_COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  viewMoreText: { color: NDMA_COLORS.white, fontSize: 13, fontWeight: '700' },
});
