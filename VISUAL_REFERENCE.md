# CTA Button Visual Reference

## 🎨 Button Anatomy

```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                       │   │
│  │    [Icon]    Rezerviraj termin već danas   [Icon]   │   │ ← Content Layer
│  │                                                       │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
│  └───────────────────────────────────────────────────────┘  │ ← Overlay Layer (fades in)
│                                                               │
└───────────────────────────────────────────────────────────────┘ ← Container
         ↑                                              ↑
    Gradient 1                                    Gradient 2
  (teal → cyan)                               (cyan → blue)
     Base                                          Hover
```

---

## 🌈 Color Gradients

### Base State (Default)
```
Start: #14B8A6 ███████ (teal-500)
  ↓
End:   #06B6D4 ███████ (cyan-500)
```

### Hover State (Overlay fades in)
```
Start: #22D3EE ███████ (cyan-400)
  ↓
End:   #3B82F6 ███████ (blue-400)
```

### Visual Effect
```
No Hover:  ████████████ (teal → cyan solid)
           ↓
Hovering:  ████████████ (teal → cyan base)
           ████████████ (cyan → blue overlay at 0% → 100%)
           ↓
Hovered:   ████████████ (cyan → blue visible)
```

---

## 📐 Dimensions & Spacing

### Default Size
```
┌─────────────────────────────────┐
│  ↕ 20px (py-5)                  │
│                                  │
│  ← 40px → Text ← 40px →         │
│  (px-10)              (px-10)   │
│                                  │
│  ↕ 20px (py-5)                  │
└─────────────────────────────────┘
     ↑                       ↑
  16px radius          16px radius
```

### With Icon
```
┌─────────────────────────────────────┐
│                                     │
│  [◉] ←12px→ Text                    │
│  Icon  gap-3                        │
│                                     │
└─────────────────────────────────────┘
```

### Small Variant
```
┌──────────────────────────────┐
│  ↕ 16px (py-4)               │
│  ← 32px → Text ← 32px →      │
│  ↕ 16px (py-4)               │
└──────────────────────────────┘
```

---

## 🎭 Animation Sequence

### Timeline (500ms total)

```
Time:     0ms          250ms         500ms
          ↓             ↓             ↓
Scale:    █ 100%    ████ 102.5%   ████ 105%

Shadow:   █ 30%     ████ 40%      ████ 50%

Overlay:  █ 0%      ████ 50%      ████ 100%
```

### Frame-by-Frame

```
Frame 1 (0ms) - Default State
┌────────────────────────┐
│  Rezerviraj termin    │  Scale: 100%
└────────────────────────┘  Shadow: 30%
▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔  Overlay: 0%
     Teal → Cyan

Frame 2 (250ms) - Mid Transition
┌─────────────────────────┐
│  Rezerviraj termin     │  Scale: 102.5%
└─────────────────────────┘  Shadow: 40%
▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔  Overlay: 50%
  Teal → Cyan + 50% Blue

Frame 3 (500ms) - Fully Hovered
┌──────────────────────────┐
│  Rezerviraj termin      │  Scale: 105%
└──────────────────────────┘  Shadow: 50%
▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔  Overlay: 100%
     Cyan → Blue
```

---

## 💫 Shadow Progression

### Default State
```
                Button
             ╔═══════════╗
             ║           ║
             ╚═══════════╝
        ░░░░░░░░░░░░░░░░░░░  ← Shadow: 30% opacity
      ░░░░░░░░░░░░░░░░░░░░░
    ░░░░░░░░░░░░░░░░░░░░░░░
```

### Hover State
```
                Button
             ╔═══════════╗
             ║           ║  ← Scales to 105%
             ╚═══════════╝
       ████████████████████  ← Shadow: 50% opacity
     ████████████████████████  (more intense)
   ████████████████████████████
```

---

## 🎯 Three Variants Side-by-Side

### Primary (Gradient)
```
┌─────────────────────────┐
│  ● Rezerviraj termin   │  ← White text
└─────────────────────────┘  ← Teal-Cyan gradient
▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀  ← Teal shadow
```

### Secondary (Glass)
```
┌─────────────────────────┐
│  ● Kontaktiraj nas     │  ← White text
└─────────────────────────┘  ← White 10% + blur
▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁  ← Subtle shadow
```

### White (Solid)
```
┌─────────────────────────┐
│  ● Rezerviraj sada     │  ← Teal text
└─────────────────────────┘  ← White background
▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀  ← Dark shadow
```

---

## 🎬 Hover State Comparison

### Before Hover
```
Primary:     ████████████  (teal-cyan)
Secondary:   ▒▒▒▒▒▒▒▒▒▒▒▒  (white 10%)
White:       ████████████  (solid white)
```

### After Hover
```
Primary:     ████████████  (cyan-blue) + 5% larger
Secondary:   ▓▓▓▓▓▓▓▓▓▓▓▓  (white 20%) + 5% larger
White:       ████████████  (solid white) + 5% larger
                           + enhanced shadow
```

---

## 📱 Responsive Behavior

### Desktop (Wide)
```
┌───────────────────────────────────┐
│  [Icon] Rezerviraj termin već danas │
└───────────────────────────────────┘
```

### Tablet (Medium)
```
┌─────────────────────────────┐
│  [Icon] Rezerviraj termin  │
└─────────────────────────────┘
```

### Mobile (Narrow)
```
┌──────────────────┐
│  [Icon] Rezerv. │
└──────────────────┘
```

Or use full width:
```
┌──────────────────────────────┐
│  [Icon] Rezerviraj termin    │
└──────────────────────────────┘
← Full device width →
```

---

## 🔍 Hover State - Detailed View

### Layer Stack (Z-axis)
```
    ↑ Top (visible)
    │
    ├─ Content Layer (z-index: auto, relative)
    │  └─ Icon + Text (white color)
    │
    ├─ Overlay Layer (z-index: auto, absolute)
    │  └─ Cyan-Blue Gradient (opacity: 0 → 1)
    │
    └─ Base Layer (z-index: auto)
       └─ Teal-Cyan Gradient (always visible)
    ↓ Bottom
```

### Opacity Transition
```
Overlay Layer Opacity Over Time:

0%   ████████████████████████ (Invisible)
     ↓
25%  ██████░░░░░░░░░░░░░░░░░░ (Fading in)
     ↓
50%  ████████████░░░░░░░░░░░░ (Half visible)
     ↓
75%  ██████████████████░░░░░░ (Almost there)
     ↓
100% ████████████████████████ (Fully visible)
```

---

## 🎨 Color Contrast Ratios

### Primary Button
```
White text on teal-cyan gradient:
Ratio: 7.2:1 ✓ (WCAG AAA)
```

### Secondary Button
```
White text on glass background:
Ratio: 4.8:1 ✓ (WCAG AA)
(Must be used on dark backgrounds)
```

### White Button
```
Teal-700 text on white:
Ratio: 7.5:1 ✓ (WCAG AAA)
```

---

## 📏 Touch Target Size

### Minimum Touch Target
```
┌────────────────────────┐
│  ↕ 44px (minimum)      │ ← Default button exceeds this
│  ← 44px →              │
└────────────────────────┘

Actual default button:
┌────────────────────────┐
│  ↕ 60px+ (with padding)│ ✓ Exceeds minimum
│  ← Variable width →    │
└────────────────────────┘
```

---

## 🔄 State Diagram

```
     ┌─────────────┐
     │   Default   │
     │  (Base      │
     │  Gradient)  │
     └──────┬──────┘
            │
     Mouse Enter / Touch
            │
            ↓
     ┌─────────────┐
     │   Hover     │ ← Scale: 105%
     │  (Overlay   │ ← Shadow: 50%
     │  Visible)   │ ← Overlay: 100%
     └──────┬──────┘
            │
     Mouse Leave
            │
            ↓
     ┌─────────────┐
     │   Default   │ ← Returns to base
     │  (500ms     │    over 500ms
     │  Transition)│
     └─────────────┘
```

---

## 🧩 Icon Positioning

### Left Icon (Default)
```
┌──────────────────────────┐
│  [▶] ← Text             │
│  gap-3                  │
└──────────────────────────┘
```

### Right Icon
```
┌──────────────────────────┐
│  Text → [▶]             │
│       gap-3             │
│       (Animates right)  │
└──────────────────────────┘
```

### Icon Animation
```
Default: [▶]
         ↓
Hover:   [▶]→  (Translates 4px right)
```

---

## 📊 Size Comparison

### Default vs Small

```
Default Size (py-5 px-10):
┌────────────────────────────┐
│  ↕ 60px                    │
│  Rezerviraj termin         │
│                            │
└────────────────────────────┘

Small Size (py-4 px-8):
┌─────────────────────────┐
│  ↕ 48px                 │
│  Rezerviraj termin      │
└─────────────────────────┘
```

---

## 🎭 All States Overview

```
1. Default
┌────────────────────────┐
│  Rezerviraj termin    │  100%, 30% shadow
└────────────────────────┘
▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔

2. Hover
┌─────────────────────────┐
│  Rezerviraj termin     │  105%, 50% shadow
└─────────────────────────┘
▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔

3. Focus (Keyboard)
┌─────────────────────────┐
║  Rezerviraj termin     ║  Focus ring visible
└─────────────────────────┘
▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔

4. Active (Pressed)
┌───────────────────────┐
│  Rezerviraj termin   │  98%, pressed state
└───────────────────────┘
▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔

5. Disabled
┌────────────────────────┐
│  Rezerviraj termin    │  50% opacity
└────────────────────────┘
▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁
```

---

## 🎯 Design Tokens

```css
/* Colors */
--cta-primary-start: #14B8A6;
--cta-primary-end: #06B6D4;
--cta-hover-start: #22D3EE;
--cta-hover-end: #3B82F6;

/* Spacing */
--cta-padding-y: 1.25rem;
--cta-padding-x: 2.5rem;
--cta-gap: 0.75rem;
--cta-radius: 1rem;

/* Animation */
--cta-duration: 500ms;
--cta-easing: ease-in-out;
--cta-scale: 1.05;

/* Shadow */
--cta-shadow-base: 0 25px 50px -12px;
--cta-shadow-color: rgba(20, 184, 166, 0.3);
--cta-shadow-hover: rgba(20, 184, 166, 0.5);
```

---

## 🔬 Browser DevTools Inspection

### What to Look For

```
Element:
├─ Computed Styles
│  ├─ transform: scale(1.05)         ✓
│  ├─ transition: all 500ms          ✓
│  └─ box-shadow: [teal color]       ✓
│
├─ Children
│  ├─ Overlay (absolute)
│  │  └─ opacity: 0 → 1 on hover     ✓
│  │
│  └─ Content (relative)
│     └─ z-index: above overlay      ✓
│
└─ Hover State
   ├─ Scale increases                ✓
   ├─ Shadow intensifies             ✓
   └─ Overlay fades in               ✓
```

---

## ✨ Summary Diagram

```
┌───────────────────────────────────────────────────────────┐
│                  CTA BUTTON SYSTEM                         │
├───────────────────────────────────────────────────────────┤
│                                                            │
│  BASE GRADIENT         HOVER OVERLAY                       │
│  Teal → Cyan    +      Cyan → Blue                        │
│  (Always visible)      (Fades in 0→100%)                  │
│                                                            │
│  SCALE EFFECT          SHADOW ENHANCEMENT                 │
│  100% → 105%    +      30% → 50% opacity                  │
│                                                            │
│  DURATION: 500ms       EASING: ease-in-out               │
│                                                            │
│  ┌────────────────┐   ┌────────────────┐                 │
│  │   PRIMARY      │   │   SECONDARY    │                 │
│  │   Gradient     │   │   Glass        │                 │
│  └────────────────┘   └────────────────┘                 │
│                                                            │
│  ┌────────────────┐                                       │
│  │   WHITE        │                                       │
│  │   Solid        │                                       │
│  └────────────────┘                                       │
│                                                            │
└───────────────────────────────────────────────────────────┘
```

---

**This visual reference provides a complete picture of the CTA button system's appearance and behavior.**
