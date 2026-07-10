import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { openBrowserAsync } from 'expo-web-browser';
import { router } from 'expo-router';
import type { BannerSlide } from '@/types/common';
import { NDMA_COLORS } from '@/constants/theme';
import { useHomeBanners } from '@/hooks/useHomeBanners';

const AUTO_ADVANCE_MS = 4500;
const SLIDE_HEIGHT = 300;

// ─── Each banner also carries a category label for the pill badge ─────────────

const BANNER_META: Record<string, { category: string; btnLabel: string }> = {
  'banner-001': { category: 'NATIONAL AUTHORITY',   btnLabel: 'View More' },
  'banner-002': { category: 'COMMUNITY PROGRAMME',  btnLabel: 'Learn More' },
  'banner-003': { category: 'GLOBAL FRAMEWORK',     btnLabel: 'Know More' },
  'banner-004': { category: 'INFRASTRUCTURE',       btnLabel: 'Explore' },
};

function BannerItem({ item, width }: { item: BannerSlide; width: number }) {
  const meta = BANNER_META[item.id] ?? { category: 'NDMA', btnLabel: 'View More' };
  const bg = item.backgroundColor ?? NDMA_COLORS.primary;

  const handleBtn = () => {
    if (item.linkUrl) {
      item.linkUrl.startsWith('http')
        ? openBrowserAsync(item.linkUrl)
        : router.push(item.linkUrl as never);
    } else {
      router.push('/about' as never);
    }
  };

  return (
    <View style={[styles.slide, { width, backgroundColor: bg }]}>

      {/* Decorative circles */}
      <View style={[styles.circle1, { backgroundColor: 'rgba(255,255,255,0.07)' }]} />
      <View style={[styles.circle2, { backgroundColor: 'rgba(255,255,255,0.05)' }]} />

      {/* Gradient overlay — fade from transparent at top to bg-color at bottom */}
      <View style={[styles.gradientOverlay, { backgroundColor: bg }]} />

      {/* Content */}
      <View style={styles.content}>
        {/* Category badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{meta.category}</Text>
        </View>

        {/* Title */}
        <Text style={styles.title} numberOfLines={3}>{item.title}</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle} numberOfLines={2}>{item.subtitle}</Text>

        {/* Single CTA button */}
        <TouchableOpacity style={styles.cta} onPress={handleBtn} activeOpacity={0.85}>
          <Text style={[styles.ctaText, { color: bg }]}>{meta.btnLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export function HeroCarousel() {
  const { width } = useWindowDimensions();
  const { banners, isLoading } = useHomeBanners();
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, banners.length - 1));
      listRef.current?.scrollToIndex({ index: clamped, animated: true });
      setActiveIndex(clamped);
    },
    [banners.length],
  );

  useEffect(() => {
    if (banners.length < 2) return;
    timerRef.current = setInterval(() => {
      setActiveIndex(prev => {
        const next = (prev + 1) % banners.length;
        listRef.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, AUTO_ADVANCE_MS);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [banners.length]);

  if (isLoading || !banners.length) {
    return (
      <View style={[styles.placeholder, { height: SLIDE_HEIGHT }]}>
        <View style={styles.circle1} />
        <View style={styles.circle2} />
        <View style={[styles.gradientOverlay, { backgroundColor: NDMA_COLORS.primary }]} />
        <View style={styles.content}>
          <Text style={styles.title}>National Disaster{'\n'}Management Authority</Text>
          <Text style={styles.subtitle}>Preparing India for a Safer Tomorrow</Text>
        </View>
      </View>
    );
  }

  return (
    <View>
      <FlatList
        ref={listRef}
        data={banners}
        keyExtractor={b => b.id}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
        renderItem={({ item }) => <BannerItem item={item} width={width} />}
        onMomentumScrollEnd={e => {
          if (timerRef.current) clearInterval(timerRef.current);
          const idx = Math.round(e.nativeEvent.contentOffset.x / width);
          setActiveIndex(idx);
        }}
      />

      {/* Dot indicators */}
      <View style={styles.dots}>
        {banners.map((_, i) => (
          <TouchableOpacity key={i} onPress={() => goTo(i)} hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}>
            <View style={[styles.dot, i === activeIndex && styles.dotActive]} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: NDMA_COLORS.primary,
    overflow: 'hidden',
  },
  slide: {
    height: SLIDE_HEIGHT,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },

  // Decorative background circles
  circle1: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(255,255,255,0.07)',
    top: -80,
    right: -60,
  },
  circle2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: 40,
    right: 80,
  },

  // Gradient — starts transparent at top and becomes the bg colour at the bottom
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: SLIDE_HEIGHT * 0.75,
    opacity: 0.88,
  },

  // Content stack
  content: {
    position: 'relative',
    padding: 20,
    paddingBottom: 22,
    gap: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: NDMA_COLORS.secondaryContainer,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 6,
  },
  badgeText: {
    color: NDMA_COLORS.onSecondary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  title: {
    color: NDMA_COLORS.white,
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 29,
    letterSpacing: -0.3,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.80)',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 6,
  },

  // Single CTA button
  cta: {
    alignSelf: 'flex-start',
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginTop: 4,
  },
  ctaText: {
    fontSize: 13,
    fontWeight: '800',
  },

  // Dots
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    backgroundColor: NDMA_COLORS.primary,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: {
    width: 20,
    borderRadius: 3,
    backgroundColor: NDMA_COLORS.white,
  },
});
