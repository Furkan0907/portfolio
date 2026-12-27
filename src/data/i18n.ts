export const languages = ['en', 'tr'] as const;
export type Lang = (typeof languages)[number];

/** A text that must exist in every language. A missing one fails `astro check`. */
export type Text = Record<Lang, string>;
