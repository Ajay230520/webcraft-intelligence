# DESIGN.md — WebCraft Intelligence visual language

> This is the framework's own visual identity and a reference example. It is not a universal style that agents should impose on every client website. For each project, create or adapt a project-specific DESIGN.md from its audience, product, brand, content, and references.

## Design intent

**Editorial engineering:** confident typography, clear hierarchy, useful diagrams, calm surfaces, precise spacing, and one deliberate visual signature. Make complex systems feel understandable rather than futuristic for its own sake.

## Reference tokens

| Token | Value | Role |
|---|---|---|
| Canvas | `#F5F2EA` | Warm neutral page background |
| Surface | `#FFFFFF` | Content surfaces |
| Ink | `#202329` | Primary text |
| Muted | `#626873` | Secondary text |
| Line | `#D9D7D0` | Borders and dividers |
| Cobalt | `#365FEA` | Primary action and information accent |
| Lime | `#C9EF70` | Small emphasis / positive signal |
| Orange | `#D97745` | Caution and attention |
| Deep | `#171A21` | Dark visual panels |

These are reference values for WebCraft materials. Check contrast before using text on accent surfaces.

## Typography

- Display: a sturdy contemporary grotesk or geometric sans with strong headline contrast.
- Body: highly legible neutral sans; optimize for long-form reading.
- Code and labels: monospace, used sparingly.
- Use no more than two font families unless a project has a strong reason.
- Prefer a clear type scale over arbitrary one-off sizes.

## Layout

- Use a consistent grid and predictable alignment.
- Prefer whitespace and grouping over excessive borders and cards.
- Let diagrams and examples carry information; don't turn every section into a card.
- Use responsive constraints and readable line lengths.
- Keep mobile layouts intentionally composed, not merely squeezed.

## Imagery and diagrams

- Prefer purpose-built diagrams, real product screenshots, meaningful illustrations, and properly licensed assets.
- Use one visual metaphor per graphic; avoid decorative AI clichés.
- Diagrams must have a reading order, labels, legend when needed, and alt text in documentation.
- Keep text editable in Canva/Figma/HTML whenever practical; generate images for artwork, not for text that must remain accurate.
- Never fabricate interface screenshots, customer logos, user outcomes, or product evidence.

## Interaction and motion

- Motion should explain state, sequence, depth, or feedback.
- Respect `prefers-reduced-motion`.
- Avoid scroll hijacking, forced delays, deceptive urgency, and motion that blocks reading.
- Use hover as enhancement, never the only way to discover an action.

## Ethical attention

Use hierarchy, relevance, clarity, contrast, and meaningful imagery to help users notice what matters. Do not use deceptive patterns, false scarcity, fake notifications, shame, or manipulative friction.

## Project adaptation

For every new website, record the project-specific:
- design concept and audience fit;
- typography and tokens;
- layout and content hierarchy;
- image direction and asset rights;
- component and interaction patterns;
- accessibility and responsive rules;
- rejected patterns and rationale.
