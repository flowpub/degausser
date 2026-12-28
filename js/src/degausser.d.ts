/// <reference lib="dom" />

/** Options accepted by `degausser` and `getRangeFromOffset`. */
export interface DegausserOptions {
  /** String used in place of alt text when it is empty or undefined. */
  placeholderString?: string;
  /** Number of times `placeholderString` is repeated. */
  placeholderCopies?: number;
  /** Return an offset map instead of the rendered text. */
  map?: boolean;
  /** Class names whose elements are skipped. */
  classBlacklist?: string[];
  /** Tag names (or local names) whose elements are skipped. */
  elementBlacklist?: string[];
  /** Element ids whose elements are skipped. */
  idBlacklist?: string[];
  /** The collector accepts additional, implementation-specific options. */
  [key: string]: unknown;
}

/** A whitespace position recorded while building an offset map. */
export interface WhitespaceEntry {
  after: number;
  position: number;
}

/** One entry of the offset map returned when `map: true` is used. */
export interface MapEntry {
  node: Node;
  content: string;
  whitespace: WhitespaceEntry[];
  /** Offset of the entry in the rendered text. */
  start: number;
  /** Length of the entry in the rendered text. */
  length: number;
}

export interface MapDegausserOptions extends DegausserOptions {
  map: true;
}

/**
 * Extracts text from the given node, similar to `HTMLElement.innerText`
 * but without taking layout or styling into account.
 */
export function degausser(parentNode: Node, options: MapDegausserOptions): MapEntry[];
export function degausser(parentNode: Node, options?: DegausserOptions): string;

/**
 * Builds a DOM Range covering the rendered text between two offsets.
 * When `map` is omitted it is computed from `doc`.
 */
export function getRangeFromOffset(
  start: number,
  end: number,
  doc?: Document | DocumentFragment,
  map?: MapEntry[] | null,
  options?: DegausserOptions,
): Range;
