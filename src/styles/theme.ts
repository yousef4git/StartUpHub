import tokens from '../../brand/tokens.json';

/**
 * Theme tokens loaded from brand/tokens.json
 * This is the single source of truth for all design tokens
 */
export const theme = tokens;

/**
 * Helper to get CSS variable name for a token
 * @param path - dot notation path to token (e.g., 'colors.primary')
 * @returns CSS variable name (e.g., 'var(--color-primary)')
 */
export function cnToken(path: string): string {
  const parts = path.split('.');
  const category = parts[0];
  const name = parts.slice(1).join('-');
  
  return `var(--${category.slice(0, -1)}-${name})`;
}

/**
 * Generate CSS variables from tokens
 * Used in globals.css
 */
export function generateCSSVariables(): string {
  const vars: string[] = [];
  
  // Colors
  Object.entries(theme.colors).forEach(([key, value]) => {
    vars.push(`  --color-${kebabCase(key)}: ${value};`);
  });
  
  // Font sizes
  Object.entries(theme.font.sizes).forEach(([key, value]) => {
    vars.push(`  --font-size-${key}: ${value};`);
  });
  
  // Line heights
  Object.entries(theme.font.lineHeights).forEach(([key, value]) => {
    vars.push(`  --line-height-${key}: ${value};`);
  });
  
  // Radius
  Object.entries(theme.radius).forEach(([key, value]) => {
    vars.push(`  --radius-${key}: ${value};`);
  });
  
  // Spacing
  Object.entries(theme.spacing).forEach(([key, value]) => {
    vars.push(`  --space-${key}: ${value};`);
  });
  
  // Shadows
  Object.entries(theme.shadows).forEach(([key, value]) => {
    vars.push(`  --shadow-${key}: ${value};`);
  });
  
  // Transitions
  Object.entries(theme.transition).forEach(([key, value]) => {
    vars.push(`  --transition-${key}: ${value};`);
  });
  
  return vars.join('\n');
}

function kebabCase(str: string): string {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}

/**
 * Type-safe token access
 */
export type ColorToken = keyof typeof theme.colors;
export type SpacingToken = keyof typeof theme.spacing;
export type RadiusToken = keyof typeof theme.radius;
export type FontSizeToken = keyof typeof theme.font.sizes;

