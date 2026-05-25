export type LogoSize = "sm" | "md" | "lg" | "xl";
export type LogoVariant = "default" | "inverted" | "mono-dark" | "mono-light";

export const DEEP = "#0F2A44";
export const GOLD = "#C9A961";
export const IVORY = "#F8F4ED";

export const markWidth: Record<LogoSize, number> = {
  sm: 36,
  md: 56,
  lg: 84,
  xl: 120,
};

export const markStroke: Record<LogoSize, number> = {
  sm: 1,
  md: 1.2,
  lg: 1.5,
  xl: 2,
};

export const wordmarkSize: Record<LogoSize, number> = {
  sm: 24,
  md: 38,
  lg: 56,
  xl: 80,
};

export const descriptorSize: Record<LogoSize, number> = {
  sm: 7,
  md: 10,
  lg: 14,
  xl: 20,
};

/* Margins scale with size. Base values are for md; sm ~0.6x, lg ~1.4x, xl ~2x. */
export const wordmarkMarginTop: Record<LogoSize, number> = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
};

export const descriptorMarginTop: Record<LogoSize, number> = {
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
};

export const textColor: Record<LogoVariant, string> = {
  default: DEEP,
  inverted: IVORY,
  "mono-dark": DEEP,
  "mono-light": IVORY,
};

/* default + inverted keep the mark gold; mono variants match the text. */
export const markColor: Record<LogoVariant, string> = {
  default: GOLD,
  inverted: GOLD,
  "mono-dark": DEEP,
  "mono-light": IVORY,
};
