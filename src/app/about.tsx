import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NDMA_COLORS } from '@/constants/theme';
import { useAppSettings } from '@/context/SettingsContext';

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

      {/* Vision / Mission / Mandate */}
      <InfoCard title={t.about.vision}  body={t.about.visionText}  color={NDMA_COLORS.secondary} />
      <InfoCard title={t.about.mission} body={t.about.missionText} color={NDMA_COLORS.teal} />
      <InfoCard title={t.about.mandate} body="NDMA is the apex body for disaster management in India, established under the Disaster Management Act, 2005. It is chaired by the Prime Minister of India." color={NDMA_COLORS.primary} />

      {/* Address */}
      <View style={styles.addressCard}>
        <Text style={styles.addressTitle}>Address</Text>
        <Text style={styles.addressText}>
          NDMA Bhawan, A-1, Safdarjung Enclave{'\n'}
          New Delhi — 110029{'\n'}
          India
        </Text>
        <Text style={styles.addressText}>
          📞  +91-11-26701700{'\n'}
          📠  +91-11-26701729{'\n'}
          ✉️  info@ndma.gov.in
        </Text>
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
