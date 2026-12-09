# Website project workflow

## 1. Discover

Capture:
- audience and user context;
- primary job-to-be-done and business outcome;
- content, routes, integrations, and data sensitivity;
- brand assets and references;
- target devices, languages, accessibility needs;
- budget, deadline, hosting, maintenance capability;
- measurable acceptance criteria.

Separate facts, assumptions, and open questions.

## 2. Research

Inspect the existing repository if present. Verify version-sensitive decisions against official documentation. Evaluate libraries for maintenance, license, accessibility, bundle impact, compatibility, and exit cost.

## 3. Plan

Provide:
- sitemap and key user journeys;
- content outline;
- visual direction and design tokens;
- architecture and data flow;
- stack and dependency rationale;
- milestones and acceptance criteria;
- risks and unknowns.

Wait for approval when the user explicitly asks for a plan-first workflow or when a decision is expensive to reverse.

## 4. Design

Design around content and tasks, not component fashion. Define typography, spacing, color, layout, states, and responsive behavior. Use reference websites as inspiration, never as assets or templates to copy.

## 5. Implement

Build incrementally. Reuse existing conventions. Keep components understandable. Add loading, empty, error, success, and validation states. Avoid adding dependencies for trivial functionality.

## 6. Verify

Run lint, typecheck, tests, and production build. Inspect at narrow and wide viewports. Check keyboard navigation, focus, contrast, reduced motion, forms, metadata, and performance. Record any checks not completed.

## 7. Handoff

Summarize delivered functionality, key decisions, setup commands, environment variables (names only), deployment notes, test results, and known limitations.

## 8. Learn

Collect user feedback. Distinguish subjective preference from usability defects and reproducible bugs. Update skills only when a lesson is reusable beyond one project.
