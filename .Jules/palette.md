## 2025-05-15 - [Accessibility & Modernization in AI Chat Interfaces]
**Learning:** AI chat interfaces often miss basic accessibility markers. Interactive components like suggestion buttons and icon-only close/send buttons are critical for screen reader users and keyboard navigators. Using `aria-live="polite"` on message containers ensures real-time feedback for assistive technologies.

**Action:** For every chat-like interface, always verify:
1. ARIA labels on all buttons (especially icon-only).
2. `aria-live` on the message container.
3. Modern event handlers (`onKeyDown` instead of `onKeyPress`).
4. Clear focus indicators using `focus-visible`.
