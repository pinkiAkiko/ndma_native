import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NDMA_COLORS } from '@/constants/theme';
import { useAppSettings } from '@/context/SettingsContext';
import type { FontSize, Language } from '@/types/common';

function OptionRow<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: { value: T; label: string }[];
  selected: T;
  onSelect: (v: T) => void;
}) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupLabel}>{label}</Text>
      <View style={styles.optionRow}>
        {options.map(opt => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.optionBtn, selected === opt.value && styles.optionBtnActive]}
            onPress={() => onSelect(opt.value)}>
            <Text style={[styles.optionText, selected === opt.value && styles.optionTextActive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default function SettingsScreen() {
  const { t, settings, setLanguage, setFontSize } = useAppSettings();

  const langOptions: { value: Language; label: string }[] = [
    { value: 'en', label: t.settings.languageOptions.en },
    { value: 'hi', label: t.settings.languageOptions.hi },
  ];

  const fontOptions: { value: FontSize; label: string }[] = [
    { value: 'small',  label: t.settings.fontSizeOptions.small },
    { value: 'normal', label: t.settings.fontSizeOptions.normal },
    { value: 'large',  label: t.settings.fontSizeOptions.large },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.content}>
        <OptionRow
          label={t.settings.language}
          options={langOptions}
          selected={settings.language}
          onSelect={setLanguage}
        />
        <OptionRow
          label={t.settings.fontSize}
          options={fontOptions}
          selected={settings.fontSize}
          onSelect={setFontSize}
        />
        <View style={styles.note}>
          <Text style={styles.noteText}>
            More settings (notifications, accessibility) will be available in a future update.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: NDMA_COLORS.background },
  content: { padding: 20, gap: 16 },
  group: {
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 10,
    padding: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  groupLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: NDMA_COLORS.text.primary,
    marginBottom: 12,
  },
  optionRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  optionBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: NDMA_COLORS.border,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    minWidth: 90,
  },
  optionBtnActive: { borderColor: NDMA_COLORS.primary, backgroundColor: NDMA_COLORS.primary },
  optionText: { fontSize: 14, color: NDMA_COLORS.text.secondary, fontWeight: '500' },
  optionTextActive: { color: NDMA_COLORS.white, fontWeight: '700' },
  note: {
    backgroundColor: NDMA_COLORS.backgroundLight,
    borderRadius: 8,
    padding: 14,
  },
  noteText: { fontSize: 13, color: NDMA_COLORS.text.secondary, lineHeight: 19 },
});
