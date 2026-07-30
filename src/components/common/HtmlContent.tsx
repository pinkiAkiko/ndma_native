import { Fragment, useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';
import { API_CONFIG } from '@/constants/api';
import { NDMA_COLORS, Radius, Spacing } from '@/constants/theme';
import { useAppSettings } from '@/context/SettingsContext';
import { isInAppPath, normalizePath } from '@/services/api/pagesService';
import {
  findByClass,
  hasClass,
  parseHtml,
  textContent,
  type HtmlElement,
  type HtmlNode,
} from '@/utils/htmlParser';

// Renders Drupal `body.processed` HTML with native components. There's no
// WebView in this app, so pages stay inside the native UI (and inherit the
// app's typography, font-size setting and navigation).

const INLINE_TAGS = new Set([
  'a', 'abbr', 'b', 'br', 'code', 'del', 'em', 'font', 'i', 'ins', 'label',
  'mark', 's', 'small', 'span', 'strike', 'strong', 'sub', 'sup', 'time', 'u',
]);

const HEADING_SIZES: Record<string, number> = { h1: 22, h2: 20, h3: 18, h4: 16, h5: 15, h6: 14 };

const FONT_SCALE: Record<string, number> = { small: 0.9, normal: 1, large: 1.15 };

// Turn a Drupal root-relative URL into an absolute one.
function absoluteUrl(src: string): string {
  if (!src) return '';
  if (/^https?:\/\//i.test(src)) return src;
  if (src.startsWith('//')) return `https:${src}`;
  return `${API_CONFIG.BASE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
}

function isInline(node: HtmlNode): boolean {
  return node.type === 'text' || INLINE_TAGS.has(node.tag);
}

function openExternal(url: string) {
  openBrowserAsync(url).catch(() => Linking.openURL(url).catch(() => {}));
}

// Follow a link: NDMA page paths stay in the app, everything else (PDFs,
// other domains, file downloads) opens in the system browser.
export function followHtmlLink(href: string) {
  if (!href) return;
  if (href.startsWith('mailto:') || href.startsWith('tel:')) {
    Linking.openURL(href).catch(() => {});
    return;
  }
  if (isInAppPath(href)) {
    router.push({ pathname: '/page', params: { path: normalizePath(href) } });
    return;
  }
  openExternal(absoluteUrl(href));
}

// ── images ───────────────────────────────────────────────────────────────────

function HtmlImage({ src, width }: { src: string; width: number }) {
  const [ratio, setRatio] = useState<number | null>(null);
  const uri = absoluteUrl(src);
  if (!uri) return null;

  return (
    <Image
      source={{ uri }}
      style={{ width, height: width / (ratio ?? 16 / 9), borderRadius: Radius.md }}
      contentFit="contain"
      transition={150}
      onLoad={event => {
        const { width: w, height: h } = event.source;
        if (w && h) setRatio(w / h);
      }}
    />
  );
}

// ── media placeholders ───────────────────────────────────────────────────────

function MediaCard({ label, url, icon }: { label: string; url: string; icon: 'play-circle' | 'open-outline' }) {
  return (
    <TouchableOpacity style={styles.mediaCard} onPress={() => openExternal(absoluteUrl(url))} activeOpacity={0.7}>
      <Ionicons name={icon} size={22} color={NDMA_COLORS.primary} />
      <Text style={styles.mediaLabel} numberOfLines={2}>{label}</Text>
      <Ionicons name="chevron-forward" size={16} color={NDMA_COLORS.text.muted} />
    </TouchableOpacity>
  );
}

// ── bootstrap accordion ──────────────────────────────────────────────────────

// NDMA uses Bootstrap accordions (e.g. the PM's 10 Point Agenda page), where
// every panel is collapsed until tapped. Rendering them all expanded turned
// that page into an unreadable wall of text, so they stay collapsible here.
function HtmlAccordion({
  item,
  ctx,
  keyPrefix,
  options,
}: {
  item: HtmlElement;
  ctx: RenderContext;
  keyPrefix: string;
  options: BlockOptions;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const header = findByClass([item], 'accordion-header');
  const body = findByClass([item], 'accordion-body') ?? findByClass([item], 'accordion-collapse');
  const title = header ? textContent(header).replace(/\s+/g, ' ').trim() : '';

  if (!title && !body) return null;

  return (
    <View style={styles.accordion}>
      <TouchableOpacity
        style={styles.accordionHeader}
        onPress={() => setIsOpen(open => !open)}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityState={{ expanded: isOpen }}>
        <Text style={[styles.accordionTitle, { fontSize: 14 * ctx.scale }]}>{title}</Text>
        <Ionicons
          name={isOpen ? 'chevron-up' : 'chevron-down'}
          size={16}
          color={NDMA_COLORS.primary}
        />
      </TouchableOpacity>

      {isOpen && body && (
        <View style={styles.accordionBody}>
          {renderBlocks(body.children, ctx, `${keyPrefix}-body`, options)}
        </View>
      )}
    </View>
  );
}

// ── renderer ─────────────────────────────────────────────────────────────────

interface RenderContext {
  width: number;
  scale: number;
  /** Colour overrides applied when rendering onto a dark surface. */
  tone: { body?: object; heading?: object; link?: object };
  /** Inside a table cell — headings shrink to cell text size. */
  compact?: boolean;
}

function renderInline(nodes: HtmlNode[], ctx: RenderContext, keyPrefix: string): React.ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`;

    if (node.type === 'text') return <Fragment key={key}>{node.text}</Fragment>;

    switch (node.tag) {
      case 'br':
        return <Fragment key={key}>{'\n'}</Fragment>;

      case 'a': {
        const href = node.attrs.href ?? '';
        const label = renderInline(node.children, ctx, key);
        if (!href) return <Fragment key={key}>{label}</Fragment>;
        return (
          <Text key={key} style={[styles.link, ctx.tone.link]} onPress={() => followHtmlLink(href)}>
            {label}
          </Text>
        );
      }

      case 'b':
      case 'strong':
        return (
          <Text key={key} style={[styles.bold, ctx.tone.heading]}>
            {renderInline(node.children, ctx, key)}
          </Text>
        );

      case 'i':
      case 'em':
        return <Text key={key} style={styles.italic}>{renderInline(node.children, ctx, key)}</Text>;

      case 'u':
      case 'ins':
        return <Text key={key} style={styles.underline}>{renderInline(node.children, ctx, key)}</Text>;

      case 's':
      case 'del':
      case 'strike':
        return <Text key={key} style={styles.strike}>{renderInline(node.children, ctx, key)}</Text>;

      case 'sup':
      case 'sub':
      case 'small':
        return (
          <Text key={key} style={{ fontSize: 11 * ctx.scale }}>
            {renderInline(node.children, ctx, key)}
          </Text>
        );

      default:
        return <Fragment key={key}>{renderInline(node.children, ctx, key)}</Fragment>;
    }
  });
}

function collectRows(table: HtmlElement): HtmlElement[] {
  const rows: HtmlElement[] = [];
  const walk = (nodes: HtmlNode[]) => {
    for (const node of nodes) {
      if (node.type !== 'element') continue;
      if (node.tag === 'tr') rows.push(node);
      else if (['thead', 'tbody', 'tfoot'].includes(node.tag)) walk(node.children);
    }
  };
  walk(table.children);
  return rows;
}

// Column sizing from the widths NDMA's editors declare (`width="120"` or
// `style="width:5%"`). Without this a "S No." column claims the same space as
// the document title beside it, which is what made these tables unreadable.
const MIN_COLUMN = 38;
const DEFAULT_COLUMN = 150;

function columnWidths(cellsPerRow: HtmlElement[][], columns: number, available: number): number[] {
  const declared: (number | null)[] = [];

  for (let col = 0; col < columns; col++) {
    let value: number | null = null;
    for (const cells of cellsPerRow) {
      const raw = cells[col]?.attrs.width?.trim();
      if (!raw) continue;
      const percent = /^([\d.]+)%$/.exec(raw);
      const pixels = /^([\d.]+)(?:px)?$/.exec(raw);
      if (percent) value = (parseFloat(percent[1]) / 100) * available;
      else if (pixels) value = parseFloat(pixels[1]);
      if (value !== null && Number.isFinite(value) && value > 0) break;
      value = null;
    }
    declared.push(value);
  }

  const known = declared.filter((w): w is number => w !== null);
  if (!known.length) {
    // Nothing declared: two columns share the screen, more get a fixed width.
    const fallback = columns <= 2 ? available / columns : DEFAULT_COLUMN;
    return Array.from({ length: columns }, () => fallback);
  }

  const leftover = Math.max(0, available - known.reduce((sum, w) => sum + w, 0));
  const undeclared = declared.length - known.length;
  return declared.map(w =>
    Math.max(MIN_COLUMN, w ?? (undeclared ? leftover / undeclared : DEFAULT_COLUMN)),
  );
}

function renderTable(table: HtmlElement, ctx: RenderContext, key: string) {
  const rows = collectRows(table);
  if (!rows.length) return null;

  const cellsPerRow = rows.map(row =>
    row.children.filter((c): c is HtmlElement => c.type === 'element' && (c.tag === 'td' || c.tag === 'th')),
  );
  const columns = Math.max(...cellsPerRow.map(cells => cells.length));
  if (!columns) return null;

  const widths = columnWidths(cellsPerRow, columns, ctx.width - 2);
  // Tables that fit stay put; wider ones scroll horizontally so the row and
  // column structure of NDMA's document listings survives.
  const fits = widths.reduce((sum, w) => sum + w, 0) <= ctx.width;

  const grid = (
    <View style={styles.table}>
      {cellsPerRow.map((cells, rowIndex) => {
        const isHeader = cells.length > 0 && cells.every(cell => cell.tag === 'th');
        return (
          <View
            key={`${key}-r${rowIndex}`}
            style={[styles.tableRow, isHeader && styles.tableHeaderRow, rowIndex % 2 === 1 && !isHeader && styles.tableRowAlt]}>
            {Array.from({ length: columns }, (_, colIndex) => {
              const cell = cells[colIndex];
              const cellWidth = widths[colIndex];
              return (
                <View key={`${key}-r${rowIndex}c${colIndex}`} style={[styles.tableCell, { width: cellWidth }]}>
                  {cell ? (
                    <View style={styles.tableCellInner}>
                      {renderBlocks(cell.children, { ...ctx, compact: true }, `${key}-r${rowIndex}c${colIndex}`, {
                        textStyle: isHeader ? styles.tableHeaderText : styles.tableCellText,
                        width: Math.max(24, cellWidth - Spacing.base),
                      })}
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>
        );
      })}
    </View>
  );

  if (fits) return <View key={key} style={styles.block}>{grid}</View>;

  return (
    <ScrollView
      key={key}
      horizontal
      showsHorizontalScrollIndicator
      style={styles.block}
      contentContainerStyle={styles.tableScroll}>
      {grid}
    </ScrollView>
  );
}

function renderListItem(
  item: HtmlElement,
  ctx: RenderContext,
  key: string,
  marker: string,
) {
  return (
    <View key={key} style={styles.listItem}>
      <Text style={[styles.listMarker, { fontSize: 15 * ctx.scale }]}>{marker}</Text>
      <View style={styles.listBody}>
        {renderBlocks(item.children, ctx, key, { width: ctx.width - 24 })}
      </View>
    </View>
  );
}

interface BlockOptions {
  textStyle?: object;
  width?: number;
}

function renderBlocks(
  nodes: HtmlNode[],
  ctx: RenderContext,
  keyPrefix: string,
  options: BlockOptions = {},
): React.ReactNode[] {
  const childCtx: RenderContext = options.width ? { ...ctx, width: options.width } : ctx;
  const output: React.ReactNode[] = [];
  let inlineRun: HtmlNode[] = [];

  const flushInline = () => {
    if (!inlineRun.length) return;
    const hasText = inlineRun.some(n => textContent(n).trim());
    if (hasText) {
      const key = `${keyPrefix}-t${output.length}`;
      output.push(
        <Text
          key={key}
          style={[
            styles.paragraph,
            { fontSize: 15 * ctx.scale, lineHeight: 24 * ctx.scale },
            ctx.tone.body,
            options.textStyle,
          ]}>
          {renderInline(inlineRun, childCtx, key)}
        </Text>,
      );
    }
    inlineRun = [];
  };

  nodes.forEach((node, index) => {
    if (isInline(node)) {
      inlineRun.push(node);
      return;
    }
    flushInline();

    const element = node as HtmlElement;
    const key = `${keyPrefix}-b${index}`;

    // Collapsible panels are matched on structure, before the tag dispatch.
    if (hasClass(element, 'accordion-item')) {
      output.push(
        <HtmlAccordion key={key} item={element} ctx={childCtx} keyPrefix={key} options={options} />,
      );
      return;
    }

    switch (element.tag) {
      case 'img': {
        const src = element.attrs.src ?? '';
        if (src) output.push(<View key={key} style={styles.block}><HtmlImage src={src} width={childCtx.width} /></View>);
        break;
      }

      case 'hr':
        output.push(<View key={key} style={styles.hr} />);
        break;

      case 'h1':
      case 'h2':
      case 'h3':
      case 'h4':
      case 'h5':
      case 'h6': {
        // Inside a table cell a real heading size dwarfs the row — NDMA nests
        // <h2> in cells — so headings there render as emphasised body text.
        const size = (ctx.compact ? 14 : HEADING_SIZES[element.tag]) * ctx.scale;
        output.push(
          <Text
            key={key}
            style={[styles.heading, { fontSize: size, lineHeight: size * 1.35 }, ctx.tone.heading]}>
            {renderInline(element.children, childCtx, key)}
          </Text>,
        );
        break;
      }

      case 'ul':
      case 'ol': {
        const items = element.children.filter(
          (c): c is HtmlElement => c.type === 'element' && c.tag === 'li',
        );
        output.push(
          <View key={key} style={styles.list}>
            {items.map((item, i) =>
              renderListItem(item, childCtx, `${key}-i${i}`, element.tag === 'ol' ? `${i + 1}.` : '•'),
            )}
          </View>,
        );
        break;
      }

      case 'table':
        output.push(renderTable(element, childCtx, key));
        break;

      case 'blockquote':
        output.push(
          <View key={key} style={styles.quote}>
            {renderBlocks(element.children, childCtx, key, options)}
          </View>,
        );
        break;

      case 'video': {
        const source = element.children.find(
          (c): c is HtmlElement => c.type === 'element' && c.tag === 'source',
        );
        const src = element.attrs.src ?? source?.attrs.src ?? '';
        if (src) output.push(<MediaCard key={key} label="Play video" url={src} icon="play-circle" />);
        break;
      }

      case 'iframe': {
        const src = element.attrs.src ?? '';
        if (src) output.push(<MediaCard key={key} label={element.attrs.title || 'Open embedded content'} url={src} icon="open-outline" />);
        break;
      }

      // Structural wrappers — render through to their children.
      default:
        output.push(
          <Fragment key={key}>{renderBlocks(element.children, childCtx, key, options)}</Fragment>,
        );
    }
  });

  flushInline();
  return output;
}

// ── public component ─────────────────────────────────────────────────────────

interface HtmlContentProps {
  html: string;
  /** Available content width in px. Defaults to the screen width minus page padding. */
  contentWidth?: number;
  /** Use "onDark" when rendering onto a dark surface (e.g. the navy contact card). */
  tone?: 'default' | 'onDark';
}

const ON_DARK_TONE = {
  body: { color: NDMA_COLORS.white },
  heading: { color: NDMA_COLORS.white },
  link: { color: NDMA_COLORS.primaryFixed },
};

export function HtmlContent({ html, contentWidth, tone = 'default' }: HtmlContentProps) {
  const { width } = useWindowDimensions();
  const { settings } = useAppSettings();

  if (!html?.trim()) return null;

  const ctx: RenderContext = {
    width: contentWidth ?? width - Spacing.base * 2,
    scale: FONT_SCALE[settings.fontSize] ?? 1,
    tone: tone === 'onDark' ? ON_DARK_TONE : {},
  };

  return <View style={styles.root}>{renderBlocks(parseHtml(html), ctx, 'n')}</View>;
}

const styles = StyleSheet.create({
  root: { width: '100%' },
  block: { marginBottom: Spacing.md },
  paragraph: {
    color: NDMA_COLORS.text.secondary,
    marginBottom: Spacing.md,
  },
  heading: {
    color: NDMA_COLORS.text.primary,
    fontWeight: '700',
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  bold: { fontWeight: '700', color: NDMA_COLORS.text.primary },
  italic: { fontStyle: 'italic' },
  underline: { textDecorationLine: 'underline' },
  strike: { textDecorationLine: 'line-through' },
  link: { color: NDMA_COLORS.primaryContainer, textDecorationLine: 'underline' },
  hr: {
    height: 1,
    backgroundColor: NDMA_COLORS.outlineVariant,
    marginVertical: Spacing.base,
  },
  // lists
  list: { marginBottom: Spacing.md, gap: 6 },
  listItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  listMarker: { color: NDMA_COLORS.secondaryContainer, fontWeight: '700', minWidth: 16 },
  listBody: { flex: 1 },
  // tables
  tableScroll: { paddingRight: Spacing.base },
  table: {
    borderWidth: 1,
    borderColor: NDMA_COLORS.outlineVariant,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  tableRow: { flexDirection: 'row' },
  tableRowAlt: { backgroundColor: NDMA_COLORS.surfaceContainerLow },
  tableHeaderRow: { backgroundColor: NDMA_COLORS.primary },
  tableCell: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: NDMA_COLORS.outlineVariant,
    padding: Spacing.sm,
  },
  tableCellInner: { flex: 1 },
  tableCellText: { fontSize: 13, lineHeight: 19, marginBottom: 0, color: NDMA_COLORS.text.secondary },
  tableHeaderText: { fontSize: 13, lineHeight: 19, marginBottom: 0, color: NDMA_COLORS.white, fontWeight: '700' },
  // media
  mediaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: NDMA_COLORS.outlineVariant,
    backgroundColor: NDMA_COLORS.white,
  },
  mediaLabel: { flex: 1, fontSize: 14, fontWeight: '600', color: NDMA_COLORS.text.primary },
  // accordion
  accordion: {
    borderWidth: 1,
    borderColor: NDMA_COLORS.outlineVariant,
    borderRadius: Radius.md,
    marginBottom: Spacing.sm,
    overflow: 'hidden',
    backgroundColor: NDMA_COLORS.white,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.md,
  },
  accordionTitle: {
    flex: 1,
    fontWeight: '700',
    color: NDMA_COLORS.primary,
    lineHeight: 20,
  },
  accordionBody: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: NDMA_COLORS.outlineVariant,
    paddingTop: Spacing.md,
  },
  quote: {
    borderLeftWidth: 3,
    borderLeftColor: NDMA_COLORS.secondaryContainer,
    paddingLeft: Spacing.md,
    marginBottom: Spacing.md,
  },
});
