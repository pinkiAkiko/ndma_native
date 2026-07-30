import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { openBrowserAsync } from 'expo-web-browser';
import { NDMA_COLORS } from '@/constants/theme';
import type { ImportantWebsite } from '@/types/resources';

// Each org gets a ring color + fill matching its real-world identity
const ORG_STYLES: Record<string, { ring: string; bg: string; text: string }> = {
  IMD:     { ring: '#1565C0', bg: '#E3F2FD', text: '#0D47A1' },
  CWC:     { ring: '#F57F17', bg: '#FFF9C4', text: '#E65100' },
  NDRF:    { ring: '#C62828', bg: '#FFEBEE', text: '#B71C1C' },
  MHA:     { ring: '#4527A0', bg: '#EDE7F6', text: '#311B92' },
  NIDM:    { ring: '#1B5E20', bg: '#E8F5E9', text: '#1B5E20' },
  ISRO:    { ring: '#006064', bg: '#E0F7FA', text: '#004D40' },
  CDRI:    { ring: '#E65100', bg: '#FBE9E7', text: '#BF360C' },
  Sachet:  { ring: '#880E4F', bg: '#FCE4EC', text: '#880E4F' },
  INCOIS:  { ring: '#01579B', bg: '#E1F5FE', text: '#01579B' },
  FSI:     { ring: '#33691E', bg: '#F1F8E9', text: '#33691E' },
  DGRE:    { ring: '#1A237E', bg: '#E8EAF6', text: '#1A237E' },
  LBSNAA: { ring: '#4E342E', bg: '#EFEBE9', text: '#4E342E' },
};

const FALLBACK = { ring: NDMA_COLORS.primary, bg: NDMA_COLORS.primaryFixed, text: NDMA_COLORS.primary };

interface ImportantWebsitesSectionProps {
  websites: ImportantWebsite[];
}

export function ImportantWebsitesSection({ websites }: ImportantWebsitesSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>IMPORTANT WEBSITES</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}>
        {websites.map(site => {
          const s = ORG_STYLES[site.name] ?? FALLBACK;
          // Split long abbreviations onto two lines inside the circle
          const parts = site.name.length > 4
            ? [site.name.slice(0, Math.ceil(site.name.length / 2)), site.name.slice(Math.ceil(site.name.length / 2))]
            : [site.name];

          return (
            <TouchableOpacity
              key={site.id}
              style={styles.item}
              onPress={() => openBrowserAsync(site.url)}
              activeOpacity={0.75}>
              {/* Real logo from Drupal when available, else a text seal */}
              <View style={[styles.card, { borderColor: NDMA_COLORS.outlineVariant }]}>
                <View style={[styles.seal, { borderColor: s.ring, backgroundColor: s.bg }]}>
                  {/* Outer decorative ring */}
                  <View style={[styles.sealRing, { borderColor: s.ring + '40' }]} />
                  {site.logoUrl ? (
                    <Image
                      source={{ uri: site.logoUrl }}
                      style={styles.logo}
                      contentFit="contain"
                      transition={150}
                    />
                  ) : (
                    parts.map((part, i) => (
                      <Text key={i} style={[styles.sealText, { color: s.text }]}>{part}</Text>
                    ))
                  )}
                </View>
              </View>
              <Text style={styles.siteName} numberOfLines={1}>{site.name}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        {['Terms of Use', 'Website Policy', 'Help'].map(link => (
          <TouchableOpacity key={link}>
            <Text style={styles.footerLink}>{link}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.copyright}>© 2024 NDMA. All rights reserved.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: NDMA_COLORS.surfaceContainerLow,
    paddingTop: 24,
    paddingBottom: 16,
    gap: 16,
  },
  heading: {
    fontSize: 11,
    fontWeight: '700',
    color: NDMA_COLORS.primary,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    paddingHorizontal: 16,
  },
  row: {
    paddingHorizontal: 16,
    gap: 14,
    paddingRight: 32,
  },
  item: {
    alignItems: 'center',
    gap: 8,
    width: 80,
  },
  card: {
    width: 72,
    height: 72,
    borderRadius: 14,
    borderWidth: 1,
    backgroundColor: NDMA_COLORS.surfaceLowest,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 6,
  },
  seal: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  // Inset so the round logo sits inside the decorative ring.
  logo: { width: 40, height: 40, borderRadius: 20 },
  sealRing: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  sealText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.3,
    lineHeight: 12,
    textAlign: 'center',
  },
  siteName: {
    fontSize: 11,
    color: NDMA_COLORS.onSurfaceVariant,
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: NDMA_COLORS.outlineVariant,
    paddingTop: 14,
    marginTop: 4,
    marginHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  footerLink: { fontSize: 11, color: NDMA_COLORS.onSurfaceVariant },
  copyright: {
    fontSize: 10,
    color: NDMA_COLORS.outline,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
});
