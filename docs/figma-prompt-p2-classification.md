# Figma Design Prompt — P2 Classification Page

Design a web app dashboard page for teachers to browse IGCSE Economics (0455) Paper 2 structured questions, organized by syllabus topic. The page has a 3-part layout: top summary bar, left topic sidebar, and right paper list with expandable question details.

## Overall Page

- Full viewport height, no scroll on the outer container
- Background: #f8fafc (slate-50)
- Font: system sans-serif (Inter/SF Pro)

## Header Bar (top, fixed height ~48px)

- White background, bottom border 1px #e2e8f0 (slate-200)
- Left: Page title "Paper 2 Classification" (bold, 18px, #1e293b slate-800) with subtitle "CIE IGCSE 0455 Economics — questions mapped to syllabus topics" (12px, #94a3b8 slate-400)
- Right: A search input (200px wide, 32px height, placeholder "Search paper code or session...", rounded-md border, with a magnifying glass icon on the left)

## Summary Cards (below header, 4 cards in a row)

- 4 cards in a horizontal row, equal width, 12px gap between them
- Each card: white background, rounded-lg (8px), border 1px #e2e8f0, left border 4px solid #3B82F6 (blue-500)
- Card content: small uppercase label (10px, #94a3b8), large number (24px, bold, #1e293b), description (12px, #94a3b8)
- Icons in top-right corner, muted color
- Card 1: "Papers" — shows "21" — "CIE 0455 Paper 2 variants" — BookOpen icon
- Card 2: "Questions" — shows "503" — "Classified question parts" — Hash icon
- Card 3: "Topics Covered" — shows "26/26" — "Syllabus subtopics with data" — Target icon
- Card 4: "Top Topic" — shows "3.3" — "Labour Market — 44 questions" — TrendingUp icon

## Left Sidebar — Topic Tree (220px width, white background, rounded-lg border)

### Header
- "Syllabus Topics" label (11px, semibold, #94a3b8, uppercase), padded 8px horizontal, 12px vertical, bg #f9fafb, bottom border

### Tree content
- "All Topics (503)" at top — clickable, text-xs, when selected: bg-blue-50 text-blue-700
- Then 6 collapsible sections, each with:
  - Section header: short label ("Basic Problem", "Allocation", "Micro", "Macro", "Development", "Trade") in 10px uppercase semibold #94a3b8, with total count on the right
  - Below each: subtopic rows showing `{code} {name}` in 11px, with count badge
  - Selected subtopic: bg-blue-50, text-blue-700, font-medium
  - Subtopic with count 0: opacity-30, disabled

### Sections and their subtopics:
1. **Basic Problem** — 1.1 Scarcity & Choice, 1.2 Factors of Production, 1.3 Opportunity Cost, 1.4 PPC
2. **Allocation** — 2.1 Demand & Supply, 2.2 Price Elasticity, 2.3 Market Equilibrium, 2.4 Government Intervention
3. **Micro** — 3.1 Firms & Production, 3.2 Market Structures, 3.3 Labour Market, 3.4 Banking & Finance
4. **Macro** — 4.1 Aims, 4.2 Fiscal Policy, 4.3 Monetary & Supply-Side, 4.4 Growth & GDP, 4.5 Employment, 4.6 Inflation
5. **Development** — 5.1 Living Standards, 5.2 Poverty, 5.3 Population
6. **Trade** — 6.1 Specialisation & Trade, 6.2 Protectionism, 6.3 Exchange Rates, 6.4 Balance of Payments, 6.5 MNCs

Each subtopic should show its question count as a small number on the right side.

## Right Panel — Paper List (flexible width, fills remaining space)

### Filter bar
- Shows "{N} papers" count, or "{N} papers matching topic {code}" when a topic is selected
- "Clear filter" button appears next to search when a topic is active

### Paper Cards (vertical stack, 6px gap)

Each paper card is an expandable accordion:

**Collapsed state:**
- White background, rounded-lg border, full width
- Horizontal row: chevron-right icon | paper code (mono font, 14px, medium) | session name (14px, #64748b) | parts count badge on right
- Hover: bg-gray-50
- Click to expand

**Expanded state:**
- Chevron changes to chevron-down
- Below the header, a container with top border, bg #f9fafb
- Lists each question part as a row with:
  - **Left**: part label ("1(a)") in mono font bold, marks ("1m") below in 10px #94a3b8
  - **Center**: two badges — topic code badge (colored by section, small 10px pill) and type badge ("calculate"/"identify"/"explain"/"analyse"/"discuss"/"draw"/"define"), then the full question text (12px, #374151) and below it the syllabus topic name (10px, #94a3b8, mono)
  - **Right**: an eye icon (visible on hover)

### Topic code badge colors (by section):
- Section 1 (Basic Problem): amber-100 bg, amber-800 text
- Section 2 (Allocation): blue-100 bg, blue-800 text
- Section 3 (Micro): green-100 bg, green-800 text
- Section 4 (Macro): purple-100 bg, purple-800 text
- Section 5 (Development): orange-100 bg, orange-800 text
- Section 6 (Trade): pink-100 bg, pink-800 text

### Question type badges:
- All use slate-100 bg, slate-700 text, 10px

### Example expanded paper:

```
▾ 0455/21  May/June 2023                    8 parts

  ┌──────────────────────────────────────────────────────────┐
  │ 1(a)  │ [2.2] [calculate]                                │
  │  1m   │ Calculate Australia's unemployment rate in 2021.  │
  │       │ 4.5 Employment & Unemployment                     │
  ├──────────────────────────────────────────────────────────┤
  │ 1(b)  │ [2.1] [identify]                                 │
  │  2m   │ Identify two substitutes for coal.               │
  │       │ 2.1 Demand & Supply                               │
  ├──────────────────────────────────────────────────────────┤
  │ 1(c)  │ [3.1] [explain]                                  │
  │  2m   │ Explain one economy of scale that could benefit  │
  │       │ a coal-mining firm.                               │
  │       │ 3.1 Firms & Production                            │
  └──────────────────────────────────────────────────────────┘
```

## Interactions

1. **Topic filtering**: Click a subtopic in the left sidebar → paper list filters to show only papers containing that topic. When expanded, only matching question parts are displayed.
2. **Paper expand/collapse**: Click a paper card header → toggles between collapsed (show paper code + session) and expanded (show all question parts with text).
3. **Search**: Typing in the header search box filters papers by code or session name in real-time.
4. **Clear filter**: When a topic is selected, a "Clear filter" button appears.

## Responsive behavior
- The page is designed for desktop (1440px+). The sidebar is fixed 220px, the paper list fills the rest.
- On smaller screens (1024px), the sidebar collapses to icons.
