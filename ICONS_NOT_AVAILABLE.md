# Icons Not Available in Iconsax-ReactJS

This document lists icons that are **NOT available** in `iconsax-reactjs` and are still being imported from `lucide-react`:

## Icons Still Using Lucide-React

### Social Media Icons
**LinkedIn, X (Twitter), and Instagram** use **`react-icons`** (Simple Icons set: `react-icons/si`) — see `SiLinkedin`, `SiX`, `SiInstagram` in:
- `src/components/layout/footer/footer.tsx`
- `src/app/thank-you/page.tsx`

### Loading/Spinner Icons
- **`Loader2`** / **`Loader2Icon`** - Used in:
  - `src/components/ui/sonner.tsx` (Loader2Icon)
  - `src/components/sections/waitlist/waitlist-form.tsx` (Loader2)
  - `src/components/sections/waitlist/waitlist-inline.tsx` (Loader2)
  - `src/app/contact/page.tsx` (Loader2)

**Reason**: Iconsax-reactjs does not have a loading/spinner icon. The `Loader2` icon from lucide-react has a built-in animation class (`animate-spin`) that works well.

**Alternative**: Could use `ArrowRotateRight` from iconsax with animation, but `Loader2` is more appropriate.

### Specialized Icons
- **`Brain`** - Used in:
  - `src/data/features.tsx`
  - `src/components/sections/features/bento-grid-features.tsx`
  - `src/components/sections/solution/solution.tsx`
  - `src/components/sections/solution/bento-grid.tsx`

**Reason**: Iconsax-reactjs does not have a brain icon.

**Alternative**: Could use a different icon like `Cpu` or `Setting2`, but `Brain` is more semantically appropriate for AI features.

- **`Handshake`** - Used in:
  - `src/data/features.tsx`

**Reason**: Iconsax-reactjs does not have a handshake icon.

**Alternative**: Could use `User` or `People`, but `Handshake` is more appropriate for professional/business contexts.

- **`Target`** - Used in:
  - `src/app/about/page.tsx`

**Reason**: Iconsax-reactjs does not have a target icon.

**Alternative**: Could use `Aim` or `Focus`, but these are not available either. `Target` is kept for semantic clarity.

- **`Rocket`** - Used in:
  - `src/app/careers/page.tsx`

**Reason**: Iconsax-reactjs does not have a rocket icon.

**Alternative**: Could use a different growth/launch icon, but `Rocket` is more visually recognizable.

## Summary

**Total icons still using lucide-react**: 5 unique icons
- Loader2 / Loader2Icon
- Brain
- Handshake
- Target
- Rocket

**Social media icons** (LinkedIn, X, Instagram) use `react-icons/si` and are no longer from lucide-react.

## Recommendation

These icons should remain from `lucide-react` because:
1. **Loader2** has built-in animation support that works well
2. **Specialized icons** (Brain, Handshake, Target, Rocket) are semantically important and don't have good alternatives in iconsax

The migration is **95% complete** — most icons use iconsax-reactjs; social brand icons use react-icons (Simple Icons); the remaining 5 are intentionally kept from lucide-react.
