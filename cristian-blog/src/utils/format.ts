const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export const formatDate = (ms: number | null): string =>
  ms === null ? '' : dateFormatter.format(new Date(ms));

export const toIsoDate = (ms: number | null): string | undefined =>
  ms === null ? undefined : new Date(ms).toISOString();

/** Plain text from an HTML string, with whitespace collapsed. */
export const htmlToText = (html: string): string => {
  // Put a space after block-level tags so "<p>a</p><p>b</p>" reads "a b".
  const spaced = html.replace(
    /<\/(p|div|li|h[1-6]|pre|blockquote|tr|td|th)>|<br\s*\/?>/gi,
    '$& '
  );
  const doc = new DOMParser().parseFromString(spaced, 'text/html');
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
};

export const excerpt = (html: string, maxLength = 170): string => {
  const text = htmlToText(html);
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

export const readingTime = (html: string): string => {
  const words = htmlToText(html).split(' ').filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
};

export const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};
