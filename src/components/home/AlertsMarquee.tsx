import { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { openBrowserAsync } from 'expo-web-browser';
import type { Alert } from '@/types/alerts';
import { NDMA_COLORS } from '@/constants/theme';

const SEVERITY_COLORS: Record<string, string> = {
  Extreme: '#B71C1C',
  Severe: '#E65100',
  Moderate: '#1565C0',
  Minor: '#2E7D32',
  Unknown: '#616161',
};

interface AlertsMarqueeProps {
  alerts: Alert[];
  label?: string;
}

export function AlertsMarquee({ alerts, label = 'Alerts List' }: AlertsMarqueeProps) {
  const translateX = useRef(new Animated.Value(0)).current;

  const SPEED = 50;
  const totalTextWidth = alerts.reduce(
    (acc, a) => acc + a.title.length * 8 + 60,
    0,
  );

  useEffect(() => {
    if (!alerts.length) return;

    const animation = Animated.loop(
      Animated.timing(translateX, {
        toValue: -totalTextWidth,
        duration: (totalTextWidth / SPEED) * 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [alerts, totalTextWidth, translateX]);

  if (!alerts.length) return null;

  const handleViewAll = () => openBrowserAsync('https://sachet.ndma.gov.in/');

  return (
    <View style={styles.container}>
      {/* Left label */}
      <View style={styles.labelBox}>
        <Text style={styles.labelText}>{label}</Text>
      </View>

      {/* Scrolling alerts */}
      <View style={styles.marqueeArea}>
        <Animated.View
          style={[styles.marqueeTrack, { transform: [{ translateX }] }]}>
          {alerts.map(alert => (
            <Pressable
              key={alert.id}
              style={styles.alertItem}
              onPress={() => alert.link && openBrowserAsync(alert.link)}>
              <View
                style={[
                  styles.dot,
                  { backgroundColor: SEVERITY_COLORS[alert.severity] ?? NDMA_COLORS.secondary },
                ]}
              />
              <Text style={styles.alertText} numberOfLines={1}>
                {alert.title}
              </Text>
            </Pressable>
          ))}
        </Animated.View>
      </View>

      {/* View all button */}
      <Pressable style={styles.viewAllBtn} onPress={handleViewAll}>
        <Text style={styles.viewAllText}>View All</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NDMA_COLORS.white,
    borderWidth: 1,
    borderColor: NDMA_COLORS.border,
    borderRadius: 8,
    overflow: 'hidden',
    height: 44,
  },
  labelBox: {
    backgroundColor: NDMA_COLORS.primary,
    paddingHorizontal: 10,
    height: '100%',
    justifyContent: 'center',
    minWidth: 85,
  },
  labelText: { color: NDMA_COLORS.white, fontSize: 12, fontWeight: '700' },
  marqueeArea: { flex: 1, overflow: 'hidden' },
  marqueeTrack: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 40,
  },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  alertText: { fontSize: 13, color: NDMA_COLORS.text.primary, maxWidth: 260 },
  viewAllBtn: {
    backgroundColor: NDMA_COLORS.secondary,
    paddingHorizontal: 10,
    height: '100%',
    justifyContent: 'center',
  },
  viewAllText: { color: NDMA_COLORS.white, fontSize: 11, fontWeight: '600' },
});
