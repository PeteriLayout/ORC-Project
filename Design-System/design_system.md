# Design System: OCR Intelligence System (Vercel Style)

## 1. Brand Identity & Aesthetic
Inspired by the Vercel / Geist aesthetic: Minimalist, high contrast, monochrome, and typography-focused. This design conveys professional precision, clarity, and speed—essential for a document intelligence system.

---

## 2. Color Palette (Monochrome)
| Role | Hex | Tailwind Class | Description |
| :--- | :--- | :--- | :--- |
| **Background (Main)** | `#000000` | `bg-black` | Primary background (Dark Mode) or light background. |
| **Background (Card)** | `#111111` | `bg-zinc-900` | Elevated surface / card background. |
| **Foreground (Primary)** | `#FFFFFF` | `text-white` | Primary heading and body text. |
| **Foreground (Muted)** | `#A1A1AA` | `text-zinc-400` | Secondary / descriptive text. |
| **Border** | `#27272A` | `border-zinc-800` | Subtle lines for structure. |
| **Accent (Blue)** | `#0070F3` | `bg-blue-600` | Vercel Blue for primary CTAs and active states. |
| **Success** | `#10B981` | `text-emerald-500` | Confidence scores > 95%. |
| **Warning** | `#F59E0B` | `text-amber-500` | Confidence scores 80% - 95%. |
| **Alert** | `#EF4444` | `text-red-500` | Confidence scores < 80% or errors. |

---

## 3. Typography
- **Heading & Body:** `Inter` or `Geist` (if available via Google Fonts).
- **Technical/Data:** `Fira Code` (for tabular data and extraction coordinates).
- **Sizing:**
  - H1: `2.25rem` (Tracking: -0.05em)
  - H2: `1.5rem` (Tracking: -0.02em)
  - Body: `0.875rem` (Leading: 1.5)

---

## 4. UI Components & Patterns
- **Cards:** Bordered (1px), sharp corners (rounded-lg), subtle hover elevation (`hover:border-zinc-400`).
- **Sidebar:** Collapsible, dark background, active state with blue left-border indicator.
- **Inputs:** Dark background, light border, focus state with blue ring.
- **Buttons:**
  - **Primary:** Solid white text on black background (invert for hover).
  - **Secondary:** Transparent with white border.
  - **CTA:** Vercel Blue background.

---

## 5. Interaction Principles (Micro-animations)
- **Transitions:** `duration-200 ease-in-out` for all hover states.
- **Loading:** Subtle shimmer (Skeleton) effect for document previews.
- **Verification:** Fade-in transition when switching between document types.

---

## 6. Layout Strategy (Split-view)
- **Grid:** 12-column layout.
- **Viewer (Left 7 cols):** Sticky position, gray background to make the white document "pop".
- **Form (Right 5 cols):** Scrollable, organized by sections (General, Entities, Tables).
