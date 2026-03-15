# CTA Button Quick Reference Card

## 🚀 Fastest Way to Implement

### Import
```tsx
import StandardCTAButton from '../components/StandardCTAButton';
import { ArrowRight } from 'lucide-react';
```

### Use
```tsx
<StandardCTAButton href="#action" icon={ArrowRight} iconPosition="right">
  Your Button Text
</StandardCTAButton>
```

---

## 📋 Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Button text/content |
| `href` | string | - | Link URL (creates `<a>`) |
| `onClick` | function | - | Click handler |
| `icon` | LucideIcon | - | Icon component |
| `iconPosition` | 'left' \| 'right' | 'left' | Icon placement |
| `variant` | 'primary' \| 'secondary' \| 'white' | 'primary' | Style variant |
| `size` | 'default' \| 'small' | 'default' | Button size |
| `className` | string | '' | Additional classes |
| `type` | 'button' \| 'submit' | 'button' | Button type |
| `disabled` | boolean | false | Disabled state |

---

## 🎨 Visual Specifications

### Colors
```
Base:  #14B8A6 → #06B6D4  (teal → cyan)
Hover: #22D3EE → #3B82F6  (cyan → blue)
```

### Animation
```
Duration: 500ms
Scale:    100% → 105%
Shadow:   30% → 50% opacity
```

### Spacing
```
Padding:       py-5 px-10 (20px 40px)
Border Radius: rounded-2xl (16px)
Gap:           gap-3 (12px)
```

---

## 💡 Common Usage Examples

### Primary CTA (Main Action)
```tsx
<StandardCTAButton href="#rezervacija">
  Rezerviraj termin
</StandardCTAButton>
```

### With Icon (Right)
```tsx
<StandardCTAButton href="#action" icon={ArrowRight} iconPosition="right">
  Nastavi
</StandardCTAButton>
```

### With Icon (Left)
```tsx
<StandardCTAButton href="tel:+385923817208" icon={Phone}>
  092 3817 208
</StandardCTAButton>
```

### Secondary Style
```tsx
<StandardCTAButton href="/kontakt" variant="secondary">
  Saznaj više
</StandardCTAButton>
```

### White Style (Dark Backgrounds)
```tsx
<StandardCTAButton onClick={handleClick} variant="white">
  Rezerviraj sada
</StandardCTAButton>
```

### Small Size
```tsx
<StandardCTAButton href="#form" size="small">
  Pošalji
</StandardCTAButton>
```

### Submit Button
```tsx
<StandardCTAButton type="submit" disabled={isLoading}>
  {isLoading ? 'Slanje...' : 'Pošalji'}
</StandardCTAButton>
```

### Full Width
```tsx
<StandardCTAButton href="#action" className="w-full">
  Rezerviraj
</StandardCTAButton>
```

---

## 🎯 When to Use Each Variant

| Variant | Use For | Example |
|---------|---------|---------|
| **primary** | Main conversion actions | "Rezerviraj termin", "Započni sada" |
| **secondary** | Alternative actions | Phone numbers, secondary links |
| **white** | High contrast on dark backgrounds | Hero CTAs on dark sections |

---

## ⚡ CSS Classes (Alternative Method)

```tsx
<a href="#action" className="cta-primary">
  <span className="cta-primary-overlay"></span>
  <span className="cta-content">
    <Icon size={20} />
    Button Text
  </span>
</a>
```

**Available Classes:**
- `.cta-primary` - Main button style
- `.cta-secondary` - Secondary button style
- `.cta-white` - White button style
- `.cta-small` - Compact size modifier

---

## 🔍 Reference Button Location

The original reference button "Rezerviraj termin već danas" can be found at:
- **File**: `src/pages/Masazaleda.tsx`
- **Line**: 141-150

---

## ✅ Quick Checklist

Before deploying:
- [ ] Button scales to 105% on hover
- [ ] Shadow increases on hover
- [ ] Color transition is smooth (500ms)
- [ ] Icon animates (if present)
- [ ] Works with keyboard (Tab + Enter)
- [ ] Text is readable in all states
- [ ] Works on mobile/touch devices

---

## 📚 Full Documentation

- **Component**: `src/components/StandardCTAButton.tsx`
- **CSS**: `src/styles/cta-buttons.css`
- **Guide**: `src/styles/cta-button-guide.md`
- **Examples**: `src/styles/cta-implementation-examples.md`
- **Summary**: `CTA_BUTTON_STANDARDIZATION_SUMMARY.md`

---

## 🆘 Need Help?

1. Check the examples above
2. Review the full documentation
3. Look at the reference button implementation
4. Test in the browser and inspect with DevTools

---

**Remember**: Consistency is key! Use this standardized button for all CTAs to maintain a professional, cohesive design across the entire site.
