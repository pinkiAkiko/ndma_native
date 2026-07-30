import { useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NDMA_COLORS } from '@/constants/theme';
import { DRAWER_WIDTH, useDrawer } from '@/context/DrawerContext';
import { useAppSettings } from '@/context/SettingsContext';
import { isInAppPath, normalizePath } from '@/services/api/pagesService';
import { MAIN_NAV } from '@/constants/navigation';
import type { NavChild, NavLeaf, NavSubGroup, NavTopItem } from '@/constants/navigation';

const SCREEN_WIDTH = Dimensions.get('window').width;

// ─── helpers ────────────────────────────────────────────────────────────────

function isSubGroup(item: NavChild): item is NavSubGroup {
  return 'children' in item && Array.isArray((item as NavSubGroup).children);
}

// ─── leaf item ───────────────────────────────────────────────────────────────

function LeafItem({
  item,
  depth = 0,
  onClose,
}: {
  item: NavLeaf;
  depth?: number;
  onClose: () => void;
}) {
  // NDMA page links render natively via the /page viewer. Only PDFs, file
  // downloads and other domains still hand off to the browser.
  const rendersInApp = !item.appRoute && isInAppPath(item.href);

  const handle = () => {
    onClose();
    if (item.appRoute) {
      setTimeout(() => router.push(item.appRoute as never), 200);
    } else if (rendersInApp) {
      setTimeout(
        () =>
          router.push({
            pathname: '/page',
            params: { path: normalizePath(item.href), title: item.label },
          }),
        200,
      );
    } else {
      openBrowserAsync(item.href);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.leaf, { paddingLeft: 20 + depth * 14 }]}
      onPress={handle}
      activeOpacity={0.6}>
      <View style={[styles.leafDot, depth === 1 && styles.leafDotSub, depth === 2 && styles.leafDotDeep]} />
      <Text style={[styles.leafText, depth > 0 && styles.leafTextSub]} numberOfLines={2}>
        {item.label}
      </Text>
      {item.appRoute ? (
        <View style={styles.appPill}><Text style={styles.appPillText}>app</Text></View>
      ) : (
        <Ionicons
          name={rendersInApp ? 'chevron-forward' : 'open-outline'}
          size={13}
          color={NDMA_COLORS.text.muted}
        />
      )}
    </TouchableOpacity>
  );
}

// ─── sub-group (second-level expandable) ────────────────────────────────────

function SubGroupItem({
  item,
  depth = 1,
  onClose,
}: {
  item: NavSubGroup;
  depth?: number;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <View>
      <TouchableOpacity
        style={[styles.subGroup, { paddingLeft: 20 + depth * 14 }]}
        onPress={() => setOpen(v => !v)}
        activeOpacity={0.7}>
        <View style={[styles.leafDot, styles.leafDotSub]} />
        <Text style={styles.subGroupText} numberOfLines={1}>{item.label}</Text>
        <Ionicons name={open ? 'chevron-down' : 'chevron-forward'} size={14} color={NDMA_COLORS.text.muted} />
      </TouchableOpacity>

      {open && item.children.map(child => (
        <LeafItem key={child.id} item={child} depth={depth + 1} onClose={onClose} />
      ))}
    </View>
  );
}

// ─── top-level section ───────────────────────────────────────────────────────

function TopItem({ item, onClose }: { item: NavTopItem; onClose: () => void }) {
  const [open, setOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const handlePress = () => {
    if (!hasChildren) {
      onClose();
      setTimeout(() => {
        if (item.appRoute) router.push(item.appRoute as never);
        else if (item.href && isInAppPath(item.href)) {
          router.push({
            pathname: '/page',
            params: { path: normalizePath(item.href), title: item.label },
          });
        } else if (item.href) openBrowserAsync(item.href);
      }, 200);
    } else {
      setOpen(v => !v);
    }
  };

  return (
    <View>
      <TouchableOpacity style={styles.topItem} onPress={handlePress} activeOpacity={0.7}>
        <Text style={styles.topItemText}>{item.label}</Text>
        {hasChildren ? (
          <Ionicons name={open ? 'chevron-down' : 'chevron-forward'} size={16} color={NDMA_COLORS.text.muted} />
        ) : item.appRoute ? (
          <View style={styles.appPill}><Text style={styles.appPillText}>app</Text></View>
        ) : (
          <Ionicons name="chevron-forward" size={16} color={NDMA_COLORS.text.muted} />
        )}
      </TouchableOpacity>

      {open && hasChildren && (
        <View style={styles.childrenWrap}>
          {item.children!.map(child =>
            isSubGroup(child) ? (
              <SubGroupItem key={child.id} item={child} onClose={onClose} />
            ) : (
              <LeafItem key={child.id} item={child as NavLeaf} depth={1} onClose={onClose} />
            ),
          )}
        </View>
      )}
    </View>
  );
}

// ─── main drawer ─────────────────────────────────────────────────────────────

export function DrawerOverlay() {
  const { isOpen, slideAnim, closeDrawer } = useDrawer();
  const { t, settings, setLanguage } = useAppSettings();

  if (!isOpen) return null;

  const backdropOpacity = slideAnim.interpolate({
    inputRange: [-DRAWER_WIDTH, 0],
    outputRange: [0, 0.55],
    extrapolate: 'clamp',
  });

  return (
    <Modal transparent visible={isOpen} animationType="none" onRequestClose={closeDrawer} statusBarTranslucent>
      <View style={styles.root}>
        {/* Dark backdrop */}
        <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]} />

        {/* Tap outside to close */}
        <Pressable style={styles.backdropPress} onPress={closeDrawer} />

        {/* Drawer panel */}
        <Animated.View style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}>
          <SafeAreaView style={styles.safeDrawer} edges={['top', 'bottom']}>

            {/* Drawer header — close button lives HERE so SafeAreaView top inset protects it */}
            <View style={styles.drawerHeader}>
              {/* Top row: logo + org name + close button */}
              <View style={styles.drawerTopRow}>
                <View style={styles.drawerLogoBox}>
                  <Image
                    source={require('@/assets/images/ndma-logo.png')}
                    style={styles.drawerLogoImg}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.drawerHeaderInfo}>
                  <Text style={styles.drawerOrgTitle} numberOfLines={2}>{t.app.fullName}</Text>
                  <Text style={styles.drawerMinistry} numberOfLines={1}>{t.app.ministry}</Text>
                </View>
                {/* Close button — inline so safe-area inset keeps it visible */}
                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={closeDrawer}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  <Ionicons name="close" size={20} color={NDMA_COLORS.white} />
                </TouchableOpacity>
              </View>

              {/* Language switcher */}
              <View style={styles.langRow}>
                {(['en', 'hi'] as const).map(lang => (
                  <TouchableOpacity
                    key={lang}
                    style={[styles.langBtn, settings.language === lang && styles.langBtnActive]}
                    onPress={() => setLanguage(lang)}>
                    <Text style={[styles.langBtnText, settings.language === lang && styles.langBtnTextActive]}>
                      {t.settings.languageOptions[lang]}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Nav items */}
            <ScrollView
              style={styles.navScroll}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled">
              <View style={styles.divider} />
              {MAIN_NAV.map((item, idx) => (
                <View key={item.id}>
                  <TopItem item={item} onClose={closeDrawer} />
                  {idx < MAIN_NAV.length - 1 && <View style={styles.itemDivider} />}
                </View>
              ))}
              <View style={styles.divider} />

              {/* Footer quick links */}
              <View style={styles.footer}>
                <TouchableOpacity
                  style={styles.footerBtn}
                  onPress={() => {
                    closeDrawer();
                    setTimeout(() => router.push('/settings' as never), 200);
                  }}>
                  <Text style={styles.footerIcon}>⚙️</Text>
                  <Text style={styles.footerText}>{t.more.settings}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.footerBtn}
                  onPress={() => openBrowserAsync('https://ndma.gov.in')}>
                  <Text style={styles.footerIcon}>🌐</Text>
                  <Text style={styles.footerText}>ndma.gov.in</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.footerBtn}
                  onPress={() => openBrowserAsync('https://sachet.ndma.gov.in')}>
                  <Text style={styles.footerIcon}>🚨</Text>
                  <Text style={styles.footerText}>Sachet</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}

// ─── styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1 },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  backdropPress: {
    ...StyleSheet.absoluteFillObject,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: NDMA_COLORS.white,
    elevation: 24,
    shadowColor: '#000',
    shadowOffset: { width: 6, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },
  safeDrawer: { flex: 1 },
  // ── header ──
  drawerHeader: {
    backgroundColor: NDMA_COLORS.primary,
    padding: 16,
    paddingTop: 20,
    gap: 14,
  },
  drawerLogoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  drawerTopRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  drawerLogoBox: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  drawerLogoImg: { width: 38, height: 38 },
  drawerHeaderInfo: { flex: 1 },
  drawerOrgTitle: { color: NDMA_COLORS.white, fontSize: 13, fontWeight: '700', lineHeight: 17 },
  drawerMinistry: { color: 'rgba(255,255,255,0.70)', fontSize: 11, marginTop: 3 },
  langRow: { flexDirection: 'row', gap: 8 },
  langBtn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.30)',
    alignItems: 'center',
  },
  langBtnActive: { backgroundColor: 'rgba(255,255,255,0.20)', borderColor: NDMA_COLORS.white },
  langBtnText: { color: 'rgba(255,255,255,0.65)', fontSize: 13, fontWeight: '500' },
  langBtnTextActive: { color: NDMA_COLORS.white, fontWeight: '700' },
  // ── close — inline in the header row, no absolute positioning ──
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    marginLeft: 'auto',
  },
  // ── nav list ──
  navScroll: { flex: 1 },
  divider: { height: 1, backgroundColor: NDMA_COLORS.border },
  itemDivider: { height: 1, backgroundColor: '#f0f0f0', marginLeft: 20 },
  // top item
  topItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: NDMA_COLORS.white,
  },
  topItemText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: NDMA_COLORS.text.primary,
  },
  topChevron: {
    fontSize: 18,
    color: NDMA_COLORS.text.muted,
  },
  chevronDown: { transform: [{ rotate: '90deg' }] },
  childrenWrap: { backgroundColor: '#f8f9fc' },
  // sub-group
  subGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingRight: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  subGroupText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: NDMA_COLORS.secondary,
  },
  subGroupChevron: { fontSize: 16, color: NDMA_COLORS.text.muted },
  // leaf
  leaf: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingRight: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  leafDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: NDMA_COLORS.border,
    marginRight: 10,
    flexShrink: 0,
  },
  leafDotSub: { backgroundColor: NDMA_COLORS.secondary },
  leafDotDeep: { backgroundColor: NDMA_COLORS.teal },
  leafText: { flex: 1, fontSize: 14, color: NDMA_COLORS.text.primary, lineHeight: 19 },
  leafTextSub: { fontSize: 13, color: NDMA_COLORS.text.secondary },
  leafArrow: { fontSize: 14, color: NDMA_COLORS.text.muted, marginLeft: 6 },
  appPill: {
    backgroundColor: NDMA_COLORS.teal,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 6,
  },
  appPillText: { fontSize: 10, fontWeight: '700', color: NDMA_COLORS.white },
  // footer
  footer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: NDMA_COLORS.border,
    paddingVertical: 14,
    paddingHorizontal: 12,
    gap: 8,
    backgroundColor: NDMA_COLORS.background,
  },
  footerBtn: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
    padding: 10,
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: NDMA_COLORS.border,
  },
  footerIcon: { fontSize: 20 },
  footerText: { fontSize: 11, color: NDMA_COLORS.text.secondary, fontWeight: '600', textAlign: 'center' },
});
