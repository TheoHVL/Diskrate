/** Streaming platforms supported by Diskrate. Mirrors the `Platform` enum of the database schema. */
export const PLATFORMS = ['SPOTIFY', 'DEEZER', 'APPLE_MUSIC'] as const;

export type Platform = (typeof PLATFORMS)[number];
