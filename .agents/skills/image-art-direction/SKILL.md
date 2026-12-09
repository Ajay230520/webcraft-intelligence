---
name: image-art-direction
description: Plan and create high-quality image assets and visual references for websites, products, documentation, and marketing. Use when an image, illustration, hero artwork, icon set, product scene, or branded visual is needed; choose image generation versus editable design deliberately.
---

# Image art direction

## Goal

Produce images that strengthen a specific communication goal and fit the brand, placement, and device—not generic decoration.

## Before generation

1. Confirm the output is an image asset, not an editable layout. Use an image-generation tool for artwork; use a design tool such as Canva for editable posters, infographics, slide layouts, or social posts.
2. Define audience, intended placement, aspect ratio, focal subject, crop behavior, and message.
3. Write a visual concept with subject, composition, camera angle, light, materials, palette, texture, mood, and negative space.
4. State constraints explicitly: product accuracy, approved logos, no invented text, no fake UI, no false claims, no unwanted watermark, no unlicensed reference copying.
5. Use supplied reference assets only when the user has rights to use them and their role is clear.
6. Generate alternatives only when meaningful; compare against the brief rather than visual novelty.
7. Inspect output for anatomy/geometry artifacts, typography artifacts, brand mistakes, misleading details, accessibility, and crop safety.
8. Keep essential text, numbers, charts, and logos as editable overlay elements where possible.
9. Record prompt, tool, date, source references, rights/consent, edits, and final use.

## Website image optimization

- Provide suitable dimensions and responsive variants.
- Prefer modern efficient formats supported by the delivery stack.
- Set intrinsic width and height to reduce layout shift.
- Lazy-load below-the-fold media; don't lazy-load the primary LCP image by default.
- Use meaningful alt text for informative images; empty alt for decorative images.
- Respect licensing, privacy, and likeness permissions.

## Output

Return a compact art-direction brief, final prompt, image placement guidance, alt text, and quality review. Use `templates/design-brief.md`.
