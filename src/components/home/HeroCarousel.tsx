import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import type { BannerSlide } from '@/types/common';
import { NDMA_COLORS } from '@/constants/theme';
import { useHomeBanners } from '@/hooks/useHomeBanners';

const AUTO_ADVANCE_MS = 5000;
// How long autoplay stays out of the way after the user swipes or taps.
const RESUME_AFTER_MS = 9000;

// Every banner on ndma.gov.in is a wide web hero (measured 2.82–3.05:1).
// Showing one in a phone-shaped box with contentFit="cover" cropped away more
// than half the picture, so the image keeps its own band at native ratio and
// the text sits in a panel underneath.
//
// Text is never drawn on top of the artwork: some banners are photographs
// that need a headline, others are posters with the headline already baked in
// (and nothing in the JSON:API distinguishes them), so an overlay would
// double up the wording on the poster ones.
// Slightly wider than the widest banner (3.05:1) so contentFit="contain"
// never crops one — the heatwave posters carry their message inside the
// artwork, so clipping an edge would cut off words.
const IMAGE_ASPECT = 2.78;
// Two compact rows: [chip] one-line headline, then the buttons. Sized to the
// content so there's no dead space under the buttons.
const PANEL_HEIGHT = 80;

function BannerItem({
  item,
  width,
  imageHeight,
}: {
  item: BannerSlide;
  width: number;
  imageHeight: number;
}) {
  const bg = item.backgroundColor ?? NDMA_COLORS.primary;
  const links = item.links ?? [];

  return (
    <View style={[styles.slide, { width, backgroundColor: bg }]}>
      {item.imageUrl ? (
        <Image
          source={{ uri: item.imageUrl }}
          style={{ width, height: imageHeight }}
          contentFit="contain"
          transition={220}
          cachePolicy="memory-disk"
          accessibilityLabel={item.title}
        />
      ) : (
        // No artwork — the panel takes the whole slide.
        <View style={styles.decor}>
          <View style={styles.circle1} />
          <View style={styles.circle2} />
        </View>
      )}

      <View style={styles.accent} />

      <View style={styles.panel}>
        {/* Row 1 — point number (or org badge) beside a single-line headline */}
        <View style={styles.titleRow}>
          <View style={[styles.badge, item.eyebrow ? styles.badgeNumber : null]}>
            <Text style={styles.badgeText}>{item.eyebrow ?? 'NDMA'}</Text>
          </View>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            {item.title}
          </Text>
        </View>

        {/* Row 2 — the slide's own CTAs, or its standfirst when it has none */}
        {links.length > 0 ? (
          <View style={styles.ctaRow}>
            {links.slice(0, 2).map((link, index) => {
              const primary = index === 0;
              return (
                <TouchableOpacity
                  key={link.path}
                  style={[styles.cta, primary ? styles.ctaPrimary : styles.ctaSecondary]}
                  activeOpacity={0.85}
                  accessibilityRole="button"
                  onPress={() =>
                    router.push({
                      pathname: '/page',
                      params: { path: link.path, title: link.label },
                    })
                  }>
                  <Text
                    style={[styles.ctaText, primary ? { color: bg } : styles.ctaTextSecondary]}
                    numberOfLines={1}>
                    {link.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          !!item.subtitle && (
            <Text style={styles.subtitle} numberOfLines={1}>{item.subtitle}</Text>
          )
        )}
      </View>
    </View>
  );
}

export function HeroCarousel() {
  const { width } = useWindowDimensions();
  const { banners, isLoading } = useHomeBanners();
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList<BannerSlide>>(null);

  // Refs so the autoplay interval never needs re-creating on every slide.
  const activeIndexRef = useRef(0);
  const lastInteractionRef = useRef(0);

  const imageHeight = Math.round(width / IMAGE_ASPECT);
  const slideHeight = imageHeight + PANEL_HEIGHT;

  const scrollTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= banners.length) return;
      lastInteractionRef.current = Date.now();
      activeIndexRef.current = index;
      setActiveIndex(index);
      listRef.current?.scrollToIndex({ index, animated: true });
    },
    [banners.length],
  );

  useEffect(() => {
    if (banners.length < 2) return;

    const id = setInterval(() => {
      // Leave the carousel alone while the user is still browsing it.
      if (Date.now() - lastInteractionRef.current < RESUME_AFTER_MS) return;
      const next = (activeIndexRef.current + 1) % banners.length;
      activeIndexRef.current = next;
      setActiveIndex(next);
      listRef.current?.scrollToIndex({ index: next, animated: true });
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(id);
  }, [banners.length]);

  if (isLoading || !banners.length) {
    return (
      <View style={[styles.slide, { height: slideHeight, backgroundColor: NDMA_COLORS.primary }]}>
        <View style={styles.decor}>
          <View style={styles.circle1} />
          <View style={styles.circle2} />
        </View>
        <View style={styles.panel}>
          <View style={styles.titleRow}>
            <View style={styles.badge}><Text style={styles.badgeText}>NDMA</Text></View>
            <Text style={styles.title} numberOfLines={1}>National Disaster Management Authority</Text>
          </View>
          <Text style={styles.subtitle} numberOfLines={1}>Preparing India for a Safer Tomorrow</Text>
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
        renderItem={({ item }) => (
          <BannerItem item={item} width={width} imageHeight={imageHeight} />
        )}
        onScrollBeginDrag={() => { lastInteractionRef.current = Date.now(); }}
        onMomentumScrollEnd={e => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          lastInteractionRef.current = Date.now();
          activeIndexRef.current = index;
          setActiveIndex(index);
        }}
        // Width changes on rotation before layout settles — recover, don't throw.
        onScrollToIndexFailed={({ index }) => {
          requestAnimationFrame(() => listRef.current?.scrollToIndex({ index, animated: false }));
        }}
      />

      {/* Dot indicators — same navy as the panel, so it reads as one block */}
      <View style={styles.dots}>
        {banners.map((slide, i) => (
          <TouchableOpacity
            key={slide.id}
            onPress={() => scrollTo(i)}
            hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
            accessibilityRole="button"
            accessibilityLabel={`Go to slide ${i + 1} of ${banners.length}`}>
            <View style={[styles.dot, i === activeIndex && styles.dotActive]} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: { overflow: 'hidden' },

  // Thin brand rule bridging the artwork and the text panel
  accent: { height: 3, backgroundColor: NDMA_COLORS.secondaryContainer },

  // Decorative fill for slides with no artwork
  decor: { flex: 1, overflow: 'hidden' },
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

  panel: {
    height: PANEL_HEIGHT,
    paddingHorizontal: 16,
    paddingTop: 11,
    paddingBottom: 11,
    // Rows stack tightly from the top — no stretching to fill the panel.
    justifyContent: 'flex-start',
    gap: 9,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  badge: {
    backgroundColor: NDMA_COLORS.secondaryContainer,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
    flexShrink: 0,
    minWidth: 22,
    alignItems: 'center',
  },
  badgeNumber: { backgroundColor: NDMA_COLORS.secondary },
  badgeText: {
    color: NDMA_COLORS.onSecondary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  title: {
    flex: 1,
    color: NDMA_COLORS.white,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 21,
    letterSpacing: -0.1,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 12,
    lineHeight: 17,
  },

  // CTAs — deliberately compact so the artwork keeps the vertical space
  ctaRow: { flexDirection: 'row', gap: 8 },
  cta: {
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    maxWidth: 150,
  },
  ctaPrimary: { backgroundColor: NDMA_COLORS.white },
  ctaSecondary: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.55)' },
  ctaText: { fontSize: 12, fontWeight: '700' },
  ctaTextSecondary: { color: NDMA_COLORS.white },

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
