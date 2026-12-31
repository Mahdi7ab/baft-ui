import {foldSearchCharacters, foldSearchText} from './search-text';

export interface BaftHighlightPart {text: string; highlighted: boolean}

type Segment = {segment: string; index: number};
type SegmenterConstructor = new (locale?: string, options?: {granularity: 'grapheme'}) => {
  segment(value: string): Iterable<Segment>;
};

function graphemes(value: string): Segment[] {
  const Segmenter = (Intl as unknown as {Segmenter?: SegmenterConstructor}).Segmenter;
  if (Segmenter) return Array.from(new Segmenter(undefined, {granularity: 'grapheme'}).segment(value));
  // Keep combining marks and joined emoji with their preceding character on older runtimes.
  const parts: Segment[] = [];
  for (const character of value) {
    const previous = parts[parts.length - 1];
    if (previous && (/^[\p{M}\uFE0F\u200D]$/u.test(character) || previous.segment.endsWith('\u200D'))) {
      previous.segment += character;
    } else {
      parts.push({segment: character, index: previous ? previous.index + previous.segment.length : 0});
    }
  }
  return parts;
}

/** Highlight matches in the original text, retaining complete graphemes and original spelling. */
export function highlightText(text: string, query: string): BaftHighlightPart[] {
  const term = foldSearchText(query);
  if (!text || !term) return text ? [{text, highlighted: false}] : [];
  const compact = /[\u0600-\u06ff]/u.test(term);
  const needle = compact ? term.replace(/ /g, '') : term;
  const positions: {start: number; end: number}[] = [];
  let folded = '';
  for (const {segment, index} of graphemes(text)) {
    const end = index + segment.length;
    for (const character of foldSearchCharacters(segment)) {
      const space = /\s/u.test(character);
      if (compact && space) continue;
      if (space && folded.endsWith(' ')) {
        positions[positions.length - 1].end = end;
        continue;
      }
      const value = space ? ' ' : character;
      folded += value;
      for (let i = 0; i < value.length; i++) positions.push({start: index, end});
    }
  }
  const ranges: {start: number; end: number}[] = [];
  for (let offset = 0; needle && offset <= folded.length - needle.length;) {
    const match = folded.indexOf(needle, offset);
    if (match < 0) break;
    const start = positions[match].start, end = positions[match + needle.length - 1].end;
    const previous = ranges[ranges.length - 1];
    if (previous && start < previous.end) previous.end = Math.max(previous.end, end);
    else ranges.push({start, end});
    offset = match + needle.length;
  }
  const parts: BaftHighlightPart[] = [];
  let end = 0;
  for (const range of ranges) {
    if (range.start > end) parts.push({text: text.slice(end, range.start), highlighted: false});
    parts.push({text: text.slice(range.start, range.end), highlighted: true});
    end = range.end;
  }
  if (end < text.length) parts.push({text: text.slice(end), highlighted: false});
  return parts;
}
