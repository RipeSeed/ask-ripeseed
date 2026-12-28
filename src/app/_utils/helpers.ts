const segmenter =
  typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : undefined

/** Keep the UTF-16 length budget, including the trailing dots. */
export const truncateString = (str: string, n: number) => {
  if (str.length <= n) return str
  if (n <= 3) return '.'.repeat(Math.max(0, n))

  const cutoff = n - 3
  // The first omitted code unit may belong to a grapheme that starts earlier.
  const boundary = segmenter?.segment(str).containing(cutoff)?.index
  if (boundary !== undefined) return str.slice(0, boundary) + '...'

  // Older browsers without Intl.Segmenter can still avoid splitting a pair.
  const prefix = str.slice(0, cutoff).replace(/[\uD800-\uDBFF]$/, '')
  return prefix + '...'
}
