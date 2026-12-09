---
name: frontend-design
description: Create a distinctive, coherent website visual direction and interface design system from product goals, audience, brand, content, and reference sites. Use when designing a new website, landing page, dashboard, portfolio, or redesigning an existing interface.
---

# Frontend design

## Goal

Create a visual system that feels intentional and specific to the product—not a generic AI-generated template.

## Discovery

1. Understand the product, audience, user tasks, brand personality, content, and conversion goal.
2. Review supplied brand assets and inspiration URLs. Identify what is admired: typography, composition, density, color, imagery, interaction, or motion.
3. Do not copy the reference site's brand, text, images, or distinctive composition.
4. Determine the right information hierarchy before choosing decoration.

## Design direction

Write a short design brief before coding:
- design concept in one sentence;
- display and body typography (with fallback stacks);
- restrained color palette with semantic roles;
- spacing and sizing principles;
- grid and page composition;
- imagery/art direction;
- component and interaction language;
- one memorable visual moment, if appropriate.

## Composition principles

- Lead with the user's value proposition and next useful action.
- Vary layout according to content; do not repeat identical card grids by default.
- Use whitespace intentionally, but do not sacrifice information density on dashboards.
- Establish hierarchy through scale, contrast, rhythm, alignment, and grouping.
- Use real assets supplied by the user or properly licensed sources. If unavailable, use clear replaceable placeholders—not fabricated product screenshots or fake logos.
- Design realistic states: hover, focus, active, disabled, loading, empty, error, and success.

## Avoid generic patterns

Do not default to:
- purple/blue gradient backgrounds;
- centered oversized hero headline plus three identical cards;
- excessive rounded panels, glass effects, shadows, and pills;
- random decorative blobs, floating orbs, or meaningless charts;
- stock photos that do not support the content;
- animations on every element.

These patterns are not forbidden; use them only when they serve the brand and user goal.

## Motion and 3D

Use motion to explain relationships, guide attention, or confirm actions. Respect `prefers-reduced-motion`, avoid scroll hijacking, and keep interaction responsive. 3D must have a clear purpose, graceful fallback, and measured mobile performance impact.

## Responsive design

Design from content constraints, not device labels alone. Check narrow phones, larger phones, tablet, laptop, and wide screens. Preserve reading order, usable controls, and content priority at every size.

## Deliverable

Provide the design brief, token set, page hierarchy, key component patterns, responsive behavior, and any unresolved asset requirements. Then implement or hand off to the engineering skill.
