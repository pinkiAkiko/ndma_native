import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { openBrowserAsync } from 'expo-web-browser';
import { NDMA_COLORS } from '@/constants/theme';

export function SachetPromo() {
  return (
    <View style={styles.card}>
      {/* Decorative circle */}
      <View style={styles.circle} />

      <View style={styles.left}>
        <Text style={styles.heading}>SACHET App</Text>
        <Text style={styles.sub}>
          Your real-time companion for geofenced disaster alerts.
        </Text>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => openBrowserAsync('https://sachet.ndma.gov.in/')}>
          <Ionicons name="download-outline" size={14} color={NDMA_COLORS.onSecondary} />
          <Text style={styles.btnText}>Get App</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.right}>
        <Image
          source={require('@/assets/images/ndma-logo.png')}
          style={styles.appImg}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NDMA_COLORS.primary,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: NDMA_COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  circle: {
    position: 'absolute',
    right: -30,
    bottom: -30,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  left: { flex: 1 },
  heading: { fontSize: 18, fontWeight: '700', color: NDMA_COLORS.white, marginBottom: 4 },
  sub: { fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 17, marginBottom: 14 },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: NDMA_COLORS.secondaryContainer,
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  btnText: { fontSize: 13, fontWeight: '700', color: NDMA_COLORS.onSecondary },
  right: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  appImg: { width: 52, height: 52 },
});
