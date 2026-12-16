
# Project specification — financial website frontend design study

## Objective
Implement a polished local, unofficial frontend demonstration inspired by the supplied six reference screenshots. Preserve the layout, visual hierarchy, spacing, illustration placement and typography. Keep a persistent, clearly visible unofficial-demo identifier and use only assets you are authorized to use. Do not represent the project as an official financial service.

## Repository inspection
- Inspect the existing project, package.json, routing and styles before changing anything.
- Read every screenshot in `reference/` and inventory assets recursively in `public/`.
- Match illustrations to their sections. Prefer supplied SVGs and fonts; report missing assets rather than inventing them.
- Do not use full screenshots as page backgrounds.
- Preserve existing architecture. For a new project use React, TypeScript, Vite, Tailwind CSS and React Router.

## Routes
| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/login` | Clearly labeled, credential-free demo navigation |
| `/dashboard` | Empty white dashboard |

## Visual system
Approximate starting values, to be verified against reference assets:
- Navy: `#002554`; scrolled header: `#183B66`; teal: `#00CC99`; white: `#FFFFFF`; alternate background: `#F5F5F5`.
- Use supplied font, or Montserrat as a fallback. Desktop headings approximately 32–36px; body 20–22px with 1.6 line height.
- Center content in a container approximately 73% of desktop viewport width, capped around 1380px.
- Use generous whitespace, flat surfaces and thin outlined buttons. No generic cards, shadows or decorative gradients.

## Landing page
### Header
Two-tier sticky navigation: utility links at upper right (Investors, Contact, Careers, Demo Login), main navigation with Client Solutions and About on the left, centered demo identity, Market Making and Thinking on the right. Maintain clear demo labeling. Add accessible mobile navigation and smooth header background transitions.

### Hero
Full-width navy section, white heading and paragraph on left, large geometric illustration on right, centered downward chevron. Preserve the reference's text width, generous whitespace and illustration proportions. Use original or authorized demonstration copy about trading technology.

### Spotlight
White background, circular teal illustration left, content right. Small uppercase label, Open Technology Platform heading, supporting paragraph and outlined Request a Demo CTA.

### Client Solutions
Light grey background, content left, geometric illustration right. Uppercase label, two-line heading, paragraph and Read More CTA.

### Market Making
White background, illustration left, content right. Uppercase label, two-line heading, supporting paragraph and See How CTA. Do not present unverified company statistics as claims about the demo.

### About
Light grey background, large lightweight statement on the left and generous empty space on the right. Outlined Learn More button.

### Contact CTA
Full-width teal band, centered navy heading and outlined Contact Us button. Keep generous vertical padding.

### Footer
Dark navy background, five columns: demo identity, Solutions (Liquidity, Execution, Analytics, Workflow), Locations (Asia Pacific, Canada, EMEA, United States), Market Making (Client Market Making, Customized Liquidity), Contact (Request a demo, Support, Media kit). Include legal-link layout, social icon area and scroll-to-top chevron. Use clearly identified demo placeholders for unavailable destinations; do not imply official affiliation.

## Interactions
- Use client-side navigation and section anchors. No unnecessary page reloads.
- Buttons use thin teal borders, small corner radius, uppercase labels, letter spacing, hover and keyboard focus states.
- Demo CTAs may navigate to relevant local sections; do not collect contact or financial information.
- `/login` displays “Unofficial Demo — No Real Authentication” and a Continue to Dashboard button. Clicking it navigates immediately to `/dashboard`. No username, password, OTP or personal data fields, no authentication API, no storage or transmission of credentials.
- `/dashboard` remains an empty white page, without charts, cards, balances, transactions or sidebar. Keep the component ready for future development.
- Run locally; do not publish as an official financial website or configure a misleading domain.

## Responsive behavior
Test 1920, 1440, 1280, 1024, 768, 390 and 360px. Stack two-column sections on smaller screens, scale illustrations proportionally, reduce typography, wrap footer columns, and prevent horizontal overflow. Keep the desktop reference layout as the basis for visual comparison.

## Accessibility and performance
Use semantic landmarks, one h1, logical heading order, meaningful image alt text, keyboard-accessible navigation, visible focus, and reduced-motion support. Reserve image dimensions, prioritize hero assets, lazy-load below-fold images, use local assets and avoid artificial loading delays or unnecessary dependencies.

## Suggested structure
```text
src/
  components/layout/Header.tsx
  components/layout/Footer.tsx
  components/layout/MobileNavigation.tsx
  components/home/HeroSection.tsx
  components/home/SpotlightSection.tsx
  components/home/ClientSolutionsSection.tsx
  components/home/MarketMakingSection.tsx
  components/home/AboutSection.tsx
  components/home/ContactSection.tsx
  components/ui/Button.tsx
  components/ui/SectionContainer.tsx
  components/ui/ScrollToTop.tsx
  pages/HomePage.tsx
  pages/LoginPage.tsx
  pages/DashboardPage.tsx
  styles/globals.css
  App.tsx
public/
reference/
```
Adapt to existing conventions rather than creating duplicate infrastructure.

## Acceptance criteria
- [ ] Inspect all supplied references and assets.
- [ ] Implement all seven landing page sections and sticky header.
- [ ] Match section proportions, typography, spacing, colors and illustrations while retaining visible demo identification.
- [ ] Verify mobile layouts and keyboard navigation.
- [ ] Verify demo navigation to empty dashboard without credential collection or network requests.
- [ ] Capture local screenshots and compare against references; fix layout differences.
- [ ] Run available lint, TypeScript and production build checks.
- [ ] Report missing assets, remaining visual differences, modified files, test results and local run command.

Implement directly in the project, not merely a plan. Do not add backend, database, payment gateway, real authentication or unrelated features.
