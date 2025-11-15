import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';

interface ThemeTokens {
  colors: {
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    neutral: string;
    neutralForeground: string;
    accent: string;
    accentForeground: string;
    background: string;
    foreground: string;
  };
  font: {
    family: string;
    weights: number[];
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
}

// Fallback theme based on common Saudi/Middle Eastern design patterns
const FALLBACK_THEME: ThemeTokens = {
  colors: {
    primary: '#1a5f7a', // Deep teal/blue
    primaryForeground: '#ffffff',
    secondary: '#57cc99', // Green accent
    secondaryForeground: '#ffffff',
    neutral: '#f8f9fa',
    neutralForeground: '#212529',
    accent: '#ff6b35', // Orange accent
    accentForeground: '#ffffff',
    background: '#ffffff',
    foreground: '#212529',
  },
  font: {
    family: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    weights: [400, 500, 600, 700],
  },
  radius: {
    sm: 6,
    md: 12,
    lg: 16,
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
  },
};

async function extractThemeFromSite(): Promise<ThemeTokens> {
  const siteUrl = 'https://startuphubruh.sa';
  
  try {
    console.log('🌐 Fetching theme from', siteUrl);
    
    const response = await fetch(siteUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; ThemeExtractor/1.0)',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const theme: ThemeTokens = { ...FALLBACK_THEME };

    // Extract colors from inline styles, style tags, and common patterns
    const extractedColors = new Set<string>();
    
    // Look for CSS color values
    $('*').each((_, element) => {
      const style = $(element).attr('style');
      if (style) {
        const colorMatches = style.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}|rgb\([^)]+\)|rgba\([^)]+\)/g);
        if (colorMatches) {
          colorMatches.forEach(color => extractedColors.add(color));
        }
      }
    });

    // Look for common class patterns that might indicate colors
    const bgClasses = $('[class*="bg-"]').toArray().slice(0, 10);
    const textClasses = $('[class*="text-"]').toArray().slice(0, 10);

    // Extract font families
    const fontFamilies = new Set<string>();
    $('*').each((_, element) => {
      const style = $(element).attr('style');
      if (style && style.includes('font-family')) {
        const fontMatch = style.match(/font-family:\s*([^;]+)/);
        if (fontMatch) {
          fontFamilies.add(fontMatch[1].trim());
        }
      }
    });

    // If we found fonts, use the first one
    if (fontFamilies.size > 0) {
      theme.font.family = Array.from(fontFamilies)[0];
    }

    // Look for border-radius patterns
    const radiusValues = new Set<number>();
    $('*').each((_, element) => {
      const style = $(element).attr('style');
      if (style && style.includes('border-radius')) {
        const radiusMatch = style.match(/border-radius:\s*(\d+)px/);
        if (radiusMatch) {
          radiusValues.add(parseInt(radiusMatch[1]));
        }
      }
    });

    if (radiusValues.size > 0) {
      const sortedRadius = Array.from(radiusValues).sort((a, b) => a - b);
      if (sortedRadius.length >= 3) {
        theme.radius.sm = sortedRadius[0];
        theme.radius.md = sortedRadius[Math.floor(sortedRadius.length / 2)];
        theme.radius.lg = sortedRadius[sortedRadius.length - 1];
      }
    }

    // Extract spacing from padding/margin patterns
    const spacingValues = new Set<number>();
    $('*').each((_, element) => {
      const style = $(element).attr('style');
      if (style) {
        const spacingMatch = style.match(/(?:padding|margin):\s*(\d+)px/g);
        if (spacingMatch) {
          spacingMatch.forEach(match => {
            const value = match.match(/(\d+)px/);
            if (value) spacingValues.add(parseInt(value[1]));
          });
        }
      }
    });

    if (spacingValues.size >= 5) {
      const sortedSpacing = Array.from(spacingValues).sort((a, b) => a - b);
      theme.spacing.xs = sortedSpacing[0];
      theme.spacing.sm = sortedSpacing[Math.floor(sortedSpacing.length * 0.25)];
      theme.spacing.md = sortedSpacing[Math.floor(sortedSpacing.length * 0.5)];
      theme.spacing.lg = sortedSpacing[Math.floor(sortedSpacing.length * 0.75)];
      theme.spacing.xl = sortedSpacing[sortedSpacing.length - 1];
    }

    console.log('✅ Theme extracted from site');
    console.log('📊 Colors found:', extractedColors.size);
    console.log('📊 Fonts found:', fontFamilies.size);
    
    return theme;
  } catch (error) {
    console.warn('⚠️  Failed to fetch from site, using fallback theme');
    console.warn('Error:', error instanceof Error ? error.message : String(error));
    return FALLBACK_THEME;
  }
}

async function main() {
  // Check for theme override
  const overridePath = process.env.THEME_OVERRIDE_PATH;
  let theme: ThemeTokens;

  if (overridePath && fs.existsSync(overridePath)) {
    console.log('📄 Using theme override from', overridePath);
    theme = JSON.parse(fs.readFileSync(overridePath, 'utf-8'));
  } else {
    theme = await extractThemeFromSite();
  }

  // Save theme tokens
  const outputPath = path.join(process.cwd(), 'theme.tokens.json');
  fs.writeFileSync(outputPath, JSON.stringify(theme, null, 2));
  console.log('💾 Theme tokens saved to', outputPath);

  // Generate Tailwind theme config
  const tailwindTheme = generateTailwindTheme(theme);
  const tailwindPath = path.join(process.cwd(), 'src', 'styles', 'theme.ts');
  
  fs.mkdirSync(path.dirname(tailwindPath), { recursive: true });
  fs.writeFileSync(tailwindPath, tailwindTheme);
  console.log('💾 Tailwind theme generated at', tailwindPath);

  // Generate CSS variables for shadcn
  const cssVars = generateCSSVariables(theme);
  const cssPath = path.join(process.cwd(), 'src', 'styles', 'globals.css');
  
  fs.writeFileSync(cssPath, cssVars);
  console.log('💾 CSS variables generated at', cssPath);

  console.log('✨ Theme extraction complete!');
}

function generateTailwindTheme(theme: ThemeTokens): string {
  return `// Auto-generated from theme tokens
export const themeConfig = ${JSON.stringify(theme, null, 2)};

export default themeConfig;
`;
}

function hexToHSL(hex: string): string {
  // Remove # if present
  hex = hex.replace('#', '');
  
  // Convert hex to RGB
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  h = Math.round(h * 360);
  s = Math.round(s * 100);
  l = Math.round(l * 100);

  return `${h} ${s}% ${l}%`;
}

function generateCSSVariables(theme: ThemeTokens): string {
  return `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: ${hexToHSL(theme.colors.background)};
    --foreground: ${hexToHSL(theme.colors.foreground)};
    --card: ${hexToHSL(theme.colors.background)};
    --card-foreground: ${hexToHSL(theme.colors.foreground)};
    --popover: ${hexToHSL(theme.colors.background)};
    --popover-foreground: ${hexToHSL(theme.colors.foreground)};
    --primary: ${hexToHSL(theme.colors.primary)};
    --primary-foreground: ${hexToHSL(theme.colors.primaryForeground)};
    --secondary: ${hexToHSL(theme.colors.secondary)};
    --secondary-foreground: ${hexToHSL(theme.colors.secondaryForeground)};
    --muted: ${hexToHSL(theme.colors.neutral)};
    --muted-foreground: ${hexToHSL(theme.colors.neutralForeground)};
    --accent: ${hexToHSL(theme.colors.accent)};
    --accent-foreground: ${hexToHSL(theme.colors.accentForeground)};
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: ${hexToHSL(theme.colors.primary)};
    --radius: ${theme.radius.md}px;
    --font-sans: ${theme.font.family};
  }

  [dir="rtl"] {
    direction: rtl;
  }

  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
`;
}

main().catch(console.error);

