// Single source of truth for the resume download.
//
// Whatever PDF you drop into `src/pdf/` is what the site serves. Replace the
// file (any filename) and the Download CV buttons pick it up automatically --
// there is no second copy to keep in sync.

const pdfs = import.meta.glob('./*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const entries = Object.entries(pdfs);

if (entries.length === 0) {
  throw new Error('No resume PDF found in src/pdf/. Add one .pdf file there.');
}

if (entries.length > 1) {
  throw new Error(
    `Expected exactly one PDF in src/pdf/, found ${entries.length}: ` +
      `${entries.map(([path]) => path).join(', ')}. ` +
      'Keep a single resume file so the download is unambiguous.',
  );
}

const [path, url] = entries[0];

/** URL of the resume PDF, content-hashed by Vite so updates bust browser caches. */
export const resumeUrl = url;

/** Filename the browser saves the download as, taken from the file in src/pdf/. */
export const resumeFileName = path.replace('./', '');
