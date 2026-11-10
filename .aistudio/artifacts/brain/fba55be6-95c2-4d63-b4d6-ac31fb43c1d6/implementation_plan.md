# Authentic Case Studies Integration & In-Tab Dossier System

Seamlessly integrates Shivani Malviya's authentic product design case studies—including **EcoConnect**, **Panchayat Civic Complaint App**, and the **Mobile-to-Web Redesign**—into interactive, full-page dossier modal experiences that open in the same tab without external page redirects.

## User Review & Critical Decisions

> [!IMPORTANT]
> **Confirmed Choices from Clarification Phase**:
> 1. **In-Tab Experience**: When clicking "View Case Study", the dossier opens directly within the current tab (no new tabs or external page redirects).
> 2. **Full-Page Dossier Modal**: Selected case studies expand into an interactive full-page dossier modal featuring detailed problem statements, user journeys, information architecture, wireflow screens, and accessibility considerations.
> 3. **Curated Portfolio Case Studies**: Integrating Shivani's real design projects (EcoConnect, Panchayat, and Mobile to Web Redesign) alongside her interactive creative systems.

---

## 1. Overview & Core Concept

- **What It Delivers**: Replaces generic project mockups with Shivani Malviya's real-world product design projects. Each artifact card links directly to an immersive in-tab dossier modal providing recruiters and design leads an end-to-end look at her design thinking process, user research, wireframing, Figma design systems, and problem-solving.
- **Target Audience**: Hiring managers, design leads, founders, and recruiters evaluating Shivani for UI/UX internships, junior product designer roles, and design apprenticeships.
- **Key Value**: Demonstrates rigor in asking "uncomfortable questions", user research methodologies, WCAG accessibility, and multi-platform consistency—without making visitors leave the portfolio.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Curated Folio Overview**: User browses the 4 artifact cards in Section 2 (`#work`). Each card showcases high-fidelity mockups, project timeline, role, and problem-solving focus.
2. **One-Click Dossier Launch**: Clicking either the card or "View Case Study" smoothly triggers an in-tab full-screen dossier view with zero external redirects.
3. **Immersive Case Study Exploration**:
   - **Executive Header**: Project title, self-directed timeline, core deliverables, and tools (Figma, Adobe XD, FigJam).
   - **Research & Discovery**: User pain points, interview insights, and persona definitions.
   - **User Flow & Architecture**: Step-by-step interactive workflow diagram showing user transitions.
   - **Interactive Prototype / Visual Screens**: Multi-device high-fidelity screen carousel or grid.
   - **Ergonomics & Accessibility**: WCAG compliance, contrast checks, and touch targets.
4. **Effortless Return**: User closes via the top "Back to Portfolio" bar, `ESC` key, or backdrop click, returning smoothly to the exact scroll position in the portfolio.

### Visual Identity & Theme
- **Theme Consistency**: Nocturne Atelier dark canvas (`#0e0e12`), warm champagne gold accents (`#fabc4d` / `#ffc665`), and structured surface containers (`#16161c`).
- **Typography**: Architectural Syne headings paired with Plus Jakarta Sans body copy and Newsreader italics for quotes.
- **Design Discipline**: Unboxed metadata, zero pill sandwiches, tabular metrics, and clear spatial hierarchy.

---

## 3. Key Product Decisions & Trade-Offs

- **In-Tab Full-Page Modal vs. Multi-Page Routes**:
  - *Chosen Approach*: An interactive full-page modal (`fixed inset-0 z-50 overflow-y-auto bg-[#0e0e12]`) with pushState browser back-button support.
  - *Why*: Prevents jarring page reloads, keeps ambient audio and background state intact, and delivers instant, zero-latency viewing.
- **Case Study Dataset**:
  - *Chosen Approach*: Grounded in Shivani's certified projects from her portfolio and resume:
    1. **EcoConnect — Mobile App** (Sustainable marketplace, user research, onboarding flow).
    2. **Panchayat — Civic Complaint App** (Civic reporting, government workflows, form simplification).
    3. **Mobile to Web App Redesign** (Responsive breakpoints, interaction models, WCAG accessibility).
    4. **Resonance System** (Generative audio, real-time sensory interface).

---

## 4. Technical Architecture & Component Structure

```
┌────────────────────────────────────────────────────────┐
│                      App.tsx                           │
│  ├── Header & Scenic Hero (Clean dark canvas)         │
│  ├── Manifesto Typography                             │
│  ├── Selected Artifacts (#work)                       │
│  │    ├── EcoConnect Card                             │
│  │    ├── Panchayat Civic App Card                    │
│  │    ├── Mobile to Web Redesign Card                 │
│  │    └── Resonance Audio-Viz Card                    │
│  ├── UnboxStack (#stack-section)                      │
│  ├── Studio Scrapbook (#about)                        │
│  ├── Pelican Kinetic Journey                          │
│  ├── Contact Deck & Keycaps                           │
│  └── Persistent Floating Dock (bottom-6)              │
└──────────────────────────┬─────────────────────────────┘
                           │
             State: selectedCaseStudy (id)
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│                 CaseStudyModal.tsx                     │
│  ├── Sticky Top Bar ("Back to Portfolio" + Close)      │
│  ├── Project Header & Hero Showcase                    │
│  ├── Research, Persona & Friction Points               │
│  ├── Information Architecture & Flow Steps             │
│  ├── High-Fidelity UI Screens Gallery                  │
│  ├── Design System Tokens & WCAG Accessibility         │
│  └── Quantified Impact & Next Steps                    │
└────────────────────────────────────────────────────────┘
```

### State & Handler Strategy:
- `selectedCaseStudy`: Tracks active project (`ecoconnect`, `panchayat`, `mobile-web-redesign`, `resonance`).
- Body scroll locking (`overflow-hidden`) when dossier is open.
- Escape key listener and backdrop click handlers for ergonomic closure.
