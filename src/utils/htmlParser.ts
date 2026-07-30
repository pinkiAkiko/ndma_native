// Minimal HTML parser for Drupal's `body.processed` output.
//
// NDMA page bodies are mostly tables of documents, images, links and lists
// (plus a lot of inline style attributes we ignore). There's no WebView or
// html-rendering dependency in this app, so we parse to a small tree and let
// HtmlContent render it with native components.

export interface HtmlText {
  type: 'text';
  text: string;
}

export interface HtmlElement {
  type: 'element';
  tag: string;
  attrs: Record<string, string>;
  children: HtmlNode[];
}

export type HtmlNode = HtmlText | HtmlElement;

// Elements that never have a closing tag.
const VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

// Contents are not markup — skipped wholesale.
const RAW_TEXT_TAGS = new Set(['script', 'style', 'noscript']);

// Block tags that implicitly close an open <p>.
const CLOSES_PARAGRAPH = new Set([
  'address', 'article', 'blockquote', 'div', 'dl', 'fieldset', 'figure',
  'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr',
  'li', 'ol', 'p', 'pre', 'section', 'table', 'ul',
]);

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’',
  ldquo: '“', rdquo: '”', hellip: '…', middot: '·',
  bull: '•', deg: '°', trade: '™', copy: '©', reg: '®',
  laquo: '«', raquo: '»', times: '×', divide: '÷', euro: '€',
  pound: '£', yen: '¥', sect: '§', para: '¶', dagger: '†',
  larr: '←', rarr: '→', harr: '↔', shy: '', zwnj: '‌', zwj: '‍',
};

export function decodeEntities(input: string): string {
  return input.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g, (match, body: string) => {
    if (body[0] === '#') {
      const code =
        body[1] === 'x' || body[1] === 'X'
          ? parseInt(body.slice(2), 16)
          : parseInt(body.slice(1), 10);
      if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff) return match;
      try {
        return String.fromCodePoint(code);
      } catch {
        return match;
      }
    }
    const named = NAMED_ENTITIES[body] ?? NAMED_ENTITIES[body.toLowerCase()];
    return named !== undefined ? named : match;
  });
}

const ATTR_RE = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'`=<>]+)))?/g;

function parseAttrs(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  if (!raw.trim()) return attrs;

  ATTR_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = ATTR_RE.exec(raw))) {
    const name = match[1].toLowerCase();
    const value = match[2] ?? match[3] ?? match[4] ?? '';

    // Inline styling is dropped — the app supplies its own theme. The one
    // exception is a declared width: NDMA's document tables rely on it to keep
    // a narrow "S No." column from eating half the row. `class` is kept purely
    // as a structural hint (Bootstrap accordions), never for styling.
    if (name === 'style') {
      const width = /(?:^|;)\s*width\s*:\s*([\d.]+\s*(?:px|%))/i.exec(value);
      if (width && !attrs.width) attrs.width = width[1].replace(/\s+/g, '');
      continue;
    }

    attrs[name] = decodeEntities(value);
  }
  return attrs;
}

// Matches comments/doctypes and open/close tags. Quoted attribute values may
// legitimately contain ">", so they're consumed as units.
const TOKEN_RE =
  /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<!DOCTYPE[^>]*>|<(\/)?([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"']|"[^"]*"|'[^']*')*)(\/?)>/g;

export function parseHtml(html: string): HtmlNode[] {
  const root: HtmlElement = { type: 'element', tag: '#root', attrs: {}, children: [] };
  const stack: HtmlElement[] = [root];
  const top = () => stack[stack.length - 1];

  const pushText = (raw: string) => {
    if (!raw) return;
    const text = decodeEntities(raw);
    if (!text.trim()) {
      // Preserve a single separating space between inline elements.
      const siblings = top().children;
      const last = siblings[siblings.length - 1];
      if (last && !(last.type === 'text' && last.text === ' ')) {
        siblings.push({ type: 'text', text: ' ' });
      }
      return;
    }
    top().children.push({ type: 'text', text });
  };

  // Close the nearest matching ancestor, if one is open.
  const closeTag = (tag: string) => {
    for (let i = stack.length - 1; i > 0; i--) {
      if (stack[i].tag === tag) {
        stack.length = i;
        return;
      }
    }
  };

  TOKEN_RE.lastIndex = 0;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = TOKEN_RE.exec(html))) {
    pushText(html.slice(cursor, match.index));
    cursor = TOKEN_RE.lastIndex;

    const [full, closing, rawTag, rawAttrs = '', selfClosing] = match;
    if (!rawTag) continue; // comment / doctype / CDATA
    const tag = rawTag.toLowerCase();

    if (closing) {
      closeTag(tag);
      continue;
    }

    if (RAW_TEXT_TAGS.has(tag)) {
      const end = html.toLowerCase().indexOf(`</${tag}`, cursor);
      cursor = end === -1 ? html.length : html.indexOf('>', end) + 1;
      TOKEN_RE.lastIndex = cursor;
      continue;
    }

    // Drupal sometimes emits unclosed <p> / <li> — close them implicitly so
    // the tree doesn't nest the rest of the document inside them.
    if (top().tag === 'p' && CLOSES_PARAGRAPH.has(tag)) closeTag('p');
    if (tag === 'li' && top().tag === 'li') closeTag('li');
    if ((tag === 'td' || tag === 'th') && (top().tag === 'td' || top().tag === 'th')) {
      closeTag(top().tag);
    }
    if (tag === 'tr' && top().tag === 'tr') closeTag('tr');

    const element: HtmlElement = { type: 'element', tag, attrs: parseAttrs(rawAttrs), children: [] };
    top().children.push(element);

    if (!VOID_TAGS.has(tag) && !selfClosing) stack.push(element);
    void full;
  }

  pushText(html.slice(cursor));
  return root.children;
}

// Flatten an element's text content (used for table cells, alt text, etc.).
export function textContent(node: HtmlNode): string {
  if (node.type === 'text') return node.text;
  if (node.tag === 'br') return '\n';
  return node.children.map(textContent).join('');
}

export function hasClass(node: HtmlNode, className: string): boolean {
  if (node.type !== 'element') return false;
  return (node.attrs.class ?? '').split(/\s+/).includes(className);
}

// First descendant (or self) carrying the given class.
export function findByClass(nodes: HtmlNode[], className: string): HtmlElement | null {
  for (const node of nodes) {
    if (node.type !== 'element') continue;
    if (hasClass(node, className)) return node;
    const nested = findByClass(node.children, className);
    if (nested) return nested;
  }
  return null;
}

// Collect every descendant element with the given tag, in document order.
export function findElements(nodes: HtmlNode[], tag: string): HtmlElement[] {
  const found: HtmlElement[] = [];
  const walk = (list: HtmlNode[]) => {
    for (const node of list) {
      if (node.type !== 'element') continue;
      if (node.tag === tag) found.push(node);
      walk(node.children);
    }
  };
  walk(nodes);
  return found;
}
