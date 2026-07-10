import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, { Easing, Keyframe } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { NDMA_COLORS } from '@/constants/theme';

const DURATION = 800;

// Shows the NDMA logo on a navy background, then fades out once
// the bundle is ready. No extra assets required beyond ndma-logo.png.
export function AnimatedSplashOverlay() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const fadeOut = new Keyframe({
    0:   { opacity: 1 },
    60:  { opacity: 1 },
    100: { opacity: 0, easing: Easing.out(Easing.ease) },
  });

  const logoIn = new Keyframe({
    0:   { opacity: 0, transform: [{ scale: 0.7 }] },
    60:  { opacity: 1, transform: [{ scale: 1.05 }], easing: Easing.out(Easing.back(1.5)) },
    100: { opacity: 1, transform: [{ scale: 1 }] },
  });

  return (
    <Animated.View
      entering={fadeOut.duration(DURATION).withCallback((finished) => {
        'worklet';
        if (finished) scheduleOnRN(setVisible, false);
      })}
      style={styles.overlay}>
      <View style={styles.center}>
        <Animated.View entering={logoIn.duration(DURATION * 0.7)} style={styles.logoWrap}>
          <Image
            source={require('@/assets/images/ndma-logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: NDMA_COLORS.primary,
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: { alignItems: 'center', justifyContent: 'center' },
  logoWrap: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: NDMA_COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  logo: { width: 110, height: 110 },
});
