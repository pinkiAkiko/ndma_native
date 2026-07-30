import { Dimensions, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NDMA_COLORS } from '@/constants/theme';
import { useAppSettings } from '@/context/SettingsContext';
import { useAboutPage, useContactPage } from '@/hooks/usePageContent';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { HtmlContent } from '@/components/common/HtmlContent';

// Cards are inset 16px each side and padded 18px each side.
const CONTENT_WIDTH = Dimensions.get('window').width - (16 + 18) * 2;

interface InfoCardProps {
  title: string;
  body: string;
  color: string;
}

function InfoCard({ title, body, color }: InfoCardProps) {
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <Text style={[styles.cardTitle, { color }]}>{title}</Text>
      <Text style={styles.cardBody}>{body}</Text>
    </View>
  );
}

export default function AboutScreen() {
  const { t } = useAppSettings();
  const { page: aboutPage, isLoading: aboutLoading } = useAboutPage();
  const { page: contactPage, isLoading: contactLoading } = useContactPage();

  if (aboutLoading || contactLoading) return <LoadingSpinner fullScreen />;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoBox}>
          <Image
            source={require('@/assets/images/ndma-logo.png')}
            style={styles.logoImg}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.orgTitle}>{t.app.fullName}</Text>
        <Text style={styles.orgSub}>{t.app.ministry}, {t.app.government}</Text>
      </View>

      {/* Vision / Mission */}
      <InfoCard title={t.about.vision}  body={t.about.visionText}  color={NDMA_COLORS.secondary} />
      <InfoCard title={t.about.mission} body={t.about.missionText} color={NDMA_COLORS.teal} />

      {/* Mandate — the real "Introduction" page (node/2) on ndma.gov.in,
          rendered as rich content rather than flattened to plain text. */}
      <View style={[styles.card, { borderLeftColor: NDMA_COLORS.primary }]}>
        <Text style={[styles.cardTitle, { color: NDMA_COLORS.primary }]}>{t.about.mandate}</Text>
        {aboutPage ? (
          <HtmlContent html={aboutPage.body} contentWidth={CONTENT_WIDTH} />
        ) : (
          <Text style={styles.cardBody}>Content unavailable — check your connection.</Text>
        )}
      </View>

      {/* Address — pulled from the real "Contact Us" page on ndma.gov.in */}
      <View style={styles.addressCard}>
        <Text style={styles.addressTitle}>Address</Text>
        {contactPage ? (
          <HtmlContent html={contactPage.body} contentWidth={CONTENT_WIDTH} />
        ) : (
          <Text style={styles.addressText}>Content unavailable — check your connection.</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: NDMA_COLORS.background },
  content: { paddingBottom: 40 },
  header: {
    backgroundColor: NDMA_COLORS.primary,
    alignItems: 'center',
    padding: 28,
    gap: 8,
  },
  logoBox: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  logoImg: { width: 56, height: 56 },
  orgTitle: { color: NDMA_COLORS.white, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  orgSub: { color: 'rgba(255,255,255,0.80)', fontSize: 13, textAlign: 'center' },
  card: {
    backgroundColor: NDMA_COLORS.white,
    borderLeftWidth: 5,
    padding: 18,
    margin: 16,
    marginBottom: 0,
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  cardBody: { fontSize: 15, color: NDMA_COLORS.text.secondary, lineHeight: 23 },
  addressCard: {
    backgroundColor: NDMA_COLORS.white,
    margin: 16,
    padding: 18,
    borderRadius: 8,
    gap: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
  },
  addressTitle: { fontSize: 16, fontWeight: '700', color: NDMA_COLORS.text.primary },
  addressText: { fontSize: 14, color: NDMA_COLORS.text.secondary, lineHeight: 22 },
});
