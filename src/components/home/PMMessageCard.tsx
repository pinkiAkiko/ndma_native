import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { NDMA_COLORS } from '@/constants/theme';

export function PMMessageCard() {
  return (
    <View style={styles.card}>
      {/* PM photo + name */}
      <View style={styles.left}>
        <View style={styles.photoWrap}>
          <Image
            source={require('@/assets/images/ndma-logo.png')}
            style={styles.photo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.pmName}>Shri Narendra Modi</Text>
        <Text style={styles.pmTitle}>Hon'ble Prime Minister{'\n'}& Chairperson, NDMA</Text>
      </View>

      {/* Message */}
      <View style={styles.right}>
        <Text style={styles.quote}>"Stronger Together, Safer Forever."</Text>
        <Text style={styles.body} numberOfLines={4}>
          The National Disaster Management Authority (NDMA), headed by the Prime
          Minister of India, is the apex body for Disaster Management in India.
          Setting up of NDMA and the creation of an enabling environment for
          institutional mechanisms at the State and District levels is mandated
          by the Disaster Management Act, 2005.
        </Text>
        <TouchableOpacity
          style={styles.readMore}
          onPress={() => router.push('/about' as never)}>
          <Text style={styles.readMoreText}>Read Full Message</Text>
          <Ionicons name="arrow-forward" size={14} color={NDMA_COLORS.secondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NDMA_COLORS.surfaceLowest,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: NDMA_COLORS.outlineVariant,
    overflow: 'hidden',
    flexDirection: 'row',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  left: {
    width: 100,
    backgroundColor: NDMA_COLORS.surfaceContainerLow,
    padding: 12,
    alignItems: 'center',
    gap: 6,
  },
  photoWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: NDMA_COLORS.primaryFixed,
    overflow: 'hidden',
    backgroundColor: NDMA_COLORS.surfaceContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photo: { width: 56, height: 56 },
  pmName: { fontSize: 11, fontWeight: '600', color: NDMA_COLORS.primary, textAlign: 'center' },
  pmTitle: { fontSize: 9, color: NDMA_COLORS.onSurfaceVariant, textAlign: 'center', lineHeight: 13 },
  right: { flex: 1, padding: 16 },
  quote: {
    fontSize: 14,
    fontStyle: 'italic',
    fontWeight: '600',
    color: NDMA_COLORS.primary,
    marginBottom: 8,
  },
  body: {
    fontSize: 12,
    color: NDMA_COLORS.onSurfaceVariant,
    lineHeight: 18,
    marginBottom: 10,
  },
  readMore: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  readMoreText: { fontSize: 12, color: NDMA_COLORS.secondary, fontWeight: '600' },
});
