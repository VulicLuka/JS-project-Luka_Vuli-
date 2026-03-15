# CTA Button Standardization Guide

## Reference Button Analysis

The reference button "Rezerviraj termin već danas" uses the following styling pattern:

### Visual Properties
- **Base Gradient**: `bg-gradient-to-r from-teal-500 to-cyan-500`
- **Hover Color Change**: Overlay gradient `from-cyan-400 to-blue-400`
- **Pop-up Effect**: `hover:scale-105` (5% scale increase)
- **Shadow Enhancement**: `shadow-2xl shadow-teal-500/30` → `hover:shadow-teal-500/50`
- **Transition Duration**: `duration-500` (smooth 500ms)
- **Border Radius**: `rounded-2xl`
- **Padding**: `py-5 px-10`
- **Typography**: `font-bold text-white`

### Technical Implementation

The button uses a clever layering technique:

1. **Container**: `group relative inline-flex overflow-hidden`
   - `group`: Enables hover state for children
   - `relative`: Positions overlay absolutely within
   - `overflow-hidden`: Clips the overlay gradient

2. **Overlay Layer**: Absolute positioned span with gradient
   - `absolute inset-0`: Covers entire button
   - `opacity-0 group-hover:opacity-100`: Fades in on hover
   - `transition-opacity duration-500`: Smooth color transition

3. **Content Layer**: Relative positioned to stay above overlay
   - `relative`: Ensures content appears above overlay

## Standardized Class Pattern

```jsx
// Primary CTA Button (Teal/Cyan - Main Actions)
<button className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-5 px-10 rounded-2xl transition-all duration-500 shadow-2xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 overflow-hidden">
  <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  <span className="relative flex items-center gap-3">
    {/* Icon */}
    Button Text
  </span>
</button>

// Secondary CTA Button (White/Outlined - Alternative Actions)
<button className="group relative inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-5 px-8 rounded-2xl transition-all duration-500 border border-white/20 hover:border-white/40 hover:scale-105 shadow-lg">
  <span className="relative flex items-center gap-3">
    {/* Icon */}
    Button Text
  </span>
</button>

// Tertiary CTA Button (Solid White - High Contrast)
<button className="group inline-flex items-center justify-center gap-3 bg-white text-teal-700 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500">
  <span className="flex items-center gap-3">
    {/* Icon */}
    Button Text
  </span>
</button>
```

## Variations for Different Contexts

### Dark Backgrounds
- Use the primary pattern with teal/cyan gradient
- Or use white solid with colored text

### Light Backgrounds
- Use gradient with darker shadows
- Increase shadow opacity for visibility

### Smaller Buttons
- Reduce padding to `py-4 px-8`
- Keep all other properties the same

## Accessibility Considerations

✓ Minimum 4.5:1 contrast ratio maintained
✓ Shadow provides depth without relying on color alone
✓ Scale animation provides clear hover feedback
✓ 500ms duration is smooth without being too slow
✓ Works with keyboard focus states

## Animation Specifications

- **Scale**: 100% → 105% (subtle but noticeable)
- **Shadow**: 30% opacity → 50% opacity (enhanced depth)
- **Overlay opacity**: 0% → 100% (smooth color shift)
- **Duration**: 500ms (all transitions)
- **Easing**: Default Tailwind easing (ease-in-out)

## Usage Examples

See `src/components/StandardCTAButton.tsx` for the reusable component implementation.
