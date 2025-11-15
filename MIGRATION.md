# Design System Migration Guide
# دليل ترحيل نظام التصميم

**Version:** 1.0  
**Date:** November 13, 2025  
**Status:** ✅ Phase 1 Complete - Foundation Ready

---

## 📋 Overview / نظرة عامة

This guide documents the migration from ad-hoc styling to a **token-based design system** aligned with the StartUpHubRuh brand identity.

تم ترحيل المشروع من استخدام ألوان مباشرة إلى **نظام تصميم مبني على tokens** متوافق مع الهوية الرسمية لـ StartUpHubRuh.

---

## ✅ What's Been Completed / ما تم إنجازه

### Phase 1: Foundation (COMPLETE ✅)

#### 1. Brand Tokens (`brand/tokens.json`)
```json
{
  "colors": {
    "primary": "#007B8E",     // Teal (الأساسي)
    "secondary": "#00BCD4",   // Cyan (الثانوي)
    "accent": "#83C441",      // Green (المميز)
    ...
  },
  "font": {...},
  "radius": {...},
  "spacing": {...},
  "shadows": {...}
}
```

✅ **Single source of truth** for all design tokens  
✅ All official brand colors included  
✅ Semantic naming (primary, secondary, success, etc.)

#### 2. Theme System (`src/styles/theme.ts`)
```typescript
import tokens from '../../brand/tokens.json';

export function cnToken(path: string): string {
  return `var(--${path})`;
}
```

✅ Type-safe token access  
✅ CSS variable generation  
✅ Helper functions for developers

#### 3. Tailwind Configuration (`tailwind.config.ts`)
```typescript
import tokens from "./brand/tokens.json";

// All colors, spacing, radii, etc. now use tokens
```

✅ Complete Tailwind integration  
✅ RTL support via `tailwindcss-rtl`  
✅ All theme values from tokens

#### 4. Global Styles (`src/app/globals.css`)
```css
:root {
  --color-primary: #007B8E;
  --color-secondary: #00BCD4;
  /* ... all tokens as CSS variables */
}
```

✅ No more raw HEX colors in CSS  
✅ Dark mode support ready  
✅ RTL/LTR directionality  
✅ Focus states using tokens  
✅ Reduced motion support

---

## 🎨 Color Migration Map / خارطة ترحيل الألوان

### Old → New Mapping

| Old HEX | New Token | Usage |
|---------|-----------|-------|
| `#007B8E` | `var(--color-primary)` | Primary buttons, headers |
| `#00BCD4` | `var(--color-secondary)` | Secondary actions, accents |
| `#83C441` | `var(--color-accent)` | Success states, CTAs |
| `#006F7F` | `var(--color-teal-dark)` | Dark variants |
| `#7B68C4` | `var(--color-purple)` | Special highlights |
| `#FFFFFF` | `var(--color-bg)` | Backgrounds |
| `#001F2B` | `var(--color-fg)` | Text color |
| `#F3F4F6` | `var(--color-muted)` | Muted backgrounds |
| `#E5E7EB` | `var(--color-border)` | Borders |
| `#EF4444` | `var(--color-error)` | Error states |
| `#F59E0B` | `var(--color-warning)` | Warning states |

### Tailwind Classes Migration

**Old:**
```tsx
<div className="bg-[#007B8E] text-white">
```

**New:**
```tsx
<div className="bg-primary text-primary-foreground">
```

**Old:**
```tsx
<button className="bg-[#83C441] hover:bg-[#7AC142]">
```

**New:**
```tsx
<button className="bg-accent hover:bg-accent-hover">
```

---

## 🔧 How to Use Tokens / كيفية استخدام الـ Tokens

### Option 1: Tailwind Classes (Recommended)

```tsx
// Colors
<div className="bg-primary text-primary-foreground">
<div className="bg-secondary text-secondary-foreground">
<div className="bg-accent text-accent-foreground">
<div className="bg-success text-success-foreground">
<div className="text-error">

// Spacing
<div className="p-4 m-6 gap-8">

// Radius
<div className="rounded-md">  // 0.625rem
<div className="rounded-lg">  // 0.875rem
<div className="rounded-xl">  // 1.25rem

// Shadows
<div className="shadow-md">
<div className="shadow-lg">
<div className="shadow-glow">
```

### Option 2: CSS Variables (When needed)

```tsx
<div style={{ 
  backgroundColor: 'var(--color-primary)',
  borderRadius: 'var(--radius-lg)'
}}>
```

### Option 3: Theme Utility (For complex logic)

```typescript
import { theme, cnToken } from '@/styles/theme';

const color = theme.colors.primary;
const cssVar = cnToken('colors.primary'); // 'var(--color-primary)'
```

---

## 🚫 What NOT to Do / ما يجب تجنبه

### ❌ DON'T use raw HEX colors

```tsx
// ❌ BAD
<div className="bg-[#007B8E]">
<div style={{ color: '#00BCD4' }}>

// ✅ GOOD
<div className="bg-primary">
<div className="text-secondary">
```

### ❌ DON'T use arbitrary values for spacing

```tsx
// ❌ BAD
<div className="p-[18px]">

// ✅ GOOD
<div className="p-4">  // 1rem (16px)
<div className="p-5">  // 1.25rem (20px)
```

### ❌ DON'T hardcode shadows

```tsx
// ❌ BAD
<div style={{ boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>

// ✅ GOOD
<div className="shadow-md">
```

---

## 📦 Component Updates Needed / المكونات التي تحتاج تحديث

### High Priority (Phase 2)

- [ ] `src/components/ui/button.tsx` - Use token-based colors
- [ ] `src/components/ui/card.tsx` - Use token-based spacing/shadows
- [ ] `src/components/ui/badge.tsx` - Use semantic color variants
- [ ] `src/components/ui/alert.tsx` - Use semantic colors
- [ ] `src/components/ui/input.tsx` - Use token borders/focus
- [ ] `src/components/ui/select.tsx` - Use token borders/focus
- [ ] `src/components/ui/dialog.tsx` - Use token spacing/shadows

### Medium Priority (Phase 3)

- [ ] `src/app/[locale]/page.tsx` - Hero section gradients
- [ ] `src/app/[locale]/memberships/page.tsx` - Card styling
- [ ] `src/app/[locale]/offices/page.tsx` - Stats cards
- [ ] `src/app/[locale]/events/page.tsx` - Event cards
- [ ] `src/components/header.tsx` - Navigation styling
- [ ] `src/components/footer.tsx` - Footer styling

### Low Priority (Phase 4)

- [ ] Admin pages - Consistent spacing/borders
- [ ] Forms - Token-based styling
- [ ] Tables - Token-based styling

---

## 🎯 Next Steps / الخطوات التالية

### Immediate (This Week)

1. **Install ESLint rule** to prevent raw HEX
   ```bash
   npm install eslint-plugin-no-literal-colors --save-dev
   ```

2. **Run codemod** to replace existing HEX colors
   ```bash
   npx jscodeshift -t scripts/codemods/colors-to-tokens.ts src/**/*.tsx
   ```

3. **Update shadcn/ui components** to use tokens

### Short-term (Next 2 Weeks)

4. **Update public pages** (home, memberships, offices, events)
5. **Update admin pages** for consistency
6. **Add component tests**
7. **Set up visual regression tests** (Playwright)

### Long-term (Next Month)

8. **Create theme preview page** `/admin/theme`
9. **Document component patterns**
10. **Add dark mode toggle**
11. **Performance audit**

---

## 🔍 Verification Checklist / قائمة التحقق

### Before Merging to Main

- [ ] No raw HEX colors in `src/**` (run grep check)
- [ ] All pages render correctly in Arabic (RTL)
- [ ] All pages render correctly in English (LTR)
- [ ] Focus states are visible (keyboard navigation)
- [ ] Color contrast meets WCAG AA (4.5:1 for text)
- [ ] Reduced motion works (`prefers-reduced-motion`)
- [ ] Dark mode works (if implemented)
- [ ] Build passes without warnings
- [ ] Tests pass (if added)

### Commands to Run

```bash
# Check for raw HEX colors
grep -r "#[0-9a-fA-F]\{6\}" src/ --exclude-dir=node_modules

# Check for hardcoded rgba
grep -r "rgba(" src/ --exclude-dir=node_modules

# Build check
npm run build

# Type check
npm run type-check

# Lint
npm run lint
```

---

## 📚 Resources / مصادر

### Documentation
- **Tokens:** `brand/tokens.json`
- **Theme Utils:** `src/styles/theme.ts`
- **Tailwind Config:** `tailwind.config.ts`
- **Global Styles:** `src/app/globals.css`

### Token Reference

```typescript
// Import tokens in your code
import tokens from '@/../brand/tokens.json';

// Available categories
tokens.colors      // All brand colors
tokens.font        // Typography settings
tokens.radius      // Border radius values
tokens.spacing     // Spacing scale
tokens.shadows     // Shadow presets
tokens.transition  // Animation durations
```

### Component Examples

```tsx
// Primary Button
<button className="bg-primary hover:bg-primary-hover text-primary-foreground">
  Click Me
</button>

// Success Badge
<span className="bg-success text-success-foreground rounded-md px-3 py-1">
  Active
</span>

// Card with hover
<div className="card-enhanced">
  <h3>Card Title</h3>
  <p>Card content</p>
</div>

// Gradient Background
<section className="bg-gradient-primary">
  <h1 className="text-primary-foreground">Hero Title</h1>
</section>
```

---

## 🐛 Troubleshooting / حل المشاكل

### Issue: Colors not showing

**Problem:** Colors appear as `var(--color-primary)` literally

**Solution:** Make sure `globals.css` is imported in `layout.tsx`:
```typescript
import '@/app/globals.css';
```

### Issue: Tailwind classes not working

**Problem:** Classes like `bg-primary` not applying

**Solution:** 
1. Restart dev server: `npm run dev`
2. Clear `.next` cache: `rm -rf .next`
3. Check `tailwind.config.ts` has correct imports

### Issue: RTL not working

**Problem:** Text still LTR in Arabic

**Solution:** Make sure `[dir="rtl"]` is set on `<html>` tag:
```tsx
<html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
```

### Issue: Build fails

**Problem:** Build error about missing tokens

**Solution:** Check `brand/tokens.json` exists and is valid JSON

---

## 💡 Tips & Best Practices / نصائح وممارسات جيدة

### 1. Use Semantic Naming
```tsx
// ✅ GOOD - Semantic
<button className="bg-primary">Submit</button>
<span className="text-error">Error message</span>

// ❌ BAD - Color-specific
<button className="bg-teal-600">Submit</button>
<span className="text-red-500">Error message</span>
```

### 2. Consistent Spacing
```tsx
// ✅ GOOD - Token spacing
<div className="p-4 gap-6">

// ❌ BAD - Arbitrary
<div className="p-[15px] gap-[23px]">
```

### 3. Reuse Utility Classes
```tsx
// ✅ GOOD - Utility class
<div className="card-enhanced">

// ❌ BAD - Inline styles
<div style={{ 
  background: 'white',
  borderRadius: '1.25rem',
  padding: '1.5rem'
}}>
```

### 4. Test in Both Languages
```tsx
// Always test:
// - RTL layout in Arabic
// - LTR layout in English
// - Text overflow/truncation
// - Navigation order
```

### 5. Document New Patterns
```tsx
// If you create a new pattern, document it:
// - Add to component library
// - Update Storybook (if exists)
// - Add example in this guide
```

---

## 📞 Support / الدعم

### Questions?
- Check `PRD.md` for project overview
- Check `DEPLOYMENT.md` for deployment info
- Review `brand/tokens.json` for available tokens

### Need to Add a New Color?
1. Add to `brand/tokens.json`
2. Restart dev server
3. Color will be available as `var(--color-new-name)`

### Need to Change Existing Color?
1. Update value in `brand/tokens.json`
2. Restart dev server
3. All uses will update automatically 🎉

---

**Last Updated:** November 13, 2025  
**Migration Status:** Phase 1 Complete ✅  
**Next Phase:** Component Updates (Phase 2)

