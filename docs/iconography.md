# Iconography and visual asset systems

**Last reviewed:** 2026-12-09

## Practical starting choices

| Library | Best fit | Visual character | License to verify |
|---|---|---|---|
| [Lucide](https://lucide.dev/) | Neutral product interfaces and React apps | Consistent 24px outline family | ISC |
| [Tabler Icons](https://tabler.io/icons) | Broad interface coverage, including specialist concepts | Outline and filled options | MIT |
| [Phosphor](https://phosphoricons.com/) | Products needing multiple expressive weights | Thin, light, regular, bold, fill, duotone | MIT |
| [Heroicons](https://heroicons.com/) | Tailwind-oriented interfaces | Outline, solid and compact sizes | MIT |
| [Material Symbols](https://fonts.google.com/icons) | Material Design and Google ecosystem | Outlined, rounded, sharp; variable axes | Apache-2.0 |
| [Simple Icons](https://simpleicons.org/) | Brand and technology logos | Official single-colour brand marks | CC0 for icon assets; verify current terms |

This is a shortlist, not a permanent ranking. Counts, packages, licenses, and maintenance change. Verify upstream terms and current releases before shipping.

## Selection rules

- Pick one primary family for a product; mixing styles creates visual noise.
- Match stroke weight, corner language, optical size, and fill treatment.
- Use brand marks only for genuine integrations or technologies; follow brand guidelines.
- Never use a general-purpose UI icon as a substitute for an official company logo.
- Do not use emoji as the primary icon system in polished product UI.
- Use labels for ambiguous actions; icons alone are not always understandable.
- Decorative icons should be hidden from assistive technology; functional icons need accessible names.
- Keep hit areas larger than the visible glyph and ensure keyboard focus is visible.
- Check package license, tree-shaking, framework support, SSR compatibility, and bundle cost.

## Documentation pattern

Document:
- selected family and version;
- package or SVG source;
- license and attribution requirements;
- stroke/fill/size rules;
- semantic mapping for repeated actions;
- accessible-name behavior;
- exceptions and brand-mark source.

## References

- [Lucide repository](https://github.com/lucide-icons/lucide)
- [Tabler Icons repository](https://github.com/tabler/tabler-icons)
- [Phosphor Icons repository](https://github.com/phosphor-icons/core)
- [Heroicons repository](https://github.com/tailwindlabs/heroicons)
- [Simple Icons repository](https://github.com/simple-icons/simple-icons)
