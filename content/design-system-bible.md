# The Design System Bible

Oct 20, 2026 · @Tori Bryan

A practical reference for building, running and scaling design systems, from what a token is and how 61 components are built to governing a system and working with AI agents. The tabs run from fundamentals to operating at scale. Pick the reading path that fits you, or jump to a question below.

If you're catching up, New in 2026 is a one-page briefing on what changed from 2025 through October 2026 and what to do about it.

## How the bible is organized

| Tab | What it covers | Open it when |
| --- | --- | --- |
| Worked Example | One component (Combobox) followed from request to adoption, with a link to every tab it touches | You want to see how the whole bible fits together |
| Foundations | What a design system is and its types, principles, tokens, patterns and content, accessibility, internationalization, data visualization, brand expression | You're learning the basics or setting up the foundations |
| Components | Component fundamentals and React component engineering | You're designing or building components |
|  └ Component A–Z | 61 standard components: usage, accessibility, props, composition | You need the details of one component |
|  └ Component Composition | How parts fit together in code and Figma, and how every component is built | You're designing a component's API or a pattern |
|  └ Component Slots | Slot naming, what a slot owns, constraints, accessibility, code and Figma, and a catalog of slots in standard components | You're adding a content region to a component, or teams keep detaching one |
|  └ Component Testing | Design checks, unit and interaction tests, accessibility, visual regression, lint rules and how to test them | You're deciding what to test, or writing tests and lint rules |
| Design to Code | Design–code parity, building the system in Figma, documentation | You're building the Figma library or connecting it to code |
|  └ System Architectures | How tokens, packages, Figma and docs fit together, with diagrams | You're choosing a technical setup |
| Governance | Where governance fits, decision rights, intake, contribution, RFCs, enforcement, versioning, support policy | You're running a system with several teams |
|  └ Decision Frameworks | How to make the calls system owners face most often | You're facing a hard call |
|  └ Workflows and Playbooks | Step-by-step playbooks for recurring work | You need the steps for a release, audit, migration, or your first 90 days |
| Strategy and Leadership | Charter, team, roadmap, funding, stakeholders, maturity, adoption, reporting | You're leading the system as a program |
| Agentic Design Systems | Building systems agents can use, and building products with agents | You're bringing AI into design or engineering |
| Reference | Who's who, books and methods, public systems, checklists and glossary | You want to go deeper or look something up |

## Reading paths

| If you are… | Read in this order |
| --- | --- |
| New to design systems | Foundations 1–3 → Components 1 → skim Component A–Z → Reference 2 (books) |
| A product designer using a system | Foundations 4–5 → Component A–Z → Component Composition 1–4 → Agentic Design Systems 6–8 |
| A designer building the system | Foundations → Components 1 → Component Composition → Component Slots 4 and 8 → Component Testing 2 → Design to Code 2 → Workflows and Playbooks |
| An engineer building the system | Components 2 → Component Composition → Component Slots → Component Testing → System Architectures → Agentic Design Systems 3–5 |
| A system lead or staff designer | Governance → Decision Frameworks → Strategy and Leadership → Workflows and Playbooks |
| Bringing in AI agents | Agentic Design Systems → Component Composition 13 → Design to Code 2 (handoff) |
| Starting or inheriting a system | Workflows and Playbooks 10 → Worked Example → Strategy and Leadership 1–3 → Governance 2–3 |

## If you read only five things

1. Foundations section 3: tokens and their tiers.
2. Components section 1: the component contract and its states.
3. Component Composition section 2: the composition API patterns.
4. Governance sections 1 and 3: where governance fits, and who decides what.
5. Decision Frameworks section 2: the quick reference of common decisions.

## Quick answers

| Question | Where to look |
| --- | --- |
| Does this belong in the system? | Decision Frameworks 3.1 |
| What props should a Select (or any component) have? | Component A–Z |
| Compound components, slots or props? | Component Composition 2 and 13 |
| Should this region be a slot, and what should it be called? | Component Slots 2 and 3 |
| How do I set up variables and components in Figma? | Design to Code 2 |
| How should token files and packages be structured? | System Architectures 2 and 4 |
| How do we ship a breaking change? | Governance 10, Decision Frameworks 6.1 |
| Who decides what? | Governance 3 |
| How do we add a new component, end to end? | Workflows and Playbooks 2 |
| How do designers prototype with the Figma MCP server? | Agentic Design Systems 8 |
| How do we prove the system's value? | Strategy and Leadership 7 and 8 |
| How does it all fit together? | Worked Example |
| How do we support RTL and other languages? | Foundations 6 |
| What colors should charts use? | Foundations 7 |
| What should we test, and who tests it? | Component Testing 1 and 8 |
| How do we enforce tokens with lint, and test the rules? | Component Testing 6 |
| I just inherited a system. Where do I start? | Workflows and Playbooks 10 |
| What should I read next? | Reference 2 |

## Keeping this current

Tool versions, Figma plan limits and AI workflows go out of date first, so review those tabs every quarter and the rest twice a year. When you review a tab, update its row here and add a line to the changelog.

| Tab | Last reviewed | Next review | What goes stale first |
| --- | --- | --- | --- |
| New in 2026 | Oct 20, 2026 | Jan 20, 2027 | Release timeline, standards status, what to do now |
| Agentic Design Systems | Oct 20, 2026 | Jan 20, 2027 | Tool landscape, MCP servers, config file formats |
| Design to Code | Oct 20, 2026 | Jan 20, 2027 | Figma features and plan gating |
| Components | Oct 20, 2026 | Jan 20, 2027 | React library landscape, styling approaches |
| Reference | Oct 20, 2026 | Jan 20, 2027 | Public systems list, people's roles, links |
| Foundations | Oct 22, 2026 | Apr 20, 2027 | WCAG references, chart library names |
| System Architectures | Oct 20, 2026 | Apr 20, 2027 | Token tooling, build pipeline examples |
| Component A–Z | Oct 20, 2026 | Apr 20, 2027 | Props that track a headless library's API |
| Component Composition | Oct 20, 2026 | Apr 20, 2027 | `render` / `asChild` conventions |
| Component Slots | Nov 22, 2026 | Feb 22, 2027 | Figma slot settings, Code Connect slot support |
| Component Testing | Nov 22, 2026 | Feb 22, 2027 | Storybook and Vitest APIs, lint tooling (ESLint, Oxlint, Biome) |
| Governance | Oct 20, 2026 | Apr 20, 2027 | Rarely: process, not tools |
| Decision Frameworks | Oct 20, 2026 | Apr 20, 2027 | AI decisions (section 9) |
| Workflows and Playbooks | Oct 22, 2026 | Apr 20, 2027 | Tool steps inside playbooks |
| Strategy and Leadership | Oct 20, 2026 | Apr 20, 2027 | Adoption metrics and benchmarks |
| Worked Example | Oct 22, 2026 | Apr 22, 2027 | Section numbers it links to |

### Changelog

| Date | Change |
| --- | --- |
| Nov 22, 2026 | Added the Component Slots tab: slot vocabulary, ownership, constraints, accessibility, code, Figma and a slot catalog |
| Nov 22, 2026 | Added the Component Testing tab: design and engineering testing, accessibility, visual regression, lint rules and lint testing |
| Oct 22, 2026 | Edited the prose in every tab for clarity; fixed two section references in Governance |
| Oct 22, 2026 | Added the Worked Example tab (Combobox, request to adoption) |
| Oct 22, 2026 | Foundations: added Brand expression (section 3), Internationalization and localization (section 6), Data visualization (section 7) |
| Oct 22, 2026 | Workflows and Playbooks: added First 90 days (section 10) |
| Oct 22, 2026 | Start here: new reading path and quick answers, this review table and changelog |

---

# New in 2026

This tab collects the changes from 2025 through October 2026 that matter most to design system teams: what shipped, what it changes, and what to do about it. The details live in the other tabs.

## 1. The big shifts at a glance

Seven shifts define the period, and most system teams will feel all of them. The table orders them roughly by how much they change day-to-day work.

| Shift | What changed | What to do |
| --- | --- | --- |
| Systems got a second audience: AI agents | Major public systems ship MCP servers; agent rules files are standard; generators build from real components (section 7) | Build the machine-readable layer: typed props, token descriptions, Code Connect, an MCP or skill, a rules file |
| Tokens got a standard | DTCG 2025.10 is stable; Figma imports and exports it natively (section 3) | Move your token source to DTCG JSON and generate everything from it |
| Accessibility became law | The EAA applies in the EU; its standard moves to WCAG 2.2; WCAG 2.2 is an ISO standard (section 3) | Target WCAG 2.2 AA and publish per-component conformance |
| Figma caught up with code | Slots, extended collections, DTCG import, Check designs, Code Connect UI, MCP write-to-canvas (section 4) | Rebuild the library to mirror code props, slots and token tiers |
| Headless + zero-runtime CSS is the default | Base UI v1, shadcn defaults to it, styled-components in maintenance, Primer moved to CSS Modules (section 5) | Plan the move off runtime CSS-in-JS; wrap a maintained headless library |
| The browser does more of the work | Popover, invoker commands, `@scope`, container and style queries reached Baseline (section 3) | Adopt them inside components so products get them without changing |
| Platform design languages changed | Liquid Glass (with user-controlled transparency), Material 3 Expressive, adaptive-first Android (section 6) | Add material and motion tokens; test every component across transparency, contrast and window sizes |

## 2. Timeline

*[Diagram: key releases · Jan 2025 to Oct 2026]*

The changes came in clusters. Mid-2025 brought new platform design languages and the EU accessibility law. October 2025 alone brought the stable tokens spec, React Compiler and Figma's biggest design-systems release. In 2026, agents and their context formats arrived.

## 3. Standards and regulation: the floor got higher and more legal

### Design tokens have a stable standard

The [W3C Design Tokens Community Group spec 2025.10](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/) became the first stable version on Oct 28, 2025, with theming and multi-brand support, Display P3 and OKLCH color, and aliases. It's a Community Group spec, not a W3C Recommendation, but Figma, Style Dictionary (v5, adding 2025.10 support through 2026), Tokens Studio, Penpot, Sketch, Framer, Supernova, zeroheight and Knapsack back it. For the first time, tokens have a vendor-neutral file format.

### Accessibility moved from best practice to law

| Change | Date | What it means for system teams |
| --- | --- | --- |
| [European Accessibility Act](https://digital-strategy.ec.europa.eu/en/news/eu-becomes-more-accessible-all) applies | June 28, 2025 | E-commerce, banking, e-books, telecoms and transport ticketing sold in the EU must be accessible. A system used in EU consumer products now carries a legal floor. |
| [EN 301 549 V4.1.1](https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/), the standard behind the EAA, moves to WCAG 2.2 | Published Sept 2026; citation in the EU Official Journal expected around late 2026 | WCAG 2.2 AA becomes the European target. Build to it now. |
| [WCAG 2.2 becomes ISO/IEC 40500:2025](https://www.w3.org/WAI/news/2025-10-21/wcag22-iso) | Oct 21, 2025 | Laws and procurement rules can cite 2.2 directly. |
| [US DOJ delays the ADA Title II web rule](https://plantemoran.com/explore-our-thinking/insight/2026/04/doj-extends-ada-title-ii-web-accessibility-compliance-deadlines) | Apr 20, 2026 | Public entities serving 50,000+ people now have until Apr 26, 2027 (smaller ones until Apr 26, 2028). The standard is still WCAG 2.1 AA. |
| [WCAG 3.0](https://www.w3.org/TR/wcag-3.0/) | Still a working draft (latest Sept 10, 2026) | Not citable for compliance. Content meeting WCAG 2.2 AA is expected to meet most of its minimum level. Track it; build to 2.2 AA. |

### The web platform caught up with component libraries

Native features now cover much of what component libraries used to build in JavaScript. Status is from [webstatus.dev](https://webstatus.dev) (web-features data) as of Oct 20, 2026; "Baseline" means it works in all major browsers.

| Feature | Status | Replaces |
| --- | --- | --- |
| Popover API | Baseline since Jan 2025 | Custom top-layer and light-dismiss code for menus, popovers, toasts |
| Invoker commands (`command` / `commandfor`) | Baseline since Dec 2025 | JS to open and close dialogs and popovers |
| Container size queries | Baseline, widely available, since Aug 2025 | Viewport-only responsive components |
| Container style queries | Baseline since May 2026 | JS-driven variant and theme switching |
| `@scope` | Baseline since Mar 2026 | Naming conventions and tooling for scoped component styles |
| `contrast-color()` | Baseline since Apr 2026 | Hand-picked text colors on brand fills |
| `field-sizing` | Baseline since June 2026 | Auto-growing textarea scripts |
| View transitions (same document) | Baseline since Oct 2025 | Animation libraries for state changes |
| CSS anchor positioning | Conflicting data: reported Baseline in Jan 2026, now marked limited | Floating UI-style positioning; ship with a fallback |
| Customizable `<select>` (`appearance: base-select`) | Chrome and Safari 27; not Firefox | Custom select implementations, once Firefox ships |
| `popover="hint"`, interest invokers (`interestfor`), `dialog closedby` | Partial support | Tooltip and hover-card JS, later |

Adopt the Baseline features behind your component APIs so products get them for free, and keep watching the partial ones.

## 4. Design tools: Figma closed most of the gap with code

Figma's 2025–2026 releases removed the biggest reasons design libraries drifted from code: content regions can now be real slots, tokens can round-trip as DTCG JSON, multi-brand theming is native, and the library can lint itself. Full details are in Design to Code, section 2.

| Change | Status (Oct 2026) | Why it matters |
| --- | --- | --- |
| [Slots](https://help.figma.com/hc/en-us/articles/38231200344599) | Generally available, June 2026 | Components get real content regions that match code slots, so the "placeholder swap" hack can go |
| [Extended collections](https://help.figma.com/hc/en-us/articles/36346281624471) | Shipped Nov 2025, Enterprise | Native multi-brand theming: brands override values of a shared collection |
| DTCG import/export of variables | Shipped late 2025 | Tokens move between code and Figma in the standard format, without plugins |
| More variable modes | Professional 10, Organization 20 per collection | Light, dark, high contrast, density and brands fit in one collection |
| [Check designs](https://help.figma.com/hc/en-us/articles/39592284074263-Check-designs-in-Figma) | Shipped; contrast, library-mismatch and detach checks added June 2026 | A built-in linter for hard-coded values and detached components |
| [Grid auto layout](https://help.figma.com/hc/en-us/articles/31289469907863-Use-the-grid-auto-layout-flow) | Shipped at Config 2025 | Row-and-column layouts that behave like CSS grid |
| [Code Connect](https://help.figma.com/hc/en-us/articles/23920389749655-Code-Connect) UI | Shipped; Professional and up | Map components to code inside Figma, with AI help |
| [Figma MCP server](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server) and write-to-canvas | Server GA; write-to-canvas in beta | Agents read designs with real component code, and can now build in Figma from your library |
| [Figma agent](https://www.figma.com/blog/figma-agent-and-design-systems/) and library guidelines | Open beta, Config June 2026 | Audits, bulk swaps and docs drafting; markdown rules attached to a library steer it |

## 5. Code and tooling: headless by default, zero-runtime styling, agent-aware workbenches

The React ecosystem settled on a clear default for component libraries: a headless primitive layer, CSS-variable tokens, and no runtime CSS-in-JS. Full details are in Components, section 2.

| Change | Date | Why it matters |
| --- | --- | --- |
| [React Compiler 1.0](https://react.dev/blog/2025/10/07/react-compiler-1) | Oct 7, 2025 | Automatic memoization; stop hand-writing `useMemo`/`useCallback` in new components |
| React 19: `ref` as a prop | Stable since Dec 2024; `forwardRef` on a deprecation path | Simpler component signatures; plan the `forwardRef` removal |
| [Base UI v1](https://infoq.com/news/2026/02/baseui-v1-accessible/) | Dec 11, 2025 (35 components; v1.9 by Oct 2026) | A maintained headless layer from the Radix, Floating UI and MUI teams |
| [shadcn/ui defaults to Base UI](https://ui.shadcn.com/docs/changelog) | July 2026 | The most-copied component starter moved off Radix as its default |
| [Tailwind CSS v4](https://tailwindcss.com/blog/tailwindcss-v4) | Jan 2025 | Tokens declared in CSS with `@theme`, every token a CSS variable |
| [styled-components in maintenance mode](https://opencollective.com/styled-components/updates/a-whole-new-world) | Mar 2025 | Runtime CSS-in-JS is no longer a reasonable choice for new libraries |
| [Storybook 10](https://storybook.js.org/blog/storybook-10/) and [Storybook MCP](https://storybook.js.org/docs/ai/mcp/overview) | Oct 28, 2025; MCP in 10.3, Apr 2026 (preview) | ESM-only, Vitest-based testing, and a manifest agents can query and test against |

Large systems are already moving: [Primer React v38](https://github.com/primer/react/discussions/7086) (Oct 27, 2025) replaced styled-components with CSS Modules and removed the `sx` prop, and [Tailwind](https://tailwindcss.com/blog) kept shipping through v4.3 (May 2026).

## 6. Visual languages and public systems: material, motion and adaptive layouts

The two biggest platform design languages both changed in ways that touch tokens. Apple added a translucent material that changes with user settings, and Google made motion and shape first-class.

### Apple Liquid Glass

| When | What happened |
| --- | --- |
| [June 9, 2025](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/) | Announced at WWDC25: a translucent material that reflects and refracts what's behind it, across all Apple platforms (version 26), with new SwiftUI, UIKit and AppKit APIs |
| Sept 15, 2025 | Shipped to users with iOS 26 |
| Nov 3, 2025 | iOS 26.1 added a Clear / Tinted setting; Tinted raises opacity and contrast. Reduce Transparency and Increase Contrast still apply. |
| [June 8, 2026](https://www.macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27/) | WWDC26 revised it for iOS 27 (shipped Sept 14, 2026): more diffusion behind glass, a transparency slider from ultra clear to fully tinted. Apps built with the Xcode 27 SDK reportedly can no longer opt out (source: an Apple developer-forum answer, not release notes). |

Native libraries now need material and layering tokens, and text contrast over moving content becomes a core problem. Treat translucency as a user preference on a range (clear, tinted, reduced transparency, increased contrast), and test every component in each.

### Google Material 3 Expressive and Android 17

- [Material 3 Expressive](https://blog.google/products-and-platforms/platforms/android/material-3-expressive-android-wearos-launch/) (May 13, 2025): spring-based motion physics, shape morphing, emphasized type, updated dynamic color and refreshed components; shipped with Android 16 and reached Pixel phones in Sept 2025. Google calls it an extension, not Material 4. In Jetpack Compose, the Expressive APIs were still in beta (Material3 1.5) as of Oct 2026.
- [Android 17](https://android-developers.googleblog.com/2026/06/Android-17.html) (June 16, 2026) is "adaptive-first": apps targeting it can't opt out of resizing on screens 600dp and wider. Components must work at any window size.

On both platforms, motion and shape become tokens as well as guidelines, and adaptive layouts are no longer optional on Android.

### Public systems

| System | Change | Date |
| --- | --- | --- |
| [GOV.UK Design System](https://design-system.service.gov.uk/community/whats-new) | Brand refresh (header, footer, service navigation) in May 2025; GOV.UK Frontend v6.0 with a new type scale and brand palette | Feb 9, 2026 |
| [Shopify Polaris](https://shopify.dev/changelog/polaris-unified-web-components-are-now-stable) | Unified web components stable across Admin, Checkout, Customer Accounts and POS | Oct 1, 2025 |
| [GitHub Primer](https://github.com/primer/react/discussions/7086) | Primer React v38 moved from styled-components to CSS Modules | Oct 27, 2025 |
| [IBM Carbon](https://www.carbondesignsystem.com/carbon-next) | Carbon v12 ("Carbon Next") previewed: new visual expression and motion, AI agent skills and guardrails, standard token names. Not released; v11 is current. | Page updated Aug 2026 |
| [USWDS](https://www.nextgov.com/people/2026/09/gsas-web-design-system-head-replaced-treasury-ai-engineer/416035/) | Leadership change at GSA; contributors lost repository access and published an open letter | Sept 2026 |

## 7. AI and agents: design systems got a second audience

This is the biggest change of the period. AI agents now read design systems as much as people do, and mature systems ship tooling for them. Full details are in Agentic Design Systems.

| Change | Date | Why it matters |
| --- | --- | --- |
| MCP servers from major public systems | 2025–2026 | [Atlassian](https://atlassian.design/get-started/develop/with-ai), [Carbon](https://carbondesignsystem.com/developing/carbon-mcp/overview/), [Primer](https://primer.style/product/getting-started/foundations/mcp), [Polaris](https://shopify.dev/docs/api/polaris/using-mcp), [Storybook](https://storybook.js.org/docs/ai/mcp/overview) and [shadcn](https://ui.shadcn.com/docs/mcp) let agents query components and tokens instead of guessing |
| Agent context files | Ongoing | `AGENTS.md` / `CLAUDE.md` rules files and `llms.txt` became the standard entry points for agents |
| [Atlassian's DESIGN.md vs MCP test](https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice) | June 2026 | Retrieval through MCP used far fewer tokens than one big context file; the best evidence so far on how to feed agents |
| [v0 Design Systems 2.0](https://v0.app/docs/design-systems-2) | 2026 | Prototyping tools that build only from your verified components and props |
| [Figma Make kits](https://help.figma.com/hc/en-us/articles/43602393097239-Write-design-system-guidelines-for-Make-kits) | 2026 | Figma's prototyping tool can use your real npm package and guidelines |

What practitioners report ([zeroheight, State of AI in Design Systems 2026](https://zeroheight.com/resources/state-of-ai-in-design-systems/)): 82% of teams use AI in some form; 48% run an MCP server, but only 17% rate their docs "very AI-ready"; 59% see AI-built UI bypassing the system. Documentation is where teams are happiest with AI; design generation scores worst.

## 8. What to do about it

A prioritized list for a system team planning the next two or three quarters. "Now" items protect you from risk or unblock everything else; "Next" items pay off over the year; "Watch" items aren't ready to adopt.

### Now

- [ ] Audit components against WCAG 2.2 AA (target sizes, focus appearance, dragging alternatives) and publish conformance per component
- [ ] Move the token source to DTCG 2025.10 JSON; regenerate CSS, native and Figma outputs from it
- [ ] Add descriptions to every token and JSDoc to every prop, so people and agents can use them
- [ ] Write a short `AGENTS.md` rules template for consuming repos and set up an MCP server or skill for the system
- [ ] If you're on runtime CSS-in-JS, decide the migration target (CSS Modules, Tailwind v4 or zero-runtime) and the order

### Next

- [ ] Rebuild Figma components with native slots and code-matching properties; map them with Code Connect
- [ ] Adopt Popover, invoker commands, container queries and `@scope` inside components where Baseline allows
- [ ] Move to a maintained headless layer (Base UI, React Aria or Radix) behind your own API
- [ ] For native apps: add material and motion tokens; test with Liquid Glass transparency settings and Android adaptive layouts
- [ ] Turn on Figma Check designs (or a lint plugin) and code lint rules for raw values
- [ ] Pilot agent-assisted workflows (audits, docs, a designer prototyping kit) with an evaluation set

### Watch

- [ ] WCAG 3.0 drafts (not citable yet)
- [ ] Customizable `<select>`, `popover="hint"`, interest invokers and anchor positioning until all browsers ship them
- [ ] Carbon v12, Material on Compose, and Liquid Glass changes in future OS releases
- [ ] Agent context formats (DESIGN.md vs MCP vs skills) as more teams publish results

---

# Worked Example: Combobox

One component followed from a team's request to adoption across products, with a link at each step to the tab that explains it. Use it to see how the bible fits together, or as a template for your own first component. The company, teams and numbers are illustrative.

## 1. The request and the scope call

The Checkout team asks for a searchable country picker; within a week, Admin asks for a user-assignment field and Search asks for tag entry. All three need the same thing: a text input that filters a list of options.

| Step | What happened | Where it's explained |
| --- | --- | --- |
| Intake | Checkout files a request through the intake form: "Select with search, 250 countries." Triage scores it on reach, impact and effort | Governance section 5 |
| Spot the pattern | Triage finds the Admin and Search requests and two local combobox builds already in production, one of them inaccessible | Governance section 5 |
| Does it belong? | Used by 3+ teams, hard to get right (ARIA combobox pattern, async loading, keyboard), and a known accessibility risk. Yes, as core | Decision Frameworks 3.1 |
| Variant or new component? | Not a Select variant. Select picks from a fixed list; Combobox lets you type to filter and may allow free text, so its keyboard model and role differ. New component | Decision Frameworks 3.2 |
| Scope | In: single select, multi-select with chips, async options, empty and loading states. Out (for now): creating new options inline, grouped virtualized lists over 1,000 items | Component A–Z (Combobox) |

One request became one component serving three teams because triage looked past the ticket to the pattern. Checkout gets an interim answer (keep their local build, behind a flag) so the system doesn't block their launch.

## 2. Designing the API and the Figma component

A new core component with a public API is a hard-to-reverse decision, so it goes through a short RFC before anyone builds.

The RFC (Governance section 7) proposes a compound API, lists the three teams' use cases, and names the open question: should free text be allowed? Comments run for one week. The decision: free text is off by default and enabled with `allowCustomValue`, recorded as an ADR.

The API (Component Composition sections 2, 3 and 13) uses compound parts, because teams need to put custom content in options (avatars for Admin, flags for Checkout) without a growing list of props.

```tsx
<Combobox.Root value={country} onValueChange={setCountry} items={countries}>
  <Combobox.Label>Country</Combobox.Label>
  <Combobox.Input placeholder="Search countries" />
  <Combobox.Popup>
    <Combobox.Empty>No countries match</Combobox.Empty>
    <Combobox.List>
      {(item) => (
        <Combobox.Item value={item}>
          <Flag code={item.code} /> {item.name}
        </Combobox.Item>
      )}
    </Combobox.List>
  </Combobox.Popup>
</Combobox.Root>
```

The contract (Components section 1) covers the default, hover, focus, open, disabled, read-only, invalid and loading states. The keyboard follows the WAI-ARIA combobox pattern (arrows move, Enter selects, Escape closes then clears, Home/End in the input). The component builds on the headless primitive the system already uses instead of starting from scratch.

For internationalization (Foundations section 6), filtering uses locale-aware matching ("é" matches "e"), sorting uses `Intl.Collator`, the popup and chips mirror in RTL, and every string ("No countries match", "Remove {name}") is a prop.

In Figma (Design to Code section 2), Combobox is one component set with variants for size and state, boolean properties for label and helper text, and nested instances for the option row and chip so teams can swap content. Variables bind every color, radius and spacing value. A designer from Admin pairs on it so the multi-select chips work for their real data.

## 3. Building, testing and documenting

The build follows the new-component playbook (Workflows and Playbooks section 2), with design and code moving in parallel and meeting at a parity review.

| Step | What happened | Where it's explained |
| --- | --- | --- |
| Build | Engineer builds on the headless primitive, styles with tokens only, ships it in the `labs` tier first | Components section 2 |
| Test | Unit tests for filtering and selection; interaction tests for keyboard; axe in CI; visual regression in light, dark and RTL; pseudo-localized story | Component Testing sections 3–5, Foundations section 6 |
| Accessibility review | Screen reader pass in VoiceOver and NVDA finds that the result count isn't announced. Fixed with a polite live region ("12 results") | Workflows and Playbooks section 9 |
| Parity review | Designer and engineer compare the Figma component and the coded one state by state; two spacing mismatches fixed in Figma | Design to Code section 1 |
| Docs | Page covers when to use it (and when Select is better), anatomy, props, keyboard, accessibility notes, content guidelines and three live examples | Design to Code section 3 |
| Agent-ready | Component added to the guidelines file and Code Connect mapping so agents and the Figma MCP server pick Combobox, not a custom build | Agentic Design Systems sections 3–5 |

The team caught the accessibility bug before release because the review was a required step. Writing "when to use Select instead" in the docs prevents the most common misuse.

## 4. Releasing, adopting and what came after

Shipping is only the midpoint. The component pays off once the local builds are gone.

| Step | What happened | Where it's explained |
| --- | --- | --- |
| Release | Ships as a minor version (new, additive) in `labs`, with a changelog entry and a short demo at design crit | Workflows and Playbooks section 5, Governance section 10 |
| Pilot | Checkout swaps its local build first; Admin follows two sprints later. Their feedback adds an `onInputValueChange` callback for server-side search | Workflows and Playbooks section 1 |
| Promote | After two products use it for a release with no open bugs, it moves from `labs` to `core` | Workflows and Playbooks section 1 |
| Retire the forks | Both local comboboxes are deprecated with a codemod and a removal date one major version out | Workflows and Playbooks section 6 |
| Measure | Adoption tracked as instances in code and Figma; support questions about it tracked in office hours | Strategy and Leadership section 8 |

Six months later, a team asks for inline "create new option". That was the scope item deferred in step 1, so it goes back through triage instead of straight into the component, and ships as an additive prop after a short RFC. When a different team wants Combobox to look different on their marketing page, the call follows the divergence framework (Decision Frameworks section 5).

### The whole path at a glance

1. Request → triage spots the pattern across teams
2. Scope call: belongs in the system, new component, core
3. RFC → API decision recorded as an ADR
4. Figma and code built in parallel, tokens only
5. Tests, accessibility review, parity review, docs, agent context
6. Minor release in `labs` → pilot → promote to `core`
7. Deprecate local forks → measure adoption → iterate through intake

---

# Foundations

The ideas everything else builds on: what a design system is and the kinds that exist, the principles that settle arguments, tokens and the foundation set, patterns and content, and accessibility as a property of the whole system.

## 1. What a design system is

A design system is a product that serves product teams. It holds shared decisions, encoded as tokens, components and guidance, plus the people and process that keep them true. A Figma library, a component package and a style guide are each one layer of a design system; none of them is the whole thing.

| Term | What it is | What it lacks on its own |
| --- | --- | --- |
| Style guide | Rules for brand and visual language, usually a static document | Nothing enforces it in the product |
| Pattern library | Documented solutions to recurring UX problems | Often not tied to shipping code |
| Component library | Reusable UI in design and/or code | The why: when to use what, and who decides |
| Design system | All of the above, versioned, governed and supported as a product | (This is the whole thing) |

The layers, from the bottom up:

1. **Foundations.** Design tokens: color, type, space, radius, elevation, motion. The raw decisions.
2. **Components.** Buttons, inputs, dialogs: foundations assembled into reusable, accessible parts.
3. **Patterns.** Forms, empty states, navigation, data tables: components assembled to solve a user problem.
4. **Content and voice.** How the product talks, at every layer.
5. **Documentation.** The usage rules that make the other layers usable without asking someone.
6. **Governance.** Who decides, how changes get in, and how releases go out. Without it the system decays.

### Types of design systems

There's no single taxonomy. Systems vary along several independent dimensions, and every real system combines them (Carbon, for example, is a public, enterprise, multi-framework, packaged, centrally governed product system).

**By purpose and audience**

| Type | Serves | Examples |
| --- | --- | --- |
| Product (internal) | One company's product teams | Most company systems |
| Enterprise / multi-product | Many products and orgs inside one company | IBM Carbon, Atlassian |
| Platform / ecosystem | Third-party developers building on a platform, so their apps feel native | Shopify Polaris, Salesforce Lightning |
| Public sector | Government services, with accessibility and plain language at the core | GOV.UK, USWDS |
| General-purpose / open source | Anyone, as a starting point | Material Design, Bootstrap |
| Brand / marketing | Marketing sites, campaigns, brand expression | Brand guidelines plus web components for marketing pages |

**By depth (what it contains)**

| Type | Contains |
| --- | --- |
| Style guide | Visual and brand rules, usually static |
| Token-only / foundations | Tokens and guidance; teams build their own components |
| Component library | Reusable UI in design and/or code |
| Pattern library | Documented solutions to recurring UX problems |
| Full design system | All of the above plus docs, governance, releases and support |

**By strictness and structure** (Alla Kholmatova's [Design Systems](https://www.smashingmagazine.com/design-systems-book/))

| Dimension | One end | Other end |
| --- | --- | --- |
| Rules | Strict: detailed specs, strong process, little deviation | Loose: guidance and examples, room for experimentation |
| Parts | Modular: interchangeable parts reused across many contexts | Integrated: parts optimized for one product or context |
| Organization | Centralized: one team owns it | Distributed: owned across product teams |

**By brand architecture**

| Type | How it works |
| --- | --- |
| Single-brand | One look, one set of tokens |
| Multi-brand / themeable | Shared components, brand-specific token layers (see the System Architectures tab) |
| White-label | Built to be re-skinned by customers or partners |

**By technology and distribution**

| Type | Examples |
| --- | --- |
| Styled framework | MUI, Bootstrap, Chakra |
| Headless / unstyled primitives | Radix, Base UI, React Aria, Ark UI |
| Copy-in / open code | shadcn/ui |
| Utility-first foundation | Tailwind CSS used as the token and styling layer |
| Framework-agnostic | Web components (Shopify Polaris today, Adobe Spectrum Web Components) |
| Native / multi-platform | SwiftUI and Compose libraries sharing tokens (Fluent, Material) |

**By governance model:** solitary, centralized, federated or hybrid (see the Governance tab).

**By consumer:** human-first (docs for people) or agent-ready (machine-readable tokens, typed APIs, MCP servers and rules files alongside the docs; see the Agentic Design Systems tab).

A team needs a system when the cost of inconsistency becomes visible: the same control built three ways, designers redrawing the same screens, accessibility bugs fixed one screen at a time, or a rebrand that would mean touching every file. A single product with one designer usually needs a token file and a few components, not a program. Several products, several squads, or a platform other teams build on need the full thing.

Treat the system as a product. It has users (designers and engineers), a roadmap, releases, support and success metrics. A system run as one team's side project stalls once that team's priorities move.

## 2. Principles

A good principle settles an argument between two reasonable options. If nobody would ever argue the opposite, it is a value statement, not a principle.

Test each principle:

- **Is the opposite defensible?** "Clarity over density" passes, because some products should be dense. "Be accessible" fails, because nobody argues for inaccessible.
- **Does it name a trade-off?** Write it as "X over Y" or "X, even when Y".
- **Can you point to a decision it made?** Every principle should have at least one real example in the docs.
- **Is the list short?** Keep it to three to five. With ten principles, none of them get used.

| Weak | Strong | Why the strong one works |
| --- | --- | --- |
| Simple | Fewer options over more flexibility. Add a prop only after three teams need it. | Tells you what to refuse |
| Consistent | Consistent behavior over consistent looks. A delete confirms the same way everywhere, even when it looks different. | Says what must match and what may vary |
| Accessible | Accessible by default. Consumers should not need to add ARIA to use a component correctly. | Puts the burden on the system, not the user |
| Beautiful | Content first. Chrome recedes so data reads first. | Resolves layout fights |
| Scalable | Composable over configurable. Prefer small parts that combine over one component with 20 props. | Shapes the API |

Open the docs site with the principles. Quote them in review comments and decision records. When a principle stops settling arguments, rewrite or remove it.

## 3. Foundations and design tokens

Tokens are named design decisions stored as data, so a change made in one place reaches every platform. Structure them in tiers: raw values at the bottom, meaning in the middle, component-specific choices on top. Components should read only the upper tiers.

### Token tiers

| Tier | Also called | Example | Who uses it |
| --- | --- | --- | --- |
| Primitive | Global, base, reference, option | `color.blue.600 = #2563eb` | Only other tokens. Never components. |
| Semantic | Alias, system, decision | `color.action.primary = {color.blue.600}` | Components, product code |
| Component | Specific | `button.primary.bg = {color.action.primary}` | One component. Add only when a component must diverge. |

Theming happens at the semantic tier. A dark theme, a high-contrast theme or a second brand changes which primitive each semantic token points to, and nothing above that tier changes.

### Naming

- **Pattern:** `category.property.variant.state`, e.g. `color.text.secondary`, `color.bg.danger.hover`, `space.inset.md`.
- **Name by purpose, not appearance.** `color.text.danger`, never `color.text.red`. Names based on appearance break on the first rebrand or dark mode.
- **Pick one scale vocabulary and keep it:** t-shirt (`sm/md/lg`), numeric steps (`100–900`), or multiples (`space.4 = 16px`). Mixing them is the most common naming mess.
- **Plan for in-between values.** Numeric steps (`100, 200`) leave room for `150`; t-shirt sizes do not.
- **Format:** store tokens as W3C DTCG JSON (`$value`, `$type`) and transform them with Style Dictionary or a similar tool into CSS variables, iOS, Android and Figma variables.

### Modes and themes

- **Modes** change the value of the same semantic token: light / dark, high-contrast, density (compact / comfortable), brand A / brand B.
- Design dark mode as its own palette, not an inversion. Surfaces get lighter as they rise; saturated accents usually need lighter, less saturated values.
- **High contrast** is a separate mode, not a re-tint: text at 7:1, borders at 3:1, and states told apart by more than color.

### The foundation set

| Foundation | What to define | Rules that hold up |
| --- | --- | --- |
| Color | Primitive ramps, then semantic roles: text, background/surface, border, action, status (success, warning, danger, info), focus | Every text token names the backgrounds it is allowed on, and each pair meets 4.5:1 (3:1 at 24px+) |
| Typography | Families, a type scale, line heights, weights, letter spacing, as composite styles (`text.body.md`) | 5–8 sizes is plenty. Set line height per style, not globally. Test with real content in every language you ship. |
| Spacing | A base unit (4px or 8px) and a scale; inset, stack and inline roles if useful | Use layout gap, not ad-hoc margins. Snap to the scale; exceptions get a token or don't ship. |
| Sizing | Control heights, icon sizes, touch targets | Touch targets at least 44×44 (iOS) or 48×48 (Material) |
| Radius | 3–5 steps plus full | Nested corners: inner radius = outer radius minus padding |
| Elevation | Shadow levels tied to layer meaning (raised, overlay, modal) | Pair shadow with z-index tokens so depth and stacking agree |
| Motion | Durations (fast / base / slow), easings (enter, exit, standard), and when to use each | Exits faster than entrances. Honor reduced motion: replace movement with a fade or nothing. |
| Breakpoints | Named widths and layout grid per breakpoint | Prefer container queries for components; breakpoints for page layout |
| Iconography | One icon set, stroke width, sizes, optical alignment | Icons that carry meaning get a label or accessible name |

### Brand expression

The foundations above make the product consistent; brand expression makes it recognizable. Brand foundations are usually co-owned with brand or marketing, so name the owner of each one and link to that owner's source of truth instead of copying it.

| Foundation | What to define | Rules that hold up |
| --- | --- | --- |
| Logo | Lockups, clear space, minimum sizes, approved backgrounds, favicon and app icon | Ship the logo as a component (`<Logo variant="mark" />`) with its accessible name, so nobody exports it from a slide deck |
| Illustration | Style (line weight, palette subset, perspective), spot vs. hero sizes, where illustration belongs | Save it for specific moments: empty states, onboarding, errors, marketing. Decorative illustrations get `alt=""` |
| Photography | Subject, lighting, crop ratios, diversity and representation, treatment (overlays, duotone) | Define aspect-ratio tokens and focal-point cropping so images don't break layouts. Text over images needs a scrim that meets contrast |
| Brand color in UI | Which brand colors may appear in product UI, and where | Brand color is usually expressive, not semantic: keep it out of status and actions unless it passes contrast as an action color |
| Expressive type | A display face or weights used only for headlines and marketing | Map it to tokens (`text.display.*`) so product UI can't drift into it by accident |
| Brand moments | Celebrations, milestones, loading and empty states where personality shows | List the allowed moments. Personality in every screen becomes noise; in none, the product feels generic |

If the system serves several brands, brand expression is where themes differ most; see System Architectures section 3.

## 4. Patterns and content design

Patterns are where a system earns most of its value, because they decide how a product behaves as well as how it looks. Document each one as the problem, the recommended solution, the components it uses, and the cases where it does not apply.

### Core patterns to define early

| Pattern | Decisions to make once |
| --- | --- |
| Forms | Label placement, required vs. optional marking (mark the minority), when to validate (on blur, then live once an error shows), where errors appear, the submit-button states |
| Errors | Inline vs. banner vs. page; what the message must contain (what happened, how to fix it); never blame the user |
| Empty states | First-use vs. no-results vs. cleared; each gets a sentence saying why it's empty and one action |
| Loading | Skeletons for known layouts, spinners for short unknown waits, progress for long tasks; no layout shift |
| Destructive actions | Confirm only when it can't be undone; otherwise act and offer undo |
| Notifications | Toast vs. banner vs. inline vs. modal, by urgency and whether action is required |
| Navigation | Global vs. local nav, breadcrumbs, where the back action goes |
| Data display | Tables vs. lists vs. cards; sorting, filtering, pagination vs. infinite scroll, bulk actions |
| Search | Instant vs. submit, scoping, no-results recovery |
| Onboarding | Progressive disclosure over tours |

### Voice and tone

Voice stays constant; tone changes with the moment. Define voice as three or four traits, each written as "this, not that" (e.g. "direct, not curt"). Then show how tone shifts across moments: success, error, empty, destructive, waiting.

### UI copy rules worth standardizing

- **Casing.** Pick sentence case or title case for buttons and headings, and use it everywhere.
- **Buttons say what happens.** Verb + noun: "Save draft", "Delete project". Avoid "OK", "Yes", "Submit".
- **The confirmation echoes the action.** "Delete project?" → "Delete" / "Cancel", never "Yes" / "No".
- **Errors say how to fix it.** "Enter a date after today", not "Invalid date".
- **Name things the way users do.** "Notifications", not "Webhook config".
- **Terminology list.** Use one word per concept ("delete", "remove" and "archive" each mean something specific). Keep a glossary in the docs.
- **Write for translation.** Leave 30–40% room for text expansion, don't build sentences from fragments, and avoid idioms.

## 5. Accessibility as a system property

The system is the cheapest place to fix accessibility: fix it once in a component and every screen inherits the fix. Treat WCAG 2.2 AA as the floor, and state in the docs what the system guarantees and what product teams still own.

| Layer | What the system guarantees |
| --- | --- |
| Tokens | Each text/background pair meets 4.5:1 (3:1 for 24px+ or 19px+ bold); UI borders, icons and focus rings meet 3:1 against adjacent colors; state never relies on hue alone |
| Focus | A visible focus ring on every interactive element, in every theme, at least 2px with 3:1 contrast. `:focus-visible`, never `outline: none` without a replacement. |
| Keyboard | Every component follows its WAI-ARIA Authoring Practices pattern: Tab between widgets, arrow keys within (roving tabindex), Escape closes, Enter/Space activates |
| Semantics | Native elements first (`button`, `a`, `input`, `dialog`). ARIA only where HTML has no equivalent. Correct roles, names and states built in. |
| Overlays | Dialogs trap focus, restore it on close, label themselves, and make the background inert. Popovers and menus position themselves without stealing focus unexpectedly. |
| Motion | Every animation respects `prefers-reduced-motion`. No flashing above 3 times per second. |
| Targets | Pointer targets at least 24×24 CSS px (WCAG 2.2), with 44px recommended on touch |
| Forms | Labels programmatically tied to inputs, errors announced and linked with `aria-describedby`, required state exposed |
| Text | Survives 200% zoom and 400% reflow (320px wide) without loss; respects user font size (use rem) |

Product teams still own page structure and headings, landmark regions, alt text, meaningful link text, reading order, and correct use of the components.

Test at three levels:

1. **Automated:** axe in unit tests and Storybook, plus lint rules (`eslint-plugin-jsx-a11y`). It misses whole classes of issues (focus order, meaningful names, usable flows), so treat it as a floor.
2. **Manual:** keyboard-only pass and a screen reader pass (VoiceOver + Safari, NVDA + Firefox or Chrome) on every new component.
3. **People:** usability sessions with disabled users before major components or patterns ship.

Publish an accessibility section on each component page: keyboard map, screen reader behavior, and known limitations.

## 6. Internationalization and localization

Build every component to work in any language and direction from day one, because retrofitting RTL and text expansion later means touching every component. Internationalization (i18n) is the system's job: components that flex. Localization (l10n) is the product's job: translated strings and local content.

### What the system owns

| Concern | What to build in | Rule that holds up |
| --- | --- | --- |
| Direction (RTL) | Arabic, Hebrew, Persian and Urdu read right to left; layouts mirror | Use CSS logical properties everywhere: `margin-inline-start`, `padding-block`, `inset-inline-end`, `text-align: start`. Never `left`/`right` in component CSS |
| Mirrored icons | Arrows, chevrons, back/forward, progress and undo flip in RTL | Flip icons that show direction. Don't flip clocks, checkmarks, media play buttons, logos or brand marks |
| Text expansion | Translations run longer than English: German and Finnish often 30%+, short labels up to 200% | No fixed widths on buttons, tabs or menu items. Truncate with a tooltip or full text on focus, never mid-word clipping |
| Text contraction and height | CJK is shorter but often needs more line height; Thai and Devanagari have tall ascenders and descenders | Set line height per script if you ship them. Test that diacritics are not clipped by `overflow: hidden` |
| Fonts | Latin-only families leave other scripts on a fallback font | Define a font stack per script as tokens (`font.family.body.ar`, `font.family.body.ja`), loaded by `lang` |
| Formatting | Dates, times, numbers, currency, units, lists and plurals differ by locale | Components take values, not preformatted strings, and format with `Intl` (`DateTimeFormat`, `NumberFormat`, `PluralRules`, `ListFormat`, `RelativeTimeFormat`) |
| Input | Names, addresses and phone numbers don't follow one shape | No first/last name split by default. Address and phone fields follow the locale, not a US template |
| Sorting | Alphabetical order differs by language | Sort with `Intl.Collator`, not string comparison |

### Component rules

- Every string a component renders comes in as a prop or slot: labels, aria-labels, "Close", "Show more", "3 of 10". No hard-coded English inside the system.
- Strings that combine values ("Page 3 of 10") are full messages with placeholders, never concatenated fragments, since word order changes by language.
- Set `dir` and `lang` at the root and let components read them; don't make teams pass a `rtl` prop.
- Number inputs, date pickers and calendars take a locale: first day of week, digits (Arabic-Indic numerals), 12 vs. 24 hour.
- Carousels, sliders, steppers and progress bars run in reading direction; keyboard arrows follow it too.

### Testing

1. **Pseudo-localization in CI:** run stories with accented, 40% longer strings (`[Ŝéţţîñĝš ţîţļé ~~~]`) to catch fixed widths and hard-coded text.
2. **RTL story for every component:** a Storybook toolbar toggle for `dir="rtl"`, plus a visual regression snapshot in RTL.
3. **Real-language spot checks:** at least one long language (German), one RTL (Arabic) and one CJK (Japanese) before a component is marked stable.

In Figma, keep a page of pseudo-localized and RTL examples for each component, and use auto layout so frames grow with the text instead of clipping it.

## 7. Data visualization

Charts need their own color, type and interaction rules: the UI palette was built for status and actions, not for telling eight data series apart. Define chart foundations once so every dashboard in the product reads as one system.

### Chart color palettes

| Palette | Use it for | How to build it |
| --- | --- | --- |
| Categorical | Unrelated series: products, regions, teams | 6–8 hues with similar lightness, ordered so the first 3–4 are most distinct. Past 8 series, group into "Other" or use small multiples |
| Sequential | Ordered values low to high: heatmaps, choropleths | One hue (or two adjacent) stepping from light to dark, 5–9 steps, evenly spaced in perceived lightness (use OKLCH) |
| Diverging | Values around a meaningful midpoint: change vs. target, sentiment | Two sequential ramps meeting at a neutral middle. Don't use red/green as the only pair |
| Status | Good / warning / bad thresholds on a chart | Reuse the system's status semantics, but tune them as chart tokens so they don't clash with series colors |
| Emphasis | One series that matters against the rest | A strong color for the focus series, neutral gray for context |

**Tokens:** keep chart colors in their own semantic group (`chart.categorical.1–8`, `chart.sequential.blue.100–900`, `chart.diverging.neg/neutral/pos`, `chart.gridline`, `chart.axis`, `chart.label`) with values for every mode. Dark mode needs its own tuned values, not inverted ones.

### Choosing a chart

| The question | Chart |
| --- | --- |
| How does one value change over time? | Line (area only when the total matters) |
| How do items compare on one measure? | Bar, sorted, horizontal when labels are long |
| What makes up a whole? | Stacked bar or a single 100% bar; pie only for 2–3 parts |
| How are two measures related? | Scatter |
| How are values distributed? | Histogram or box plot |
| What's the single number right now? | Stat tile with the trend and comparison period |
| Where on a range is a value? | Meter or bullet chart |

### Accessible charts

- Don't rely on color alone: add direct labels, patterns or shapes, and markers on lines.
- Graphical elements meet 3:1 contrast against the background (WCAG 1.4.11); text labels meet 4.5:1.
- Check the categorical palette for color-vision deficiency (protanopia, deuteranopia, tritanopia) with a simulator.
- Every chart has a text alternative: a one-sentence summary of the takeaway, plus a data table view or download.
- Tooltips work on keyboard focus, not only hover, and the chart can be navigated point by point.
- Honor reduced motion: no animated draw-in.

### What the system ships

- **Chart tokens** and a palette validator in CI.
- **A wrapper** around one charting library (Recharts, Visx, ECharts or Highcharts) that applies tokens, typography, gridlines, tooltips and the accessible table. Teams don't style the library directly.
- **Stat tile, sparkline, meter and legend** components, plus empty, loading and error states for charts.
- **Number formatting rules:** abbreviations (1.2K, 3.4M), decimals, units, and axis label density, using `Intl.NumberFormat` so they localize (section 6).

---

# Components

How to design and build components: the contract every component makes, and how to engineer a React component library in 2026. Four tabs nest under this one: Component A–Z, a field guide to 61 standard components with props; Component Composition, which covers how parts fit together in code and Figma; Component Slots, which covers the named regions where products put their own content; and Component Testing, which covers how to test components in design and code, including lint.

## 1. Component fundamentals

A component is a contract: a name, an API, a set of states, and a promise about behavior and accessibility. Design the contract before the pixels.

### Anatomy

Document every component as named parts: container, label, leading icon, trailing icon, helper text, and so on. Use the same part names in Figma layers, code slots and docs. Handoff from design to code depends on those shared names, and so does AI tooling.

### API design

- **Variants for mutually exclusive looks, booleans for independent toggles.** `variant="primary" | "secondary" | "ghost"`, not `primary`, `secondary`, `ghost` booleans that can conflict.
- **Name props by intent.** `tone="danger"` over `color="red"`; `size="sm"` over `small`.
- **Same prop, same name, everywhere.** If Button has `size`, so do Input and Select, with the same values.
- **Composition over configuration.** When a component grows past roughly 10 props or keeps gaining `showX` / `hideY` flags, split it into parts (`<Card><Card.Header/><Card.Body/></Card>`) or add slots.
- **Slots for content you can't predict.** Give a leading/trailing slot instead of `iconName`, `badgeText`, `avatarUrl`.
- **Controlled and uncontrolled.** Inputs, tabs and disclosures should accept `value` + `onChange`, and also work with only `defaultValue`.
- **Pass through native attributes and refs.** A Button must accept `type`, `aria-*`, `data-*` and forward its ref.
- **Escape hatches, used sparingly.** `className` / `style` overrides are allowed but tracked; heavy use signals that the API is missing something.

### The states matrix

Spec every cell for every interactive component, in every theme:

| State | Notes |
| --- | --- |
| Default |  |
| Hover | Pointer only; never the only way to reveal information |
| Focus-visible | Keyboard focus ring, visible on every background (3:1) |
| Active / pressed |  |
| Selected / checked | Plus indeterminate where it applies |
| Disabled | Explain why when you can; consider read-only instead |
| Loading | Keeps size stable; announces to screen readers |
| Error / invalid | Message plus icon, never color alone |
| Read-only | Copyable, not editable |
| Empty / overflow | Long text, truncation, wrapping, zero items, 1,000 items |

### Component, pattern, or neither?

1. Is it used in three or more places, by more than one team? If not, keep it local to the product.
2. Is the behavior the same everywhere? If it differs per use, it is a pattern built from components.
3. Can it be built from existing components? Then document it as a pattern or recipe first, and promote it to a component only once the recipe has stabilized.
4. Is it a product-specific composite, such as an invoice row? Then it belongs to the product, built on system parts.

Tier the library so everyone can see what's core: **core** (owned, fully supported), **extended** (contributed, supported with less rigor), **labs** (experimental, may change or disappear).

## 2. React component engineering

Build branded components on top of a headless primitive library, style them with CSS-variable tokens through Tailwind v4 or a zero-runtime tool, and ship ESM with one entry per component. That is the 2026 default. The sections below cover the decisions within it.

### Current libraries (October 2026)

| Area | Status |
| --- | --- |
| React 19 | `ref` is a normal prop on function components; `forwardRef` will be deprecated. `<Context>` renders as its own provider. ([react.dev](https://react.dev/blog/2024/12/05/react-19)) |
| React Compiler | 1.0 stable since Oct 7, 2025. Auto-memoizes at build time, works with React 17+. ([react.dev](https://react.dev/blog/2025/10/07/react-compiler-1)) |
| Base UI | v1 stable (`@base-ui/react`), from the Radix, Floating UI and MUI teams. ([InfoQ](https://infoq.com/news/2026/02/baseui-v1-accessible/)) |
| Radix Primitives | Still maintained, unified `radix-ui` package. Docs still show `forwardRef`. ([radix-ui.com](https://www.radix-ui.com/primitives/docs/guides/composition)) |
| shadcn/ui | Made Base UI its default in July 2026; Radix and React Aria still supported. CLI v4; private registries. ([changelog](https://ui.shadcn.com/docs/changelog)) |
| React Aria | `react-aria-components`: unstyled, state data attributes, strongest i18n and touch handling. ([react-aria.adobe.com](https://react-aria.adobe.com/getting-started)) |
| Ark UI | Headless, state-machine based, works in React, Solid, Vue, Svelte. ([ark-ui.com](https://ark-ui.com/)) |
| Tailwind CSS | v4 (Jan 2025): config in CSS via `@theme`, every token emitted as a CSS variable. ([tailwindcss.com](https://tailwindcss.com/blog/tailwindcss-v4)) |
| Storybook | 10 (Oct 2025): ESM-only, CSF Factories, Vitest integration. ([storybook.js.org](https://storybook.js.org/blog/storybook-10/)) |
| styled-components | Maintenance mode since March 2025. Don't start new libraries on runtime CSS-in-JS. ([Open Collective](https://opencollective.com/styled-components/updates/a-whole-new-world)) |

### Architecture

1. **Behavior primitives** (Base UI, React Aria, Radix, Ark) own accessibility, focus and keyboard.
2. **Branded components** wrap them with tokens and variants. This is your package.
3. **Patterns and recipes** compose branded components into larger units.

Don't hand-roll Dialog, Combobox, Menu or Select behavior unless you're prepared to own APG conformance testing forever.

- **Compound components** over prop piles: `Dialog.Root / Trigger / Popup / Title` sharing context, not `<Dialog title footer showClose …>`.
- **Composition hooks:** Radix uses `asChild` (merges props onto the child); Base UI uses `render` (an element or a `(props, state) => …` function). Either way the custom child must accept `ref` and spread props onto its DOM node.
- **Polymorphism:** avoid a generic `as` prop on interactive components; the typing is slow and refs get messy. Use `render`/`asChild` instead, and keep `as` for layout and type primitives with a narrow union (`'h1' | 'h2' | 'p' | 'span'`).

```tsx
// Radix
<Tooltip.Trigger asChild><MyButton>Hover</MyButton></Tooltip.Trigger>
// Base UI
<Menu.Trigger render={<MyButton size="md" />}>Open</Menu.Trigger>
```

### API conventions

```tsx
type ButtonProps = React.ComponentProps<'button'> & VariantProps<typeof button>;

export function Button({ className, variant, size, ref, ...props }: ButtonProps) {
  return (
    <button
      ref={ref}
      data-slot="button"
      className={cn(button({ variant, size }), className)}
      {...props}
    />
  );
}
```

- **Extend native props** and spread `...props` last; merge `className` so consumers can extend. If you still support React 18, keep `forwardRef` with `ComponentPropsWithoutRef`.
- **Controlled and uncontrolled:** `value` / `defaultValue` / `onValueChange`, or `open` / `defaultOpen` / `onOpenChange`, via a `useControllableState` hook.
- **Naming:** booleans are adjectives (`disabled`, `open`); events are `on<Thing>Change`; variants are semantic (`variant="danger"`); sizes use one scale everywhere (`sm | md | lg`).
- **Variants:** cva for single-element components; tailwind-variants when you need slots; both with a `cn` helper (clsx + tailwind-merge).
- **Style state with data attributes**, not JS: `[data-state="open"]`, `[data-disabled]`, `[data-pressed]`, which primitives already emit.

### Styling approaches

| Approach | Strengths | Costs | Server Components |
| --- | --- | --- | --- |
| CSS variables + tokens (the base for all) | Runtime theming, no JS, inherits through the DOM | Not type-checked unless generated | Yes |
| Tailwind v4 | Tokens as CSS vars via `@theme`; fast; matches shadcn ecosystem | Long class strings; consumers need Tailwind or your compiled CSS | Yes |
| CSS Modules | Plain CSS, scoped, works anywhere | Variants by hand; untyped tokens | Yes |
| vanilla-extract | Zero runtime, typed theme contracts, recipes | Build plugin; styles in `.css.ts` | Yes |
| Panda CSS | Build-time atomic CSS, typed tokens, recipes | Values must be static; codegen step | Yes |
| StyleX | Compile-time atomic CSS, collision-free, scales well | Strict authoring rules; build plugin | Yes |
| Runtime CSS-in-JS (styled-components, Emotion) | Familiar, dynamic | Render-time cost; RSC friction; styled-components in maintenance | Partial |

### Accessibility in components

- Follow the [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) per widget: one tab stop per composite widget, arrows inside, using roving tabindex or `aria-activedescendant`.
- Modals: trap focus, restore it to the trigger, close on Escape, make the background inert, portal to `body`.
- Never `div onClick`; never remove outlines without a `:focus-visible` replacement; never rely on color alone.

### Server Components

- `'use client'` marks a module boundary: that file and its imports become client code.
- Put it at the top of each interactive component's entry file; keep presentational components (`Text`, `Card`, `Badge`) free of it so they render on the server.
- Bundle one file per component (`preserveModules`-style) so the directive survives. Props crossing the boundary must be serializable.

### Theming

```css
@import "tailwindcss";
@theme { --color-bg: oklch(0.99 0 0); --color-fg: oklch(0.2 0 0); }
[data-theme="dark"] { --color-bg: oklch(0.18 0 0); --color-fg: oklch(0.96 0 0); }
@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
```

- Components read semantic variables only. Nest `[data-theme]` on any element for scoped sub-themes.
- Prevent the dark-mode flash: set `data-theme` before paint with an inline head script (localStorage, then `prefers-color-scheme`) or from a cookie on the server. Set `color-scheme` too.

### Testing and docs

- **Storybook:** CSF stories, `play` functions for interaction tests via Vitest, the a11y addon set to fail CI (`parameters.a11y.test = 'error'`).
- **Visual regression:** Chromatic (cloud, TurboSnap tests only changed stories) or Playwright `toHaveScreenshot()` (self-hosted).
- **Unit tests:** Testing Library, querying `getByRole` first and `getByTestId` last; add `jest-axe` / `vitest-axe`.
- **Figma Code Connect:** maps Figma components and props to real code in Dev Mode and feeds Figma's MCP server for agents. ([docs](https://developers.figma.com/docs/code-connect/))

Component Testing covers what to test at each layer, who owns it, and how to write and test lint rules.

### Packaging and release

```json
{
  "type": "module",
  "sideEffects": ["**/*.css"],
  "exports": {
    ".": { "types": "./dist/index.d.ts", "import": "./dist/index.js" },
    "./button": { "types": "./dist/button.d.ts", "import": "./dist/button.js" },
    "./styles.css": "./dist/styles.css"
  },
  "peerDependencies": { "react": "^19", "react-dom": "^19" }
}
```

- ESM, one entry per component, React as a peer dependency. List CSS in `sideEffects` or it gets tree-shaken away.
- [Changesets](https://github.com/changesets/changesets) for versions and changelogs; every breaking change ships with a codemod (jscodeshift or ts-morph) and a migration guide.

|  | Copy-paste (shadcn registry) | npm package |
| --- | --- | --- |
| Ownership | Consumers own and edit the code | The system team owns it |
| Updates | Manual or diff-based; drift likely | `npm update` plus codemods |
| Consistency | Lower | Higher |
| Best for | Small teams, heavy customization, starter kits | Many product teams, compliance, a11y guarantees |

A common hybrid: tokens and primitives on npm, higher-level compositions through a private shadcn registry.

### Performance

- Split context by change frequency (state vs. actions); use selector stores (`useSyncExternalStore`) in large compound components.
- With React Compiler 1.0, stop adding `useMemo` / `useCallback` by hand in new code; pin the compiler version.
- Avoid barrel files that import everything; lazy-load heavy parts (date pickers, rich text); track bundle size per entry in CI.

---

# Component A–Z

A field guide to the components nearly every design system ships, meant to learn from rather than copy. Each entry covers what the component is for, when to reach for something else, its anatomy, the variants and states it needs, how it must behave for keyboard and screen reader users, and the mistakes teams make most often. Names vary between systems; aliases are listed after each name.

Accessibility links point to the [WAI-ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/patterns/), the reference most systems follow. To compare real implementations side by side, browse the [Component Gallery](https://component.gallery/).

Each entry ends with how the component is composed, a props table, and a short React example. Union values are written with commas (\`"sm", "md", "lg"\`), and — means no default. The APIs are illustrative, blending how Radix, Base UI, React Aria and the big public systems shape these components rather than copying any one library. They follow the conventions from the React section of the Components tab:

- Compound parts (`Dialog.Root`, `Dialog.Trigger`) for anything with more than one moving piece; a single component with props for simple ones.
- Controlled and uncontrolled pairs: `value` / `defaultValue` / `onValueChange`, `open` / `defaultOpen` / `onOpenChange`.
- Shared vocabulary: `size` (`sm | md | lg`), `variant` for emphasis, `tone` for meaning (`neutral | info | success | warning | danger`), `disabled`, `invalid`.
- Every component also accepts its native HTML attributes, `className` and `ref`, which aren't repeated in each entry.

## A

### Accordion

*Also: expander, collapsible section.* A vertical stack of headers that each show or hide a panel of content.

- **Use when:** content is long, divides into clear sections, and most people need only one or two of them (FAQs, settings groups, filters).
- **Avoid when:** people need to compare sections, or the content is short enough to just show. Essential info hidden behind clicks is harder to find.
- **Anatomy:** header (trigger button + title + chevron), panel, optional divider between items.
- **Variants and states:** single-open vs. multiple-open; bordered vs. flush; collapsed, expanded, hover, focus, disabled.
- **Accessibility:** each header is a `button` inside a heading element, with `aria-expanded` and `aria-controls`. Enter/Space toggles; Up/Down/Home/End between headers is optional. See [APG Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/).
- **Pitfalls:** making the whole panel area clickable; animating height so slowly it feels broken; nesting accordions inside accordions; collapsing everything by default when one section is what everyone needs.
- **Writing it:** headers that predict what's inside, with the keyword first ("Refunds and returns", not "What happens if I want to send something back?"). Sentence case, no "Click to expand".
- **Test it:** a title long enough to wrap two lines (the chevron stays top-aligned); a translated title 40% longer; a panel holding a table or form; ten items with three open; open and closed states side by side in dark mode, where a tint may vanish.
- **Related:** [Disclosure](#component-a-z.disclosure) for a single show/hide; [Tabs](#component-a-z.tabs) when sections are peers and only one is read at a time.

**Field notes**

- Chevron placement is a meaning choice. A trailing chevron reads as "more here"; a leading chevron that turns from right to down reads as an outline or tree and gives the titles one clean left edge. Pick one for the whole system.
- Rotate the same chevron rather than swapping icons. 180° (down to up) says open and closed; 90° (right to down) says parent and child, which suits nested content better.
- Inset the panel so its text lines up with the title text, not the chevron. Then title and content read as one column.
- The chevron is too small to scan in a long list, so change something else on open too: title weight, a background tint, or the divider.
- Flush accordions need a divider above the first item and below the last, or the stack looks unfinished where it meets the page.
- The hover tint and hit area span the full row, not just the words.
- In Figma, make the item one component with an `Expanded` boolean and the panel as a slot inside auto layout, so collapsing an item reflows the whole stack.
- **Across systems:** GOV.UK adds a "Show all sections" toggle and remembers open sections for the session. Carbon lets the chevron sit at the start or end. Polaris ships only a low-level Collapsible and leaves the stack to you.

* **Composition:** Root → Item → Header → Trigger, plus Content. The header is a real heading so its level can be set per page.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| Root `type` | `"single"`, `"multiple"` | `"single"` | Whether one or many items can be open |
| Root `value` | `string` or `string[]` | — | Open item(s), controlled |
| Root `defaultValue` | `string` or `string[]` | — | Open item(s) on first render |
| Root `onValueChange` | `(value) => void` | — | Called when items open or close |
| Root `collapsible` | `boolean` | `false` | Single mode: allow closing the open item |
| Root `disabled` | `boolean` | `false` | Disables every item |
| Item `value` | `string` | required | Unique id for the item |
| Item `disabled` | `boolean` | `false` | Disables this item |
| Header `level` | `1`–`6` | `3` | Heading level wrapping the trigger |
| Content `keepMounted` | `boolean` | `false` | Keep closed content in the DOM (find-in-page, SEO) |

```tsx
<Accordion.Root type="single" collapsible defaultValue="billing">
  <Accordion.Item value="billing">
    <Accordion.Header level={3}>
      <Accordion.Trigger>Billing</Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Content>Invoices are sent on the 1st.</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

### Alert

*Also: inline message, callout, notice.* A static message inside the page that tells people about something important in context.

- **Use when:** a status relates to a specific area: a form that failed to save, a feature in beta, a warning before an action.
- **Avoid when:** the message is system-wide (use a Banner) or temporary feedback on an action (use a Toast).
- **Anatomy:** container, status icon, title, body, optional actions, optional dismiss button.
- **Variants and states:** info, success, warning, danger (sometimes neutral); dismissible or not; with or without title.
- **Accessibility:** if it appears dynamically and is urgent, use `role="alert"` (assertive) or `role="status"` (polite). Static alerts present on load need no live role. Carry status in the icon and text, not color alone. See [APG Alert](https://www.w3.org/WAI/ARIA/apg/patterns/alert/).
- **Pitfalls:** stacking several alerts so none stand out; using `role="alert"` for everything so screen readers interrupt constantly; vague text ("Something went wrong") with no next step.
- **Writing it:** lead with the outcome in the title ("Payment failed", "Changes not saved") and put the cause and the fix in the body ("Your card was declined. Try another card or contact your bank."). Skip the title when the body is one short sentence, and name actions with a verb ("Update card"), never "Click here".
- **Test it:** a German title that wraps to two lines beside the icon and the dismiss button; every tone on a dark surface and inside a tinted card; two alerts stacked in the same form; the alert at 320px with an action button; a one-line alert and a title-plus-body alert side by side.
- **Related:** [Banner](#component-a-z.banner) for messages about the whole app; [Toast](#component-a-z.toast) for brief feedback after an action; [Empty state](#component-a-z.empty-state) when there's no content to show.

**Field notes**

- Align the icon to the first line of text, not the vertical center of the box. When the body wraps to three lines, a centered icon floats in the middle and reads as decoration.
- Subtle alerts are the default for a reason. A tinted background around 8 to 12% of the tone color, with a darker text and icon, stays readable; a solid red block competes with the page's primary button.
- Use a 1px border or a 3 to 4px left accent bar in the tone color so the alert still separates from the page in dark mode, where tinted backgrounds lose contrast against dark surfaces.
- Text inside a tinted alert should stay the regular foreground color; only the icon and border carry the tone. Colored body text at small sizes usually fails contrast, especially yellow and green.
- Warning yellow is the hardest tone. Use a dark amber for the icon and a pale cream background, never yellow text, and check it on both themes.
- Put inline actions as small secondary or text buttons below the body, left aligned with the text column, not the icon. One action is ideal, two is the limit.
- In Figma, tone and variant (subtle, solid, outline) are variants; title, actions and dismiss are booleans; title and body are text properties and the icon is an instance swap. Auto layout with fill width, so the alert stretches to its container.
- **Across systems:** systems split in-page messages from page-level ones under different names. Atlassian has Section message for inline and Banner for the top of the screen, GOV.UK has Notification banner plus a separate Warning text, and Polaris uses its Banner for both. When names collide across systems, define yours by placement, not by color.

* **Composition:** Root with Title, Description and Actions parts, so actions can be any buttons.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `"info"`, `"success"`, `"warning"`, `"danger"`, `"neutral"` | `"info"` | Sets color and default icon |
| `variant` | `"subtle"`, `"solid"`, `"outline"` | `"subtle"` | Visual weight |
| `icon` | `ReactNode` or `false` | tone icon | Override or hide the icon |
| `onDismiss` | `() => void` | — | Shows a close button when set |
| `dismissLabel` | `string` | `"Dismiss"` | Accessible name for the close button |
| `live` | `"off"`, `"polite"`, `"assertive"` | `"off"` | Announce when the alert appears after load |

```tsx
<Alert tone="warning" onDismiss={hide}>
  <Alert.Title>Payment method expiring</Alert.Title>
  <Alert.Description>Your card ends in 4242 and expires this month.</Alert.Description>
  <Alert.Actions><Button size="sm">Update card</Button></Alert.Actions>
</Alert>
```

### Avatar

*Also: user image, profile picture.* A small image, initials or icon that represents a person or entity.

- **Use when:** identifying who did something (comments, assignees, account menus).
- **Avoid when:** the person's name is already right there and the image adds nothing; decorative avatars that slow lists down.
- **Anatomy:** circular or rounded frame, image, fallback (initials, then a generic icon), optional status indicator.
- **Variants and states:** sizes (often 4–6), shape, with status dot (online, away), avatar group with an overflow "+3".
- **Accessibility:** give the image alt text with the name, or empty alt when the name is shown next to it. Status dots need a text equivalent.
- **Pitfalls:** initials colors that fail contrast; broken-image flashes before the fallback loads; avatar groups where the overflow count isn't reachable by keyboard.
- **Writing it:** initials come from the first and last name, two letters max ("AL" for Ada Lovelace), and one letter for single names or organizations. The overflow chip reads "+3", and its tooltip or popover lists the hidden names in full.
- **Test it:** every size with a photo, initials and the fallback icon side by side; a light photo and a dark photo on both a light and dark surface; a group of 2 and a group of 12 with overflow; a status dot on the smallest size; names with one character, emoji, or non-Latin scripts for the initials.
- **Related:** [Icon](#component-a-z.icon) for objects rather than people; [Badge](#component-a-z.badge) for the count or dot attached to the avatar; [Tag](#component-a-z.tag) when a person is a removable selection.

**Field notes**

- Use a common size scale like 16, 24, 32, 40, 48, 64. Below 24px initials stop being legible, so switch to one letter or the generic icon there.
- Add a 1px inner border at around 10% black (or 10% white in dark mode). A white photo on a white page otherwise has no edge.
- Pick initials backgrounds from a fixed set of 6 to 8 colors, hashed from the user id so a person keeps their color everywhere. Check each one passes contrast with its initials in both themes.
- Size the status dot to about 25 to 30% of the avatar's diameter and cut a 2px ring in the page background color around it, so it reads against any photo.
- In a group, overlap by about 25% of the diameter and give each avatar a 2px ring in the surface color. Stack the first item on top so the leftmost face is fully visible.
- Circles mean people, rounded squares mean things (teams, organizations, bots, projects). Holding that rule lets people tell a user from a workspace at a glance in mixed lists.
- In Figma, size and shape are variants; content type (image, initials, icon) is a variant or instance swap; status is a boolean with a nested dot instance. Use an image fill on the frame, and give the group component a slot so designers can add any number of avatars.
- **Across systems:** Atlassian gives Avatar a circle for people and a square for containers such as projects. Fluent treats presence as its own badge that sits on the avatar. The shared lesson is to keep identity and status as separate pieces you can combine.

* **Composition:** Root → Image + Fallback, so the fallback shows while loading or on error. AvatarGroup wraps any number of avatars.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | — | Image URL |
| `name` | `string` | — | Used for alt text and initials |
| `size` | `"xs"`, `"sm"`, `"md"`, `"lg"`, `"xl"` | `"md"` | Diameter |
| `shape` | `"circle"`, `"square"` | `"circle"` | Square for organizations and bots |
| `status` | `"online"`, `"away"`, `"busy"`, `"offline"` | — | Adds a status dot with text equivalent |
| `decorative` | `boolean` | `false` | Empty alt when the name is shown beside it |
| Group `max` | `number` | — | Avatars shown before "+N" |
| Group `size` | same as `size` | `"md"` | Applied to every child |

```tsx
<AvatarGroup max={3}>
  <Avatar name="Ada Lovelace" src="/ada.jpg" />
  <Avatar name="Grace Hopper" />
  <Avatar name="Alan Turing" status="online" />
</AvatarGroup>
```

## B

### Badge

*Also: counter, indicator, dot.* A small label or number attached to another element to show status or a count.

- **Use when:** showing unread counts, a "New" marker, or a compact status on an item.
- **Avoid when:** the label needs interaction (use a Tag or Chip) or is long.
- **Anatomy:** container, label or number, or a dot only.
- **Variants and states:** tones (neutral, info, success, warning, danger), solid vs. subtle, dot vs. count, max count ("99+").
- **Accessibility:** a count on an icon needs the meaning in the accessible name ("Notifications, 3 unread"), not just "3". Dots need visually hidden text.
- **Pitfalls:** badges everywhere so nothing stands out; confusing Badge with Tag; color-only meaning.
- **Writing it:** counts cap at the system's max ("99+") and status labels stay one or two words in sentence case ("New", "Beta", "Past due"). Don't add units inside the badge; the context already says what's being counted.
- **Test it:** counts of 1, 9, 10, 99 and 999 on the same icon; the badge on the smallest icon button and on an avatar; every tone on dark mode and on a brand-colored header; a nav list where every item has a badge; a German status label like "Überfällig" in a narrow table cell.
- **Related:** [Tag](#component-a-z.tag) for removable or interactive labels; [Chip](#component-a-z.chip) for filters and selections; [Avatar](#component-a-z.avatar) when the badge marks a person's status.

**Field notes**

- A count badge should be a pill with a minimum width equal to its height, so "1" is a circle and "12" stretches. A 16px height with 4px horizontal padding fits two digits at 11 or 12px type.
- Use tabular figures in counts so the badge doesn't jitter in width as the number ticks from 11 to 10.
- Anchor the badge so its center sits on the corner of the icon's bounding box, not the button's. On a 40px button with a 20px icon, pinning to the button corner leaves it floating in space.
- A dot is 6 to 8px. Cut a 2px ring in the surface color around dots and counts so they separate from the icon underneath.
- Reserve solid red for counts that need attention (unread, errors). Neutral counts, like items in a folder, should be subtle gray so the red ones still mean something.
- Status badges in tables read better as subtle (tinted background, dark text) than solid. A column of solid green and red pills is louder than the data.
- In Figma, tone, variant (solid, subtle) and type (dot, count, label) are variants; the number or label is a text property. Use auto layout with hug width and a min width so counts grow without breaking the shape.
- **Across systems:** the name means different things. Material 3's badge is a small dot or count on an icon, Polaris's Badge is a status label like "Fulfilled", and Atlassian splits the two into Badge for counts and Lozenge for status. Decide which one your Badge is and name the other something else.

* **Composition:** usually anchored to another element; Badge.Anchor positions it at the corner.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `"neutral"`, `"info"`, `"success"`, `"warning"`, `"danger"` | `"neutral"` | Meaning and color |
| `variant` | `"solid"`, `"subtle"` | `"solid"` | Visual weight |
| `count` | `number` | — | Number to show |
| `max` | `number` | `99` | Shows "99+" above this |
| `showZero` | `boolean` | `false` | Render when count is 0 |
| `dot` | `boolean` | `false` | Dot only, no number |
| `label` | `string` | — | Accessible text, required for dots and bare numbers |

```tsx
<Badge.Anchor>
  <IconButton icon={<BellIcon />} label="Notifications" />
  <Badge count={3} max={99} label="3 unread notifications" />
</Badge.Anchor>
```

### Banner

*Also: global alert, announcement bar, system message.* A full-width message at the top of the page or app about something that affects the whole experience.

- **Use when:** system-wide states: outage, trial ending, unverified email, maintenance window.
- **Avoid when:** the message is about one part of the page (Alert) or one action (Toast).
- **Anatomy:** full-width container, icon, message, optional action link, optional dismiss.
- **Variants and states:** info, warning, danger, promotional; persistent vs. dismissible (and whether dismissal is remembered).
- **Accessibility:** place it early in the DOM so it's read first; use `role="status"` or `role="alert"` only if it appears after load. The dismiss button needs a label.
- **Pitfalls:** banner stacks that push content down; dismissals that reappear on every page; marketing banners styled like warnings.
- **Writing it:** one sentence that says what's happening and when ("Scheduled maintenance Sunday 02:00 to 04:00 UTC."), with a time zone on any time. The action is a short link to the fix or the details ("Verify email", "See status"), never a second sentence of explanation.
- **Test it:** the longest message translated into German at 320px with the action and dismiss; two banners stacked above the header; every tone in dark mode next to the header color; a banner on a page with a sticky header while scrolling; a promo banner beside a warning to check they look different.
- **Related:** [Alert](#component-a-z.alert) for messages about one part of the page; [Toast](#component-a-z.toast) for temporary feedback; [Header](#component-a-z.header) for the persistent bar it sits above.

**Field notes**

- Keep it to a single line on desktop, around 40 to 48px tall. A banner that grows to three lines is pushing a paragraph that belongs on a page it links to.
- Center the content on wide marketing pages, but left align it with the app's content column in a product. Centered text in an app looks like an ad.
- Pick whether the banner scrolls away or sticks with the header, and keep that consistent. Sticky banners plus a sticky header can eat 120px of a laptop screen.
- Show one banner at a time and queue the rest by priority. If two must show, collapse them into "2 notices" with a way to expand.
- Promotional banners should use a brand or neutral color, never a warning tone. Once people learn yellow means "sales pitch", they skip the real warnings.
- On mobile, let the message wrap to two lines and move the action below it, or drop the icon. The dismiss button stays at least 44px wide even when the bar is short.
- In Figma, tone is a variant; icon, action and dismiss are booleans; message and action label are text properties. Set the frame to fill width so it stretches across any page frame.
- **Across systems:** Atlassian keeps Banner for the top of the screen and uses Section message for inline. GOV.UK's Notification banner sits at the top of the main content, and Polaris uses one Banner for both page-level and in-card messages. Systems that separate placements by name get fewer banners used for local errors.

* **Composition:** a single component whose children are the message, with an Action part; the app shell places it above the header.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `"info"`, `"warning"`, `"danger"`, `"promo"` | `"info"` | Meaning and color |
| `onDismiss` | `() => void` | — | Shows a close button when set |
| `dismissKey` | `string` | — | Remembers dismissal under this key |
| `icon` | `ReactNode` or `false` | tone icon | Override or hide the icon |
| Action `href` / `onClick` | `string` / `() => void` | — | One link or button per banner |

```tsx
<Banner tone="warning" dismissKey="maintenance-oct" onDismiss={track}>
  Scheduled maintenance Sunday 02:00–04:00 UTC.
  <Banner.Action href="/status">See status</Banner.Action>
</Banner>
```

### Breadcrumb

*Also: breadcrumbs, trail.* A row of links showing where the current page sits in the hierarchy.

- **Use when:** content is deeply nested and people jump in from search or links (docs, ecommerce categories, file systems).
- **Avoid when:** the hierarchy is flat or the product is task-based rather than location-based. It doesn't replace a back button.
- **Anatomy:** list of links, separators, current page (not a link).
- **Variants and states:** truncated middle (with an overflow menu) for deep trails; with or without the current page shown.
- **Accessibility:** a `nav` with `aria-label="Breadcrumb"` containing an ordered list; the current item has `aria-current="page"`. Separators are decorative (CSS or `aria-hidden`). See [APG Breadcrumb](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/).
- **Pitfalls:** showing history instead of hierarchy; tiny tap targets on mobile; separators read aloud as "slash slash".
- **Writing it:** each item uses the destination page's title, shortened only if it's a well-known short form ("Settings", not "Account settings and preferences"). The current page matches the H1 so people see where they've landed.
- **Test it:** a six-level trail at 320px; one very long product name in the middle that needs truncating; a German trail on a narrow sidebar layout; the breadcrumb in dark mode above a page title; a trail of two items to see if it's still worth showing.
- **Related:** [Navigation](#component-a-z.navigation) for moving between top-level sections; [Link](#component-a-z.link) for one-off links in text; [Tabs](#component-a-z.tabs) for switching views within the same page.

**Field notes**

- Use a quiet separator like a chevron or slash at the secondary text color, with 4 to 8px of space each side. A bold arrow makes the trail look like a process flow.
- Set the breadcrumb one step smaller than body text (often 13 or 14px) in a muted color, and the current page in the default text color. It's a wayfinding aid, so it shouldn't compete with the H1 below it.
- Place it directly above the page title, left aligned with it, with 8 to 12px between them. Floating it in the header separates it from the page it describes.
- Truncate long items with an ellipsis at around 160 to 200px and show the full title on hover. Never truncate the first item; it's the anchor people orient from.
- On mobile, many products collapse the trail to just the parent ("< Projects") as a back link. That's usually more useful than a squeezed trail.
- In Figma, build the item as one component with a state variant (link, current) and a text property, then compose the trail with auto layout and a slot. Avoid a variant per item count; you'll end up with 8 variants that still don't fit.
- **Across systems:** GOV.UK breadcrumbs have an option to collapse to the first and last items on mobile. Polaris dropped breadcrumbs from its page header in favor of a single back arrow, and Apple platforms mostly use back navigation, with the macOS path control as the closest match. Use breadcrumbs only when the hierarchy is deep and people arrive mid-tree.

* **Composition:** Root (nav + ol) → Item → Link, with `render`/`asChild` so the router's link can be used.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| Root `label` | `string` | `"Breadcrumb"` | Name of the nav landmark |
| Root `separator` | `ReactNode` | chevron | Decorative separator |
| Root `maxItems` | `number` | — | Collapses middle items into a menu |
| Item `current` | `boolean` | last item | Marks the current page (`aria-current`) |
| Link `href` | `string` | — | Destination |
| Link `render` | `ReactElement` | — | Render as the router's link component |

```tsx
<Breadcrumb maxItems={4}>
  <Breadcrumb.Item><Breadcrumb.Link render={<RouterLink to="/" />}>Home</Breadcrumb.Link></Breadcrumb.Item>
  <Breadcrumb.Item><Breadcrumb.Link href="/projects">Projects</Breadcrumb.Link></Breadcrumb.Item>
  <Breadcrumb.Item current>Q3 roadmap</Breadcrumb.Item>
</Breadcrumb>
```

### Button

*Also: CTA.* A control that performs an action when pressed.

- **Use when:** triggering an action: save, submit, open a dialog, delete.
- **Avoid when:** the result is navigation to another page (use a Link, even if styled like a button).
- **Anatomy:** container, label, optional leading or trailing icon, optional loading spinner.
- **Variants and states:** emphasis (primary, secondary, tertiary/ghost, link-style), tone (default, danger), sizes, icon positions, full-width. States: default, hover, focus-visible, active, disabled, loading, and toggled (see Toggle button).
- **Accessibility:** use a native `button` (`type="button"` unless it submits). Enter and Space activate. Loading should keep the button's width and announce progress; prefer `aria-disabled` with an explanation over a silent `disabled` when people need to learn why. See [APG Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/).
- **Pitfalls:** more than one primary per view; vague labels ("OK", "Submit"); `div` buttons; disabled buttons with no reason given; hit areas under 24px.
- **Writing it:** verb plus object ("Create project", "Send invite"), sentence case, two or three words. The confirm button repeats the verb in the dialog title, so "Delete file?" gets "Delete", never "Yes" or "OK".
- **Test it:** the longest label translated into German; the smallest size with an icon on each side; every variant on a dark and on a brand-colored surface; loading beside a normal button so the width holds; a row of three buttons to check one clear primary.
- **Related:** [Link](#component-a-z.link) for navigation; [Icon button](#component-a-z.icon-button) when there's no visible label; [Toggle button](#component-a-z.toggle-button) for on and off; [Button group](#component-a-z.button-group) for related actions.

**Field notes**

- Optical padding: a side with an icon looks heavier, so trim it by 2 to 4px (16px on the label side, 12px on the icon side). Equal padding looks lopsided.
- Size the icon to the text, not the box. A 16px icon beside 14px text, centered on the text's x-height, sits right; centering on the box often looks low.
- Match button heights to input heights at every size (32, 40, 48 is common) so a button and a field line up in a form row or toolbar without nudging.
- Give buttons a minimum width (around 64 to 80px). Without it "OK" shrinks into something that looks like a chip.
- Build hover and pressed as a state layer, a translucent overlay of the label color (Material uses 8% and 10%), instead of hand-picking colors for each variant. Every tone and theme gets consistent states for free.
- Save the red filled button for the final confirm. A red Delete on every row shouts; use a neutral button or red text in a menu until the moment of commitment.
- Button order is a platform convention. macOS, iOS and most web systems put the primary action on the right; Windows puts it on the left. On mobile, stacked buttons put the primary on top, or at the bottom within thumb reach on full-width sheets.
- In Figma, the label is a text property, icons are instance swaps behind booleans, and only variant, size and state are variants. Auto layout hugs the content with a minimum width set.
- **Across systems:** most mature systems keep emphasis and meaning on separate axes. Carbon has primary, secondary, tertiary, ghost and danger; Polaris uses `variant` plus `tone="critical"`; Material 3 has five emphasis levels (filled, tonal, elevated, outlined, text). Fewer levels is easier to govern.

* **Composition:** a single element; icons go in props, not free-form children, so spacing stays consistent.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"primary"`, `"secondary"`, `"tertiary"` | `"secondary"` | Emphasis |
| `tone` | `"default"`, `"danger"` | `"default"` | Meaning |
| `size` | `"sm"`, `"md"`, `"lg"` | `"md"` | Height and padding |
| `iconStart` / `iconEnd` | `ReactNode` | — | Icons before or after the label |
| `loading` | `boolean` | `false` | Shows a spinner, keeps width, blocks clicks |
| `disabled` | `boolean` | `false` | Not interactive |
| `focusableWhenDisabled` | `boolean` | `false` | Keeps it reachable so a tooltip can explain why |
| `fullWidth` | `boolean` | `false` | Fills its container |
| `type` | `"button"`, `"submit"`, `"reset"` | `"button"` | Native button type |
| `render` | `ReactElement` | — | Render as another element, e.g. a link |

```tsx
<Button variant="primary" iconStart={<PlusIcon />} loading={saving}>
  Create project
</Button>
<Button variant="secondary" render={<a href="/docs" />}>Read the docs</Button>
```

### Button group

*Also: action group, split button (a related variant).* A set of related buttons laid out together.

- **Use when:** a few related actions belong together (Save / Cancel, a split button with a main action plus a menu of alternatives).
- **Avoid when:** only one option can be selected at a time (use a Segmented control or Radio group).
- **Anatomy:** container, buttons, optional attached styling (shared borders), optional overflow menu.
- **Variants and states:** attached vs. spaced, horizontal vs. vertical, split button.
- **Accessibility:** a plain group can use `role="group"` with a label. If it behaves like a toolbar (arrow keys move between buttons), use the Toolbar pattern instead.
- **Pitfalls:** button order that changes between dialogs (pick one convention for primary placement and keep it); too many buttons instead of an overflow menu.
- **Writing it:** labels in a group share a grammar, all verbs or all nouns ("Save", "Save as draft"), and the menu items of a split button are variations of the main action's verb. Avoid "More" as a split trigger label; use the chevron with an accessible name.
- **Test it:** three buttons translated into German at 320px to see where it wraps or stacks; the attached style in dark mode and on a colored toolbar; a split button with a ten-item menu; one disabled button in the middle of an attached group; the smallest size next to an input of the same size.
- **Related:** [Segmented control](#component-a-z.segmented-control) when one option is selected; [Toolbar](#component-a-z.toolbar) for a larger set of tools; [Toggle button](#component-a-z.toggle-button) for on and off states.

**Field notes**

- Spaced groups use 8px between buttons at medium size and 12px at large. Less than 8px and the buttons start to read as one control; more than 16px and they stop reading as a group.
- In an attached group, the outer corners keep the radius and the inner ones go to zero. Overlap borders by 1px so seams don't double up into 2px lines.
- On hover or focus in an attached group, raise that button above its neighbors so its border and focus ring draw fully on all four sides.
- The split button's chevron segment is square (width equals height) with a 1px divider. Don't add the divider in a solid button using the page background; use a slightly darker shade of the fill so it holds in dark mode.
- Give a group one primary at most. Save plus Cancel is primary plus secondary, never two primaries.
- At narrow widths, stack the group vertically at full width, with the primary on top (or at the bottom in sheets where thumbs reach). Don't let buttons wrap to a second line of uneven widths.
- In Figma, use auto layout with spacing as the attached/spaced switch, and a slot for the buttons so designers drop in any Button instance. Make attached position (first, middle, last, only) a variant on the Button itself so corners stay correct.
- **Across systems:** Carbon's button set puts paired buttons edge to edge, and in modals they span the full footer. Spectrum's ButtonGroup switches to vertical when buttons don't fit, and Material 3's newer button groups include a connected style. All three agree the group should decide layout and spacing, not each button.

* **Composition:** wraps Buttons; a split button is a Button plus a Dropdown menu trigger inside an attached group.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Accessible name for the group |
| `attached` | `boolean` | `false` | Joins buttons with shared borders |
| `orientation` | `"horizontal"`, `"vertical"` | `"horizontal"` | Layout direction |
| `size` | `"sm"`, `"md"`, `"lg"` | — | Passed to every child button |
| `variant` | Button variants | — | Passed to every child button |
| `disabled` | `boolean` | `false` | Disables every child |

```tsx
<ButtonGroup attached variant="secondary" label="Save options">
  <Button onClick={save}>Save</Button>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger render={<IconButton icon={<ChevronDownIcon />} label="More save options" />} />
    <DropdownMenu.Content>
      <DropdownMenu.Item onSelect={saveAsDraft}>Save as draft</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</ButtonGroup>
```

## C

### Calendar

*Also: month view, date grid.* A grid of days for viewing or choosing dates. It is the core of a Date picker and also works on its own.

- **Use when:** the day of the week or nearby dates matter (booking, scheduling, seeing availability).
- **Avoid when:** people know the date already, like a birth date. A typed text field is faster.
- **Anatomy:** month/year header, previous/next controls, weekday labels, day cells, optional footer (Today, Clear).
- **Variants and states:** single date, range, multiple dates; one or two months; day states: today, selected, in range, range start/end, disabled, outside month, focused.
- **Accessibility:** a `grid` with arrow keys moving by day, Page Up/Down by month, Home/End to week start/end. Each day's accessible name is the full date. Announce month changes. See [APG Date picker dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/).
- **Pitfalls:** week start fixed to Sunday regardless of locale; disabled days with no explanation; tiny cells on mobile.
- **Writing it:** the heading shows the month and year in full ("March 2027"), weekday labels use the locale's short or single-letter forms ("Mo", "Tu" or "M", "T"), and unavailable days explain why in a tooltip or footer note ("Fully booked"). Footer buttons say "Today" and "Clear".
- **Test it:** a month that spans six weeks beside one that spans four, to check the height doesn't jump; range selection across two months; a German or Finnish month name in the header at the smallest size; dark mode with today, selected, in-range and disabled all visible at once; the calendar at 320px with 44px cells.
- **Related:** [Date picker](#component-a-z.date-picker) for a field that opens a calendar; [Input](#component-a-z.input) when typing the date is faster; [Table](#component-a-z.table) for schedules with real data in each cell.

**Field notes**

- Always render six rows. Months take four, five or six weeks, and a grid that changes height makes the footer jump as people page through months.
- Day cells at 36 to 40px on desktop and 44px or larger on touch. Keep the selected circle smaller than the cell so a range strip can run behind it.
- Today gets a ring or a dot under the number, never a fill. Fill is reserved for selection, and when today is selected the two treatments must still combine visibly.
- In a range, the start and end are filled circles and the days between sit on a tinted strip 20 to 30% of the accent. Square off the strip where it meets the start and end, and cap it at week edges so it doesn't wrap visually.
- Outside-month days in a muted color help with range selection across months. Hide them entirely in multi-month views, or they appear twice.
- Disabled days need more than lowered opacity on a light theme; strike through or remove the hover state too, or people think they're just faint.
- In Figma, build the day cell as a component with a state variant (default, today, selected, range start, middle, end, disabled, outside), then a grid of cells in auto layout. Build one month frame and duplicate it; don't make a variant per month.
- **Across systems:** Material 3 offers docked and modal date pickers with a text input mode, and Apple's date picker has compact, inline and wheels styles. Both treat the grid as one of several ways in, which is a reminder that a calendar alone is rarely the fastest entry method.

* **Composition:** Root → Header (Prev, Heading, Next) + Grid → Cell. Cells accept a render function so apps can add prices or dots.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `mode` | `"single"`, `"range"`, `"multiple"` | `"single"` | Selection behavior |
| `value` / `defaultValue` | `CalendarDate`, range, or array | — | Selected date(s); use a date-only type |
| `onValueChange` | `(value) => void` | — | Called on selection |
| `minValue` / `maxValue` | `CalendarDate` | — | Selectable bounds |
| `isDateUnavailable` | `(date) => boolean` | — | Marks specific days unavailable |
| `visibleMonths` | `number` | `1` | Months shown side by side |
| `focusedValue` / `onFocusChange` | `CalendarDate` | today | Which month and day has focus |
| `locale` | `string` | app locale | Month names and formats |
| `firstDayOfWeek` | `"sun"` … `"sat"` | from locale | Override the week start |

```tsx
<Calendar.Root mode="range" value={range} onValueChange={setRange} visibleMonths={2}>
  <Calendar.Header><Calendar.Prev /><Calendar.Heading /><Calendar.Next /></Calendar.Header>
  <Calendar.Grid>{(date) => <Calendar.Cell date={date} />}</Calendar.Grid>
</Calendar.Root>
```

### Card

*Also: tile, panel.* A container that groups content and actions about one subject.

- **Use when:** showing a collection of similar, self-contained items people browse or compare (products, projects, articles).
- **Avoid when:** content is a continuous flow or a dense list; cards waste space where a table or list scans faster. Don't wrap every section of a page in a card.
- **Anatomy:** container, optional media, header (title, meta), body, footer actions.
- **Variants and states:** elevated, outlined, filled; static vs. clickable (whole card is a link); horizontal vs. vertical; selected, hover, focus.
- **Accessibility:** for a clickable card, make the title the real link and stretch its hit area with CSS, so screen readers don't read the whole card as one link. Avoid nested interactive elements inside a fully clickable card.
- **Pitfalls:** cards inside cards; inconsistent heights in a grid; multiple competing click targets; heading levels that skip.
- **Writing it:** the card title is the item's name, not a description of it ("Checkout redesign", not "Project: Checkout redesign"), with metadata in a smaller line ("Updated 2 days ago"). Card actions name what they do to this item ("Open", "Duplicate"); don't repeat the title in every button.
- **Test it:** a grid with one title running three lines and one with no image; a card with every optional part filled beside one with only a title; elevated and outlined cards in dark mode; the grid at 320px dropping to one column; selected, hover and default cards side by side.
- **Related:** [List](#component-a-z.list) for dense items that scan in a column; [Table](#component-a-z.table) for comparing attributes; [Dialog](#component-a-z.dialog) when the card's details need focus.

**Field notes**

- Use either a border or a shadow, rarely both. In dark mode, shadows vanish, so elevated cards need a lighter surface color (one step up the neutral ramp) to stay separate.
- Inner radius rule: if the card has 12px radius and 4px padding around its media, the media gets 8px. When the image is edge to edge, it takes the card's radius on the top corners only.
- Padding of 16px on mobile and 20 to 24px on desktop is typical. Keep the gap between cards in a grid equal to or smaller than the card's padding, or the content looks loose inside the cards.
- In grids, clamp titles to two lines and descriptions to two or three, then pin the footer to the bottom. That keeps every card the same height without fixed heights.
- Hover on a clickable card should be subtle: the border darkens or the shadow lifts slightly, with 150 to 200ms easing. Scaling the card up looks dated and causes neighbors to overlap.
- A selected card needs a 2px accent border plus a check or similar marker, not just a color change, since border colors are hard to see across a busy grid.
- In Figma, build Card as a frame with slots for header, body and media, plus a variant for style and orientation. Avoid a variant per content layout; slots let product teams fill in content without detaching.
- **Across systems:** Material 3 has elevated, filled and outlined cards. Carbon uses Tiles instead, with clickable, selectable and expandable types, and Apple's guidelines don't define a card component at all. Treat card as a surface style and let the content decide the layout.

* **Composition:** Root → Media, Header (Title, Description), Body, Footer. A clickable card uses a stretched link on the title.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"elevated"`, `"outlined"`, `"filled"` | `"outlined"` | Surface style |
| `padding` | `"none"`, `"sm"`, `"md"`, `"lg"` | `"md"` | Inner spacing |
| `orientation` | `"vertical"`, `"horizontal"` | `"vertical"` | Media above or beside content |
| `selected` | `boolean` | `false` | Selected styling in selectable grids |
| `as` | `"article"`, `"section"`, `"div"`, `"li"` | `"div"` | Semantic element |
| Link `href` | `string` | — | Makes the whole card clickable via the title |
| Media `src` / `alt` | `string` | — | Image; empty alt if decorative |

```tsx
<Card variant="outlined">
  <Card.Media src="/cover.jpg" alt="" />
  <Card.Header>
    <Card.Title><Card.Link href="/projects/42">Checkout redesign</Card.Link></Card.Title>
    <Card.Description>Updated 2 days ago</Card.Description>
  </Card.Header>
  <Card.Footer><Tag tone="info">In review</Tag></Card.Footer>
</Card>
```

### Carousel

*Also: slider, slideshow.* A set of items shown one (or a few) at a time, with controls to move between them.

- **Use when:** browsing a set of visual items where seeing all at once isn't important (a product's photos).
- **Avoid when:** the content matters. Most people don't advance past the first slide, so key messages in a hero carousel go unseen.
- **Anatomy:** viewport, slides, previous/next buttons, position indicators, optional play/pause.
- **Variants and states:** single vs. multi-item, looping or not, auto-rotating or manual.
- **Accessibility:** never auto-rotate without a pause control (and stop on hover and focus). Slides are labeled "3 of 8"; the viewport is a region with a label. See [APG Carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/).
- **Pitfalls:** auto-rotation; swipe-only navigation; indicator dots too small to tap.
- **Writing it:** the position reads "3 of 8", not "Slide 3", and each image gets real alt text instead of "Product image 1". Captions are a short phrase under the slide, never text burned into the image, since it can't be translated or resized.
- **Test it:** a carousel with 2 items and one with 30, to see if the dots still work; portrait and landscape images mixed in one set; the controls on a very light and a very dark image; the layout at 320px with a peek of the next slide; captions in German that wrap to two lines.
- **Related:** [Card](#component-a-z.card) for the items inside a multi-item carousel; [Tabs](#component-a-z.tabs) when the panels have names; [Pagination](#component-a-z.pagination) for paging through long sets.

**Field notes**

- Show a peek of the next slide (around 10 to 20% of its width) on mobile. It tells people the row scrolls without any arrows.
- Indicator dots stop working past about 7 to 8 items. Switch to a "3 / 12" counter or a thumbnail strip there.
- Make dots visually 6 to 8px but give each a 24px or larger hit area. Show the active dot by width (a 16 to 24px pill) as well as color.
- Put previous and next buttons on a solid or translucent circle with a shadow, so they read on any image. Bare chevrons disappear on busy photos.
- Slide transitions of 300 to 400ms with an ease-out feel right. Faster feels like a jump cut, slower makes people wait between swipes.
- Lock the slide aspect ratio (1:1, 4:3, 16:9) for the whole set. Mixed heights make the controls and everything below jump on each slide.
- In Figma, build Slide as a slot, the viewport as a horizontal auto layout with clip content, and Indicators as a component with a count variant and an active-position property. Prototype with scroll overflow instead of a variant per slide.
- **Across systems:** Material 3 defines several carousel layouts, such as multi-browse, hero and full-screen, with items that resize as they scroll. Many government and enterprise systems, GOV.UK included, ship no carousel at all. That gap is itself guidance: if the content matters, lay it out.

* **Composition:** Root → Viewport → Slide; Prev, Next, Indicators and PlayPause are separate parts you place where you want.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Name of the carousel region |
| `index` / `defaultIndex` | `number` | `0` | Current slide |
| `onIndexChange` | `(index) => void` | — | Called when the slide changes |
| `slidesPerView` | `number` | `1` | Slides visible at once |
| `loop` | `boolean` | `false` | Wrap from last to first |
| `autoplay` | `false` or `{ intervalMs }` | `false` | Auto-advance; requires PlayPause |
| `orientation` | `"horizontal"`, `"vertical"` | `"horizontal"` | Scroll direction |
| Slide `label` | `string` | "n of N" | Accessible slide name |

```tsx
<Carousel.Root label="Product photos" loop>
  <Carousel.Viewport>
    {photos.map((p) => <Carousel.Slide key={p.id}><img src={p.src} alt={p.alt} /></Carousel.Slide>)}
  </Carousel.Viewport>
  <Carousel.Prev /><Carousel.Indicators /><Carousel.Next />
</Carousel.Root>
```

### Checkbox

*Also: tick box.* A control for turning an independent option on or off, or selecting several items from a set.

- **Use when:** each option is independent, including a single opt-in ("I agree to the terms"), or multiple items can be chosen.
- **Avoid when:** only one option can be chosen (Radio group), or the change takes effect immediately like a setting (Switch).
- **Anatomy:** box, check or dash mark, label, optional description, group legend.
- **Variants and states:** unchecked, checked, indeterminate (for "select all" with partial selection), disabled, invalid, focus.
- **Accessibility:** native `input type="checkbox"` with a `label`. Groups use `fieldset` and `legend`. Space toggles. The label is part of the hit area. See [APG Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/).
- **Pitfalls:** labels that aren't clickable; negative wording ("Don't send me emails"); indeterminate used as a third user-selectable state.
- **Writing it:** labels state the positive choice ("Send me product updates"), never the negative ("Don't send me emails"), and the legend asks the question for the group ("Notify me about"). For legal opt-ins, link the terms inside the label ("I agree to the Terms of service") rather than in a separate line.
- **Test it:** a label in German that wraps to three lines next to the box; checked, unchecked, indeterminate, disabled and invalid in one column in both themes; a list of 30 options vs. 2; a checkbox inside a selected table row with a tinted background; the smallest size at 320px.
- **Related:** [Radio group](#component-a-z.radio-group) for picking one option; [Switch](#component-a-z.switch) for settings that apply at once; [Chip](#component-a-z.chip) for compact multi-select filters.

**Field notes**

- A 16 to 20px box with a 2 to 4px radius is the norm. Keep the radius small: past about 5px it starts reading as a radio button.
- Align the box to the first line of the label, centered on the cap height or x-height, so a label that wraps keeps the box at the top.
- Use 8px between the box and label, and 8 to 12px between options in a vertical group. Tighter than 8px and multi-line labels blend together.
- The unchecked border needs 3:1 contrast with the background. The common light gray border fails, which makes empty boxes invisible on tinted surfaces.
- The check mark should be a stroked path of about 1.5 to 2px at 16px, not an icon font glyph. Draw it on with a short 100 to 150ms stroke animation, and skip the bounce.
- Lay out options vertically, one per line. Horizontal rows of checkboxes make it hard to tell which box belongs to which label.
- In Figma, build the box as one component with variants for state (unchecked, checked, indeterminate) and interaction (default, hover, focus, disabled, invalid), and the labeled checkbox as a wrapper with label text and a description boolean. Use a slot in the group for the options.
- **Across systems:** GOV.UK uses large 40px boxes for easy targeting, and Apple's iOS has no checkbox at all, using switches and list checkmarks instead, while macOS keeps them. Size and even existence depend on the platform, so design checkboxes for the context people use them in.

* **Composition:** single checkboxes take `label` as a prop; CheckboxGroup wraps checkboxes and owns the value array.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean`, `"indeterminate"` | `false` | State |
| `onCheckedChange` | `(checked) => void` | — | Called on toggle |
| `label` | `ReactNode` | — | Visible label (part of the hit area) |
| `description` | `ReactNode` | — | Helper text below the label |
| `name` / `value` | `string` | — | Form submission |
| `required` / `disabled` / `invalid` | `boolean` | `false` | States |
| Group `legend` | `string` | required | Group label |
| Group `value` / `onValueChange` | `string[]` | `[]` | Checked values |

```tsx
<CheckboxGroup legend="Notify me about" value={topics} onValueChange={setTopics}>
  <Checkbox value="mentions" label="Mentions" />
  <Checkbox value="replies" label="Replies" description="Only on threads you started" />
</CheckboxGroup>
```

### Chip

*Also: filter chip, input chip, pill.* A compact element representing an input, filter or choice that people can select or remove.

- **Use when:** showing applied filters, entered values (email recipients), or quick choices.
- **Avoid when:** it's a read-only label (use Tag or Badge) or a primary action (use Button).
- **Anatomy:** container, label, optional leading icon or avatar, optional remove button.
- **Variants and states:** filter (toggle), input (removable), choice (single select), suggestion; selected, hover, focus, disabled.
- **Accessibility:** filter chips are toggle buttons (`aria-pressed`); removable chips need a remove button labeled "Remove \[value\]"; a set of chips that act as one control should support arrow keys. Backspace in a chip input removes the last chip.
- **Pitfalls:** Chip, Tag and Badge used interchangeably across one product; remove "x" too small; no way to clear all.
- **Writing it:** one or two words, sentence case, the value itself ("Open", "Under $50", "ada@example.com"), never a sentence. Filter chips name the filter and its value when the value alone is unclear ("Status: Open"), and a "Clear all" link sits after the last chip, not inside it.
- **Test it:** a long email address and a German filter label inside a narrow chip row; zero, one and twenty applied chips, including how they wrap or scroll; selected and unselected chips side by side on a dark surface; the small size with a leading avatar and a remove button together; a row of chips at 320px wide.
- **Related:** [Tag](#component-a-z.tag) for read-only labels; [Badge](#component-a-z.badge) for counts and status dots; [Segmented control](#component-a-z.segmented-control) when exactly one of a few views is always on.

**Field notes**

- Fully rounded corners read as removable or selectable; a 4 to 6px radius reads as a static label. Give Chip and Tag different shapes so people can tell them apart before they hover.
- Show selection with a leading checkmark plus a tinted fill, not color alone. Let the check push the label over by a fixed 18 to 20px so the chip grows predictably, and keep the row's other chips from reflowing.
- The remove "x" is drawn at 12 to 16px but needs a hit area of at least 24px. Let the hit area bleed into the chip's end padding, and trim that padding to 4 to 8px so the icon doesn't float.
- Keep chips 24 to 32px tall with 8px gaps. Taller than 32px and a row of filter chips starts to compete with the buttons beside it.
- Cap the label width (around 200px) and truncate with an ellipsis in the middle for emails and file names, where the end is the part people recognize.
- On mobile, a single scrolling row of filter chips beats wrapping onto three lines. Let the last chip clip at the edge so the row visibly continues.
- In Figma, the label is a text property, the leading icon or avatar is an instance swap behind a boolean, remove is a boolean, and only type, size and state are variants. Auto layout hugs with a max width so long labels truncate instead of stretching.
- **Across systems:** Material 3 has four chip types (assist, filter, input, suggestion), all 32dp tall. Carbon and Atlassian fold the removable case into Tag, and Atlassian keeps read-only status in a separate Lozenge. Whatever you call it, draw the line between "I can act on this" and "this only describes" and keep it consistent.

* **Composition:** ChipGroup → Chip, so the group owns selection and keyboard behavior.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Id inside a group |
| `selected` / `onSelectedChange` | `boolean` | `false` | Filter chips outside a group |
| `onRemove` | `() => void` | — | Makes it removable |
| `removeLabel` | `string` | `"Remove {label}"` | Accessible name of the remove button |
| `icon` / `avatar` | `ReactNode` | — | Leading visual |
| `size` | `"sm"`, `"md"` | `"md"` | Height |
| `disabled` | `boolean` | `false` | Not interactive |
| Group `selectionMode` | `"none"`, `"single"`, `"multiple"` | `"none"` | Group selection |
| Group `value` / `onValueChange` | `string` or `string[]` | — | Selected chips |
| Group `label` | `string` | required | Group name |

```tsx
<ChipGroup label="Filter by status" selectionMode="multiple" value={statuses} onValueChange={setStatuses}>
  <Chip value="open">Open</Chip>
  <Chip value="blocked">Blocked</Chip>
</ChipGroup>
<Chip onRemove={() => removeRecipient(id)} removeLabel="Remove ada@example.com">ada@example.com</Chip>
```

### Color picker

*Also: color input, swatch picker.* A control for choosing a color from swatches, a spectrum or a typed value.

- **Use when:** people customize colors (themes, labels, charts, design tools).
- **Avoid when:** a short list of named options would do (label colors); offer swatches only.
- **Anatomy:** trigger swatch, popover, saturation/brightness area, hue slider, optional alpha slider, value input (hex, RGB, HSL), preset swatches, optional eyedropper.
- **Variants and states:** swatches only, full picker, inline vs. popover.
- **Accessibility:** every 2D area and slider must have a keyboard path (arrow keys) and a text input fallback. Swatches need names, not just colors.
- **Pitfalls:** no typed input; no recent colors; letting users pick text colors with no contrast warning.
- **Writing it:** swatch names are plain color words people would say ("Sky", "Moss", "Brick red"), not token names like "blue-500". Label the trigger by what it colors ("Label color", "Chart series 2"), and write contrast warnings as a fact plus a fix: "Low contrast on white. Pick a darker shade."
- **Test it:** a pure white and a pure black swatch on both light and dark surfaces; a semi-transparent color over the checkerboard at 10% and 90% alpha; the popover at 320px wide and near the bottom edge of the screen; a long localized label beside the trigger swatch; a palette of 40 swatches next to one of 6.
- **Related:** [Popover](#component-a-z.popover) for the surface it opens in; [Slider](#component-a-z.slider) for the hue and alpha tracks; [Radio group](#component-a-z.radio-group) when a few named colors are really just options.

**Field notes**

- Give every swatch a 1px inside border at about 10 to 15% opacity of the text color. Without it, white disappears on a light surface and black on a dark one.
- Show the selected swatch with a 2px ring and a 2px gap in the surface color between ring and swatch. A ring touching the swatch blends into similar colors.
- Draw the area and slider thumbs as a white ring with a thin dark outer stroke or shadow. A single-color thumb vanishes somewhere on the spectrum, guaranteed.
- Put a checkerboard behind anything with alpha, including the trigger swatch, and split the trigger diagonally (opaque half, transparent half) so people can see both at once.
- Swatches of 24 to 32px in a grid of 8 to 10 per row keep a palette scannable; above about 20 presets, group them by hue in rows instead of one long strip.
- Match the trigger swatch to the input height and pair it with the typed value ("#3A6B35"). The swatch alone tells nobody the exact color.
- In Figma, color isn't a component property, so build the swatch with one named fill layer people override, plus a selected boolean and a size variant. Bind preset swatches to color variables so the picker updates when the palette does.
- **Across systems:** Spectrum splits the picker into separate parts (color area, wheel, slider, field, swatch picker) that teams compose. Polaris ships one ColorPicker built on hue, saturation and brightness. Material 3 has no picker at all. Most product UIs only need swatches plus a hex field, and the composable approach makes that easy to ship.

* **Composition:** Root → Trigger + Content containing Area, HueSlider, AlphaSlider, Input and Swatches; teams drop the parts they don't need.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `Color` or `string` | — | Current color |
| `onValueChange` | `(color) => void` | — | Called while dragging |
| `onValueCommit` | `(color) => void` | — | Called on release |
| `format` | `"hex"`, `"rgb"`, `"hsl"`, `"oklch"` | `"hex"` | Value format for Input |
| `alpha` | `boolean` | `false` | Show the alpha slider |
| Swatches `colors` | `{ name, value }[]` | — | Named presets |
| Trigger `label` | `string` | required | Accessible name |

```tsx
<ColorPicker.Root value={color} onValueChange={setColor} format="hex">
  <ColorPicker.Trigger label="Label color" />
  <ColorPicker.Content>
    <ColorPicker.Area /><ColorPicker.HueSlider />
    <ColorPicker.Input />
    <ColorPicker.Swatches colors={brandSwatches} />
  </ColorPicker.Content>
</ColorPicker.Root>
```

### Combobox

*Also: autocomplete, typeahead, searchable select.* A text input combined with a list of suggestions that filters as you type.

- **Use when:** choosing from a long list (countries, users, tags), or a select where typing is faster than scrolling. Can allow free text or restrict to options.
- **Avoid when:** there are fewer than about 10 options (Select or Radio group is simpler).
- **Anatomy:** label, input, optional toggle button, listbox popup, options, optional groups, empty state, loading state.
- **Variants and states:** single vs. multi-select (with chips), free text vs. restricted, async results; open, closed, loading, no results, invalid.
- **Accessibility:** input has `role="combobox"`, `aria-expanded`, `aria-controls`, and `aria-activedescendant` pointing to the highlighted option. Down arrow opens and moves; Enter selects; Escape closes then clears. Announce result counts. See [APG Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/).
- **Pitfalls:** one of the hardest widgets to get right, so build on a proven primitive. Common bugs: focus moving into the list, Enter submitting the form, no "no results" message.
- **Writing it:** the label names the thing being chosen ("Country", "Assignee"); the placeholder hints at the action ("Start typing a name"), never the only instruction. The empty result says what was searched and what to try: "No people match “jor”. Check the spelling or invite them."
- **Test it:** a long option name and its German translation in a popup no wider than the input; zero results, one result and 500 results; the multi-select version with ten chips at 320px wide; the popup opening near the bottom of the screen with the keyboard up on a phone; loading and invalid states side by side.
- **Related:** [Select](#component-a-z.select) for short lists without typing; [Search](#component-a-z.search) when the result is a page, not a value; [Command palette](#component-a-z.command-palette) for running actions.

**Field notes**

- The trailing icon sets expectations: a chevron says "pick from a list", a magnifier says "search anything". Use the chevron for restricted lists and drop it for free text.
- Bold the part of each option that matches the typed text. It shows why a result is there, and people read the match faster than the full row.
- Cap the popup at 6 to 8 rows and size it so the last visible row is cut in half. A clean cutoff hides the fact that the list scrolls.
- Make the popup at least as wide as the input, and let it grow for long options rather than wrapping them onto two lines.
- In multi-select, chips inside the input should wrap to two lines at most, then collapse to "+4". Beyond that the field keeps growing and pushes the form around.
- Show loading inside the popup, as a spinner row or skeleton rows, and keep the previous results visible until new ones arrive so the list doesn't flash empty.
- On phones, open the combobox as a full-screen sheet with the input pinned at the top. A popup under the field gets covered by the keyboard.
- In Figma, build the input and the popup as separate components, with the popup's options in a slot. An open variant that bakes in five fake options gets detached the first time someone needs eight.
- **Across systems:** Carbon separates ComboBox and FilterableMultiSelect; Polaris offers both a Combobox and an opinionated Autocomplete. GOV.UK Frontend ships no autocomplete component and leaves it to a separate library. The more cautious the system, the more it pushes teams toward a plain select or text field first.

* **Composition:** Root → Label + Input + Trigger + Popup → List → Group / Item, plus Empty and Loading. Items take a render function for rich rows.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` | — | Options (or compose Items) |
| `itemToString` | `(item) => string` | — | Text used for the input and filtering |
| `value` / `defaultValue` | `T`, `T[]`, or `null` | `null` | Selected item(s) |
| `onValueChange` | `(value) => void` | — | Called on selection |
| `inputValue` / `onInputChange` | `string` | `""` | Typed text; use for async search |
| `filter` | `(item, input) => boolean` or `null` | contains | `null` when the server filters |
| `multiple` | `boolean` | `false` | Multi-select with chips |
| `allowsCustomValue` | `boolean` | `false` | Accept text not in the list |
| `open` / `onOpenChange` | `boolean` | — | Popup state |
| `loading` | `boolean` | `false` | Shows the Loading part |
| `required` / `disabled` / `invalid` | `boolean` | `false` | States |

```tsx
<Combobox.Root items={countries} itemToString={(c) => c.name} value={country} onValueChange={setCountry}>
  <Combobox.Label>Country</Combobox.Label>
  <Combobox.Input placeholder="Start typing" />
  <Combobox.Popup>
    <Combobox.List>{(c) => <Combobox.Item key={c.code} value={c}>{c.name}</Combobox.Item>}</Combobox.List>
    <Combobox.Empty>No countries match.</Combobox.Empty>
  </Combobox.Popup>
</Combobox.Root>
```

### Command palette

*Also: command menu, quick switcher, ⌘K menu.* A searchable list of actions and destinations opened with a keyboard shortcut.

- **Use when:** a product has many actions and power users who prefer the keyboard (editors, dev tools, admin apps).
- **Avoid when:** it would be the only way to reach a feature. It should supplement visible navigation.
- **Anatomy:** modal dialog, search input, grouped results, shortcut hints, empty state, optional nested pages.
- **Variants and states:** global vs. contextual; nested commands; recent items.
- **Accessibility:** a dialog containing a combobox and listbox. Focus goes to the input; arrows move; Enter runs; Escape closes and returns focus. Show the shortcut in the UI.
- **Pitfalls:** shortcuts that clash with browser or screen reader keys; fuzzy search that hides exact matches; no discoverability.
- **Writing it:** commands are verb first in sentence case ("Create issue", "Go to settings", "Toggle dark mode"), so the list scans by action. The placeholder says what's searchable ("Search actions and pages"), and group headings are short nouns ("Navigation", "Projects").
- **Test it:** a long command name with a three-key shortcut beside it, then the German translation; the empty query showing recents, a query with no results, and one with 200; the palette at 320px wide on a phone; dark mode with the scrim over a busy page; nested pages three levels deep.
- **Related:** [Combobox](#component-a-z.combobox) when the result is a form value; [Dialog](#component-a-z.dialog) for the surface it lives in; [Kbd](#component-a-z.kbd) for the shortcut hints.

**Field notes**

- Anchor it near the top, about 15 to 20% down the viewport, not vertically centered. Results grow downward, and a centered palette makes the input jump as the list resizes.
- Width around 560 to 640px with 8 to 10 visible rows of 40 to 44px. Wider than that and the eye travels too far from the label to its shortcut.
- Before anything is typed, show recent and suggested items. An empty palette teaches nothing.
- Right-align shortcuts in muted Kbd style, and keep a 16px icon on every row or none. A few rows with icons make the rest look broken.
- Highlight the active row with a solid fill, not just a border. People keep their eyes on the input, so the active state has to register in peripheral vision.
- Open fast, around 100 to 150ms or with no animation. It's a tool for people in a hurry, and a slow entrance makes every use feel heavier.
- Show nested pages as a breadcrumb chip at the start of the input, so people see where they are and Backspace has an obvious target.
- In Figma, build the row as one component with icon (instance swap behind a boolean), label (text) and shortcut (boolean plus text), and give the palette shell a slot for groups. Prototype the empty, results and no-results states as three variants of the shell.
- **Across systems:** Material 3, Carbon and Polaris don't ship one. The pattern comes from products: macOS Spotlight, the VS Code command palette, Slack's quick switcher, Linear and Raycast. Copy their behavior more than any system's styling.

* **Composition:** Dialog wrapping Input → List → Group → Item, plus Empty. Pages for nested commands push onto a stack.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `open` / `onOpenChange` | `boolean` | `false` | Dialog state |
| `shortcut` | `string` | `"mod+k"` | Global key to open |
| `label` | `string` | required | Dialog name |
| `search` / `onSearchChange` | `string` | `""` | Query text |
| `filter` | `(value, search, keywords) => number` | fuzzy | Ranking function |
| `loop` | `boolean` | `true` | Arrow keys wrap |
| Item `onSelect` | `() => void` | — | Runs the command |
| Item `keywords` | `string[]` | — | Extra search terms |
| Item `shortcut` | `string` | — | Hint shown on the right |
| Group `heading` | `string` | — | Group label |

```tsx
<Command.Dialog open={open} onOpenChange={setOpen} shortcut="mod+k" label="Command menu">
  <Command.Input placeholder="Search actions" />
  <Command.List>
    <Command.Group heading="Projects">
      <Command.Item onSelect={newProject} shortcut="mod+n" keywords={["create"]}>New project</Command.Item>
    </Command.Group>
    <Command.Empty>No results.</Command.Empty>
  </Command.List>
</Command.Dialog>
```

### Context menu

*Also: right-click menu.* A menu of actions for an item, opened by right-click, long-press or a keyboard shortcut.

- **Use when:** offering shortcuts to actions for an item in dense interfaces (files, canvas objects, table rows).
- **Avoid when:** it's the only way to reach the actions. Always offer the same actions elsewhere, such as an overflow button.
- **Anatomy:** menu surface, items with icons and shortcut hints, separators, submenus, checkable items.
- **Variants and states:** same as Dropdown menu; disabled items.
- **Accessibility:** follows the menu pattern; open via Shift+F10 or the Menu key too. See [APG Menu](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/).
- **Pitfalls:** hijacking the browser's right-click where people expect copy/paste; no touch equivalent.
- **Writing it:** short verbs in sentence case ("Rename", "Duplicate", "Move to…"), with an ellipsis only when the item opens something that asks for more input. Destructive items say exactly what goes ("Delete file"), and the same action uses the same word here as in the overflow menu.
- **Test it:** the menu opened at each corner of the screen so it flips; German labels with shortcut hints at full width; 3 items next to 15 with a submenu; disabled and destructive items in one menu in dark mode; long-press on a phone at 320px wide.
- **Related:** [Dropdown menu](#component-a-z.dropdown-menu) for the visible-button version; [Menu bar](#component-a-z.menu-bar) for app-wide commands; [Toolbar](#component-a-z.toolbar) for actions people use all the time.

**Field notes**

- Open with the menu's top-left corner at the pointer, offset by 2 to 4px so the cursor doesn't sit on the first item. Flip left or up near edges instead of shifting the menu away from where people clicked.
- Context menus can be denser than dropdowns: 28 to 32px rows on desktop. Touch versions need 44 to 48px.
- Order by frequency, then group with separators: edit actions, organize actions, then destructive last in its own group. Aim for under 10 to 12 items; past that, move groups into one level of submenus.
- Show unavailable actions as disabled instead of hiding them. The menu keeps the same shape every time, and people learn positions as much as labels.
- Submenus need a short open delay (around 200 to 300ms) and a forgiving diagonal path so moving the pointer toward the submenu doesn't close it on the way.
- Shortcut hints are muted and right-aligned with platform symbols (⌘ on Apple, Ctrl elsewhere). A mismatched symbol set looks like a ported app.
- In Figma, the menu item has variants for state and tone, the icon is an instance swap behind a boolean, the shortcut is a text property behind a boolean, and a submenu chevron is its own boolean. The menu frame holds items in a slot so teams don't detach to add a row.
- **Across systems:** Apple pairs iOS long-press menus with a lifted preview of the item, while Android usually treats long-press as entering selection mode. Windows 11 puts a row of icon-only common commands (cut, copy, rename, share, delete) at the top of its context menu. Match the platform people are on, since this is muscle memory.

* **Composition:** Root → Trigger (wraps the target area) + Content → Item, Separator, Sub. Share the item list with the overflow menu so both stay in sync.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| Root `onOpenChange` | `(open) => void` | — | Called on open and close |
| Root `modal` | `boolean` | `true` | Blocks outside interaction while open |
| Trigger `disabled` | `boolean` | `false` | Turns off the menu for this area |
| Item `onSelect` | `() => void` | — | Action |
| Item `tone` | `"default"`, `"danger"` | `"default"` | Destructive styling |
| Item `shortcut` | `string` | — | Shortcut hint |
| Item `disabled` | `boolean` | `false` | Not selectable |

```tsx
<ContextMenu.Root>
  <ContextMenu.Trigger render={<FileRow file={file} />} />
  <ContextMenu.Content>
    <ContextMenu.Item shortcut="mod+d" onSelect={duplicate}>Duplicate</ContextMenu.Item>
    <ContextMenu.Separator />
    <ContextMenu.Item tone="danger" onSelect={remove}>Delete</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu.Root>
```

## D

### Data table

*Also: data grid.* A table with tools for working with data: sorting, filtering, selection, pagination, inline actions. (For plain tabular content, see Table.)

- **Use when:** people scan, compare and act on many records with several attributes each.
- **Avoid when:** there are only a few attributes (a List is easier), or on small screens without a plan for reflow.
- **Anatomy:** toolbar (search, filters, bulk actions), header row with sort controls, rows, cells, selection checkboxes, row actions, pagination or infinite scroll, empty and loading states.
- **Variants and states:** density (compact, default, comfortable), sticky header and first column, expandable rows, resizable and reorderable columns, inline editing; row hover, selected, focused.
- **Accessibility:** a native `table` with `th` and `scope` for read-only data. Use the `grid` pattern only if cells are interactive and you implement arrow-key navigation. Sortable headers are buttons with `aria-sort`. Announce bulk-selection counts. See [APG Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/).
- **Pitfalls:** horizontal scroll with no sticky identifiers; numbers left-aligned (right-align numbers, use tabular figures); row-click and checkbox-click doing different things with no cue; losing selection across pages.
- **Writing it:** column headers are short nouns in sentence case with units in the header, not every cell ("Amount (USD)", "Size (MB)"). Bulk actions name the count and the verb ("Archive 12 orders"), and empty cells show an en-width dash or "None", never a blank that looks like a loading error.
- **Test it:** the longest customer name and German headers in a 120px column; 0, 1 and 10,000 rows, plus a filter with no matches; compact and comfortable density side by side; the table at 320px wide with the first column pinned; selected, hovered and focused rows next to each other in dark mode.
- **Related:** [Table](#component-a-z.table) for read-only content; [List](#component-a-z.list) when rows have only a few attributes; [Pagination](#component-a-z.pagination) for paging the rows.

**Field notes**

- Align headers with their data: right-aligned number columns get right-aligned headers, and the sort arrow sits before the label there so the label's right edge stays on the column line.
- Use horizontal rules only. Vertical lines add noise; alignment already makes the columns. Zebra striping helps only on very wide tables where the eye loses its row.
- Row heights of 32, 40 and 48px for compact, default and comfortable cover most products. Keep cell padding at 12 to 16px horizontally even when compact, because density comes from height.
- Hover is a faint tint (around 4%), selected a stronger brand tint plus the checked box. If hover and selected look alike, people can't tell what they've picked.
- When rows are selected, replace the toolbar with a bulk action bar showing the count and the actions. Keeping both visible doubles the controls fighting for attention.
- Truncate cells with an ellipsis and set minimum column widths. Give the identifying column the most room and pin it, so horizontal scrolling never loses track of which row is which.
- In Figma, build tables column first: each column is a vertical auto layout of cells, so resizing a column is one frame. Make the cell one component with type variants (text, number, status, actions) and the header cell a separate component with sort as a variant.
- **Across systems:** Carbon offers five row heights from 24 to 64px and swaps the toolbar for a batch action bar on selection. Polaris splits IndexTable (selectable lists of resources) from DataTable (read-only numbers). Material 3 dropped the data table spec that Material 2 had. The split in Polaris is the useful lesson: selecting records and reading numbers are different jobs.

* **Composition:** most systems pair a headless table engine (e.g. TanStack Table) with styled parts: Toolbar, Table, Header, Row, Cell, Pagination. Columns are defined as data, and the parts handle rendering.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `data` | `T[]` | required | Rows |
| `columns` | `ColumnDef<T>[]` | required | `id`, `header`, `cell`, `sortable`, `align`, `width`, `pin` |
| `getRowId` | `(row) => string` | index | Stable ids for selection |
| `sorting` / `onSortingChange` | `{ id, desc }[]` | `[]` | Sort state |
| `selection` / `onSelectionChange` | `Set<string>` | empty | Selected row ids |
| `pagination` / `onPaginationChange` | `{ page, pageSize }` | — | Page state; omit for infinite scroll |
| `rowCount` | `number` | `data.length` | Total for server-side paging |
| `density` | `"compact"`, `"default"`, `"comfortable"` | `"default"` | Row height |
| `stickyHeader` | `boolean` | `true` | Header stays visible on scroll |
| `loading` | `boolean` | `false` | Shows skeleton rows |
| `emptyState` | `ReactNode` | — | Shown when there are no rows |
| `toolbar` | `ReactNode` | — | Search, filters, bulk actions |
| `caption` | `string` | required | Accessible table name |

```tsx
<DataTable
  data={orders}
  getRowId={(o) => o.id}
  columns={[
    { id: "customer", header: "Customer", cell: (o) => o.customer.name, sortable: true },
    { id: "total", header: "Total", cell: (o) => formatMoney(o.total), align: "end" },
  ]}
  sorting={sorting} onSortingChange={setSorting}
  selection={selected} onSelectionChange={setSelected}
  toolbar={<DataTable.BulkActions><Button tone="danger">Cancel orders</Button></DataTable.BulkActions>}
  emptyState={<EmptyState title="No orders yet" />}
/>
```

### Date picker

*Also: date input, date field.* A field for entering a date by typing, choosing from a calendar, or both.

- **Use when:** collecting a date in a form.
- **Avoid when:** you only need month/year (use two selects) or a known date like a birthday (three text fields or one masked input is faster than a calendar).
- **Anatomy:** label, input (or segmented day/month/year fields), calendar button, Calendar popover, hint text showing the format, error message.
- **Variants and states:** single date, date range (often two inputs plus a two-month calendar), with time, presets ("Last 7 days").
- **Accessibility:** typing must always work; the calendar is an addition. Show the expected format in the hint. The popover is a dialog that returns focus to the button. See [APG Date picker dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/).
- **Pitfalls:** ambiguous formats (03/04 is March or April depending on locale); blocking typed input; time zones ignored.
- **Writing it:** the label says which date ("Start date", "Date of birth"), and the hint shows the format with an example ("For example, 27 3 2026" or "MM/DD/YYYY"). Errors say the rule, not "Invalid date": "End date must be after the start date."
- **Test it:** the format hint and month names in German and in a right-to-left language; a range spanning two months next to a single-day range; the calendar at 320px wide; today, selected, range and disabled days together in dark mode; a month that needs six rows next to one that needs four.
- **Related:** [Calendar](#component-a-z.calendar) for the grid on its own; [Input](#component-a-z.input) for known dates typed as text; [Popover](#component-a-z.popover) for the surface the calendar opens in.

**Field notes**

- Size the field to the format, about 10 to 12 characters wide, not the full form width. A full-width date field looks like it wants a sentence.
- Day cells need 40px at minimum on desktop and 44 to 48px on touch. Show today with a ring or dot and selected with a solid fill, so today and selected stay distinct when they're the same day.
- Draw ranges as a continuous tinted band with solid, rounded start and end caps. Separate circles for each day make a range look like a set of unrelated picks.
- Keep the grid at six rows every month so the popover doesn't change height as people page through months. Show days outside the month in a muted tone or leave them blank.
- The first day of the week is a locale setting (Monday in most of Europe, Sunday in the US). Don't design for one and hardcode it.
- For ranges, two months side by side on desktop, with presets in a column on the left; on phones, one vertically scrolling month list in a full-screen sheet.
- Disabled dates stay visible in a lower contrast or struck through, so people see why they can't pick them instead of thinking the calendar is broken.
- In Figma, the day cell is one component with a state variant (default, today, selected, range start, middle, end, disabled, outside month), and the month is a 7-column wrapping auto layout. Keep the field and the calendar as separate components, like the code.
- **Across systems:** GOV.UK uses three separate day, month and year fields with no calendar for dates people already know. Material 3 has docked and modal pickers plus a modal text-input mode. iOS offers compact, inline calendar and wheel styles. The common thread: the calendar helps with dates people need to look up, and typing wins for dates they know.

* **Composition:** a DateField (typed segments) + a Popover holding a Calendar. Because the parts are separate, a team can ship the field without the calendar.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Field label |
| `value` / `defaultValue` | `CalendarDate` or range | — | Selected date |
| `onValueChange` | `(value) => void` | — | Called on change |
| `minValue` / `maxValue` | `CalendarDate` | — | Bounds, enforced and announced |
| `isDateUnavailable` | `(date) => boolean` | — | Blocked days |
| `granularity` | `"day"`, `"hour"`, `"minute"` | `"day"` | Adds time segments |
| `presets` | `{ label, value }[]` | — | Quick picks like "Last 7 days" |
| `description` / `errorMessage` | `ReactNode` | — | Format hint and error |
| `open` / `onOpenChange` | `boolean` | — | Calendar popover state |
| `required` / `disabled` / `invalid` | `boolean` | `false` | States |

```tsx
<DatePicker label="Start date" value={start} onValueChange={setStart} minValue={today}>
  <DatePicker.Field />
  <DatePicker.Trigger />
  <DatePicker.Popover><Calendar.Root /></DatePicker.Popover>
</DatePicker>
```

### Dialog

*Also: modal, modal dialog, alert dialog.* A window over the page that people must deal with before they can return to it.

- **Use when:** a short task or a decision that should interrupt the flow, such as confirming a destructive action or filling in a small form.
- **Avoid when:** the content is long or complex (use a page), the information needs no response (use an inline message), or it only shows more detail (use a Drawer or Popover).
- **Anatomy:** scrim/overlay, container, title, body, footer actions, close button.
- **Variants and states:** sizes, alert dialog (requires a response, no dismiss by clicking outside), full-screen on mobile, scrolling body with sticky header and footer.
- **Accessibility:** `role="dialog"` (or `alertdialog`) with `aria-modal`, labeled by its title. Focus moves inside on open, is trapped while open, and returns to the trigger on close. Escape closes. The background is inert. See [APG Dialog (modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
- **Pitfalls:** dialogs on top of dialogs; confirm dialogs for reversible actions (use undo); buttons labeled Yes/No; losing the user's input when the scrim is clicked.
- **Writing it:** the title says what's being decided ("Delete “Q3 roadmap”?"), the body says what happens and whether it can be undone, and the buttons repeat the verb. Skip "Are you sure?"; it adds a word and no information.
- **Test it:** a two-line title beside the X; a body long enough to scroll, with sticky header and footer; the confirm at 320px wide with buttons stacked; translated button labels that no longer fit side by side; the scrim over both a busy light page and a dark one.
- **Related:** [Drawer](#component-a-z.drawer) for longer side tasks; [Popover](#component-a-z.popover) for non-modal detail; [Toast](#component-a-z.toast) with undo instead of a confirm.

**Field notes**

- Size to the content, not the screen. Three widths cover nearly everything: about 400px for confirms, 560px for short forms, 800px for anything bigger. A confirm in a wide dialog stretches its sentence across the page.
- Primary action on the right is the web and Apple convention; Windows puts it on the left. In a destructive confirm, the danger button is primary but keyboard focus starts on Cancel.
- The scrim separates, it doesn't hide. Around 40 to 60% black is typical. Dark mode needs a stronger scrim, and shadows barely show there, so lift the dialog with a lighter surface instead.
- Let header and footer stick while the body scrolls, and show their dividers only once content scrolls under them. Permanent dividers make a short dialog look boxed in.
- Decide close controls per type. Task dialogs get an X top right plus Cancel; alert dialogs get no X, because the person has to choose.
- Left-align titles and body in task dialogs. Centered layouts with an icon suit only short alerts, iOS style. Mixing both in one product looks accidental.
- On phones, short choices become a bottom sheet and forms become full screen, so the keyboard has room.
- Enter with a short fade and scale from about 96%, 150 to 200ms; exit faster than it entered.
- In Figma, build the dialog frame with header, body and footer slots and keep the scrim as its own component. The dialog then drops over any screen in a prototype, and teams fill the body slot instead of detaching.
- **Across systems:** Apple separates alerts (short, two or three buttons, system styled) from sheets (a task tied to the current window). Material 3 uses basic dialogs and full-screen dialogs for complex tasks on mobile. Splitting by purpose like this is clearer than one Modal with a size prop.

* **Composition:** Root → Trigger + Portal → Overlay + Content → Title, Description, Body, Footer, Close. Title is required because it labels the dialog.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| Root `open` / `defaultOpen` | `boolean` | `false` | State |
| Root `onOpenChange` | `(open) => void` | — | Called on open and close |
| Root `role` | `"dialog"`, `"alertdialog"` | `"dialog"` | Alert dialogs require a response |
| Root `modal` | `boolean` | `true` | Traps focus and makes the page inert |
| Content `size` | `"sm"`, `"md"`, `"lg"`, `"fullscreen"` | `"md"` | Width |
| Content `initialFocus` | `RefObject` | first focusable | Where focus lands on open |
| Content `finalFocus` | `RefObject` | trigger | Where focus returns on close |
| Content `dismissOnOutsideClick` | `boolean` | `true` | Set false for forms and alert dialogs |
| Content `dismissOnEscape` | `boolean` | `true` | Escape closes |

```tsx
<Dialog.Root role="alertdialog" open={open} onOpenChange={setOpen}>
  <Dialog.Trigger render={<Button tone="danger">Delete project</Button>} />
  <Dialog.Content size="sm">
    <Dialog.Title>Delete “Q3 roadmap”?</Dialog.Title>
    <Dialog.Description>This removes 14 files. You can't undo this.</Dialog.Description>
    <Dialog.Footer>
      <Dialog.Close render={<Button variant="secondary">Cancel</Button>} />
      <Button tone="danger" onClick={remove}>Delete</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

### Disclosure

*Also: show/hide, details, expandable section.* A single button that shows or hides one piece of content. An Accordion is a group of these.

- **Use when:** hiding secondary details ("Show more", advanced options, a long description).
- **Avoid when:** the hidden content is something most people need.
- **Anatomy:** trigger button with chevron, content region.
- **Variants and states:** expanded, collapsed; inline text link style vs. button style.
- **Accessibility:** a `button` with `aria-expanded` and `aria-controls`, or the native `details`/`summary` element. See [APG Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/).
- **Pitfalls:** "Show more" that doesn't change to "Show less"; collapsing content that makes the page jump.
- **Writing it:** the trigger names what's hidden ("Advanced options", "Show 12 more replies"), and "Show more" becomes "Show less" when open. Avoid "Click here" and "More"; a count tells people whether it's worth opening.
- **Test it:** a German trigger label that wraps to two lines beside the chevron; a panel with one line of content next to one with a full page; the collapsed truncated text on a dark surface with its fade mask; several disclosures stacked at 320px wide; the open and closed states side by side.
- **Related:** [Accordion](#component-a-z.accordion) for a group of sections; [Tabs](#component-a-z.tabs) when the sections are peers people switch between; [Tree view](#component-a-z.tree-view) for nested hierarchies.

**Field notes**

- Pick one chevron convention and keep it: right-pointing rotates to down for tree-like and inline disclosures, down rotates to up for section headers. Mixing both in one product makes state hard to read.
- Leading chevrons suit disclosures that sit inline with content; trailing chevrons suit full-width section headers. Leading chevrons should hang in the margin so the label aligns with the text below.
- Animate height in 150 to 250ms with an ease-out, and fade the content in slightly after the height starts. Long panels can skip the height animation; a 2,000px slide feels slow at any duration.
- For truncated text, show 3 to 4 lines with a fade mask over the last line, then the "Show more" link. A hard cut mid-sentence looks like a bug.
- Make the whole trigger row clickable, not just the chevron, with a hover state that covers the row.
- When collapsing from a "Show less" at the bottom, keep the trigger in view. Otherwise the page jumps and people lose their place.
- In Figma, open and closed are a variant, the label is a text property and the panel content is a slot. Don't nest an accordion's worth of disclosures inside one component; teams stack instances instead.
- **Across systems:** GOV.UK separates Details (one small link-style disclosure for help text) from Accordion (a stack of full-width sections), with different weight for each. Apple uses disclosure triangles on macOS and a chevron button style on iOS. The lesson is that the light inline version and the heavy section version deserve different visual weight.

* **Composition:** Root → Trigger + Panel. Accordion is built from the same primitive.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | `boolean` | `false` | State |
| `onOpenChange` | `(open) => void` | — | Called on toggle |
| `disabled` | `boolean` | `false` | Trigger not interactive |
| Panel `keepMounted` | `boolean` | `false` | Keep hidden content in the DOM |

```tsx
<Collapsible.Root>
  <Collapsible.Trigger>Advanced options</Collapsible.Trigger>
  <Collapsible.Panel keepMounted>…</Collapsible.Panel>
</Collapsible.Root>
```

### Divider

*Also: separator, rule, hr.* A thin line that separates groups of content.

- **Use when:** separating groups that spacing alone can't distinguish, or items in menus and lists.
- **Avoid when:** whitespace does the job. Too many dividers make a page feel like a spreadsheet.
- **Anatomy:** line, optional label ("or").
- **Variants and states:** horizontal, vertical, inset, with label.
- **Accessibility:** decorative dividers are hidden from assistive tech; semantic ones use `hr` or `role="separator"`.
- **Pitfalls:** dividers used instead of a real heading structure; low-contrast lines that disappear in dark mode.
- **Writing it:** most dividers carry no text and need no accessible name. A labeled divider uses one short lowercase word ("or"), and it never stands in for a section heading; if the content needs a title, write a heading.
- **Test it:** the divider on a white, a gray, a dark and a brand-colored surface; a labeled "or" divider with its German translation at 320px wide; a vertical divider in a toolbar at the smallest and largest control size; a list with inset dividers next to one with full-width dividers; a long menu with dividers only between groups.
- **Related:** [List](#component-a-z.list) for item rows that bring their own separators; [Card](#component-a-z.card) when groups need a container; [Toolbar](#component-a-z.toolbar) for vertical dividers between control groups.

**Field notes**

- Build divider colors as alpha, not solid grays: black at 8 to 12% on light themes, white at 10 to 15% on dark. A solid gray that works on white turns into a bright stripe on a gray panel.
- 1px is the default. On high-density screens a 0.5px hairline looks crisper in lists (iOS uses it), but don't use hairlines for anything people must see to understand grouping.
- Space evenly above and below. 8px in menus, 16px in forms, 24 to 32px between page sections. A divider closer to one group reads as belonging to it.
- Inset list dividers to the start of the text, past icons and avatars (Material insets to the text column, often at 72px). Full-width dividers mark the end of a group.
- Vertical dividers in toolbars should be about 50 to 60% of the control height and centered. Full height looks like a wall between two separate tools.
- Before adding a divider, try 8px more space or a background change. If the groups still read as one, then add the line.
- In Figma, make the divider a fill-width auto layout child with orientation and inset as variants and the color bound to a border variable. Use a 1px rectangle or a stroke on one side, and pick one so instances behave the same.
- **Across systems:** Material 3 has full-width, inset and middle-inset dividers. In iOS lists, separators are inset to the text and drop away at group edges. The care both put into where a line starts and stops shows that alignment matters more than the line itself.

* **Composition:** a single element; the label variant renders text between two lines.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal"`, `"vertical"` | `"horizontal"` | Direction |
| `decorative` | `boolean` | `true` | Hidden from assistive tech |
| `inset` | `boolean` or `"start"` | `false` | Indents to align with content |
| `label` | `ReactNode` | — | Text in the middle, e.g. "or" |

```tsx
<Divider />
<Divider label="or" decorative={false} />
```

### Drawer

*Also: sheet, side panel, flyout, bottom sheet.* A panel that slides in from an edge of the screen.

- **Use when:** showing detail or a secondary task while keeping the main page's context (record details, filters, settings, mobile navigation).
- **Avoid when:** the task needs full attention (Dialog) or full space (a page).
- **Anatomy:** panel, header with title and close, scrollable body, optional footer actions, optional scrim.
- **Variants and states:** side (left, right, bottom, top), modal (with scrim, focus trapped) vs. non-modal (page stays interactive), resizable, snap points for bottom sheets.
- **Accessibility:** modal drawers follow the Dialog rules. Non-modal drawers are a labeled region; focus moves in on open and back on close.
- **Pitfalls:** drawers that cover the content they relate to; no way to close on mobile without the X; no deep-link support.
- **Writing it:** the title names the object or task ("Order #1042", "Filters"), not the component ("Details panel"). Footer buttons follow the Dialog rules: the verb repeated ("Apply filters"), with Cancel or Close as the secondary.
- **Test it:** a title long enough to wrap beside the close button, then in German; a body that scrolls with sticky header and footer; the drawer at 320px wide where it becomes full screen or a bottom sheet; the scrim over light and dark pages; the drawer open next to the row it describes at the narrowest desktop width.
- **Related:** [Dialog](#component-a-z.dialog) for short tasks that need full attention; [Popover](#component-a-z.popover) for small detail anchored to a control; [Navigation](#component-a-z.navigation) for persistent side navigation.

**Field notes**

- Side drawers fit common widths of 320, 400 and 560 to 640px. Anything wider covers the content it relates to, and is usually a page in disguise.
- Right edge for details and tasks about the current item, left edge for navigation. People read a right drawer as "about this thing" and a left drawer as "where can I go".
- On wide screens, a non-modal drawer can push the page narrower instead of overlaying it, so the related row stays visible. Overlay only when there's not enough room.
- Shadow only on the inner edge, and drop the scrim for non-modal drawers. In dark mode, use a lighter surface for the panel since shadows barely show.
- Enter with a slide of 250 to 300ms on a decelerating curve and exit around 200ms. Drawers travel further than dialogs, so they need a little more time.
- Bottom sheets get a drag handle of about 32 by 4px, a top corner radius of 16 to 28px, and snap points at roughly half and full height. A sheet without a handle looks fixed.
- In Figma, reuse the Dialog's header, body and footer slots, with side as a variant and the panel at full viewport height with the body set to fill. Teams then learn one structure for both.
- **Across systems:** Material 3 splits the idea into navigation drawers, side sheets and bottom sheets, each in standard and modal forms. Fluent 2 has overlay and inline drawers, matching the modal and push split. Apple's iOS sheets use detents (medium and large) instead of free dragging, which keeps the layout predictable.

* **Composition:** the same parts as Dialog (Trigger, Content, Header, Title, Body, Footer, Close), so teams learn one shape for both.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `open` / `onOpenChange` | `boolean` | `false` | State |
| `side` | `"start"`, `"end"`, `"top"`, `"bottom"` | `"end"` | Edge it slides from (logical, so it flips in RTL) |
| `modal` | `boolean` | `true` | With scrim and focus trap, or alongside the page |
| `size` | `"sm"`, `"md"`, `"lg"`, `"full"` | `"md"` | Width or height |
| `resizable` | `boolean` | `false` | Drag handle on the inner edge |
| `snapPoints` | `(number or string)[]` | — | Bottom sheet stops, e.g. `["40%", 1]` |
| `dismissOnOutsideClick` | `boolean` | `true` | Close on scrim click |

```tsx
<Drawer.Root side="end" modal={false} open={!!selectedId} onOpenChange={(o) => !o && clear()}>
  <Drawer.Content size="md">
    <Drawer.Header><Drawer.Title>Order #1042</Drawer.Title><Drawer.Close /></Drawer.Header>
    <Drawer.Body><OrderDetails id={selectedId} /></Drawer.Body>
  </Drawer.Content>
</Drawer.Root>
```

### Dropdown menu

*Also: menu, menu button, overflow menu, kebab menu.* A button that opens a list of actions.

- **Use when:** grouping secondary actions ("More", row actions, account menu).
- **Avoid when:** people are choosing a value for a form field (that's a Select) or navigating the site (use links in a disclosure).
- **Anatomy:** trigger button, menu surface, items (icon, label, shortcut), group labels, separators, submenus, checkable and radio items.
- **Variants and states:** item states: hover, focus, disabled, checked; destructive item tone.
- **Accessibility:** trigger has `aria-haspopup="menu"` and `aria-expanded`. Arrow keys move, type-ahead jumps, Enter activates, Escape closes and returns focus. Items are `menuitem`, `menuitemcheckbox` or `menuitemradio`. See [APG Menu button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/).
- **Pitfalls:** using the menu role for navigation links (screen readers switch modes); hiding the primary action in a menu; menus clipped by scroll containers.
- **Writing it:** start items with a verb in sentence case ("Rename", "Duplicate", "Move to folder"). Add an ellipsis only when the item opens a dialog that asks for more input ("Export…"), and put the destructive item last, behind a separator, with the same verb the confirm dialog will use.
- **Test it:** the longest item label in German at the menu's maximum width; the menu opened from a trigger at the right edge of a 320px screen; a two-item menu next to a twenty-item menu with a submenu; the menu surface in dark mode against a dark page; checkable, icon and plain items mixed in one menu so the label column still lines up.
- **Related:** [Select](#component-a-z.select) for choosing a form value; [Context menu](#component-a-z.context-menu) for the same actions on right-click; [Popover](#component-a-z.popover) for content that isn't a list of actions.

**Field notes**

- Give the menu a minimum width of about 180px and a maximum around 320px. Match the trigger's width only when the trigger itself is wide, like an account switcher.
- Item height is 32px in dense desktop UI and 40 to 48px on touch. Inset the items 4px from the menu edge and round the highlight with the menu radius minus that inset, so the corners stay concentric.
- If any item has an icon or a checkmark, reserve that column for every item. Labels that jump left and right are the most common sign of a hand-built menu.
- Shortcuts sit right-aligned in the secondary text color with at least 24px between them and the label. Drop them entirely on touch layouts.
- Shadows disappear in dark mode. Raise the menu with a lighter surface tone plus a 1px border instead of a heavier shadow.
- Open quickly (100 to 150ms, a slight scale from about 0.96 anchored at the trigger) and close faster or instantly. macOS menus appear with no animation at all and fade only on close, which is why they feel fast.
- Submenus need a short open delay (around 100 to 200ms) and a forgiving path, so a diagonal mouse move toward the submenu doesn't close it by crossing a neighbor.
- In Figma, build the Item as its own component with type (default, checkbox, radio, submenu) and state as variants, the label as a text property, and icon and shortcut as booleans with an instance swap. The menu is an auto layout frame with a slot for items so nobody detaches to add one.
- **Across systems:** Apple HIG separates pull-down buttons (a menu of actions) from pop-up buttons (choosing one option), and Carbon draws the same line with Overflow menu for actions and Dropdown for selection. Material 3 uses one Menus component for both jobs. Systems that split them by name make the action-versus-value decision for the team.

* **Composition:** Root → Trigger + Content → Item, Group, Label, Separator, CheckboxItem, RadioGroup → RadioItem, Sub → SubTrigger + SubContent.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| Root `open` / `onOpenChange` | `boolean` | `false` | State |
| Root `modal` | `boolean` | `true` | Blocks outside interaction while open |
| Content `side` | `"top"`, `"bottom"`, `"left"`, `"right"` | `"bottom"` | Placement |
| Content `align` | `"start"`, `"center"`, `"end"` | `"start"` | Alignment to trigger |
| Content `sideOffset` | `number` | `4` | Gap in px |
| Item `onSelect` | `() => void` | — | Action |
| Item `tone` | `"default"`, `"danger"` | `"default"` | Destructive styling |
| Item `shortcut` | `string` | — | Hint on the right |
| Item `disabled` | `boolean` | `false` | Not selectable |
| CheckboxItem `checked` / `onCheckedChange` | `boolean` | `false` | Toggle item |
| RadioGroup `value` / `onValueChange` | `string` | — | One-of-many items |

```tsx
<DropdownMenu.Root>
  <DropdownMenu.Trigger render={<IconButton icon={<MoreIcon />} label="More actions" />} />
  <DropdownMenu.Content align="end">
    <DropdownMenu.Item onSelect={rename}>Rename</DropdownMenu.Item>
    <DropdownMenu.CheckboxItem checked={pinned} onCheckedChange={setPinned}>Pinned</DropdownMenu.CheckboxItem>
    <DropdownMenu.Separator />
    <DropdownMenu.Item tone="danger" onSelect={remove}>Delete</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

## E

### Empty state

*Also: zero state, blank slate.* What a view shows when it has no content.

- **Use when:** always. Every list, table, search and dashboard needs one.
- **Avoid when:** n/a, but keep it proportional: a small table doesn't need a full-page illustration.
- **Anatomy:** optional illustration or icon, headline, one sentence explaining why it's empty, primary action.
- **Variants and states:** first use (nothing created yet), no results (search or filters), cleared (inbox zero), no permission, error.
- **Accessibility:** the message is real text, not baked into an image. Focus doesn't jump to it unexpectedly.
- **Pitfalls:** one generic "No data" message for every case; no way forward; no-results states that don't show which filters are active.
- **Writing it:** the headline names what's missing in plain words ("No invoices yet"), the sentence says what will appear here or why it's empty, and the button is the verb ("Create invoice"). For no results, echo the query or filters ("No results for “invioce”"), and keep jokes out of error and no-access states.
- **Test it:** the inline size inside a 240px card next to the page size on a full screen; a German headline wrapping to three lines; the illustration on dark mode and on a tinted surface; a no-results state with six active filters; a dashboard with four empty widgets at once.
- **Related:** [Skeleton](#component-a-z.skeleton) while content is still loading; [Alert](#component-a-z.alert) when something failed and needs attention; [Data table](#component-a-z.data-table) for keeping the toolbar visible around an empty table.

**Field notes**

- Place it slightly above true center, around 40% from the top of the empty area. Exact center reads low, and on tall pages it can land below the fold.
- Keep the text column to about 40 to 50 characters (roughly 320 to 400px) and center-align it. A one-line description spanning a 1200px table looks like an error message.
- Scale the visual to the container: a 32 to 48px icon inline, a 120 to 200px illustration on a full page. Keep the illustration muted so the button stays the focal point.
- Draw illustrations on a transparent background with colors taken from tokens. A baked-in white square is the first thing that breaks in dark mode.
- For first use, a ghosted preview of the filled state (two or three faded sample rows or cards) teaches more than a generic illustration, because it shows what the page will become.
- No-results states should be lightweight: text and a "Clear filters" button, no illustration. Save the illustrated version for first use, where it sets tone once.
- Keep the table header, toolbar and filters in place around an empty table. Replacing the whole view makes the layout jump and hides the controls that would fix the problem.
- In Figma, use variants for kind and size, an instance swap for the illustration, booleans for the description and actions, and a slot for the action buttons so each screen can supply its own.
- **Across systems:** Polaris and Atlassian ship an Empty state component with an image, heading and actions. Carbon treats empty states as a documented pattern with guidance per scenario, and Material 3 has no component for it. When it's only a pattern, teams drift into a different layout on every screen, which is a good argument for at least a small component.

* **Composition:** props for the text and an Actions slot for buttons, so each view supplies its own next step.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `kind` | `"first-use"`, `"no-results"`, `"cleared"`, `"error"`, `"no-access"` | `"first-use"` | Picks default icon and tone |
| `title` | `string` | required | Short headline |
| `description` | `ReactNode` | — | Why it's empty |
| `illustration` | `ReactNode` or `false` | kind icon | Visual |
| `size` | `"inline"`, `"page"` | `"inline"` | Scale to the container |
| `headingLevel` | `2`–`6` | `3` | Heading level of the title |

```tsx
<EmptyState kind="no-results" title="No orders match these filters" description="Status: Refunded · Last 7 days">
  <EmptyState.Actions><Button variant="secondary" onClick={clearFilters}>Clear filters</Button></EmptyState.Actions>
</EmptyState>
```

## F

### File upload

*Also: dropzone, file input, uploader.* A control for selecting files from the device and uploading them.

- **Use when:** collecting documents, images or data files.
- **Avoid when:** n/a, but say up front what's accepted.
- **Anatomy:** label, drop area, browse button, accepted types and size hint, file list with name, size, progress, remove and retry.
- **Variants and states:** single vs. multiple, button-only vs. dropzone, image previews; idle, drag-over, uploading, success, error per file.
- **Accessibility:** a real `input type="file"` behind a visible button; drag-and-drop is an extra, never the only way. Announce progress and errors.
- **Pitfalls:** rejecting a file only after upload; errors with no reason ("Upload failed"); no way to cancel.
- **Writing it:** dropzone copy reads "Drag files here or browse" with "browse" as the button, and the hint names types and size in people's terms ("PDF or PNG, up to 10 MB"), never MIME types. Errors name the file and the reason: "scan.png is 14 MB. The limit is 10 MB."
- **Test it:** a 60-character filename at 320px; thirty files in the list; the drag-over state in dark mode; uploading, error and success rows side by side; the dropzone inside a narrow sidebar next to a full-width form.
- **Related:** [Progress](#component-a-z.progress) for the per-file bar; [Form field](#component-a-z.form-field) for the label, hint and error around it; [Button](#component-a-z.button) for the button-only variant.

**Field notes**

- Truncate long filenames in the middle and keep the extension visible ("quarterly-rep…final.pdf"). End truncation hides the one part people check.
- Dashed borders read as "drop here." On drag-over, switch the border to solid in the brand color and tint the background at about 4 to 8%. A color change alone is easy to miss.
- On touch devices, drop the "drag" wording and show a single "Choose file" button. Drag and drop is a desktop pattern, and on phones the photo library and camera are the real sources.
- Give the dropzone a minimum height of around 120 to 160px in a form. A page-sized dropzone pushes the rest of the form below the fold for a one-file field.
- Show progress as a thin bar under the filename with the size alongside ("4.2 of 10 MB"). On success, swap the bar for a small check and then settle into a quiet row; a green banner per file gets noisy fast.
- Image previews work best as square thumbnails of 40 to 48px with the image cropped to fill, so mixed aspect ratios still line up.
- Keep the remove action visible on every row while uploading, and let it cancel. Hiding it until success leaves people stuck with a wrong file.
- In Figma, make the Dropzone and the FileItem separate components. The dropzone gets state variants (idle, drag-over, disabled, error); the item gets status variants (uploading, success, error) with the filename and size as text properties and the thumbnail behind a boolean.
- **Across systems:** Carbon's File uploader offers both a button version and a drag-and-drop container, Polaris has a Drop zone component built around the drop area, and Material 3 has no file upload component. GOV.UK builds on the browser's own file input and keeps it close to native. The spread shows this is mostly a pattern decision about how much of the native control to replace.

* **Composition:** Root → Dropzone (with Trigger inside) + List → FileItem (name, size, progress, error, actions). The app owns the upload transport; the component shows state.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `accept` | `string[]` | any | File types (`.pdf`, `image/*`) |
| `maxSize` | `number` (bytes) | — | Per-file limit, checked before upload |
| `maxFiles` | `number` | — | Total limit |
| `multiple` | `boolean` | `false` | Allow several files |
| `onFilesAccepted` | `(files) => void` | — | Valid files to upload |
| `onFilesRejected` | `(rejections) => void` | — | Invalid files with reasons |
| List `files` | `{ id, name, size, status, progress, error }[]` | — | Controlled list |
| List `onRemove` / `onRetry` | `(id) => void` | — | Per-file actions |
| `disabled` | `boolean` | `false` | Not interactive |

```tsx
<FileUpload.Root accept={[".pdf", ".png"]} maxSize={10_000_000} multiple onFilesAccepted={startUploads}>
  <FileUpload.Dropzone>
    Drag files here or <FileUpload.Trigger>browse</FileUpload.Trigger>
    <FileUpload.Hint>PDF or PNG, up to 10 MB</FileUpload.Hint>
  </FileUpload.Dropzone>
  <FileUpload.List files={uploads} onRemove={cancel} onRetry={retry} />
</FileUpload.Root>
```

### Form field

*Also: field, form control wrapper.* The wrapper that gives every input its label, hint, error message and layout.

- **Use when:** around every text input, select, textarea, checkbox group or radio group in a form, so they all behave the same.
- **Avoid when:** n/a. Building fields without it is how forms drift.
- **Anatomy:** label, optional "(optional)" marker, hint text, control, error message, optional character count.
- **Variants and states:** label on top (most readable) vs. inline; default, focus, filled, invalid, disabled, read-only.
- **Accessibility:** label tied to the control (`for`/`id`), hint and error linked with `aria-describedby`, `aria-invalid` on errors, required state exposed. Errors appear next to the field and in a summary for long forms.
- **Pitfalls:** placeholder used as the label (it disappears); errors shown only by red border; validating while the user is still typing the first time.
- **Writing it:** labels are short nouns in sentence case with no colon ("Work email", "Date of birth"). Hints explain format before people type ("For example, 27 3 1990"), and errors say how to fix it: "Enter an email address in the format name@example.com", not "Invalid input".
- **Test it:** a German label wrapping to two lines in a two-column row; hint, error and character count showing at once; the error color on a dark surface; disabled and read-only side by side; a long form at 320px with labels on top.
- **Related:** [Input](#component-a-z.input) for the control itself; [Textarea](#component-a-z.textarea) for long answers; [Radio group](#component-a-z.radio-group) where the label becomes a legend for a group.

**Field notes**

- Spacing sets the grouping: 4 to 8px from label to control, 4 to 6px from control to message, and 16 to 24px between fields. When the gap between fields is close to the gap inside one, people can't tell which label belongs to which box.
- Put the hint between the label and the control. Below the control it gets read after typing and gets pushed around when an error appears.
- An error needs more than red. Use an icon, the message text, and a border that goes from 1px to 2px, so the state reads in grayscale and for color-blind users.
- Labels use the body size at medium weight in the primary text color. Light gray labels look refined in a mockup and fail the moment the form is long.
- Size the control to the expected answer: a postcode field around 8 to 10 characters wide, email full width. Width is a hint about what to type.
- Top-aligned labels are the fastest to complete and survive translation and narrow screens. Save left-aligned labels for dense settings pages on desktop, with the label column sized to the longest translated label.
- Decide once whether the layout shifts when an error appears or reserves space for it. Reserving blank space under every field wastes a lot of height, so most systems accept the shift and keep it instant.
- In Figma, the Field is a wrapper component with booleans for hint, error, optional marker and count, text properties for each message, and the control as a slot or instance swap so the same wrapper holds an input, select or textarea.
- **Across systems:** GOV.UK places the hint between label and input, puts the error message above the input, and marks the whole field with a red left border. Material 3 bundles the label inside the text field (it floats up on focus) with supporting text below, and Carbon replaces the helper text with the error text when a field is invalid. Where the error lives changes how much the layout moves, so pick deliberately.

* **Composition:** Field → Label, Control, Description, Error. The field generates ids and wires `aria-describedby` and `aria-invalid` into whatever control sits inside it.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| Root `invalid` | `boolean` | `false` | Shows Error and sets `aria-invalid` |
| Root `required` | `boolean` | `false` | Marks and enforces required |
| Root `optional` | `boolean` | `false` | Shows "(optional)" instead |
| Root `disabled` | `boolean` | `false` | Passed to the control |
| Root `id` | `string` | generated | Control id |
| Root `name` | `string` | — | Form field name |
| Label `hidden` | `boolean` | `false` | Visually hidden label |
| Control `render` | `ReactElement` | Input | The control to wire up |
| Error `match` | validity key | — | Show only for a specific validation error |

```tsx
<Field.Root invalid={!!errors.email}>
  <Field.Label>Work email</Field.Label>
  <Field.Control render={<Input type="email" autoComplete="email" />} />
  <Field.Description>We'll send the invite here.</Field.Description>
  <Field.Error>{errors.email}</Field.Error>
</Field.Root>
```

## H

### Header

*Also: app bar, top bar, navbar, masthead.* The persistent bar at the top of an app or site holding identity, primary navigation and global actions.

- **Use when:** nearly always; it anchors the layout.
- **Avoid when:** the flow needs focus (checkout, onboarding). A reduced header with just the logo and an exit keeps people on task.
- **Anatomy:** logo/product name, primary nav, search, global actions (notifications, help), account menu, mobile menu button.
- **Variants and states:** fixed vs. scrolling, condensed on scroll, transparent over hero, responsive collapse into a menu.
- **Accessibility:** use the `header` landmark with a `nav` inside, labeled if there's more than one nav. Provide a "Skip to main content" link before it. Current page link has `aria-current="page"`.
- **Pitfalls:** sticky headers that eat mobile screen height; icon-only actions without labels; too many items at once.
- **Writing it:** nav labels are one or two words, nouns in sentence case ("Projects", "Billing"), and match the title of the page they open. The account menu shows the person's name or avatar rather than "My account", and the skip link reads "Skip to main content".
- **Test it:** seven nav items in German at 1024px; 320px with the logo, the menu button and one action; the transparent variant over a light hero and a dark hero; a "99+" notification badge with an avatar that failed to load; logged-out and logged-in headers side by side.
- **Related:** [Navigation](#component-a-z.navigation) for the nav patterns inside it; [Breadcrumb](#component-a-z.breadcrumb) for showing location below it; [Toolbar](#component-a-z.toolbar) for page-level actions that don't belong in a global bar.

**Field notes**

- Common heights are 56 to 64px on desktop and 48 to 56px on mobile. Material's small top app bar is 64dp and the iOS navigation bar is 44pt, so a web header taller than 72px is spending space it doesn't need.
- Show the divider or shadow only once content scrolls underneath. A permanent line under a header sitting on an empty page adds noise; Apple's bars switch appearance at the scroll edge for this reason.
- Hide on scroll down and reveal on scroll up (with a threshold of a few dozen pixels) to give mobile screens their height back. Animate at 200 to 250ms; anything slower feels like it's chasing the content.
- Size the logo by optical weight. A wordmark around 20 to 24px tall and a square mark around 28 to 32px look the same size in a 64px bar, and both should center on the bar, not on their bounding boxes.
- A transparent header over imagery needs a gradient scrim behind it, or the white logo disappears on the first bright photo.
- Show the current page with a 2 to 3px bar on the bottom edge of the header or a filled pill. Switching the label to bold makes the neighbors shift unless the bold width is reserved.
- Brand on the left, global actions on the right with the account menu last. Keep at most three or four icon actions; past that, people stop recognizing them.
- In Figma, build it as an auto layout frame with left, center and right slots, and make breakpoint a variant (desktop, tablet, mobile) instead of resizing one frame and hoping it collapses.
- **Across systems:** on native platforms the top bar is per screen. Apple's navigation bar carries the page title and back button, and global sections live in the tab bar; Material 3's top app bar holds the screen title and contextual actions. GOV.UK keeps its header to the logo and service name and moved navigation into a separate Service navigation component. Web products tend to overload the header because they lack a tab bar, which is worth questioning.

* **Composition:** a layout shell with slots: Brand, Nav, Search, Actions, Account, MobileMenu. Products fill the slots; the system owns spacing and responsive collapse.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `sticky` | `boolean` | `true` | Stays at the top on scroll |
| `condenseOnScroll` | `boolean` | `false` | Shrinks height after scrolling |
| `variant` | `"default"`, `"transparent"` | `"default"` | Transparent over hero media |
| `mobileBreakpoint` | `"sm"`, `"md"`, `"lg"` | `"md"` | Below this, nav collapses into the menu |
| Nav `items` | `{ label, href, icon? }[]` | — | Primary destinations |
| Nav `currentPath` | `string` | — | Drives `aria-current` |
| `skipLinkTarget` | `string` | `"#main"` | Target of the skip link rendered first |

```tsx
<AppHeader sticky>
  <AppHeader.Brand href="/"><Logo /></AppHeader.Brand>
  <AppHeader.Nav items={primaryNav} currentPath={pathname} />
  <AppHeader.Actions>
    <SearchButton /><NotificationsButton />
  </AppHeader.Actions>
  <AppHeader.Account user={user} />
</AppHeader>
```

## I

### Icon

*Also: glyph, pictogram.* A small symbol that represents an action, object or status.

- **Use when:** reinforcing a label, helping people scan, or showing universally understood actions (close, search, settings).
- **Avoid when:** the meaning is ambiguous. Most icons beyond a handful aren't universally understood, so pair them with text.
- **Anatomy:** a single SVG on a consistent grid (commonly 16, 20, 24px) with consistent stroke weight.
- **Variants and states:** sizes, outline vs. filled (filled often means "selected"), color follows the text color by default.
- **Accessibility:** decorative icons are `aria-hidden`. An icon that stands alone and carries meaning needs an accessible name, usually supplied by its parent control (see Icon button). If it conveys meaning, it needs 3:1 non-text contrast.
- **Pitfalls:** mixing icon sets; using one icon for different meanings; icon fonts (they break with custom fonts and dyslexia tools; use SVG).
- **Writing it:** the accessible label names the meaning, not the picture: "Warning", not "Triangle", and "Delete", not "Trash can". Name icons in the library by what they show ("trash", "bell") so one glyph can serve several meanings, and let the label carry the meaning in context.
- **Test it:** every icon at 16px and 24px side by side to check stroke weight matches; the set on dark mode and on a brand-colored surface; an icon beside a German label that wraps to two lines; a dense table with an icon in every row; outlined and filled versions next to each other in a nav.
- **Related:** [Icon button](#component-a-z.icon-button) when the icon is the whole control; [Badge](#component-a-z.badge) for status that needs text; [Avatar](#component-a-z.avatar) for people and entities.

**Field notes**

- Draw on a 24px canvas with 2px of padding, so the live area is 20px. Use keyline shapes (a 20px circle, an 18px square, wider and taller rectangles) so round and square icons look equal in size; a circle drawn the same size as a square looks smaller.
- Draw a separate 16px set instead of scaling the 24px one down. Scaled strokes land on half pixels and blur, and details like the teeth of a gear clog into a blob.
- Pick one stroke weight for the whole set (1.5px at 24 is the current default, 2px reads bolder) and keep corners and terminals consistent. Mixed weights are more noticeable than mixed styles.
- Align icons with text on the cap height or x-height, not the line box. A 16px icon beside 14px text, centered on the line height, usually sits 1px low.
- Use outlined by default and filled for the selected state, as iOS tab bars do. Fill carries "on" better than a color change alone.
- Icons inherit the text color. Reserve semantic colors (red, amber, green) for status icons, and keep decorative icons in the secondary text color so they don't compete with the label.
- Leave 8px between an icon and its label at 16px, 4 to 6px at 12px. Tighter than that and the icon reads as a letter.
- In Figma, make each icon its own component with a single flattened vector layer whose fill is bound to a color variable, named with a consistent slash path ("icon/24/bell"). Components that accept icons expose an instance swap property with preferred values pointing at the set.
- **Across systems:** Apple's SF Symbols come in nine weights and three scales designed to match San Francisco text weights, so icons follow the type. Material Symbols is a variable font with fill, weight, grade and optical size axes, and Carbon ships icons drawn at 16, 20, 24 and 32px. The systems that look most coherent tie icon weight to text weight instead of treating icons as separate artwork.

* **Composition:** leaf; other components take icons as props or slots (`iconStart`, `icon`). One component per icon tree-shakes better than one `Icon name="…"`.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `size` | `"xs"`, `"sm"`, `"md"`, `"lg"` or `number` | `"md"` | 12 / 16 / 20 / 24px |
| `label` | `string` | — | Accessible name; omit for decorative icons (`aria-hidden`) |
| `color` | token name | `currentColor` | Override the inherited color |
| `strokeWidth` | `number` | set-wide | Only for stroke-based sets |
| `name` | icon name union | — | Only for a single `Icon` component API |

```tsx
<SearchIcon size="sm" />                       {/* decorative */}
<WarningIcon size="md" label="Warning" />      {/* meaningful */}
```

### Icon button

*Also: icon-only button.* A button whose visible content is only an icon.

- **Use when:** space is tight and the action is common and well understood (close, more, edit, play), especially in toolbars.
- **Avoid when:** the action is uncommon or ambiguous; add a text label.
- **Anatomy:** button container (often invisible until hover), icon, tooltip.
- **Variants and states:** ghost, outlined, filled; sizes; toggle (pressed) state.
- **Accessibility:** must have an accessible name via `aria-label` or visually hidden text. A tooltip helps sighted users but doesn't replace the label. Keep the hit area at least 24px, or 44px on touch.
- **Pitfalls:** missing labels (the most common accessibility bug in design systems); icon-only primary actions; tiny hit areas.
- **Writing it:** the label is a verb plus object specific to its context ("Delete comment", "Close dialog", "More actions for Q3 report"), and the tooltip shows the same words. For a toggle, the label stays the same in both states ("Bold"); the pressed look carries the state.
- **Test it:** a row of six icon buttons, checking whether each reads without its tooltip; the smallest size on a touch layout; the ghost variant on dark and brand-colored surfaces; hover, pressed, focus and disabled side by side; a German tooltip near the screen edge.
- **Related:** [Button](#component-a-z.button) when there's room for a label; [Toggle button](#component-a-z.toggle-button) for on and off; [Toolbar](#component-a-z.toolbar) for groups of icon buttons.

**Field notes**

- Keep the icon at about 50 to 60% of the box: a 16px icon in a 28px button, 20px in 36px, 24px in 44px. Bigger icons crowd the hover background and look like a different weight from the text buttons beside them.
- The visual box can be smaller than the hit area. A 24px ghost button in a dense table can still have a 32 to 44px invisible target, as long as neighbors don't overlap.
- At the edge of a card or panel, align the icon, not the box, with the content edge. Otherwise a close button looks indented by its padding.
- Ghost buttons have no resting affordance, so they only work where context says "these are controls" (toolbars, headers, row actions). Standing alone in content, use the outlined or secondary variant.
- Show the pressed state with a filled icon on a tinted background. A color shift on an outlined icon is too subtle to read as "on".
- Space adjacent icon buttons 4 to 8px apart so their hover backgrounds don't touch and merge into one shape.
- Circles suit floating and media controls; rounded squares that match the button radius suit toolbars and forms. Pick one per context and don't mix them in a row.
- In Figma, the icon is an instance swap, size and variant are variants, state is a variant, and the toggle state is a boolean. Show the tooltip as a separate component in the spec rather than baking it into the button.
- **Across systems:** Material 3 has a dedicated icon button with standard, filled, tonal and outlined styles and a toggle mode. Polaris has no separate component; you pass an icon to Button and give it an accessibility label. Apple puts icon-only buttons in bars and toolbars with no visible container at all, relying on placement for affordance.

* **Composition:** Button + Icon + Tooltip, composed internally so no one can ship an unlabeled icon button. Making `label` required lets the API do the accessibility work.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | required | The icon |
| `label` | `string` | required | Accessible name and tooltip text |
| `variant` | `"primary"`, `"secondary"`, `"ghost"` | `"ghost"` | Emphasis |
| `tone` | `"default"`, `"danger"` | `"default"` | Meaning |
| `size` | `"sm"`, `"md"`, `"lg"` | `"md"` | Hit area 28 / 36 / 44px |
| `pressed` / `onPressedChange` | `boolean` | — | Makes it a toggle |
| `showTooltip` | `boolean` | `true` | Show the label as a tooltip |
| `loading` / `disabled` | `boolean` | `false` | States |

```tsx
<IconButton icon={<TrashIcon />} label="Delete comment" tone="danger" variant="ghost" />
```

### Input

*Also: text field, text input.* A single-line field for entering text.

- **Use when:** collecting short free-form text: names, emails, search terms, numbers.
- **Avoid when:** the answer is one of a known set (Select, Radio), or long (Textarea).
- **Anatomy:** label, container, value, placeholder (optional), prefix/suffix (icon, unit, currency), clear button, helper text, error message. Usually wrapped in Form field.
- **Variants and states:** sizes, types (`email`, `tel`, `url`, `password` with show/hide); default, hover, focus, filled, disabled, read-only, invalid.
- **Accessibility:** visible label tied to the input; correct `type`, `inputmode` and `autocomplete` so mobile keyboards and autofill work. Don't block paste.
- **Pitfalls:** placeholder as label; field width that doesn't hint at expected length; masks that fight the user's typing.
- **Writing it:** leave the placeholder empty by default. If you use one, make it an example ("name@company.com"), never an instruction or the label, and put units in a suffix ("kg", "USD") instead of the label text.
- **Test it:** a value longer than the field; prefix, suffix and clear button together at the smallest size; disabled, read-only and invalid side by side in dark mode; the field at 320px; a German placeholder that gets cut off.
- **Related:** [Textarea](#component-a-z.textarea) for multi-line text; [Number input](#component-a-z.number-input) for stepped numbers; [Search](#component-a-z.search) for query fields.

**Field notes**

- Use at least 16px text in inputs on mobile. iOS zooms the page into any field with smaller text, which feels broken.
- The field border needs about 3:1 against the background. The light gray used for dividers almost never passes, and fields that fade into the page look like plain text.
- Show focus with a 2px ring outside the border in the focus color. Darkening the border by one shade is too subtle to find in a long form.
- Read-only and disabled should look different. Read-only keeps full-contrast text and drops the box or background; disabled lowers contrast. Mixing them up makes people try to edit data they can only copy.
- Boxed fields beat underline-only fields. NN/g found underline-only fields are harder to recognize as fields, which is why most systems moved away from them.
- Prefix and suffix text sits inside the box in the secondary color with 8px to the value. Use a separate tinted addon segment only when the unit changes meaning, like a currency picker.
- Match input heights to button heights at every size (32, 40, 48 is common) so a field and its button line up in a row.
- In Figma, value and placeholder are text properties with a boolean to show the value, prefix and suffix are booleans with instance swaps, and state is a variant. Size is a variant only if heights actually change.
- **Across systems:** Material 3 offers filled and outlined text fields with a label that floats inside the box. Carbon's default field is a gray fill with a bottom border, and GOV.UK uses a thick black border with fixed width classes so the box hints at the expected length. Each choice trades density for how obviously the box reads as a field.

* **Composition:** InputGroup wraps Input with addons (icons, units, buttons); Field supplies the label and messages.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | — | Text |
| `onValueChange` | `(value) => void` | — | Called on input |
| `type` | `"text"`, `"email"`, `"tel"`, `"url"`, `"password"`, `"search"` | `"text"` | Native type |
| `inputMode` / `autoComplete` | native values | — | Mobile keyboard and autofill |
| `size` | `"sm"`, `"md"`, `"lg"` | `"md"` | Height |
| `prefix` / `suffix` | `ReactNode` | — | Inline adornments |
| `clearable` | `boolean` | `false` | Shows a clear button when filled |
| `revealable` | `boolean` | `true` for passwords | Show/hide password toggle |
| `readOnly` / `disabled` / `invalid` | `boolean` | `false` | States |

```tsx
<Field.Root>
  <Field.Label>Budget</Field.Label>
  <InputGroup>
    <InputGroup.Addon>$</InputGroup.Addon>
    <Input inputMode="decimal" value={budget} onValueChange={setBudget} />
    <InputGroup.Addon>USD</InputGroup.Addon>
  </InputGroup>
</Field.Root>
```

## K

### Kbd

*Also: keyboard key, shortcut hint.* Inline text styled as a keyboard key to show shortcuts.

- **Use when:** documenting or hinting keyboard shortcuts in menus, tooltips and help.
- **Avoid when:** n/a; keep it small and secondary.
- **Anatomy:** key cap, key label, separator for combos ("⌘ K").
- **Variants and states:** OS-aware labels (⌘ on Mac, Ctrl elsewhere).
- **Accessibility:** use the `kbd` element; symbols like ⌘ need text equivalents for screen readers ("Command").
- **Pitfalls:** showing Mac symbols to Windows users.
- **Writing it:** on Mac, use symbols in Apple's order, Control, Option, Shift, Command ("⌃⌥⇧⌘"), with no plus signs. On Windows and Linux, spell modifiers out and join with plus ("Ctrl+Shift+P"); name keys in title case ("Enter", "Esc", "Tab").
- **Test it:** inside a dark tooltip; inside a highlighted menu item; the longest Windows combo ("Ctrl+Alt+Shift+Del") beside the Mac version; the small size in a dense 32px menu row; inline in a paragraph to check it sits on the baseline.
- **Related:** [Tooltip](#component-a-z.tooltip) for showing a shortcut on hover; [Command palette](#component-a-z.command-palette) for listing shortcuts beside commands; [Dropdown menu](#component-a-z.dropdown-menu) for shortcuts on menu items.

**Field notes**

- Make single-character keys square: the minimum width equals the height (around 20px for small, 24px for medium) so "K" and "/" don't look like thin slivers next to "Esc".
- Use a type size about two steps below the surrounding text (11 to 12px beside 14px) and the UI font, not monospace. Symbols like ⌘ and ⇧ often render badly in monospace fonts.
- In menus, drop the key cap and show shortcuts as plain secondary text, as macOS and Windows menus do. Key caps belong in help text, tooltips and onboarding, where the shortcut is the point.
- A 1px border with a slightly heavier bottom edge (or a 1px inset shadow) suggests a physical key. Skip the 3D effect in dense UI; it adds visual weight fast.
- On inverted surfaces like tooltips, use a translucent white background around 10 to 15% instead of the light-theme gray, which reads as a hole.
- In a highlighted menu row, let the key inherit the row's text color. A fixed gray shortcut on a blue selection looks pasted on.
- Space keys in a combo 2 to 4px apart. On Mac, the symbols can share one cap ("⌘K"); on Windows, show each key or the full "Ctrl+K" text, consistently.
- In Figma, build one Key component with the label as a text property and a style variant (cap, plain), then build combos as auto layout rows of keys. Platform belongs in the text, not as a variant.
- **Across systems:** most large systems don't ship a standalone Kbd; shortcut display lives inside their menu and tooltip specs, following the host platform. GitHub's Primer is an exception with a KeybindingHint component that formats keys per platform. The underlying rule everywhere is the OS convention, so copy Apple's and Microsoft's menu formats rather than inventing one.

* **Composition:** leaf; used inside Tooltip, Dropdown menu items and Command palette items.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `keys` | `string[]` | required | e.g. `["mod", "k"]`; `mod` resolves to ⌘ or Ctrl |
| `size` | `"sm"`, `"md"` | `"sm"` | Key cap size |
| `platform` | `"auto"`, `"mac"`, `"other"` | `"auto"` | Override platform detection |

```tsx
<Kbd keys={["mod", "shift", "p"]} />
```

## L

### Link

*Also: anchor, hyperlink, text link.* Text that navigates to another page, section or resource.

- **Use when:** the result is navigation.
- **Avoid when:** the result is an action on the current page (use Button).
- **Anatomy:** text, underline, optional external-link icon.
- **Variants and states:** inline (in prose, always underlined) vs. standalone; subtle vs. default; visited, hover, focus, active.
- **Accessibility:** a real `a href`. Link text makes sense out of context (not "click here"). Links opening a new tab say so. Inline links must be distinguishable by more than color (underline). See [APG Link](https://www.w3.org/WAI/ARIA/apg/patterns/link/).
- **Pitfalls:** removing underlines in body text; links styled as buttons, and buttons styled as links, with no rule behind it.
- **Writing it:** link text names the destination and matches the title of the page it opens ("Billing settings"), front-loaded and usually two to five words. Never "click here"; for standalone links, extend "Learn more" to "Learn more about billing".
- **Test it:** an inline link wrapping across two lines; links on a dark surface and on a blue brand surface; visited and unvisited links in a list of search results; the external icon at the end of a line; a dense paragraph with five links.
- **Related:** [Button](#component-a-z.button) for actions on the current page; [Breadcrumb](#component-a-z.breadcrumb) for a trail of links to parent pages; [Navigation](#component-a-z.navigation) for primary site links.

**Field notes**

- Use a 1px underline offset a little below the baseline (around 0.15 to 0.2em) so it clears descenders. A lighter underline color, around 40% of the link color, keeps paragraphs calm; go to full color or 2px on hover.
- Hover can remove or thicken an underline that's already there. Adding an underline only on hover means inline links look like plain text at rest.
- Keep the external icon attached to the last word so it never wraps onto a line alone, and size it at about 0.75em.
- Visited colors earn their place in content-heavy sites like docs and search results, where people retrace steps. In app UI, skip them.
- Don't bold inline links. Bold plus color plus underline is three signals where one or two do the job, and bold competes with emphasis in the prose.
- Pick a link color for each surface. The blue that works on white often fails on dark mode and on brand-colored banners, so define a lighter on-dark link token.
- Standalone links in lists, cards and footers can drop the underline because the layout already says they're clickable. Add an arrow or chevron only for "go somewhere" calls to action, not every link.
- In Figma, inline links are a text style applied to a run of text with a hyperlink, since components can't sit inside a text layer. Only the standalone link is a component, with the label as a text property and an icon behind a boolean.
- **Across systems:** GOV.UK underlines every link, uses a distinct visited color, and thickens the underline on hover. Carbon separates inline links (underlined) from standalone links, and Polaris's Link has options to remove the underline and to inherit the surrounding text color. The shared lesson is that the underline decision belongs to the context, so make it a variant instead of a one-off override.

* **Composition:** leaf. The router integration is the main design decision: a `render` prop, or a system-level provider that tells Link which router component to use.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | required | Destination |
| `variant` | `"inline"`, `"standalone"`, `"subtle"` | `"inline"` | Inline links are always underlined |
| `external` | `boolean` | auto by domain | Adds icon, `target="_blank"`, `rel`, "opens in new tab" |
| `render` | `ReactElement` | — | Render as the router's link |
| `iconEnd` | `ReactNode` | — | e.g. arrow for standalone links |

```tsx
<Link href="/settings/billing" render={<RouterLink to="/settings/billing" />}>Billing settings</Link>
<Link href="https://status.example.com" external>Status page</Link>
```

### List

*Also: list view, item list, stacked list.* A vertical set of related items, each usually a row with consistent structure.

- **Use when:** showing items with one or two key attributes (messages, contacts, settings rows, notifications).
- **Avoid when:** people compare many attributes across items (Data table) or browse visually (Card grid).
- **Anatomy:** container, items, each with leading element (icon, avatar, checkbox), primary text, secondary text, trailing element (meta, action, chevron), dividers.
- **Variants and states:** static, interactive (each row a link or button), selectable; dense vs. comfortable; item hover, selected, focus.
- **Accessibility:** use `ul`/`ol` so screen readers announce the count. Interactive rows contain one primary link or button. Selectable lists become Listbox.
- **Pitfalls:** whole-row click plus separate buttons with no visible difference; truncating the text people need.
- **Writing it:** lead the primary text with the word people scan for (a name, a subject, a setting), and let the secondary text add one fact, not a sentence. Keep trailing meta in one format down the whole list: "2h", "Yesterday", "Mar 4", never "2 hours ago" next to "03/04/2026".
- **Test it:** a title long enough to wrap in German beside a trailing tag and chevron; one item, zero items and 500 items; rows with and without avatars or secondary text mixed together; the compact density at 320px; hover and selected rows on a dark surface.
- **Related:** [Data table](#component-a-z.data-table) when people compare attributes across rows; [Listbox](#component-a-z.listbox) when rows are options to select; [Card](#component-a-z.card) for visual browsing.

**Field notes**

- Reserve the leading column even when an item has no icon or avatar. If one row lacks it and its title slides left, the whole list looks broken.
- Inset the dividers to start at the text edge, not the container edge, when rows have a leading avatar or icon. iOS does this by default, and it groups each avatar with its own row instead of slicing between them.
- Material 3's row heights are a good baseline: 56, 72 and 88dp for one, two and three lines. Dense desktop lists can drop to 32 to 40px for one line, but keep the secondary line's type at least 12px.
- A trailing chevron promises "this goes somewhere." Use it only on rows that navigate. Rows that open a menu get a more icon, and rows that toggle get a switch or checkbox.
- When space runs out, truncate the secondary text before the title, and let a name wrap to two lines rather than cut "Margaret Hamilton-Wri…".
- Selected rows need more than bold text. Use a tinted background plus a leading bar or a checkmark, so the state survives a grayscale screenshot and dark mode.
- Decide between full-bleed hover (Material, most web tables) and inset rounded hover (macOS and many modern sidebars, 4 to 8px from the edges) once for the whole system, and use the same radius everywhere it appears.
- In Figma, make one List item component with instance-swap slots for the start and end elements behind booleans, title and description as text properties, and only density and state as variants. Put the divider on the item as a boolean so the last row can drop it.
- **Across systems:** Apple's inset grouped style puts rows in rounded sections on a gray background, while Material 3 keeps lists full-bleed with fixed one, two and three-line heights. Polaris builds bulk selection into its resource list because merchants act on many items at once, and Carbon offers a contained list for short lists inside panels. The split tells you a list's look depends more on the platform than on its content.

* **Composition:** List → Item → Start (icon, avatar, checkbox), Content (Title, Description), End (meta, action). Slots keep alignment consistent across rows.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| List `as` | `"ul"`, `"ol"` | `"ul"` | List element |
| List `density` | `"compact"`, `"default"`, `"comfortable"` | `"default"` | Row height |
| List `dividers` | `boolean` | `false` | Lines between rows |
| Item `href` / `onClick` | `string` / `() => void` | — | Makes the row interactive |
| Item `selected` | `boolean` | `false` | Selected styling |
| Item `disabled` | `boolean` | `false` | Not interactive |

```tsx
<List dividers>
  <List.Item href="/people/ada">
    <List.Start><Avatar name="Ada Lovelace" /></List.Start>
    <List.Content><List.Title>Ada Lovelace</List.Title><List.Description>Engineering</List.Description></List.Content>
    <List.End><Tag>Admin</Tag></List.End>
  </List.Item>
</List>
```

### Listbox

*Also: selectable list, option list.* A list of options where one or more can be selected. It's the popup inside Select and Combobox, and can also appear inline.

- **Use when:** selecting from a visible list (transfer lists, inline pickers).
- **Avoid when:** a native Select, Checkbox or Radio group would do.
- **Anatomy:** container, options, optional groups with labels, selection indicator.
- **Variants and states:** single vs. multi-select; option hover, focused, selected, disabled.
- **Accessibility:** `role="listbox"` with `option` children and `aria-selected`. Arrow keys move, type-ahead jumps, Space toggles in multi-select. See [APG Listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/).
- **Pitfalls:** putting links or buttons inside options; no visible focus separate from selection.
- **Writing it:** front-load the word that tells options apart, and move a shared prefix into a group label: "Review" and "Handoff" under "Design", not "Design review" and "Design handoff". Group labels are short nouns ("Recently used", "Team"), and a multi-select trigger or header shows the count, "3 selected", not a comma list that overflows.
- **Test it:** a long German option label, wrapping versus truncating; 2 options and 200 options with groups; selected, highlighted and disabled options side by side; the selected tint in dark mode against the highlight tint; an inline listbox at 320px.
- **Related:** [Select](#component-a-z.select) for a closed trigger that opens a listbox; [Combobox](#component-a-z.combobox) when people type to filter; [Radio group](#component-a-z.radio-group) for a few options shown in a form.

**Field notes**

- Highlight and selection must look different. Highlight is a background fill that follows the pointer or keyboard; selection is a checkmark (or a checkbox in multi-select). If both are tints, people can't tell which option they picked.
- Reserve the checkmark column on every option, selected or not, so labels don't shift when selection changes. macOS puts it leading; many web systems put it trailing. Pick one and apply it in every popup.
- Show the mode before interaction: checkboxes for multi-select, a plain check for single. Seeing checkboxes tells people they can pick more than one.
- Options are 32 to 36px tall on desktop and 44 to 48px on touch. Inset the highlight 4px from the container with a radius equal to the container radius minus that padding, so the corners stay concentric.
- Cap the height at 6 to 8 options and let the last visible option be cut in half. A clean cut at a full row hides the fact that the list scrolls.
- Group labels are smaller, muted and never highlight on hover. Use group labels or dividers between groups, rarely both, or the popup turns into stripes.
- In Figma, build the Option component with state (default, highlighted, selected, disabled) as its only variant, the label as a text property, and leading and trailing content as instance swaps behind booleans. Give the container a fixed max height with clip content on so the scroll cut-off is visible in mocks.
- **Across systems:** Spectrum ships ListBox as its own component and reuses it inside Picker and ComboBox, which is the cleanest model. Material 3 has no standalone listbox and handles the job with menus. Apple separates pop-up buttons (choose a value) from pull-down buttons (run a command), a distinction worth copying even if the parts are shared.

* **Composition:** Listbox → Section (with title) → Option. The same parts are reused inside Select and Combobox popups.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Accessible name |
| `selectionMode` | `"single"`, `"multiple"` | `"single"` | Selection |
| `value` / `defaultValue` | `string` or `string[]` | — | Selected options |
| `onValueChange` | `(value) => void` | — | Called on selection |
| `items` | `T[]` | — | Data-driven options |
| `disabledKeys` | `string[]` | `[]` | Options that can't be selected |
| `orientation` | `"vertical"`, `"horizontal"` | `"vertical"` | Arrow-key axis |
| Option `value` | `string` | required | Option id |
| Option `textValue` | `string` | text content | For type-ahead when content is rich |

```tsx
<Listbox label="Assign reviewers" selectionMode="multiple" value={reviewers} onValueChange={setReviewers}>
  <Listbox.Section title="Design">
    <Listbox.Option value="tori" textValue="Tori"><Avatar name="Tori" size="sm" /> Tori</Listbox.Option>
  </Listbox.Section>
</Listbox>
```

## M

### Menu bar

*Also: application menu.* A horizontal row of menus (File, Edit, View) like a desktop app's.

- **Use when:** building desktop-class web apps with many commands (editors, IDEs, design tools).
- **Avoid when:** it's website navigation. Site nav is a list of links, not an ARIA menubar.
- **Anatomy:** bar, top-level menu triggers, Dropdown menus with items, submenus, shortcuts.
- **Variants and states:** open, closed; items checked, disabled.
- **Accessibility:** `role="menubar"`; Left/Right move between menus, Down opens, and once one menu is open, moving across opens the neighbor. See [APG Menubar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/).
- **Pitfalls:** using menubar semantics for a marketing site's nav, which confuses screen reader users who expect app behavior.
- **Writing it:** top-level menus are single nouns in the conventional order ("File", "Edit", "View", then app-specific menus, then "Help"). Items are verb-first, and an item that needs more input before it acts ends with an ellipsis, "Export…" but "Save".
- **Test it:** item labels translated into German in the longest menu, with shortcuts still on one line; a menu of 20 items with a submenu opened near the right and bottom edges; the bar on dark and on colored app chrome; a narrow window where the top-level menus run out of room; checked, disabled and submenu items side by side.
- **Related:** [Dropdown menu](#component-a-z.dropdown-menu) for a single menu; [Toolbar](#component-a-z.toolbar) for frequent commands as buttons; [Navigation](#component-a-z.navigation) for moving between pages.

**Field notes**

- Keep the bar short, around 24 to 32px, with text-only triggers. No chevrons, no icons; the row itself says "these are menus."
- The open trigger gets a pressed fill that visually joins the menu below it, so it's clear which menu is open when two are close together.
- Disable unavailable items instead of hiding them. Apple's guidance says so, and it lets people learn where a command lives before they can use it.
- Right-align the shortcut column and mute it. Show shortcuts in platform notation: symbols on Mac (⇧⌘S), words on Windows (Ctrl+Shift+S). Mixing the two in one product looks careless.
- Reserve one leading column across the whole menu for checks and icons, even if only two items use it, so every label starts at the same x.
- Separators group commands into blocks of about 3 to 7. A menu with no separators reads as a wall; one with a separator every two items reads as noise.
- In a browser, the browser already owns the top of the window. Web apps like Google Docs place the menu bar under the document title as part of the app header, which keeps it from competing with the browser's chrome.
- In Figma, make the bar an auto layout row of trigger instances with the label as a text property and state as a variant, and reuse the Dropdown menu panel for the open state. Menu items carry type (default, checkbox, submenu) and state as variants, with the shortcut as a text property behind a boolean.
- **Across systems:** macOS has one global menu bar at the top of the screen, while Windows puts the menu bar inside each window, and Microsoft's own Office apps replaced it with the ribbon. Material 3 doesn't define a menu bar at all. That tells you it's a desktop-app pattern, worth building only for tool-heavy products.

* **Composition:** Menubar → Menu → Trigger + Content → Items. It's a Dropdown menu repeated inside a roving-focus bar, so every Dropdown menu part and prop applies.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `value` / `onValueChange` | `string` or `null` | `null` | Which menu is open |
| `loop` | `boolean` | `true` | Arrow keys wrap across menus |
| `label` | `string` | — | Accessible name |
| Menu `value` | `string` | auto | Menu id |

```tsx
<Menubar.Root>
  <Menubar.Menu>
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Content>
      <Menubar.Item shortcut="mod+n" onSelect={newFile}>New file</Menubar.Item>
      <Menubar.Item shortcut="mod+s" onSelect={save}>Save</Menubar.Item>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>
```

## N

### Navigation

*Also: sidebar, side nav, nav rail, top nav, tab bar (mobile).* The persistent structure people use to move between the main areas of a product.

- **Use when:** always; choose the form by the number of destinations and the device.
- **Avoid when:** n/a, but don't mix several competing navs at the same level.
- **Anatomy:** container, items (icon and label), section labels, nested items, active indicator, collapse toggle, footer (account, settings).
- **Variants and states:** top nav (few sections), sidebar (many sections, nested), collapsible rail (icons only), mobile bottom tab bar (3–5 items), hamburger drawer; item states: hover, active/current, focus, expanded.
- **Accessibility:** a `nav` landmark, labeled when there's more than one; links with `aria-current="page"`; nested groups as disclosures, not menus; collapsed rails still need accessible names. See [APG Disclosure navigation example](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/).
- **Pitfalls:** hiding everything behind a hamburger on desktop; icon-only rails with no tooltips; no clear sign of the current location.
- **Writing it:** destinations are one or two-word nouns ("Orders", "Customers", "Settings"), never verbs, and each label matches the page title it opens. Drop "My" prefixes unless the product also has a shared version of the same thing.
- **Test it:** the longest label in German at the sidebar's fixed width; the collapsed rail, checking every icon is distinguishable without its label; 3 destinations versus 30 with nesting; the active item on a dark and on a brand-colored sidebar; a bottom tab bar at 320px with five translated labels.
- **Related:** [Tabs](#component-a-z.tabs) for views within one page; [Breadcrumb](#component-a-z.breadcrumb) for location in a hierarchy; [Menu bar](#component-a-z.menu-bar) for commands, not destinations.

**Field notes**

- Common sizes: a sidebar of 240 to 280px expanded, a rail of 56 to 72px collapsed, and items 32 to 36px tall on desktop. Wider than 280px and the nav starts competing with content.
- Make the active state carry at least two signals: a background fill plus a weight change, or a filled icon where the rest are outlined. Color alone disappears on a colored sidebar.
- Indent nested items so their text lines up with the parent's label text, not its icon (the icon width plus the gap). Stop at two levels in a sidebar; a third level belongs in page tabs.
- A collapsed rail needs a tooltip on every item, and groups should open as a flyout instead of expanding inside a 64px column.
- Count badges sit trailing, use tabular figures and cap at "99+". In the collapsed rail they become a dot on the icon.
- Bottom tab bars hold 3 to 5 destinations with a label under every icon. Labels that appear only on the active tab make people guess.
- Plan the breakpoints together: sidebar on large screens, rail on medium, bottom bar or drawer on small. Material 3 maps these to its window size classes (compact under 600dp, medium to 840dp, expanded above).
- In Figma, build Nav item with state and level as variants, the label as a text property and the icon as an instance swap, so filled and outlined icons can swap with state. Make collapsed a variant of the whole nav, not of each item, so the rail stays consistent.
- **Across systems:** Material 3 assigns the navigation bar, rail and drawer to window sizes, while Apple uses a tab bar on iPhone and a sidebar on iPad and Mac. Polaris and Atlassian both center their admin apps on a left sidebar with sections. The common lesson is that navigation is one information architecture rendered in several shapes, so design the tree first.

* **Composition:** SideNav → Section (with heading) → Item, and Group (a disclosure) → Item for nesting. Data-driven items keep the nav in sync with routes.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Names the nav landmark |
| `currentPath` | `string` | — | Drives `aria-current` and active styling |
| `items` | `NavItem[]` | — | Data-driven tree (or compose children) |
| `collapsed` / `onCollapsedChange` | `boolean` | `false` | Icon-only rail |
| `variant` | `"sidebar"`, `"rail"`, `"top"`, `"bottom-tabs"` | `"sidebar"` | Layout |
| Item `href` / `icon` / `badge` | `string` / `ReactNode` / `ReactNode` | — | Destination and adornments |
| Group `label` / `defaultOpen` | `string` / `boolean` | — / `false` | Nested section |

```tsx
<SideNav label="Main" currentPath={pathname} collapsed={collapsed} onCollapsedChange={setCollapsed}>
  <SideNav.Item href="/" icon={<HomeIcon />}>Home</SideNav.Item>
  <SideNav.Section heading="Workspace">
    <SideNav.Group label="Projects" icon={<FolderIcon />}>
      <SideNav.Item href="/projects/active">Active</SideNav.Item>
      <SideNav.Item href="/projects/archived">Archived</SideNav.Item>
    </SideNav.Group>
  </SideNav.Section>
</SideNav>
```

### Number input

*Also: stepper input, spin button, quantity input.* A field for numbers, often with increment and decrement buttons.

- **Use when:** small numeric values with a clear range (quantity, number of guests).
- **Avoid when:** the "number" is an identifier (card numbers, ZIP codes, phone): use a text Input with `inputmode="numeric"`. For large ranges where precision doesn't matter, consider a Slider.
- **Anatomy:** label, input, minus/plus buttons, unit suffix, helper text.
- **Variants and states:** with or without steppers; min, max and step; at min or max (button disabled), invalid.
- **Accessibility:** `role="spinbutton"` (native `input type="number"` has quirks, so many systems use a text input with `inputmode`). Up/Down change the value by one step, Page Up/Down by a larger step, and Home/End jump to min/max. See [APG Spinbutton](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/).
- **Pitfalls:** the scroll wheel changing values by accident; ignoring locale decimal separators (1,5 vs 1.5).
- **Writing it:** put the unit in the label or as a suffix ("Weight" with "kg" inside the field), never as placeholder text like "0". Error text states the range: "Enter a number from 1 to 12", not "Invalid value".
- **Test it:** the max value formatted as German currency ("1.234,56 €") at the field's width; the smallest size, where the steppers squeeze the value; at the minimum with decrement disabled beside a normal field; dark mode; a two-field form row at 320px.
- **Related:** [Input](#component-a-z.input) for numeric identifiers like ZIP codes; [Slider](#component-a-z.slider) for approximate values in a wide range.

**Field notes**

- Use tabular figures so the value doesn't jitter in width as it steps from 9 to 10 or 111 to 112.
- Size the field to the expected number of digits plus the unit, about 4 to 8 characters. A full-width field holding "2" looks empty.
- Choose the stepper layout by context. Split minus and plus on either side suits touch and quantities, with each button at least 40 to 44px. Stacked chevrons on the right suit dense desktop forms, but each half is often a 12 to 16px target.
- Keep the unit suffix muted and pinned to the right inside the field, so it doesn't move as digits are added.
- At a bound, disable only the stepper button that can't go further. The field and the other button stay fully active.
- Press-and-hold should repeat after about 300 to 500ms and then speed up. Without it, going from 1 to 40 means 39 taps.
- Left-align the value in a form field like any other input. Right-align only in tables, where columns of numbers need to line up by place value.
- In Figma, make one component with stepper layout (split, stacked, none) and state as variants, and the value and suffix as text properties, the suffix behind a boolean. Match its heights to Input so they line up in a row.
- **Across systems:** GOV.UK recommends a plain text input with a numeric keyboard over a native number field, because the native control caused usability and accessibility problems. Spectrum's NumberField stacks its buttons on desktop and moves minus and plus to either side on touch. That split is a good rule: precision layouts for pointers, spread-out targets for thumbs.

* **Composition:** Root → Decrement + Input + Increment, usually inside Field.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number` or `null` | `null` | `null` means empty |
| `onValueChange` | `(value) => void` | — | Called on change |
| `min` / `max` | `number` | — | Bounds |
| `step` / `largeStep` | `number` | `1` / `10` | Arrow and Page Up/Down increments |
| `formatOptions` | `Intl.NumberFormatOptions` | — | Currency, percent, units |
| `locale` | `string` | app locale | Decimal and grouping separators |
| `allowWheelScrub` | `boolean` | `false` | Scroll wheel changes value |
| `hideSteppers` | `boolean` | `false` | Remove the buttons |
| `required` / `disabled` / `invalid` | `boolean` | `false` | States |

```tsx
<NumberField label="Guests" min={1} max={12} value={guests} onValueChange={setGuests}>
  <NumberField.Decrement /><NumberField.Input /><NumberField.Increment />
</NumberField>
```

## P

### Pagination

*Also: pager.* Controls for moving between pages of a long set of results.

- **Use when:** people need to know where they are in a result set or return to a specific spot (tables, search results).
- **Avoid when:** people browse casually in a feed (infinite scroll or "Load more" may suit better).
- **Anatomy:** previous/next, page numbers with truncation, current page, optional page-size select, optional "Showing 21–40 of 312".
- **Variants and states:** full, compact ("Page 2 of 16"), simple prev/next only, "Load more".
- **Accessibility:** a `nav` labeled "Pagination"; links or buttons with clear names ("Page 3", "Next page"); current page has `aria-current="page"`. Move focus to the results when the page changes.
- **Pitfalls:** tiny number targets; disabled Prev on page 1 with no visual cue; page state not in the URL.
- **Writing it:** label the arrows "Previous" and "Next" in text on desktop, not "«" and "»" alone. Summaries use grouped numbers and the noun ("1,240 orders"), and when the total is unknown, say "Page 3" without "of".
- **Test it:** page 999 of 1,240 so every number button widens; one page and two pages; the full variant at 320px, where it should switch to compact; the current page on a dark surface; German "Zurück" and "Weiter" with the page-size select in one row.
- **Related:** [Data table](#component-a-z.data-table) it usually sits under; [Table](#component-a-z.table) for simple, smaller sets; [List](#component-a-z.list) for feeds that suit "Load more".

**Field notes**

- Keep the control a constant width by always rendering the same number of slots (first, ellipsis, three siblings, ellipsis, last is seven). If the slot count changes per page, "Next" jumps under the cursor while people click through.
- Number buttons are squares of 32 to 40px on desktop and 44px on touch, with a min width so "1" and "128" share a size.
- Show the current page with a fill or a border plus a weight change. A color change alone is too quiet in a row of numbers.
- On page 1, keep "Previous" in place at reduced emphasis. Removing it shifts the row, and people lose their rhythm.
- The ellipsis is plain text, never a button style. If it looks clickable, people will click it.
- Put the page-size select and summary at the start, page controls at the end, and align both to the table's edges. On long pages, repeat pagination above the results too.
- On mobile, drop the numbers and keep "Previous", "2 of 16" and "Next" with large targets.
- In Figma, build a Page item component with type (number, ellipsis, previous, next) and state as variants and the number as a text property, then assemble the full control as auto layout with the fixed slot count.
- **Across systems:** Carbon's pagination pairs an items-per-page select with a page select menu and arrows instead of numbered links, which scales to thousands of pages. GOV.UK can label Previous and Next with the titles of the neighboring pages for content series. Material 3 ships no pagination component, so its products tend toward scrolling and "Load more".

* **Composition:** a single component for most uses; parts (Prev, Pages, Next, PageSize, Summary) for custom layouts.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `page` / `defaultPage` | `number` | `1` | Current page |
| `onPageChange` | `(page) => void` | — | Called on navigation |
| `pageCount` | `number` | — | Total pages (or `total` + `pageSize`) |
| `siblingCount` | `number` | `1` | Pages shown around the current one |
| `pageSize` / `onPageSizeChange` | `number` | — | Shows a page-size select |
| `variant` | `"full"`, `"compact"`, `"simple"` | `"full"` | Numbers, "2 of 16", or prev/next only |
| `getPageHref` | `(page) => string` | — | Render real links |
| `summary` | `ReactNode` | — | e.g. "Showing 21–40 of 312" |
| `label` | `string` | `"Pagination"` | Nav landmark name |

```tsx
<Pagination
  page={page} pageCount={16} onPageChange={setPage}
  getPageHref={(p) => `?page=${p}`}
  summary={`Showing ${from}–${to} of ${total}`}
/>
```

### Popover

*Also: popup, flyout, overlay panel.* A small non-modal surface anchored to a trigger, holding rich or interactive content.

- **Use when:** showing extra content or quick controls in context (a filter panel, a profile preview, a quick edit).
- **Avoid when:** it's a single line of help text (Tooltip), a list of actions (Dropdown menu), or a task needing full attention (Dialog).
- **Anatomy:** trigger, surface, optional arrow, content, optional close button.
- **Variants and states:** placement (top, bottom, start, end) with collision handling; click or hover trigger.
- **Accessibility:** the trigger is a button with `aria-expanded`; the popover is labeled; Escape closes and returns focus; focus moves into it if it has interactive content. The native HTML `popover` attribute handles much of this.
- **Pitfalls:** hover-only triggers with interactive content (unusable on touch and keyboard); popovers clipped by overflow containers.
- **Writing it:** the title is a short noun phrase that names the task ("Filter orders", "Share link"), and the primary button is a verb ("Apply", "Copy link"). If changes apply as people make them, leave the button out, since a "Done" that saves nothing only adds a click.
- **Test it:** content taller than a 768px laptop viewport; the trigger at each edge and corner of the screen so it flips and shifts; the surface in dark mode over a dark page; 320px, where it should become a bottom sheet; the popover over a busy chart or photo.
- **Related:** [Tooltip](#component-a-z.tooltip) for a line of non-interactive help; [Dialog](#component-a-z.dialog) for tasks that need full attention; [Dropdown menu](#component-a-z.dropdown-menu) for a list of actions.

**Field notes**

- Offset the surface 4 to 8px from the trigger. With an arrow, keep it 8 to 12px wide and pointed at the trigger's center even when the surface shifts along the edge to stay on screen.
- Give popovers set widths (280, 320, 360px are common) with a max around 400px. Hugging content makes every popover a different size and lets a short title produce a cramped box.
- Align the start edge with the trigger for text buttons in toolbars, so it reads like a dropdown. Center it under icon buttons, where there's no edge to follow.
- Shadows vanish on dark surfaces. In dark mode, lift the popover with a lighter surface step and a 1px border instead of a heavier shadow.
- Animate from the trigger side: fade plus scale from about 0.96, 120 to 150ms in, and a faster 100ms out. A popover that grows from its own center looks detached from what opened it.
- Use 12 to 16px padding and add a close button only when nothing inside naturally ends the interaction. Clicking outside already closes it.
- Below about 600px, swap to a bottom sheet. A floating panel with an arrow has nowhere sensible to sit on a phone.
- In Figma, build the surface with a slot (or instance swap of a placeholder) for content, side as a variant for the arrow position, and the arrow behind a boolean. Keep width fixed in the component and let height hug.
- **Across systems:** Apple uses popovers with arrows on iPad and Mac and adapts them into sheets on iPhone. Material 3 has no general popover and splits the job between menus and rich tooltips, while Fluent calls it Popover and Atlassian calls it Popup. The names differ, but every system that ships one treats it as a non-modal surface that becomes a sheet on small screens.

* **Composition:** Root → Trigger + Portal → Content → Title, Arrow, Close. Tooltip, Dropdown menu, Select and Date picker use the same positioning primitive.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` | `false` | State |
| `modal` | `boolean` | `false` | Trap focus and block the page |
| `trigger` | `"click"`, `"hover"` | `"click"` | Hover only for non-essential previews |
| Content `side` | `"top"`, `"bottom"`, `"left"`, `"right"` | `"bottom"` | Placement |
| Content `align` | `"start"`, `"center"`, `"end"` | `"center"` | Alignment |
| Content `sideOffset` | `number` | `8` | Gap in px |
| Content `collisionPadding` | `number` | `8` | Space kept from viewport edges |
| Content `initialFocus` | `RefObject` or `false` | first focusable | Focus on open |
| Content `arrow` | `boolean` | `false` | Show a pointer |

```tsx
<Popover.Root>
  <Popover.Trigger render={<Button variant="secondary" iconStart={<FilterIcon />}>Filters</Button>} />
  <Popover.Content side="bottom" align="start">
    <Popover.Title>Filter orders</Popover.Title>
    <OrderFilters />
    <Popover.Close render={<Button size="sm">Apply</Button>} />
  </Popover.Content>
</Popover.Root>
```

### Progress

*Also: progress bar, progress indicator, meter (related).* A bar or ring showing how far a task has gone.

- **Use when:** a task takes more than a few seconds and progress can be measured (uploads, installs, multi-step processing).
- **Avoid when:** progress can't be measured and it's short (use a Spinner); for a static measurement like storage used, use a meter.
- **Anatomy:** track, fill, optional label and percentage, optional time remaining.
- **Variants and states:** linear vs. circular; determinate vs. indeterminate; in progress, success, error, paused.
- **Accessibility:** `progressbar` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and a label; announce completion. Static measurements use `meter`. See [APG Meter](https://www.w3.org/WAI/ARIA/apg/patterns/meter/).
- **Pitfalls:** fake progress that stalls at 99%; no error state; announcing every percent to screen readers.
- **Writing it:** the label says what's happening ("Uploading 3 files"), and the value is a percentage or a count ("2 of 5"). Time left is rounded and soft, "About 2 minutes left", and on completion the label switches to past tense: "Uploaded".
- **Test it:** 0%, 1%, 99% and 100%, checking each fill is visible and distinct; the small bar on dark and on brand surfaces; error and paused beside in-progress; a German label plus percentage on one line at 320px; a queue of 10 bars stacked in a list.
- **Related:** [Spinner](#component-a-z.spinner) for short waits that can't be measured; [Skeleton](#component-a-z.skeleton) while content loads; [Stepper](#component-a-z.stepper) for steps in a process.

**Field notes**

- Show a sliver of fill as soon as work starts, even at 1%. An empty track looks like nothing is happening.
- Never let the fill go backward, and ease each jump over 200 to 300ms. A study by Chris Harrison and colleagues found bars that speed up toward the end feel faster than linear ones, so if you smooth anything, save the acceleration for the finish.
- A 4px bar suits most places and 8px suits a page-level task. Rings use a 2 to 4px stroke. Round both ends of the track and fill, or the fill looks chopped off.
- Indeterminate bars loop at about 1.5 to 2 seconds. Faster reads as frantic, slower reads as stalled.
- The fill needs 3:1 contrast against the track, and the track needs to be visible against the surface. Pale gray on white often fails on a bright laptop.
- Hold the success state for about a second before dismissing, so people see it finish. Errors stay until acknowledged and keep the fill where it stopped, in the danger color.
- Use rings in tight spots like file rows and buttons; use bars wherever there's a label, because text fits beside a bar and has nowhere to go in a 24px ring.
- In Figma, don't make 0, 25, 50 and 100 variants. Make the fill a child frame that designers resize (or bind its width to a number variable), with shape, size and tone as the only variants.
- **Across systems:** Material 3's updated linear indicator leaves a gap between fill and track and adds a stop dot at the end. Carbon's progress bar has explicit active, finished and error statuses, which helps product teams stop inventing their own end states. Both point to the same lesson: the end states matter as much as the bar.

* **Composition:** Root → Label + Track → Indicator, plus Value text. Meter is a sibling component for static measurements.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` or `null` | `null` | `null` is indeterminate |
| `max` | `number` | `100` | Upper bound |
| `label` | `string` | required | What is progressing |
| `formatValue` | `(value, max) => string` | percent | Text for Value and `aria-valuetext` |
| `shape` | `"linear"`, `"circular"` | `"linear"` | Bar or ring |
| `size` | `"sm"`, `"md"`, `"lg"` | `"md"` | Thickness or diameter |
| `tone` | `"default"`, `"success"`, `"danger"` | `"default"` | End states |
| Meter `low` / `high` / `optimum` | `number` | — | Thresholds for meters |

```tsx
<Progress.Root value={uploaded} max={total}>
  <Progress.Label>Uploading 3 files</Progress.Label>
  <Progress.Value>{(v) => `${Math.round((v / total) * 100)}%`}</Progress.Value>
  <Progress.Track><Progress.Indicator /></Progress.Track>
</Progress.Root>
```

## R

### Radio group

*Also: radio buttons, option group.* A set of options where exactly one can be chosen.

- **Use when:** choosing one of 2–6 options and people benefit from seeing them all at once.
- **Avoid when:** there are many options (Select or Combobox), or several can be chosen (Checkbox).
- **Anatomy:** group label (legend), radios, option labels, optional descriptions.
- **Variants and states:** vertical vs. horizontal, card-style radios ("tiles"); unselected, selected, focus, disabled, invalid.
- **Accessibility:** native `input type="radio"` sharing a `name`, inside `fieldset`/`legend`. Tab enters the group once; arrow keys move and select. See [APG Radio group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/).
- **Pitfalls:** no default when one is clearly sensible (or a default that biases a sensitive choice); using radios, which can't be unselected, for optional questions.
- **Writing it:** the legend is a short noun or a question ("Billing cycle", "How often should we email you?"). Option labels are parallel and short, descriptions carry the consequence ("$120 per seat, 2 months free"), and optional questions get an explicit "None" or "Not sure" option.
- **Test it:** two-line German labels with descriptions in a horizontal group; card radios at 320px, stacking to one column; 2 options versus 7; invalid, disabled and selected side by side; the selected dot in dark mode.
- **Related:** [Checkbox](#component-a-z.checkbox) when several can be chosen; [Select](#component-a-z.select) for long option sets; [Segmented control](#component-a-z.segmented-control) for switching views, not answering a question.

**Field notes**

- Make the circle 16 to 20px with an inner dot around 40 to 50% of its diameter, and give each option a hit area of at least 24px tall, including the label.
- Align the circle with the first line of a multi-line label, centered on that line's height. Centering it on the whole text block makes it float between lines.
- Stack options vertically. Go horizontal only for two or three very short options like "Yes" and "No"; a horizontal row of long labels is hard to scan and wraps badly.
- Space plain options 8 to 12px apart and options with descriptions about 16px, so each description clearly belongs to the label above it.
- On card radios, mark selection with a 2px border plus a light tint, and keep the radio circle visible in the card. The circle is what says "pick one," which tells radio cards apart from checkbox cards.
- In dark mode, keep the selected state as a filled circle with the dot in the surface color, the same construction as light mode. Inverting it to a hollow ring makes it look unselected.
- Disable the whole option, label included. A dimmed circle beside full-contrast text looks like a rendering bug.
- In Figma, make Radio a component with checked and state as variants, the label and description as text properties, and the description behind a boolean. Build the group as auto layout and the card variant as a separate component that wraps a Radio instance.
- **Across systems:** GOV.UK uses unusually large radios with large click targets, built for every kind of user on every device. iOS has no radio control at all, so single choice is a list with a checkmark, while macOS still has radio buttons. If your product spans web and iOS, the checkmark list is the pattern that crosses over.

* **Composition:** RadioGroup → Radio. The group owns the value and arrow-key behavior; individual radios never manage state.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| Group `legend` | `string` | required | Group label |
| Group `value` / `defaultValue` | `string` | — | Selected option |
| Group `onValueChange` | `(value) => void` | — | Called on selection |
| Group `name` | `string` | generated | Form field name |
| Group `orientation` | `"vertical"`, `"horizontal"` | `"vertical"` | Layout |
| Group `variant` | `"default"`, `"card"` | `"default"` | Tile-style radios |
| Group `required` / `disabled` / `invalid` | `boolean` | `false` | States |
| Radio `value` | `string` | required | Option value |
| Radio `label` / `description` | `ReactNode` | — | Text |
| Radio `disabled` | `boolean` | `false` | Single option disabled |

```tsx
<RadioGroup legend="Billing cycle" value={cycle} onValueChange={setCycle} variant="card">
  <Radio value="monthly" label="Monthly" description="$12 per seat" />
  <Radio value="yearly" label="Yearly" description="$120 per seat, 2 months free" />
</RadioGroup>
```

### Rating

*Also: star rating.* A control for giving or displaying a score on a small scale.

- **Use when:** collecting quick feedback or showing an average score.
- **Avoid when:** you need nuanced feedback; pair with a text field.
- **Anatomy:** set of symbols (stars), optional value label, optional count of ratings.
- **Variants and states:** read-only vs. interactive, half-steps, sizes; hover preview.
- **Accessibility:** interactive ratings are a radio group ("3 stars" per option); read-only ones have a text equivalent ("4.5 out of 5, 210 reviews").
- **Pitfalls:** hover-only preview; no way to clear a rating.
- **Writing it:** read-only ratings show the average to one decimal and the count ("4.5 (210 reviews)"), shortening large counts to "2.1k". Interactive ratings label the ends of the scale ("Poor", "Excellent") and confirm with "Thanks for rating" instead of a silent change.
- **Test it:** an average of 4.3 rendering a partial star; zero ratings, which should say "No reviews yet" instead of five empty stars; the smallest size inside a dense product card with its count; empty stars in dark mode; a 10-point scale at 320px.
- **Related:** [Radio group](#component-a-z.radio-group), which an interactive rating is underneath; [Slider](#component-a-z.slider) for a continuous scale.

**Field notes**

- Display and input need different sizes. A read-only rating can be 12 to 16px stars with 2px gaps; an interactive one needs each star to be a 44px touch target, so it's 24 to 32px stars with more space.
- Empty stars are an outline or a muted fill in the same shape. Swapping to a different glyph for empty makes the row look uneven.
- Gold or amber is the convention for filled stars. Avoid brand red or green: red reads as an error and green as a pass or fail grade.
- For read-only, show partial fills by clipping the star at the exact percentage, or round to the nearest half and put the exact number beside it. Never round a 4.3 up to a full 5.
- Hover preview fills up to the pointer and returns to the saved value on leave. On touch there's no preview, so a tap commits immediately and the confirmation copy matters more.
- Five stars collect lopsided data: most ratings land at 5 or 1. YouTube dropped five stars for thumbs up and down for this reason, so for quick feedback, a two-option rating is often enough.
- In Figma, make a Star component with empty, half and full variants, then a Rating component whose value is a variant (0 to 5 in half steps is 11 variants) and size as another. The count is a text property behind a boolean.
- **Across systems:** most general systems, Material 3 and Carbon among them, don't ship a rating component, so it usually lives in commerce and review products. That absence is a hint: build it only when ratings are central to the product, and keep it simple when you do.

* **Composition:** a single component that renders a radio group internally (interactive) or text plus icons (read-only).

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number` | `0` | Current score |
| `onValueChange` | `(value) => void` | — | Called on rate |
| `max` | `number` | `5` | Scale size |
| `allowHalf` | `boolean` | `false` | Half steps |
| `readOnly` | `boolean` | `false` | Display mode |
| `count` | `number` | — | Number of ratings (read-only) |
| `label` | `string` | required | Accessible name |
| `getLabel` | `(n) => string` | `"n stars"` | Per-option text |
| `size` | `"sm"`, `"md"`, `"lg"` | `"md"` | Symbol size |

```tsx
<Rating label="Rate this article" value={score} onValueChange={setScore} />
<Rating readOnly value={4.5} count={210} />
```

## S

### Search

*Also: search field, search bar.* An input for finding content by keyword, usually with suggestions and a results view.

- **Use when:** a product has more content than navigation can expose.
- **Avoid when:** n/a, but scope it: say what it searches ("Search orders").
- **Anatomy:** search landmark, input with search icon, clear button, optional scope selector, suggestions popup (Combobox), submit.
- **Variants and states:** global vs. local filter, instant vs. on submit, expanding icon-to-field; empty, typing, loading, results, no results.
- **Accessibility:** wrap in a `search` landmark (or `role="search"`); `input type="search"` with a label (visually hidden is fine); suggestions follow the Combobox pattern; announce result counts.
- **Pitfalls:** searching only titles; no-results states that offer no help; losing the query when people go back.
- **Writing it:** the placeholder names the scope ("Search orders", "Search 2,340 files") and never ends in an ellipsis that reads like it's still loading. No-results copy repeats the query and offers a next step: "No results for “invioce”. Check the spelling or search all workspaces."
- **Test it:** a 60-character query in the narrowest field; the German placeholder at the smallest size with the clear button showing; the collapsed icon-only version beside the expanded one in a crowded header; zero results, one result and 10,000 results; the field on a dark header and on a brand-colored hero.
- **Related:** [Combobox](#component-a-z.combobox) when the suggestions are the value; [Command palette](#component-a-z.command-palette) for actions as well as content; [Input](#component-a-z.input) for plain text entry.

**Field notes**

- The magnifying glass sits on the left in left-to-right languages and is decoration, so it gets the muted icon color. Put the clear button on the right and only show it once there's text; a permanent X looks like a close button for the whole bar.
- Size the field to the queries people type, around 240 to 400px on desktop. A global search stretched across a 1440px header invites long queries the results can't honor, and a 160px one cuts off "Search invoices" in German.
- Header search and page filters should look different. A pill or filled field reads as global search; a bordered field in the page toolbar reads as "filter this list". When both appear on one screen, people need to tell them apart at a glance.
- On mobile, tapping search should take over the screen: field pinned at the top, recent searches below, a text "Cancel" on the right (iOS) or a back arrow on the left (Android). Keeping the old page visible under a tiny dropdown fails at 320px.
- Show a loading state inside the field (a 16px spinner in the clear button's slot) and keep the old results dimmed instead of blanking the list. Blanking on every keystroke makes the page flicker.
- Highlight the matched characters in suggestions with weight (semibold), not color. Color highlights disappear in dark mode and clash with link styling.
- In Figma, make one component with a state variant (empty, typing, loading, filled) and size variant, the placeholder and value as text properties, and the scope selector and leading icon as booleans. Build the suggestions panel as a separate component with a slot for rows, so recent, suggested and grouped results reuse it.
- **Across systems:** Material 3 splits it into a search bar (the resting pill) and a search view (the expanded full-screen or docked state), which is a useful way to design the two moments separately. Apple HIG puts the search field in the navigation bar with an optional scope bar of segments below it. Carbon offers search in several sizes plus an expandable icon variant for toolbars, which shows how much of search design is about where it lives.

* **Composition:** SearchField (Input + icon + clear) is the base; SearchCombobox adds the suggestion popup using the Combobox props; results pages own the rest.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Accessible name (visually hidden by default) |
| `value` / `defaultValue` | `string` | `""` | Query |
| `onValueChange` | `(value) => void` | — | Called while typing |
| `onSubmit` | `(value) => void` | — | Called on Enter |
| `debounceMs` | `number` | `0` | Delay before `onValueChange` |
| `placeholder` | `string` | `"Search"` | Hint, not a label |
| `scope` / `onScopeChange` | `string` | — | Optional scope selector |
| `loading` | `boolean` | `false` | Spinner in the field |
| `size` | `"sm"`, `"md"`, `"lg"` | `"md"` | Height |

```tsx
<SearchField label="Search orders" value={q} onValueChange={setQ} onSubmit={runSearch} debounceMs={250} />
```

### Segmented control

*Also: toggle group, button toggle group, tab switcher.* A compact row of connected buttons where one option is selected.

- **Use when:** switching between 2–5 views or modes of the same content (Day / Week / Month, List / Grid).
- **Avoid when:** options are form answers (Radio group) or separate content areas (Tabs).
- **Anatomy:** track, segments (label and/or icon), selected indicator.
- **Variants and states:** single vs. multi-select, icon-only, full width; segment hover, selected, focus, disabled.
- **Accessibility:** implement as a radio group (single select) or toggle buttons with `aria-pressed` (multi). Icon-only segments need labels.
- **Pitfalls:** labels that truncate; using it for navigation that changes the URL (that's Tabs).
- **Writing it:** one or two words per segment, parallel in form ("Day", "Week", "Month" or "List", "Board"), sentence case, no verbs. If labels need more than about 12 characters each, the options don't belong in a segmented control.
- **Test it:** the longest label set in German at the smallest size; five segments at 320px wide; icon-only beside text-only segments in the same toolbar; the selected segment on a dark surface and on a tinted card; a disabled segment next to the selected one.
- **Related:** [Tabs](#component-a-z.tabs) for separate content areas; [Radio group](#component-a-z.radio-group) for form answers; [Toggle button](#component-a-z.toggle-button) for a single on/off.

**Field notes**

- Make every segment the same width, set by the longest label. Content-hugging segments make the selected indicator jump in size as it moves, and the control looks uneven.
- The selected indicator is a raised "thumb" on a recessed track: track one step darker than the surface, thumb one step lighter, with a 1px shadow or border. Inset the thumb 2px from the track so the radii nest (outer radius equals inner radius plus inset).
- Animate the thumb sliding between segments at 150 to 250ms with an ease-out curve. A cross-fade loses the sense of a single moving selection, which is the whole metaphor.
- Hide dividers between segments, and hide the divider on both sides of the selected one. Dividers that run into the thumb look like a rendering bug.
- Keep it under five segments on mobile; at 320px each of five segments gets about 56px, which fits a short word or an icon. Past that, switch to a Select.
- Match its height to buttons and inputs at the same size so it sits in a toolbar row without nudging.
- In Figma, build the segment as its own component (state variant, label text property, icon instance swap behind a boolean) and the control as an auto layout frame with fill-container segments. A count variant (2 to 5) on the parent keeps instance overrides cleaner than detaching.
- **Across systems:** Apple HIG treats segmented controls as a core control and uses them for view switching and filters. Material 3 calls the pattern segmented buttons, supports single and multi select, and marks selection with a checkmark as well as a fill. Carbon calls it a content switcher, which states the intended use in the name: switching views of the same content.

* **Composition:** SegmentedControl → Item. Same shape as RadioGroup, styled as connected buttons.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Group name |
| `value` / `defaultValue` | `string` or `string[]` | — | Selected segment(s) |
| `onValueChange` | `(value) => void` | — | Called on change |
| `selectionMode` | `"single"`, `"multiple"` | `"single"` | Radio or toggle behavior |
| `size` | `"sm"`, `"md"`, `"lg"` | `"md"` | Height |
| `fullWidth` | `boolean` | `false` | Segments share the width |
| Item `value` | `string` | required | Segment id |
| Item `icon` / `label` | `ReactNode` / `string` | — | `label` required when icon-only |
| Item `disabled` | `boolean` | `false` | Not selectable |

```tsx
<SegmentedControl label="View" value={view} onValueChange={setView}>
  <SegmentedControl.Item value="list" icon={<ListIcon />} label="List" />
  <SegmentedControl.Item value="grid" icon={<GridIcon />} label="Grid" />
</SegmentedControl>
```

### Select

*Also: dropdown, picker, select menu.* A control that opens a list of options so people can choose one (sometimes several).

- **Use when:** choosing one from about 5–15 known options where space is tight.
- **Avoid when:** there are fewer than \~5 options (Radio group shows them all), or very many (Combobox lets people type).
- **Anatomy:** label, trigger showing the value, chevron, Listbox popup, options, optional groups.
- **Variants and states:** native vs. custom, sizes, with icons in options; placeholder, open, selected, disabled, invalid.
- **Accessibility:** the native `select` is the most robust, especially on mobile. Custom selects follow the select-only combobox pattern: Space/Enter/Down opens, type-ahead jumps, Escape closes. See [APG Select-only combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/).
- **Pitfalls:** custom selects with no type-ahead; long lists without search; a placeholder like "Select…" that can be submitted as a value.
- **Writing it:** the label names the thing ("Role", "Country"), and the placeholder says what to do ("Choose a role"), never a fake option like "--". Option text is short nouns in a predictable order (alphabetical, or by frequency with the order explained), and the trigger shows the selected option exactly as it reads in the list.
- **Test it:** the longest option translated into German in the narrowest trigger; a list of 3 options and a list of 80; the open popup near the bottom of the viewport and at 320px wide; placeholder, filled, invalid and disabled triggers side by side; the trigger on a dark surface with the popup open over it.
- **Related:** [Combobox](#component-a-z.combobox) when people need to type; [Radio group](#component-a-z.radio-group) for five or fewer options; [Dropdown menu](#component-a-z.dropdown-menu) for actions instead of values.

**Field notes**

- A select trigger must look like a field, with the input's border, height and padding plus a chevron. Styled as a button, it reads as an action and people skip it in forms.
- Make the popup at least as wide as the trigger, and let it grow wider for long options instead of truncating. Truncated options are the most common select bug in real products.
- Cap the popup at about 7 to 9 visible options (roughly 300px), then scroll. Show a partial option at the bottom edge so it's obvious the list scrolls.
- Mark the selected option with a checkmark in a reserved leading or trailing column, and keep that column empty for unselected rows so labels don't shift.
- The chevron is about 16px, muted, and stays pointing down. Flipping it when open is fine, but don't animate it longer than 150ms.
- On mobile, the native picker (iOS wheel or bottom sheet, Android dialog) is usually the better design. A custom desktop popup squeezed into a phone screen is hard to tap and hard to dismiss.
- In Figma, build the trigger with state variants (placeholder, filled, open, invalid, disabled) and a value text property, and build the menu as a separate component with an option slot or repeated option instances. Keeping trigger and menu apart lets designers show the open state without a giant variant matrix.
- **Across systems:** GOV.UK tells teams to avoid selects where possible and test radios first, because many users struggle with them. Apple HIG splits the idea into pop-up buttons (choose a value) and pull-down buttons (choose an action) on macOS. Carbon keeps a native Select alongside a custom Dropdown, which reflects the tradeoff between robustness and styling control.

* **Composition:** Root → Label + Trigger (Value + Icon) + Popup → Group → Item (ItemText, ItemIndicator). The popup reuses the Listbox parts.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` or `string[]` | `null` | Selection |
| `onValueChange` | `(value) => void` | — | Called on selection |
| `items` | `{ value, label }[]` | — | Data-driven options (or compose Items) |
| `multiple` | `boolean` | `false` | Multi-select |
| `name` | `string` | — | Native form submission |
| `open` / `onOpenChange` | `boolean` | — | Popup state |
| `required` / `disabled` / `invalid` | `boolean` | `false` | States |
| Value `placeholder` | `string` | — | Shown when empty; never submitted |
| Item `value` / `disabled` | `string` / `boolean` | — | Option |

```tsx
<Select.Root value={role} onValueChange={setRole} name="role">
  <Select.Label>Role</Select.Label>
  <Select.Trigger><Select.Value placeholder="Choose a role" /></Select.Trigger>
  <Select.Popup>
    <Select.Item value="viewer">Viewer</Select.Item>
    <Select.Item value="editor">Editor</Select.Item>
    <Select.Item value="admin">Admin</Select.Item>
  </Select.Popup>
</Select.Root>
```

### Skeleton

*Also: skeleton loader, placeholder, shimmer.* Gray shapes that mimic the layout of content while it loads.

- **Use when:** the layout is known and loading takes more than a moment (lists, cards, profiles).
- **Avoid when:** loading is near-instant (it flashes) or the layout is unknown (Spinner).
- **Anatomy:** shapes for text lines, avatars, media; optional shimmer animation.
- **Variants and states:** text, circle, rectangle; static vs. animated.
- **Accessibility:** hide skeleton shapes from assistive tech and mark the region `aria-busy="true"`, with a visually hidden "Loading" message. Respect reduced motion (no shimmer).
- **Pitfalls:** skeletons that don't match the real layout, causing a layout jump; skeletons that never resolve on error.
- **Writing it:** skeletons have no text of their own, so the nearby copy does the work: keep real headings and labels visible ("Recent orders") and skeleton only the data. After about 10 seconds, swap to a message with a way out: "Still loading. Refresh or try again later."
- **Test it:** the skeleton and the loaded screen toggled back and forth to spot any jump; dark mode and a tinted card so the shapes stay visible without glaring; a list skeleton of 3 rows against real data with 0 and 50 rows; 320px wide where real text wraps to two lines; the shimmer on a large table to check it doesn't feel like flashing.
- **Related:** [Spinner](#component-a-z.spinner) when the layout is unknown; [Progress](#component-a-z.progress) when the duration is measurable; [Empty state](#component-a-z.empty-state) for what shows if the data comes back empty.

**Field notes**

- Draw text skeletons at the cap height of the text they replace (about 8 to 10px tall for 14px text), with line spacing matching the real line height. Bars as tall as the line box look chunky and make the swap jumpy.
- Vary line lengths (100%, 90%, 60%) and keep the last line shorter. Identical full-width bars read as a wireframe.
- Use one low-contrast neutral, about 6 to 10% of the text color on the surface. In dark mode, lighten the surface instead of darkening, and turn the shimmer highlight down; bright shimmer on black is the most distracting thing on the page.
- Run the shimmer as one gradient sweep across the whole region, left to right, about 1.5 to 2 seconds per cycle. Separate shimmers per shape fall out of sync and look busy.
- Don't skeleton things that are already known: headings, buttons, navigation, filter bars. Only the parts waiting on data should change.
- Avoid skeletons for loads under about 300ms. A skeleton that appears and vanishes in a blink is worse than a brief blank.
- In Figma, build a few primitives (text line, circle, rectangle) and then a skeleton variant on each real component, such as a "loading" boolean on the list row or card. A skeleton drawn from the real component's auto layout can't drift from its shape.
- **Across systems:** Carbon ships skeleton states for many of its components, and Polaris has page-level skeletons (SkeletonPage, SkeletonBodyText, SkeletonDisplayText). Material 3 doesn't define a skeleton component at all and leans on progress indicators. Systems that tie skeletons to real components get layouts that match.

* **Composition:** primitives compose into component-shaped skeletons. The best systems ship skeleton variants of their own components (`<List.Skeleton rows={5} />`) so the shape always matches.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `shape` | `"text"`, `"circle"`, `"rect"` | `"text"` | Placeholder shape |
| `width` / `height` | `number` or `string` | fills | Dimensions |
| `lines` | `number` | `1` | Text lines (last one shorter) |
| `animated` | `boolean` | `true` | Shimmer; off under reduced motion |
| Root `loading` | `boolean` | required | Swap skeleton for content |
| Root `label` | `string` | `"Loading"` | Announced while busy |

```tsx
<Skeleton.Root loading={isLoading} label="Loading team">
  <List.Skeleton rows={5} withAvatar />
  <TeamList members={members} />
</Skeleton.Root>
```

### Slider

*Also: range, range slider.* A control for choosing a value (or a range) by dragging along a track.

- **Use when:** the exact value matters less than the relative position, and immediate feedback helps (volume, brightness, price range filters).
- **Avoid when:** precise values are needed; pair with a number input or use one instead.
- **Anatomy:** track, filled range, thumb (one or two), optional ticks and labels, value tooltip or input.
- **Variants and states:** single vs. range, continuous vs. stepped, horizontal vs. vertical; thumb hover, focus, dragging, disabled.
- **Accessibility:** `role="slider"` (or native `input type="range"`) with min, max, value and `aria-valuetext` for readable values ("$40"). Arrow keys step; Page Up/Down jump; Home/End go to the ends. See [APG Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/).
- **Pitfalls:** thumbs too small to grab on touch; range thumbs that can cross; no typed entry.
- **Writing it:** the label names the setting ("Volume", "Price range"), and the value is formatted the way people say it: "$40 to $200", "75%", "3 bedrooms". Min and max labels at the ends say what the extremes mean when the numbers don't ("Quiet", "Loud").
- **Test it:** the value label at the max ("$10,000+") in German number format; the smallest size on a 320px screen with both range thumbs pushed together; dark mode and a colored surface for the filled range against the track; a stepped slider with 3 marks and one with 20; disabled beside enabled in the same filter panel.
- **Related:** [Number input](#component-a-z.number-input) for exact values; [Progress](#component-a-z.progress) for a read-only bar; [Rating](#component-a-z.rating) for a few discrete scores.

**Field notes**

- The visible thumb can be 16 to 20px, but the touch target should be 44px or more. Draw the target in your specs so engineering doesn't shrink it to the visual.
- Keep the track thin (4 to 6px) and make the filled range the accent color with the unfilled track a neutral. A thick track competes with the thumb, and two strong colors hide which side is "on".
- Show the value in a label above the thumb while dragging on touch, since the finger covers the thumb. On desktop, a static readout beside the slider is calmer than a floating bubble.
- For ranges, put the selected values in text above the track ("$40 to $200") and consider two small number inputs below. Dragging two thumbs to exact numbers is frustrating.
- Use marks only when the steps are few (under about 10) and meaningful. Dense ticks look like a ruler and promise more precision than the control has.
- A vertical slider is rare outside audio and video. On web layouts, it scrolls the page more often than it moves the thumb on touch.
- In Figma, set the track as an auto layout frame and expose the value as a number in a variant (0, 25, 50, 75, 100 is enough for mockups), with thumb state as a separate nested component. Booleans for marks, labels and the value readout keep the variant count down.
- **Across systems:** Carbon pairs its slider with a text input by default, which says precise entry should be built in. Apple HIG allows icons at each end of the track (a small and a large speaker for volume) to explain the range without words. Material 3 shows a value indicator label on the thumb while dragging, and on discrete sliders it shows stop indicators.

* **Composition:** Root → Track → Range + Thumb (one per value), plus optional Marks and Output.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Accessible name |
| `value` / `defaultValue` | `number` or `number[]` | `min` | Array for ranges |
| `onValueChange` | `(value) => void` | — | Called while dragging |
| `onValueCommit` | `(value) => void` | — | Called on release |
| `min` / `max` / `step` | `number` | `0` / `100` / `1` | Scale |
| `largeStep` | `number` | `10` | Page Up/Down increment |
| `minStepsBetweenThumbs` | `number` | `0` | Keeps range thumbs apart |
| `orientation` | `"horizontal"`, `"vertical"` | `"horizontal"` | Direction |
| `getAriaValueText` | `(value) => string` | — | e.g. "$40" |
| `marks` | `{ value, label }[]` | — | Tick labels |
| Thumb `label` | `string` | — | Name per thumb in ranges |

```tsx
<Slider.Root label="Price" value={range} onValueChange={setRange} onValueCommit={applyFilter} min={0} max={500} step={10}
  getAriaValueText={(v) => `$${v}`}>
  <Slider.Track><Slider.Range /></Slider.Track>
  <Slider.Thumb label="Minimum price" /><Slider.Thumb label="Maximum price" />
  <Slider.Output />
</Slider.Root>
```

### Spinner

*Also: loader, loading indicator, activity indicator.* An animated indicator that something is happening, with unknown duration.

- **Use when:** waiting a short, unknown time (under \~10 seconds) for something to load or finish.
- **Avoid when:** progress is measurable (Progress) or the layout is known (Skeleton).
- **Anatomy:** animated ring or dots, optional label.
- **Variants and states:** sizes; inline (inside a button) vs. page-level.
- **Accessibility:** provide a text label ("Loading results"), announce it once with `role="status"` instead of on a loop; respect reduced motion with a slower or static fallback.
- **Pitfalls:** full-page spinners for partial updates; spinners that appear for 50ms and flash (delay showing them by \~300ms).
- **Writing it:** when a label shows, it says what's loading in present tense: "Loading results", "Saving changes". Drop the ellipsis animation and skip "Please wait"; after about 10 seconds, update the text with something useful ("This is taking longer than usual").
- **Test it:** every size in dark mode and on a brand-colored button; the spinner inside the smallest button beside a non-loading one so the width holds; a page with three spinners at once to see if they should be one; the label in German under a page-level spinner at 320px; the reduced-motion fallback next to the animated one.
- **Related:** [Skeleton](#component-a-z.skeleton) when the layout is known; [Progress](#component-a-z.progress) when the amount is measurable; [Button](#component-a-z.button) for the loading state on an action.

**Field notes**

- Size spinners to the text they sit with: 16px in buttons and inline text, 24px in cards and panels, 32 to 48px for a whole page region. A 48px spinner in a 200px card feels like an error.
- Use a ring with a 2px stroke at 16px and about 3 to 4px at 32px or larger, with the arc covering 25 to 75% of the circle. A full circle with a gap reads as a broken icon.
- One rotation every 0.7 to 1 second on a linear curve. Faster feels anxious; slower feels stuck. Material's indeterminate indicator also grows and shrinks the arc, which reads as busier and suits larger sizes better.
- Color it with the text or icon color it replaces, not the brand accent. Inside a primary button it inherits the label color; on its own it uses a muted foreground.
- One spinner per region. Several at once look broken; a single spinner over the area, or a skeleton, says the same thing calmer.
- In a button, swap the label for the spinner but keep the button's width, or keep the label and replace the leading icon. Collapsing the button to the spinner's width makes the row jump.
- In Figma, build it as one component with a size variant and a tone variant (default, inverse) and a frame rotated to show the arc. Use a prototype "after delay" loop or a smart-animate rotation only in prototype files, not in the library.
- **Across systems:** Apple uses an activity indicator of spokes rather than an arc, and Material uses an indeterminate circular progress indicator, so the shape itself signals platform. Carbon separates a page-level Loading from InlineLoading, which also covers the success and error text after the wait ends. That split is worth copying: the inline case almost always needs a finish state.

* **Composition:** leaf; Button uses it internally for `loading`, so teams rarely place it by hand inside controls.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Loading"` | Announced text |
| `size` | `"xs"`, `"sm"`, `"md"`, `"lg"` | `"md"` | Diameter |
| `delayMs` | `number` | `300` | Wait before showing, avoids flashes |
| `tone` | `"default"`, `"inverse"` | `"default"` | Inverse for dark surfaces |

```tsx
<Spinner label="Loading results" delayMs={300} />
```

### Stepper

*Also: steps, progress steps, wizard steps.* An indicator of progress through a multi-step process, sometimes navigable.

- **Use when:** a task is split into a few ordered steps (checkout, onboarding, setup).
- **Avoid when:** the steps aren't truly sequential, or there are more than \~6 steps (group them).
- **Anatomy:** steps with number or icon, labels, connectors, current, completed and upcoming states, optional descriptions.
- **Variants and states:** horizontal vs. vertical, linear (must go in order) vs. non-linear; step states: upcoming, current, complete, error, disabled.
- **Accessibility:** an ordered list; the current step has `aria-current="step"`; completed and error states have text, not just icons. Steps that are links behave as links.
- **Pitfalls:** step labels that are numbers only; letting people jump ahead to steps that depend on earlier ones.
- **Writing it:** step titles are short nouns for what the step is about ("Account", "Billing", "Review"), parallel and sentence case, under about 15 characters. Show the count in words near the page heading, "Step 2 of 4", and keep titles the same in the stepper and on each step's page.
- **Test it:** all titles in German at 320px wide; three steps beside seven steps; every state (upcoming, current, complete, error, disabled) in one row; dark mode where the connector line and upcoming circles are lowest contrast; a vertical stepper with long descriptions on one step only.
- **Related:** [Progress](#component-a-z.progress) for a continuous amount; [Tabs](#component-a-z.tabs) when sections aren't ordered; [Breadcrumb](#component-a-z.breadcrumb) for location in a hierarchy.

**Field notes**

- Use the step number in the circle for upcoming and current, and a checkmark for complete. An error replaces the number with an alert icon and colors the circle, but keep the title visible so people know which step to fix.
- The current step needs the most emphasis: filled circle, bold title. Complete steps get a quieter fill, upcoming steps an outline and muted text. If complete and current look the same, people lose their place.
- Connectors fill in as steps complete, and the fill stops at the current step's circle. A connector filled past the current step implies progress that hasn't happened.
- Horizontal steppers stop fitting below about 600px wide. On mobile, collapse to "Step 2 of 4: Billing" with a thin progress bar, or switch to vertical.
- Circles of 24 to 32px with 12 to 14px numerals sit comfortably; the label goes below (horizontal) or to the right (vertical). Center labels under circles only when they're short, or the first and last overhang the container.
- In Figma, build the step as its own component with a status variant and title and description text properties, and the connector as a separate component with filled and empty variants. Assemble the stepper as auto layout with fill-container connectors so the line stretches when you add a step.
- Watch the name. On Apple platforms, a stepper is the plus and minus control for adjusting a number, so "Stepper" in a shared library confuses iOS designers. Many teams name the progress version "Steps" or "Progress steps".
- **Across systems:** Carbon calls this a progress indicator and supports horizontal and vertical layouts. GOV.UK advises testing forms without a progress indicator first, since many forms are simple enough that one adds noise, and uses a task list pattern for non-linear work. Material 2 had a stepper, but Material 3 doesn't include one.

* **Composition:** Stepper → Step (Indicator, Title, Description) with Separators between. The form content lives outside; the stepper only shows and controls position.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `currentStep` / `defaultStep` | `number` | `0` | Active step index |
| `onStepChange` | `(index) => void` | — | Makes steps navigable |
| `orientation` | `"horizontal"`, `"vertical"` | `"horizontal"` | Layout |
| `linear` | `boolean` | `true` | Prevent jumping ahead |
| Step `title` | `string` | required | Step name |
| Step `description` | `ReactNode` | — | Secondary text |
| Step `status` | `"upcoming"`, `"current"`, `"complete"`, `"error"` | derived | Override computed status |
| Step `href` | `string` | — | Step as a link |

```tsx
<Stepper currentStep={step} onStepChange={setStep} linear>
  <Stepper.Step title="Account" status="complete" />
  <Stepper.Step title="Billing" status="current" />
  <Stepper.Step title="Review" />
</Stepper>
```

### Switch

*Also: toggle, toggle switch.* A control that turns a setting on or off, taking effect immediately.

- **Use when:** a binary setting applies instantly, like a light switch (enable notifications, dark mode).
- **Avoid when:** the change only applies after Save (use a Checkbox), or the options aren't clearly on/off.
- **Anatomy:** track, thumb, label, optional on/off text or icons, optional description.
- **Variants and states:** sizes; on, off, focus, disabled, loading (while the setting saves).
- **Accessibility:** `role="switch"` with `aria-checked`, or a native checkbox with switch styling. The label describes the setting, not the state ("Notifications", not "On"). Space toggles. See [APG Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/).
- **Pitfalls:** switches inside forms that need Save; color as the only on/off cue; labels that change with state.
- **Writing it:** the label names the setting as a noun phrase that makes sense when on: "Email notifications", "Dark mode", "Auto-save". Avoid questions and negatives ("Disable sync?"), and put consequences in the description: "Sends a summary every Monday."
- **Test it:** a long label in German that wraps to two lines beside the switch; a settings list with 15 switches to check the rhythm; on, off and disabled-on side by side in dark mode; the small size in a dense table row; the loading state next to a settled one.
- **Related:** [Checkbox](#component-a-z.checkbox) when the change waits for Save; [Toggle button](#component-a-z.toggle-button) for on and off inside a toolbar; [Segmented control](#component-a-z.segmented-control) when the two states have names.

**Field notes**

- In settings lists, put the label on the left and the switch on the right edge, aligned in one column. On mobile this is a platform convention; on desktop it keeps scanning down one edge. Inline in a form, the switch can go first like a checkbox.
- Make "on" more than a color change. The thumb position does most of the work, but the on track should also be filled with strong contrast against off. A small check or "I" glyph in the thumb helps for color-blind users.
- Proportions: track about 1.6 to 1.8 times as wide as it is tall, thumb inset 2px. Apple's switch is about 51 by 31pt; a 36 by 20px web switch is a common small size.
- Animate the thumb at 150 to 200ms with an ease-out curve. Instant feels broken; slower than 250ms feels laggy for something that should feel physical.
- Disabled-on must still look on. Fade both states to the same opacity (around 40%) and keep the thumb position; a gray track for disabled-on reads as off.
- For loading, put a small spinner in the thumb and keep the switch in its new position. Snapping back while saving makes people tap twice.
- In Figma, use variants for checked (true/false), state and size, with the label and description as text properties and the description behind a boolean. Build the thumb position with auto layout alignment (left or right) so the variants stay in sync.
- **Across systems:** Apple uses a green on state by default and keeps the switch at the trailing edge of the row. Windows toggle switches show "On" and "Off" text next to the control by default. Material 3 grows the thumb when on and can show an icon in it, so state is carried by size as well as color.

* **Composition:** Root → Thumb, with label as a prop; settings pages compose switches in a List.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | `false` | State |
| `onCheckedChange` | `(checked) => void` | — | Called on toggle |
| `label` | `ReactNode` | required | Names the setting, not the state |
| `description` | `ReactNode` | — | Helper text |
| `size` | `"sm"`, `"md"` | `"md"` | Track size |
| `loading` | `boolean` | `false` | While an async save runs |
| `disabled` | `boolean` | `false` | Not interactive |
| `name` / `value` | `string` | — | Form submission |

```tsx
<Switch label="Email notifications" description="Weekly summary and mentions"
  checked={emailOn} onCheckedChange={saveEmailSetting} loading={saving} />
```

## T

### Table

*Also: simple table.* Rows and columns of read-only information. (For sorting, selection and actions, see Data table.)

- **Use when:** content is tabular: specs, pricing, schedules, comparisons.
- **Avoid when:** it's for layout, or there's only one meaningful column (List).
- **Anatomy:** caption, header row, body rows, cells, optional footer (totals).
- **Variants and states:** striped, bordered, compact; responsive approaches (horizontal scroll, stacked rows on mobile).
- **Accessibility:** native `table`, `caption`, `th` with `scope`. Complex headers use `headers`/`id`. Scrollable tables need a focusable, labeled scroll container. See [APG Table](https://www.w3.org/WAI/ARIA/apg/patterns/table/).
- **Pitfalls:** div-based tables; numbers not right-aligned; missing captions, so screen reader users don't know what the table is about.
- **Writing it:** column headers are short nouns with units in the header, "Price (USD)", "Size (MB)", so cells stay as plain numbers. Write the caption as a title ("Plan comparison"), and use a placeholder like "None" or "Not available" for empty cells instead of leaving them blank.
- **Test it:** a German header in the narrowest column; 3 rows and 300 rows with the sticky header; 320px wide with horizontal scroll or stacked rows; compact and comfortable density side by side; striped rows in dark mode where the stripe can vanish or glare.
- **Related:** [Data table](#component-a-z.data-table) for sorting, selection and actions; [List](#component-a-z.list) for one meaningful column; [Card](#component-a-z.card) for items people compare visually.

**Field notes**

- Align header text the same way as the column's data: right for numbers, left for text. A centered header over right-aligned numbers is the most common table mistake.
- Use tabular figures for every numeric column and keep the same number of decimal places in a column, so digits line up by place value.
- Row heights: about 32px compact, 40px default, 48px comfortable. Cell padding of 12 to 16px horizontally; the first and last columns get the same inset as the page content so the table aligns with headings above it.
- Prefer horizontal rules only. Vertical borders add noise in most tables; use them only for dense financial grids where people trace across many columns.
- Stripe or rule, not both. Stripes help with wide tables of numbers; in dark mode keep the stripe to about 3 to 5% contrast or it turns into bars.
- Headers in a medium weight and muted color, one size step down or the same size as cells. Bold, dark headers out-shout the data people came for.
- In Figma, build cells as components with variants for type (text, numeric, header) and density, and make each column an auto layout frame of cells so resizing a column resizes every row. Building rows first makes column widths drift.
- **Across systems:** Carbon defines several row heights from extra small to extra large, which shows density as a first-class setting. GOV.UK's table guidance calls for right-aligned numbers and a caption. Material 3 doesn't include a table component at all, so teams on Material usually borrow one from elsewhere.

* **Composition:** a thin styled wrapper over native elements: Table → Caption, Head → Row → HeaderCell, Body → Row → Cell, Foot. Data table builds on these same parts.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `caption` | `ReactNode` | required | Table name (can be visually hidden) |
| `density` | `"compact"`, `"default"`, `"comfortable"` | `"default"` | Row height |
| `striped` | `boolean` | `false` | Alternate row shading |
| `stickyHeader` | `boolean` | `false` | Header stays visible |
| `scrollLabel` | `string` | caption | Names the focusable scroll region |
| Cell `align` | `"start"`, `"center"`, `"end"` | `"start"` | Alignment |
| Cell `numeric` | `boolean` | `false` | Right-aligned, tabular figures |
| HeaderCell `scope` | `"col"`, `"row"` | `"col"` | Header association |

```tsx
<Table caption="Plan comparison">
  <Table.Head><Table.Row><Table.HeaderCell>Plan</Table.HeaderCell><Table.HeaderCell numeric>Price</Table.HeaderCell></Table.Row></Table.Head>
  <Table.Body>
    <Table.Row><Table.HeaderCell scope="row">Team</Table.HeaderCell><Table.Cell numeric>$12</Table.Cell></Table.Row>
  </Table.Body>
</Table>
```

### Tabs

*Also: tab bar, tab strip.* A set of labels that switch between panels of related content in the same place.

- **Use when:** content splits into a few peer sections people don't need to see at once (Overview / Activity / Settings).
- **Avoid when:** people need to compare sections, the steps are sequential (Stepper), or the tabs are really site navigation (use a nav with links).
- **Anatomy:** tab list, tabs (label, optional icon or count), selected indicator, panels.
- **Variants and states:** line vs. contained/pill, horizontal vs. vertical, scrollable with overflow; tab hover, selected, focus, disabled.
- **Accessibility:** `tablist` with `tab` elements (`aria-selected`, `aria-controls`) and `tabpanel`s. Tab moves into the list once; Left/Right move between tabs; activation is automatic or manual (Enter). See [APG Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).
- **Pitfalls:** tabs inside tabs; too many tabs wrapping onto two lines; using the tabs role for links that change the URL.
- **Writing it:** one or two words, nouns, sentence case ("Overview", "Activity", "Settings"). Keep counts out of the label text: "Activity" with a count of 12 beside it, never "Activity (12)". No verbs, since a tab shows a place and does nothing.
- **Test it:** every label translated into German at 320px to see where overflow starts; two tabs and eight tabs in the same container; counts at 0, 9 and 999+; the selected tab on dark mode and on a colored page header; a vertical tab list with a label that wraps.
- **Related:** [Segmented control](#component-a-z.segmented-control) for switching the view of the same content; [Navigation](#component-a-z.navigation) when each tab is really a page; [Stepper](#component-a-z.stepper) when the sections are in order.

**Field notes**

- Keep the font weight the same in selected and unselected tabs. Bolding the selected label makes it wider and the whole row shifts by a few pixels on every click. Use color plus the indicator; if the system insists on bold, reserve the bold width in every tab.
- The indicator is 2 to 3px and sits on top of the list's 1px divider, overlapping it, never below it with a gap. Width matches the label (plus icon), not the whole tab, once tabs have generous padding.
- Line up the first tab's label with the content's left edge and let its padding hang into the gutter. Aligning the tab box instead makes the text look indented next to the heading above it.
- Slide the indicator between tabs in 150 to 250ms with an ease-out curve; crossfade the panel or swap it instantly. Sliding the panel sideways is a mobile convention for swipeable tabs and feels slow on desktop.
- Past five or six tabs, the problem is the information architecture. Scroll the list with a fade at the edge and keep the selected tab scrolled into view, but never wrap to a second row: two rows of tabs break the link between indicator and panel.
- Counts use a neutral badge in every tab. A red count on one tab reads as an error, so save tone for real problems.
- On iOS, a tab bar is app-level navigation at the bottom of the screen. In-page switching on iOS uses a segmented control, so line tabs in an iPhone app look borrowed from Android.
- In Figma, build one Tab with state as a variant (default, hover, selected, focus, disabled), the label as a text property, and icon and count as booleans. The list is a horizontal auto layout with the divider as a bottom stroke; tabs hug and the list fills.
- **Across systems:** Material 3 splits primary tabs (top of a screen) from secondary tabs (within content), while Carbon offers line and contained styles, and Apple HIG keeps tab bars for app navigation only. The split tells you the same visual can mean "where am I" or "which part of this thing", and your system should pick one meaning per style.

* **Composition:** Root → List → Tab (+ Indicator) and a Panel per value. For route-based tabs, use a nav of links styled as tabs instead.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| Root `value` / `defaultValue` | `string` | first tab | Selected tab |
| Root `onValueChange` | `(value) => void` | — | Called on change |
| Root `orientation` | `"horizontal"`, `"vertical"` | `"horizontal"` | Arrow-key axis and layout |
| Root `activationMode` | `"automatic"`, `"manual"` | `"automatic"` | Manual when panels are expensive |
| Root `variant` | `"line"`, `"contained"` | `"line"` | Visual style |
| List `label` | `string` | — | Names the tab list |
| Tab `value` | `string` | required | Tab id |
| Tab `icon` / `count` | `ReactNode` / `number` | — | Adornments |
| Tab `disabled` | `boolean` | `false` | Not selectable |
| Panel `keepMounted` | `boolean` | `false` | Keep hidden panels in the DOM |

```tsx
<Tabs.Root defaultValue="overview">
  <Tabs.List label="Project sections">
    <Tabs.Tab value="overview">Overview</Tabs.Tab>
    <Tabs.Tab value="activity" count={12}>Activity</Tabs.Tab>
    <Tabs.Indicator />
  </Tabs.List>
  <Tabs.Panel value="overview">…</Tabs.Panel>
  <Tabs.Panel value="activity">…</Tabs.Panel>
</Tabs.Root>
```

### Tag

*Also: label, lozenge, pill.* A small, read-only label that categorizes or describes an item.

- **Use when:** showing categories, statuses or attributes on items ("Draft", "Design", "Overdue").
- **Avoid when:** it's removable or selectable (Chip) or a count (Badge).
- **Anatomy:** container, label, optional icon or color dot.
- **Variants and states:** tones (neutral, info, success, warning, danger, plus decorative category colors), subtle vs. solid, sizes.
- **Accessibility:** status tags need text that stands alone (not just a color); category colors must meet contrast for their text.
- **Pitfalls:** dozens of category colors with no meaning; tags that look clickable but aren't.
- **Writing it:** one or two words, sentence case, adjective or short noun phrase ("Overdue", "In review", "Design"). Pick a fixed status vocabulary and keep the form consistent, so it's "Archived" everywhere, never "Archive" in one place and "Is archived" in another.
- **Test it:** the longest category name in German inside a narrow card; ten tags on one item to check the "+N more" truncation; every tone in subtle and solid on dark mode; a tag next to a chip and a button to confirm it doesn't look clickable; the small size with an icon.
- **Related:** [Chip](#component-a-z.chip) when it can be removed or selected; [Badge](#component-a-z.badge) for a count or dot; [Button](#component-a-z.button) when it does something.

**Field notes**

- Size it below the controls around it: 20 to 24px tall, 12px text, 6 to 8px side padding. A tag the height of a button gets mistaken for one.
- Give tags a different shape from chips and buttons, and no hover state, pointer change or shadow. If buttons are 8px and chips are pills, a 4px radius tag with no cursor response reads as a label at a glance.
- Subtle tags are a light tint of the hue with dark text of the same hue. In dark mode, use a low-opacity tint of the hue with a lighter text step; an inverted light tag glares on a dark page. Check yellow and orange first; they fail contrast most often in both themes.
- Save solid tags for the one status that should win the row. A table where every row has a solid tag has no hierarchy left.
- In dense tables, a neutral tag with a 6 to 8px colored dot is calmer than a full tint and still scans by color.
- Category colors should be fixed per category ("Design" is plum everywhere) and capped at eight to ten hues. Past that, people stop learning the colors and the palette becomes decoration.
- Set a max width (around 160 to 200px) with an ellipsis, and make the "+3 more" tag neutral so it doesn't look like a status.
- In Figma, make tone, variant and size the only variants, the label a text property and the icon an instance swap behind a boolean. For category colors, bind fills to variables and use a mode per color, so one component covers every hue without a variant explosion.
- **Across systems:** the names don't line up. Atlassian calls the status label a lozenge, Polaris uses Badge for status and Tag for removable items, and Carbon's Tag covers read-only, dismissible and selectable types in one component. Define the component by behavior in your docs, because people arriving from another system will bring the other name.

* **Composition:** leaf; a TagGroup only handles wrapping and "+3 more" truncation. No click or remove props: that's Chip.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `"neutral"`, `"info"`, `"success"`, `"warning"`, `"danger"` | `"neutral"` | Status meaning |
| `color` | named palette color | — | Category color (no status meaning) |
| `variant` | `"subtle"`, `"solid"` | `"subtle"` | Visual weight |
| `size` | `"sm"`, `"md"` | `"md"` | Height |
| `icon` | `ReactNode` | — | Leading icon or dot |
| Group `max` | `number` | — | Tags shown before "+N more" |

```tsx
<Tag tone="warning" icon={<ClockIcon />}>Overdue</Tag>
<Tag color="plum">Design</Tag>
```

### Textarea

*Also: multi-line text field.* A field for entering longer, multi-line text.

- **Use when:** collecting comments, descriptions or messages.
- **Avoid when:** the input is short (Input) or needs formatting (a rich text editor).
- **Anatomy:** label, field, helper text, character count, error message, resize handle.
- **Variants and states:** fixed rows, auto-growing, resizable; default, focus, filled, disabled, read-only, invalid, at character limit.
- **Accessibility:** a native `textarea` with a label; character limits announced politely (not on every keystroke) and enforced with a message, not by silently cutting text.
- **Pitfalls:** tiny initial height; hard limits that drop pasted text without telling the user.
- **Writing it:** the label names the content ("Description", "Message"), and helper text says what a good answer includes ("Include steps to reproduce the problem"). Show the count as "320/500", or as "12 characters left" only near the limit; over the limit, say what to do: "Shorten to 500 characters or fewer".
- **Test it:** a pasted 2,000-word block to see auto-grow stop and scroll take over; German label and helper text at 320px; helper, count and error showing at once; read-only and disabled side by side; the resize handle and count on dark mode.
- **Related:** [Input](#component-a-z.input) for a single line; [Form field](#component-a-z.form-field) for the label, help and error wrapper.

**Field notes**

- The starting height is a hint about how much to write. Three rows says "a sentence or two"; six to eight says "a few paragraphs". A one-row textarea gets one-line answers.
- Match Input's side padding and vertical padding exactly, so the first line of text sits on the same baseline as a neighboring input in a two-column form. Use a 1.5 line height for body text inside it, looser than an input's single line.
- Cap auto-grow at 8 to 12 rows or about 40% of the viewport, then scroll inside. A field that pushes the submit button off screen on every new line is worse than a fixed height. Chat composers are the exception: they grow upward from a pinned bottom edge.
- Allow vertical resize only. Horizontal resize breaks the form grid, and the handle is too small to hit on touch, so drop it on mobile.
- Put the count at the bottom right under the field, on the same line as helper text at the bottom left. Keep it neutral until the limit is passed, then switch to the error color; warning colors at 90% add noise for a limit most people never reach.
- Let people type past the limit and show how far over they are. Blocking input at the limit cuts off pasted text and leaves them guessing what got lost.
- Use at least 16px text on mobile. iOS zooms the page when a field with smaller text gets focus, and the layout jumps.
- In Figma, build it on the same field base as Input, with value and placeholder as text properties and helper text and count as booleans. Don't make row counts into variants; give the field a minimum height and let designers resize the instance.
- **Across systems:** Material 3 and Polaris treat multi-line as a mode of the text field, while GOV.UK keeps a separate textarea and adds a character count component that lets people go over the limit and tells them by how much. Systems that make the count its own component tend to take limits more seriously in the copy too.

* **Composition:** inside Field like Input; the character count is a Field part so it's linked to the control for screen readers.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | — | Text |
| `onValueChange` | `(value) => void` | — | Called on input |
| `rows` | `number` | `3` | Initial height |
| `autoResize` | `boolean` | `false` | Grows with content |
| `minRows` / `maxRows` | `number` | — | Auto-resize bounds |
| `resize` | `"none"`, `"vertical"` | `"vertical"` | Manual resize handle |
| `maxLength` | `number` | — | Character limit |
| `readOnly` / `disabled` / `invalid` | `boolean` | `false` | States |
| Field.Count `threshold` | `number` | — | Only show the count near the limit |

```tsx
<Field.Root>
  <Field.Label>Description</Field.Label>
  <Field.Control render={<Textarea autoResize minRows={3} maxRows={10} maxLength={500} />} />
  <Field.Count />
</Field.Root>
```

### Toast

*Also: snackbar, notification (transient).* A brief message that appears temporarily to confirm an action or report a background event.

- **Use when:** confirming a completed action ("Message sent") or offering a quick undo.
- **Avoid when:** the message is critical, requires a decision, or contains information people must read (use an Alert or Dialog). Never put the only path to something in a toast.
- **Anatomy:** container, icon, message, optional action (Undo), close button, optional progress.
- **Variants and states:** success, info, warning, error; stacked queue; position (usually bottom or top corner).
- **Accessibility:** announced via a polite live region (`role="status"`). Don't auto-dismiss toasts that contain actions, or give people enough time (pause on hover and focus) and a keyboard shortcut to reach them. Moving focus to a toast is usually wrong.
- **Pitfalls:** errors in toasts that disappear before they're read; several toasts stacking at once; toasts covering the mobile nav.
- **Writing it:** subject plus past-tense verb, no "successfully" ("Message archived", "3 files deleted"). One action, one verb: "Undo", "View", "Retry". A single-sentence title takes no period, and if you need a second sentence to explain, it probably belongs in an Alert.
- **Test it:** the longest German message with an action at 320px; three stacked toasts with a fourth waiting; a toast over a dark modal and over a busy data table; the mobile layout with a bottom nav and a floating action button present; a message long enough to wrap to two lines beside its action.
- **Related:** [Alert](#component-a-z.alert) when the message stays in context; [Banner](#component-a-z.banner) for app-wide status that persists; [Dialog](#component-a-z.dialog) when a decision is needed.

**Field notes**

- On desktop, 320 to 400px wide with height hugging the content. On mobile, full width minus 16px margins, sitting above the bottom nav or tab bar, never on top of it.
- Use an inverse surface (dark toast on a light theme) so it separates from the page without a heavy shadow. In dark mode, a lighter raised gray works better than pure white, which glares.
- Timing: at least 5 seconds, plus roughly a second for every 15 words, and 10 seconds or more when there's an Undo. Four seconds is too short for anyone reading slowly or looking elsewhere.
- Enter in 200 to 250ms with a fade and a short slide from the anchored edge; exit faster, around 150ms. When stacked, collapse older toasts behind the newest with a slight scale so the stack takes the space of one.
- Skip the success checkmark for frequent confirmations. An icon earns its place on warnings and errors, where it changes how fast people read the message.
- Place toasts away from where people are working. Bottom-start or bottom-center keeps them clear of top-right account menus and of the primary actions in most forms.
- Don't toast what's already visible. If the archived row disappears from the list, the only job left for the toast is Undo.
- In Figma, make one component with tone as a variant, the title as a text property, description and action as booleans (the action an instance of Button), and close as a boolean. Fix the width and hug the height, and keep a separate stacked example frame so the overlap gets designed once instead of in every mockup.
- **Across systems:** Material 3 allows one snackbar at a time with a single action, while Carbon separates toast notifications from inline and actionable ones. Apple HIG has no toast component, and GOV.UK confirms actions with a notification banner on the next page. Systems that care most about everyone seeing a message tend to avoid toasts entirely.

* **Composition:** imperative, because toasts are triggered by events, not rendered in place. One Toaster at the app root renders the Viewport (the live region); each toast is Root → Title, Description, Action, Close.

**Props: `toast(options)`**

| Option | Type / values | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | required | Main message |
| `description` | `ReactNode` | — | Extra detail |
| `tone` | `"neutral"`, `"success"`, `"warning"`, `"danger"` | `"neutral"` | Meaning |
| `action` | `{ label, onClick }` | — | One action, e.g. Undo |
| `duration` | `number` (ms) or `Infinity` | `5000` | Paused on hover and focus |
| `id` | `string` | generated | Update or dedupe a toast |

**Props: `<Toaster>`**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `placement` | `"top-start"` … `"bottom-end"` | `"bottom-end"` | Screen corner |
| `max` | `number` | `3` | Visible at once; the rest queue |
| `hotkey` | `string[]` | `["F8"]` | Jumps focus to the toasts |

```tsx
// once, at the app root
<Toaster placement="bottom-end" max={3} hotkey={["F8"]} />

// anywhere
toast({
  title: "Message archived",
  action: { label: "Undo", onClick: unarchive },
});
```

### Toggle button

*Also: pressed button, toggle.* A button that stays pressed or unpressed, switching a mode or formatting.

- **Use when:** turning a mode on or off in a toolbar (Bold, Mute, Show grid).
- **Avoid when:** it's a setting (Switch) or one option of several (Segmented control).
- **Anatomy:** button, icon and/or label, pressed indicator.
- **Variants and states:** unpressed, pressed, hover, focus, disabled.
- **Accessibility:** `aria-pressed="true|false"`; the label stays the same in both states ("Bold"). Changing the label instead ("Mute"/"Unmute") also works, but never do both. See [APG Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/).
- **Pitfalls:** pressed state indicated only by a subtle color shift.
- **Writing it:** the label names the mode or formatting and never changes with state ("Bold", "Show grid", "Mute"). The tooltip repeats it and can add the shortcut, as in "Bold ⌘B".
- **Test it:** pressed and unpressed side by side in grayscale; the pressed state on dark mode and on a tinted toolbar; a row of six toggles in mixed states; the smallest icon-only size; pressed and disabled together, since "on but locked" is a real case.
- **Related:** [Switch](#component-a-z.switch) for a setting that applies right away; [Segmented control](#component-a-z.segmented-control) for one choice of several; [Icon button](#component-a-z.icon-button) for a one-off action.

**Field notes**

- Pressed needs a change in fill, not just hue: a tonal background around 16 to 20% plus a stronger icon color. If it's only visible in color, it isn't visible in grayscale or to people with color blindness.
- Hover and pressed must look different. Hover is a light state layer (around 8%); pressed is a persistent filled container. Hovering a pressed toggle darkens it slightly further so it still responds.
- Switch outlined icons to filled ones in the pressed state where the icon set has both. The shape change carries the state even when color is weak.
- Keep the footprint identical in both states. A border that appears only when pressed nudges the neighbors by 1 to 2px; use a transparent border in the unpressed state or an inner stroke.
- In a toolbar, leave 2 to 4px between toggles so two pressed fills don't merge into one blob, or group them in a container that shows the seams.
- When a selection is mixed (half the text bold), show the toggle unpressed, as most editors do, so one click applies the format to all of it.
- In Figma, add pressed as a true/false variant property alongside state, so every hover, focus and disabled state exists for both. Make the icon an instance swap and give designers the filled and outlined versions as preferred instances.
- **Across systems:** Fluent and React Spectrum each ship a dedicated ToggleButton, Material 3 folds toggling into icon buttons as selected and unselected styles, and macOS has had push-on push-off buttons for decades. The split shows the toggle is really a button state; if your Button can't express it, you'll end up with two components that drift.

* **Composition:** a Button with pressed state; ToggleGroup (in Toolbar) and Segmented control build on it.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `pressed` / `defaultPressed` | `boolean` | `false` | State |
| `onPressedChange` | `(pressed) => void` | — | Called on toggle |
| `label` | `string` | required | Stays the same in both states |
| `icon` | `ReactNode` | — | Icon |
| `variant` | `"ghost"`, `"secondary"` | `"ghost"` | Emphasis |
| `size` | `"sm"`, `"md"`, `"lg"` | `"md"` | Size |
| `disabled` | `boolean` | `false` | Not interactive |

```tsx
<ToggleButton icon={<BoldIcon />} label="Bold" pressed={isBold} onPressedChange={toggleBold} />
```

### Toolbar

*Also: action bar, command bar.* A container that groups controls acting on content, usually icon buttons, toggles and menus.

- **Use when:** an editor or view has many related actions (text formatting, canvas tools, table bulk actions).
- **Avoid when:** there are only one or two actions.
- **Anatomy:** container, groups of controls, separators, overflow menu.
- **Variants and states:** horizontal vs. vertical, floating vs. fixed, responsive overflow.
- **Accessibility:** `role="toolbar"` with a label. Tab enters and leaves it as one stop; arrow keys move between controls (roving tabindex). See [APG Toolbar](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/).
- **Pitfalls:** every button a separate tab stop; overflowing actions hidden with no menu.
- **Writing it:** name the toolbar for what it acts on ("Text formatting", "Table actions"), and give every icon-only control a tooltip with its name ("Insert link"). A bulk action bar leads with the selection count, "3 selected", before the actions.
- **Test it:** squeeze it to 320px and check which actions fall into overflow first; every toggle pressed at once; a vertical version down the side of a canvas; the floating toolbar over a dark image and over light text; a bulk bar with German labels at 1 and at 500 selected.
- **Related:** [Button group](#component-a-z.button-group) for a few related actions without roving focus; [Menu bar](#component-a-z.menu-bar) for app-level menus; [Toggle button](#component-a-z.toggle-button) for the pressed controls inside it.

**Field notes**

- Dense editors use 28 to 32px controls with 2 to 4px between them inside a group and 8 to 12px or a separator between groups. Separators are 16 to 20px tall, shorter than the controls, so they divide without boxing.
- Rank actions before designing the overflow. The least-used go into the "More" menu first, from the end of the bar; the most common formatting stays visible at every width. If an active toggle ends up in overflow, show its state on the More button or inside the menu.
- Use one icon size across the bar (16 or 20px) and one style, all outlined or all filled. A single mismatched icon in a row of twelve is what people notice.
- In a bulk action bar, label the one or two main actions ("Delete", "Export") and leave the rest icon-only or in a menu. All-icon bulk bars make people hover everything to find delete.
- A floating toolbar sits 8px from the selection, flips below it near the top edge, and fades in over 100 to 150ms once. Don't reanimate it on every selection change; move it instantly.
- Fixed toolbars stick to the top of the content they edit, not the viewport. On mobile, dock editing toolbars directly above the keyboard, where the thumb already is.
- In Figma, build the toolbar as a horizontal auto layout with each group as its own nested auto layout, and use a slot (or instance swaps) for the controls. Avoid variants for tool combinations; they multiply with every new product.
- **Across systems:** Fluent ships a Toolbar component with groups and overflow, while Apple HIG treats the macOS window toolbar as something people can customize, and iOS puts toolbars at the bottom of the screen. Desktop users expect to rearrange dense toolbars, mobile users expect a handful of actions near their thumb, so one responsive component rarely serves both.

* **Composition:** Toolbar → Button, ToggleGroup, Separator, Link and Dropdown menu triggers. The toolbar manages roving focus across whatever controls it contains.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Accessible name |
| `orientation` | `"horizontal"`, `"vertical"` | `"horizontal"` | Arrow-key axis |
| `loop` | `boolean` | `true` | Focus wraps at the ends |
| `overflow` | `"menu"`, `"scroll"`, `"wrap"` | `"menu"` | What happens when space runs out |
| ToggleGroup `selectionMode` | `"single"`, `"multiple"` | `"single"` | Toggle behavior |
| ToggleGroup `value` / `onValueChange` | `string` or `string[]` | — | Pressed items |

```tsx
<Toolbar label="Text formatting">
  <Toolbar.ToggleGroup selectionMode="multiple" value={marks} onValueChange={setMarks}>
    <Toolbar.Toggle value="bold" icon={<BoldIcon />} label="Bold" />
    <Toolbar.Toggle value="italic" icon={<ItalicIcon />} label="Italic" />
  </Toolbar.ToggleGroup>
  <Toolbar.Separator />
  <Toolbar.Button icon={<LinkIcon />} label="Insert link" onClick={insertLink} />
</Toolbar>
```

### Tooltip

*Also: hint, info tip.* A small label that appears on hover or focus to describe an element.

- **Use when:** naming icon-only buttons or giving a brief supplementary hint.
- **Avoid when:** the content is essential, long, or interactive (use a Popover or inline text). Touch devices don't hover.
- **Anatomy:** trigger, bubble, optional arrow, short text.
- **Variants and states:** placement; delay before showing (\~300–700ms) and instant switching between neighbors.
- **Accessibility:** shown on both hover and keyboard focus, dismissible with Escape, and stays open while the pointer moves onto it (WCAG 1.4.13). The text is linked with `aria-describedby` (or is the accessible name for icon buttons). No interactive content inside. See [APG Tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/).
- **Pitfalls:** tooltips on disabled buttons (they often can't receive focus); tooltips repeating the visible label; essential info only in a tooltip.
- **Writing it:** name the action or element in sentence case with no period ("Copy link", "Filter results"), in one line, ideally under five words. Don't repeat a visible label; if the shortcut matters, add it as muted text after the name: "Copy link ⌘C".
- **Test it:** a German tooltip that hits the max width and wraps; triggers at all four viewport edges to watch placement flip; dark mode, where an inverse tooltip can vanish into the page; a sweep across a row of eight icon buttons; a tooltip over a dense table where it may cover the next row people want to read.
- **Related:** [Popover](#component-a-z.popover) for interactive or longer content; [Icon button](#component-a-z.icon-button), the main reason tooltips exist; [Kbd](#component-a-z.kbd) for showing the shortcut inside it.

**Field notes**

- 12 to 13px text, 4 to 6px vertical and 8px horizontal padding, max width around 240 to 280px, and a 4 to 8px gap from the trigger. Bigger than that and it starts reading like a popover.
- Use an inverse surface on light themes. In dark mode, a raised gray a few steps lighter than the page, or a 1px border, keeps it from disappearing into the background.
- The arrow is optional. At a 4px offset the position is already obvious; add an arrow only when the tooltip sits further away or the trigger is small and crowded.
- Fade in with a 4px slide from the trigger side over 100 to 150ms; fade out faster or instantly. When moving between neighbors, skip the delay and the animation so it feels like one tooltip moving.
- Place it where it won't cover the next thing people need. Tooltips for a left sidebar go right; tooltips for a bottom toolbar go above; in tables, prefer the side over covering the row below.
- Show the shortcut in a subtle key style, lower contrast than the label. Full-weight key caps inside a 12px tooltip crowd the text.
- On touch there's no hover. Android shows tooltips on long press; iOS mostly has none, so anything only in a tooltip is invisible to iPhone users.
- In Figma, build one component with the text as a property and placement as a variant that moves the arrow. Hug the width with a max width set, and keep tooltips on an annotation layer above the frame so they don't break auto layout.
- **Across systems:** Material 3 has plain tooltips and rich tooltips that can hold a title and an action, while Carbon keeps tooltips non-interactive and adds a toggletip, opened by click, for content with links. Both admit the same thing: people want richer hints, and the safe answer is a click trigger for anything richer than a label.

* **Composition:** Root → Trigger + Content (+ Arrow), or a single `<Tooltip content="…">` wrapper for the common case. Icon button composes it internally.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `content` | `string` | required | Short, non-interactive text |
| `side` | `"top"`, `"bottom"`, `"left"`, `"right"` | `"top"` | Placement |
| `align` | `"start"`, `"center"`, `"end"` | `"center"` | Alignment |
| `delayMs` | `number` | `500` | Hover delay before showing |
| `open` / `onOpenChange` | `boolean` | — | Controlled state |
| `disabled` | `boolean` | `false` | Turn off the tooltip |
| Provider `skipDelayMs` | `number` | `300` | Instant switching between neighbors |

```tsx
<Tooltip content="Copy link" side="top">
  <IconButton icon={<LinkIcon />} label="Copy link" showTooltip={false} />
</Tooltip>
```

### Tree view

*Also: tree, nested list, file tree.* A hierarchical list where items can expand to show children.

- **Use when:** navigating or selecting within deep hierarchies (file systems, org charts, nested categories, layers panels).
- **Avoid when:** the hierarchy is only one or two levels (use grouped lists or Accordion).
- **Anatomy:** nodes with expand chevron, icon, label, optional actions; indentation guides; selection.
- **Variants and states:** single vs. multi-select, with checkboxes (with indeterminate parents), lazy-loaded children; expanded, collapsed, selected, focused, loading.
- **Accessibility:** `tree` and `treeitem` with `aria-expanded`, `aria-level` and selection states. Up/Down move, Right expands or goes to first child, Left collapses or goes to parent, type-ahead jumps. See [APG Tree view](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/).
- **Pitfalls:** using tree semantics for plain nested navigation links (a list of disclosures is simpler); indentation too small to see the levels.
- **Writing it:** node labels are item names, never full paths ("Invoices", not "/finance/2026/Invoices"). Give empty and loading children real text, "No files" and "Loading…", and make a failed branch say what to do: "Couldn't load this folder. Retry".
- **Test it:** ten levels deep inside a 240px sidebar; long German and filename labels truncating; a folder with 1,000 siblings; checkboxes with selected, unselected and indeterminate parents together; indentation guides on dark mode; an empty folder and a loading node side by side.
- **Related:** [List](#component-a-z.list) for flat items; [Accordion](#component-a-z.accordion) for one or two levels of content; [Navigation](#component-a-z.navigation) for nested site links.

**Field notes**

- Indent each level by the chevron width plus its gap (usually 16 to 24px), so a child's chevron lines up under its parent's icon. Less than 12px and the levels blur together after three deep.
- Reserve the chevron space on leaf nodes too. Without it, leaves shift left and their labels stop lining up with sibling folders.
- Point the chevron right when collapsed and rotate it 90 degrees down when open, over 100 to 150ms. Expanding children can appear instantly; animating height on a large branch feels sluggish.
- Rows are 22 to 28px in dense tools (VS Code is 22px) and around 32px in comfortable layouts. Highlight the full row width on selection and hover, not just the label, so the target is obvious.
- Indentation guides are 1px lines at low contrast. Brightening the guide for the active node's scope, as VS Code does, helps people see where they are in a long branch.
- Truncate filenames in the middle so the extension stays visible ("Quarterly-re…port.pdf"). End truncation hides the part that tells files apart.
- Selected and focused need different looks: a filled row for selected, an outline for focused. When the tree loses focus, mute the selection to gray, as macOS does in Finder, so only one area of the screen looks active.
- In Figma, build one Tree item with state as a variant, the chevron as a boolean for leaves, the label as a text property and a slot for trailing actions. Handle depth with a level variant (0 to 4) or a spacer instance, and stack items in a vertical auto layout so expanding a node pushes the rest down.
- **Across systems:** Carbon and Fluent both ship tree view components, while Material 3 has none, and Apple HIG covers outline views on macOS but not on iOS, where deep hierarchies become drill-down lists. Trees are a desktop pattern; on phones, plan a different structure.

* **Composition:** Tree → Item → Chevron, Icon, Label, Actions, plus nested Items. A render function per item keeps data and presentation separate.

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Accessible name |
| `items` | `{ id, children? }[]` | — | Nested data |
| `expanded` / `defaultExpanded` | `Set<string>` | empty | Open nodes |
| `onExpandedChange` | `(ids) => void` | — | Called on expand or collapse |
| `selectionMode` | `"none"`, `"single"`, `"multiple"` | `"single"` | Selection |
| `selected` / `onSelectedChange` | `Set<string>` | empty | Selected nodes |
| `loadChildren` | `(id) => Promise` | — | Lazy loading |
| `virtualized` | `boolean` | `false` | For very large trees |
| Item `id` / `textValue` | `string` | required | Node id and type-ahead text |

```tsx
<Tree label="Files" items={fileTree} expanded={open} onExpandedChange={setOpen} selectionMode="single">
  {(node) => (
    <Tree.Item id={node.id} textValue={node.name}>
      <Tree.Chevron /><FileIcon type={node.type} /><Tree.Label>{node.name}</Tree.Label>
    </Tree.Item>
  )}
</Tree>
```

## V

### Visually hidden

*Also: screen-reader-only, sr-only.* A utility that hides text visually while keeping it available to screen readers.

- **Use when:** adding context that sighted users get from layout: labels for icon buttons, "(opens in new tab)", table captions, skip links (shown on focus).
- **Avoid when:** the information would help everyone; then show it.
- **Anatomy:** a wrapper with the standard clip pattern (1px, clipped, absolutely positioned), not `display: none`.
- **Variants and states:** always hidden vs. visible on focus (for skip links).
- **Accessibility:** this is the accessibility tool; `display: none` and `visibility: hidden` hide content from screen readers too.
- **Pitfalls:** overusing it to stuff extra words into labels; hidden text that contradicts the visible text.
- **Writing it:** hidden text should complete the visible text into a phrase that stands alone, and the visible words come first: a row's "Edit" link becomes "Edit billing address", a "3" on a bell becomes "3 unread notifications". Keep it to a few words and never add instructions that sighted users don't get.
- **Test it:** read every icon-only control and repeated "Edit" or "Remove" on a busy screen and check each has hidden text annotated; the skip link's visible state on a dark header and over a hero image; the skip link at 320px; a chart or status dot annotated with the summary a sighted user gets by looking.
- **Related:** [Icon button](#component-a-z.icon-button), which needs a hidden label; [Link](#component-a-z.link) for "opens in new tab" text; [Tooltip](#component-a-z.tooltip) when sighted users need the name too.

**Field notes**

- Start from the visible word. If a button shows "Edit", its full name should begin with "Edit", so people using voice control can say what they see and have it work.
- If you're hiding a heading so a section has a name, look at the layout first. Often a visible heading would help everyone, and the hidden one was covering for weak hierarchy.
- Design the skip link like a real control: top-left, 8 to 16px from the edges, a solid high-contrast fill, above every sticky header, with its own focus state. It's the first thing keyboard users see, so it shouldn't look like an accident.
- Repeated actions are the main place hidden text earns its keep. A list of ten "Remove" buttons is fine visually as long as the design spec says what each one removes.
- Color-only meaning needs words somewhere. A green dot in a status column gets hidden "Online" text if there's no visible label, and the spec should say so.
- Watch for drift between visible and hidden text. If the button says "Save" and the hidden text says "Submit form", one of them is wrong.
- In Figma, write hidden text as annotations beside the frame (an accessibility annotation kit works well), never as hidden layers inside the component. Hidden layers get lost on handoff and nobody reviews them.
- **Across systems:** GOV.UK uses visually hidden text constantly, most visibly in summary lists where each "Change" link carries the name of the row it changes, while React Spectrum ships it as a VisuallyHidden component. Most systems treat it as a utility; the ones that document where to use it get more consistent results than the ones that only ship it.

* **Composition:** leaf utility used inside other components (Icon button labels, Link's "opens in new tab", Table captions).

**Props**

| Prop | Type / values | Default | Description |
| --- | --- | --- | --- |
| `focusable` | `boolean` | `false` | Becomes visible on focus (skip links) |
| `as` | `"span"`, `"div"`, `"h2"` … | `"span"` | Element to render |

```tsx
<a href="#main"><VisuallyHidden focusable>Skip to main content</VisuallyHidden></a>
<span>Revenue <VisuallyHidden>(in thousands of dollars)</VisuallyHidden></span>
```

---

**Commonly confused pairs**

| These | The difference |
| --- | --- |
| Button vs. Link | Button does something; Link goes somewhere |
| Checkbox vs. Switch | Checkbox applies on submit; Switch applies immediately |
| Select vs. Combobox | Select picks from a list; Combobox lets you type to filter |
| Dropdown menu vs. Select | Menu runs actions; Select sets a value |
| Tooltip vs. Popover | Tooltip is a short, non-interactive label; Popover holds content and controls |
| Dialog vs. Drawer | Dialog interrupts; Drawer keeps page context |
| Alert vs. Banner vs. Toast | Alert is in context; Banner is app-wide; Toast is temporary feedback |
| Badge vs. Tag vs. Chip | Badge is a count or dot; Tag is a read-only label; Chip is interactive |
| Tabs vs. Segmented control | Tabs switch content areas; Segmented control switches the view of the same content |
| Progress vs. Spinner vs. Skeleton | Measurable vs. unknown duration vs. known layout |
| Accordion vs. Disclosure | Accordion is a group of disclosures |

---

# Component Composition

Composition lets a design system stay small while products stay flexible. Instead of one component that does everything through props, the system offers parts that fit together. This tab covers designing composable components in code and in Figma, the API patterns behind them, and the traps to avoid. Examples use React; the ideas carry to other frameworks.

## 1. Configuration vs composition

*[Diagram: configuration to composition · 5 API styles]*

Configuration means one component controlled by props. It's easy to use, easy to lint and hard to misuse, but every new need becomes a new prop. Composition means small parts the consumer assembles. It's flexible without changes to the system, but there's more to learn and more ways to put things together wrong. Good systems choose deliberately, per component. Simple leaves stay configured; anything with regions or parts becomes composable, with a convenience wrapper for the common case if needed.

A configured component should become composable when its prop list keeps growing with layout props (`imagePosition`, `footerAlign`, `showDivider`), or when teams detach and rebuild it to rearrange parts.

## 2. The composition API patterns

Six patterns cover almost every composable component. Most systems use several: props for simple leaves, compound components for anything with parts, and an element-control pattern (`render` or `asChild`) so parts can become links or custom components.

| Pattern | What it looks like | Strengths | Costs | Use for |
| --- | --- | --- | --- | --- |
| **Props (configuration)** | `<Alert tone="warning" title="…" />` | Simple, hard to misuse, easy to document and lint | Grows a prop for every request; rigid layout | Leaf components: Button, Badge, Tag, Spinner |
| **Compound components** | `<Tabs.Root><Tabs.List><Tabs.Tab/>…` | Consumers control structure and order; each part has a small API | More to learn; parts can be misassembled | Anything with parts: Dialog, Tabs, Menu, Select, Accordion |
| **Slots** | `<Card media={…} actions={…}>` or `<Card.Media/>` | Flexible content in fixed positions | Layout stays fixed; slot content can break the design | Containers with known regions: Card, List item, Field, Page header |
| **Render props / children as function** | `<Calendar.Grid>{(date) => <Cell/>}</Calendar.Grid>` | Consumer renders each item with access to internal state | Harder to read; less common now | Repeated items needing state: grid cells, list rows, virtualization |
| **Element control (`asChild`, `render`)** | `<Dialog.Trigger render={<Button/>}/>` | Swap the element without wrapper divs; keeps behavior and accessibility | Child must forward refs and spread props | Triggers, links styled as buttons, router integration |
| **Headless hooks** | `const { getInputProps } = useCombobox()` | Total control of markup | Consumers own markup, styling and a11y wiring | Rare custom builds; internal implementation of the system itself |

Start with props. Switch to compound parts as soon as consumers need to reorder, omit or wrap parts, or once a component passes about ten props. Expose headless hooks only if you're prepared to support people building their own markup.

## 3. Compound components in depth

A compound component is a set of parts that share state through context. The root owns state; each part reads what it needs and renders one piece of the UI.

### Anatomy of a compound API

```tsx
<Tabs.Root value={tab} onValueChange={setTab}>   {/* owns state, provides context */}
  <Tabs.List label="Project sections">            {/* groups triggers, owns keyboard nav */}
    <Tabs.Tab value="overview">Overview</Tabs.Tab>  {/* reads + sets state */}
    <Tabs.Tab value="activity">Activity</Tabs.Tab>
    <Tabs.Indicator />                             {/* optional visual part */}
  </Tabs.List>
  <Tabs.Panel value="overview">…</Tabs.Panel>      {/* shows when selected */}
  <Tabs.Panel value="activity">…</Tabs.Panel>
</Tabs.Root>
```

### Naming parts consistently

Use the same part names across the library so learning one component teaches the rest:

| Part | Role | Appears in |
| --- | --- | --- |
| `Root` | Owns state and context; usually renders no DOM or a wrapper | Every compound component |
| `Trigger` | Opens, toggles or activates | Dialog, Popover, Menu, Select, Tooltip, Accordion |
| `Content` / `Popup` / `Panel` | The thing that appears | Dialog, Popover, Menu, Tabs, Accordion |
| `Portal` | Renders content elsewhere in the DOM | Overlays |
| `Title`, `Description` | Accessible name and description | Dialog, Alert, Toast, Card |
| `Item` | A repeated entry | Menu, Select, Accordion, List, Tree |
| `Label`, `Control`, `Error` | Form wiring | Field, Checkbox, Slider |
| `Close`, `Indicator`, `Arrow` | Small functional or visual pieces | Overlays, Tabs, Checkbox |

### Implementation sketch

```tsx
const TabsContext = React.createContext<TabsCtx | null>(null);

function useTabs(part: string) {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error(`<Tabs.${part}> must be used inside <Tabs.Root>`);
  return ctx;
}

function Root({ value, defaultValue, onValueChange, children }: RootProps) {
  const [current, setCurrent] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const baseId = React.useId();
  return <TabsContext value={{ current, setCurrent, baseId }}>{children}</TabsContext>;
}

function Tab({ value, children, ...props }: TabProps) {
  const { current, setCurrent, baseId } = useTabs("Tab");
  const selected = current === value;
  return (
    <button role="tab" id={`${baseId}-tab-${value}`} aria-controls={`${baseId}-panel-${value}`}
      aria-selected={selected} data-state={selected ? "active" : "inactive"}
      tabIndex={selected ? 0 : -1} onClick={() => setCurrent(value)} {...props}>
      {children}
    </button>
  );
}

export const Tabs = { Root, List, Tab, Panel, Indicator };
```

### Rules

- **State lives at the Root;** parts never hold their own copy.
- **Fail loudly in development** when a part is used outside its root or a required part (like `Dialog.Title`) is missing.
- **Parts render one element each** and accept native props, `className` and `ref`.
- **Keep parts optional where you can,** with sensible defaults (an Indicator you can omit, a Portal that defaults on).
- **Offer a convenience wrapper** for the 80% case only if it's built from the same parts: `<SimpleTabs items={…} />` that renders `Tabs.Root` and friends.
- **Don't inspect children** (`React.Children.map`, checking `child.type`) to find parts; it breaks with wrappers and fragments. Use context instead.

## 4. Slots in depth

A slot is a named place in a component where the consumer supplies content. Slots keep the layout, spacing and accessibility wiring in the system while letting the content vary. Component Slots covers naming, constraints, accessibility and Figma slots in more depth.

### Three ways to express slots in React

```tsx
// 1. Props as slots — simplest, clearly named, easy to type
<ListItem start={<Avatar name="Ada" />} title="Ada Lovelace" end={<Tag>Admin</Tag>} />

// 2. Slot parts — compound style, consumers control order of optional regions
<Card>
  <Card.Media src="/cover.jpg" alt="" />
  <Card.Header><Card.Title>Checkout redesign</Card.Title></Card.Header>
  <Card.Footer><Button>Open</Button></Card.Footer>
</Card>

// 3. children as the main slot, plus named props for the rest
<PageHeader title="Orders" actions={<Button variant="primary">New order</Button>}>
  <Breadcrumb>…</Breadcrumb>
</PageHeader>
```

| Use | When |
| --- | --- |
| Props as slots | A fixed layout with 2–4 regions, each a single node (List item, Field adornments) |
| Slot parts | Regions that are optional, repeatable, or need their own props (Card, Dialog, Alert) |
| `children` + named props | One main content region plus a few fixed extras (Page header, Banner) |

### Slot rules

- **Name slots by position or role,** consistently: `start` / `end` (not `left` / `right`, which break in RTL), `title`, `description`, `actions`, `media`.
- **The component owns the spacing** around slots; slot content brings no outer margin.
- **Constrain slot content in docs and types** when it matters: "`actions` takes up to two Buttons" or a typed prop (`actions: ReactElement<ButtonProps>[]`).
- **Mark slots for styling and tests** with `data-slot="actions"` so CSS and tests don't depend on DOM structure.
- **Mirror slots in Figma** with native slots (generally available since mid-2026), and set their preferred instances to what the docs allow (see section 9).

## 5. Polymorphism and element control

Parts often need to render as something else: a menu trigger that's your Button, a breadcrumb link that's your router's Link, a heading at the right level. There are three approaches.

| Approach | Example | Pros | Cons |
| --- | --- | --- | --- |
| `as` prop | `<Text as="h2">` | Familiar, concise | Hard to type generically; props of the target leak in; refs get messy |
| `asChild` (Radix) | `<Dialog.Trigger asChild><Button/></Dialog.Trigger>` | Child stays a normal element; no wrapper | Child must forward ref and spread props; magic merging is implicit |
| `render` (Base UI) | `<Menu.Trigger render={<Button size="sm"/>} />` | Explicit; also accepts `(props, state) => element` | Slightly more verbose |

By default, use `render` (or `asChild`) for interactive parts, and keep a narrow `as` union for layout and text primitives only (`as?: "h1" | "h2" | "h3" | "p" | "span"`).

### What merging must do

When a part renders as your element, the system merges its props into the element's props:

- **Event handlers** are chained (both run), with the consumer's first so it can call `preventDefault()`.
- **`className`** values are concatenated; **`style`** objects are merged.
- **Refs** are merged so both the part and the consumer get the node.
- **ARIA and data attributes** from the part win, because they carry the accessibility contract (`aria-expanded`, `data-state`).

```tsx
// The child must accept and spread props, and accept ref (React 19: ref is a prop)
function Button({ ref, className, ...props }: ButtonProps) {
  return <button ref={ref} className={cn(buttonStyles(), className)} {...props} />;
}

<Popover.Trigger render={<Button variant="secondary" />}>Filters</Popover.Trigger>
// renders: <button class="…" aria-expanded="false" aria-haspopup="dialog" data-state="closed">Filters</button>
```

Rendering an interactive part as a non-interactive element (`render={<div/>}`) silently breaks keyboard access, so warn about it in development.

## 6. Headless hooks and prop getters

Most compound components sit on a hook that holds the logic. Some systems expose these hooks so teams can build fully custom markup with the same behavior.

```tsx
function CustomToggle(props: ToggleOptions) {
  const { pressed, getButtonProps } = useToggle(props);
  return (
    <button {...getButtonProps({ className: "my-toggle", onClick: track })}>
      {pressed ? "On" : "Off"}
    </button>
  );
}
```

- **Prop getters** (`getButtonProps(userProps)`) return the merged ARIA attributes, handlers and ids, so the consumer can't forget them.
- **Expose hooks sparingly.** Every hook is a public API you must keep stable, and the consumers who use them take on their own styling and accessibility testing.
- **Use them internally** even if you don't expose them: one hook per behavior (`useDisclosure`, `useListNavigation`, `useControllableState`) keeps parts thin and consistent.
- **Prefer adopting proven hooks** (React Aria's hooks, Base UI's internals) over writing your own for complex widgets.

## 7. Layout composition

Components shouldn't position themselves. The space *between* components belongs to the parent that arranges them, which is why most systems ship a few layout primitives.

| Primitive | Does | Key props |
| --- | --- | --- |
| `Stack` | Vertical flow with consistent gaps | `gap` (space token), `align` |
| `Inline` / `Cluster` | Horizontal flow that wraps | `gap`, `align`, `justify`, `wrap` |
| `Grid` | Columns, responsive | `columns` (number or per breakpoint), `gap`, `minItemWidth` |
| `Box` | One element with token-based padding, background, radius | `padding`, `surface`, `radius`, `as` |
| `Container` | Max width and side gutters | `size` |
| `Divider` | Separation between stacked items | `inset` |

```tsx
<Container size="md">
  <Stack gap="6">
    <PageHeader title="Billing" actions={<Button>Download invoices</Button>} />
    <Grid columns={{ base: 1, md: 2 }} gap="4">
      <PlanCard />
      <PaymentMethodCard />
    </Grid>
  </Stack>
</Container>
```

### Rules

- **No outer margins on components.** A Button never has `margin-top`; the Stack around it sets the gap.
- **Gaps come from space tokens only,** passed as token names (`gap="4"`), not pixels.
- **Inner padding belongs to the component;** outer spacing belongs to the layout.
- **Prefer CSS `gap`** (flex and grid) over margins between siblings.
- **Mirror it in Figma:** auto layout frames with gap and padding bound to spacing variables are the Figma equivalent of Stack and Inline.
- **Don't over-abstract:** if teams already use Tailwind or CSS grid well, a couple of primitives (Stack, Inline) may be all you need.

## 8. From parts to patterns

*[Diagram: a pattern decomposed · settings dialog]*

Composition stacks up through the layers: tokens feed primitives, primitives feed components, components compose into patterns, and patterns into pages. A pattern like this settings dialog is a recipe, not a new component. It's documented with code and a Figma template and should introduce no new styles. If a pattern needs a style the parts can't produce, that's a missing prop or slot on a part, not a reason to add CSS to the pattern.

```tsx
export function NotificationSettingsDialog({ settings, onToggle, ...props }: Props) {
  return (
    <Dialog.Root {...props}>
      <Dialog.Content size="md">
        <Dialog.Title>Notifications</Dialog.Title>
        <Dialog.Description>Choose what we email you about.</Dialog.Description>
        <Dialog.Body>
          <Stack gap="4">
            {settings.map((s) => (
              <List.Item key={s.id}>
                <List.Content><List.Title id={s.id}>{s.label}</List.Title></List.Content>
                <List.End><Switch aria-labelledby={s.id} checked={s.on} onCheckedChange={(on) => onToggle(s.id, on)} /></List.End>
              </List.Item>
            ))}
          </Stack>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button variant="secondary" />}>Cancel</Dialog.Close>
          <Button variant="primary">Save</Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  );
}
```

## 9. Composition in Figma

Figma has its own composition tools, and they should line up with code: the same parts, the same names and the same places where content can change.

| Code concept | Figma equivalent | Notes |
| --- | --- | --- |
| Compound parts (`Dialog.Title`, `Dialog.Footer`) | Nested instances of base components inside the main component | Name layers with the part names so the MCP server and Code Connect see them |
| Slot | Native slot property (Convert to slot) | Set preferred instances to what docs allow; min/max children if relevant |
| Prop on a nested part | Exposed nested instance properties | Expose only what code exposes on the parent |
| `render` / `asChild` | Instance swap with preferred values | e.g. swap a trigger between Button and IconButton |
| Boolean prop | Boolean property controlling a layer's visibility | Name it like the code prop (`hasIcon`) |
| Variant | Variant property | Values match code enums exactly |
| Layout primitives | Auto layout with gap and padding bound to spacing variables | Wrap, min/max sizes, and grid flow cover most layouts |
| Private internals | Base components prefixed `_` or `.`, hidden from publishing | Consumers never insert them directly |

### Build order for a composable Figma component

1. Build the base parts as private components (`_Dialog/Header`, `_Dialog/Footer`).
2. Assemble the public component from instances of those parts with auto layout.
3. Turn content regions into slots with preferred instances (Footer accepts Buttons; Body accepts anything).
4. Add variant and boolean properties that match code props; expose nested properties only where code does.
5. Map the component and its parts with Code Connect so generated code uses the compound API.
6. Document the anatomy on the component page with part names identical to code.

Watch for three traps: detaching instances to rearrange parts (a sign that a slot is missing), "placeholder swap" hacks now that native slots exist, and exposing every nested property, which makes the properties panel unusable.

## 10. State, styling and accessibility across parts

### State

- **Root owns state;** expose it controlled and uncontrolled (`value` / `defaultValue` / `onValueChange`, `open` / `defaultOpen` / `onOpenChange`).
- **Parts announce state as data attributes** (`data-state="open"`, `data-selected`, `data-disabled`) so styling and tests read them without JavaScript.
- **Split context by update frequency** in large components (state vs. actions, or selector-based stores) so one part's change doesn't re-render every part.
- **Expose render-prop state where useful:** `render={(props, state) => …}` lets consumers style by state without reaching into internals.

### Styling

- **Every part takes `className`** and carries a stable `data-slot` (or `data-part`) attribute.
- **Style parts by their own attributes,** not by DOM structure: `[data-slot="dialog-footer"]`, never `.dialog > div:last-child`.
- **Theme with CSS variables** that parts read (`--dialog-padding`) so a consumer can adjust a part's spacing without overriding its styles.
- **Keep the visual contract in the system:** consumers adjust layout around parts, not the parts' internal look.

### Accessibility wiring

Composition splits one widget across several elements, so the system must connect them:

- **Generated ids** link parts: the Root creates ids with `useId`, and parts read them for `aria-labelledby`, `aria-describedby`, `aria-controls`.
- **Required parts** carry the accessible name: `Dialog.Title`, `Field.Label`. Warn in development when they're missing, and offer a visually hidden option rather than making them optional.
- **Focus management** belongs to the Root or Content: trap, restore, initial focus.
- **Roles come from parts, not consumers:** `Tabs.Tab` sets `role="tab"`; a consumer's custom element passed via `render` receives it.
- **Order matters for screen readers:** if parts can be reordered visually, check the DOM order still reads sensibly.

## 11. Recipe catalog

These are common compositions built only from system parts. Publish recipes like these in the docs (and as Figma templates) so teams don't each invent their own.

### Confirmation dialog

```tsx
<Dialog.Root role="alertdialog" open={open} onOpenChange={setOpen}>
  <Dialog.Content size="sm">
    <Dialog.Title>Delete “Q3 roadmap”?</Dialog.Title>
    <Dialog.Description>This removes 14 files. You can't undo this.</Dialog.Description>
    <Dialog.Footer>
      <Dialog.Close render={<Button variant="secondary" />}>Cancel</Dialog.Close>
      <Button tone="danger" onClick={remove}>Delete</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

### Form field with an input group

```tsx
<Field.Root invalid={!!error}>
  <Field.Label>Monthly budget</Field.Label>
  <InputGroup>
    <InputGroup.Addon>$</InputGroup.Addon>
    <Field.Control render={<Input inputMode="decimal" />} />
  </InputGroup>
  <Field.Description>Applies to all workspaces.</Field.Description>
  <Field.Error>{error}</Field.Error>
</Field.Root>
```

### Menu triggered by an icon button, with a submenu

```tsx
<DropdownMenu.Root>
  <DropdownMenu.Trigger render={<IconButton icon={<MoreIcon />} label="More actions" />} />
  <DropdownMenu.Content align="end">
    <DropdownMenu.Item onSelect={rename}>Rename</DropdownMenu.Item>
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger>Move to</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        {folders.map((f) => <DropdownMenu.Item key={f.id} onSelect={() => move(f.id)}>{f.name}</DropdownMenu.Item>)}
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
    <DropdownMenu.Separator />
    <DropdownMenu.Item tone="danger" onSelect={remove}>Delete</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

### Clickable card in a grid

```tsx
<Grid columns={{ base: 1, md: 3 }} gap="4">
  {projects.map((p) => (
    <Card key={p.id} variant="outlined">
      <Card.Media src={p.cover} alt="" />
      <Card.Header>
        <Card.Title><Card.Link href={`/projects/${p.id}`}>{p.name}</Card.Link></Card.Title>
        <Card.Description>Updated {p.updatedAgo}</Card.Description>
      </Card.Header>
      <Card.Footer><Tag tone={p.statusTone}>{p.status}</Tag></Card.Footer>
    </Card>
  ))}
</Grid>
```

### Toolbar with grouped toggles

```tsx
<Toolbar label="Text formatting">
  <Toolbar.ToggleGroup selectionMode="multiple" value={marks} onValueChange={setMarks}>
    <Toolbar.Toggle value="bold" icon={<BoldIcon />} label="Bold" />
    <Toolbar.Toggle value="italic" icon={<ItalicIcon />} label="Italic" />
  </Toolbar.ToggleGroup>
  <Toolbar.Separator />
  <Toolbar.Button render={<Popover.Trigger />} icon={<LinkIcon />} label="Insert link" />
</Toolbar>
```

### Settings row (list item with a switch)

```tsx
<List dividers>
  <List.Item>
    <List.Content>
      <List.Title id="email-notif">Email notifications</List.Title>
      <List.Description>Weekly summary and mentions</List.Description>
    </List.Content>
    <List.End><Switch aria-labelledby="email-notif" checked={on} onCheckedChange={save} /></List.End>
  </List.Item>
</List>
```

## 12. Anti-patterns

| Anti-pattern | Looks like | Why it hurts | Instead |
| --- | --- | --- | --- |
| Prop explosion | `<Card title subtitle image imagePosition footer footerAlign showDivider …>` | Every request adds a prop; combinations become untestable | Compound parts or slots |
| Boolean soup | `isPrimary isLarge isOutlined isDanger` | Conflicting states are possible (`isPrimary` + `isOutlined`?) | One `variant` enum, one `size` enum |
| Children inspection | `React.Children.map(children, c => c.type === Tab ? …)` | Breaks with wrappers, fragments and memo | Context between Root and parts |
| Wrapper hell | Five nested divs around one button to add a tooltip and a link | Bad DOM, broken styling, broken a11y | `render` / `asChild` |
| Leaky internals | Consumers style `.card > div:nth-child(2)` | Any refactor breaks products | `data-slot` attributes and part `className`s |
| Context everywhere | One giant context that every part subscribes to | Every change re-renders everything | Split contexts or selector stores |
| Rigid slots | A slot that accepts only a string | Teams can't add an icon or a link, so they fork | Accept `ReactNode`, constrain in docs |
| Unbounded slots | A slot that accepts anything, with no guidance | Layouts break; patterns diverge | Document allowed content; Figma preferred instances |
| Margins inside components | Button with `margin-left: 8px` | Breaks every layout it's not in | Layout primitives own the gap |
| Convenience-only API | Only `<SimpleTabs items={…} />`, no parts | Teams outgrow it immediately | Ship parts; build the convenience wrapper from them |
| Optional accessible names | `Dialog.Title` optional with no warning | Unlabeled dialogs ship | Required part, visually hidden option, dev warning |

## 13. Choosing an API, documenting it, and composing for agents

### Decision guide

| If the component… | Choose |
| --- | --- |
| Is a single element with a few options (Button, Badge, Spinner) | Props |
| Has a fixed layout with a few content regions (List item, Field adornments) | Props as slots |
| Has parts that can be omitted, reordered or wrapped (Dialog, Card) | Compound parts |
| Has interactive parts that consumers render as their own elements (triggers, links) | `render` / `asChild` on those parts |
| Repeats items that need internal state (calendar cells, virtualized rows) | Render function for the item |
| Must support fully custom markup by expert teams | A documented headless hook, in addition to the parts |
| Has a common simple case and a flexible advanced case | Parts first, plus a convenience wrapper built from them |

### Documenting composable components

- **Anatomy diagram** with numbered parts whose names match code and Figma.
- **A parts table:** each part, whether it's required, what it renders, and its props.
- **Allowed composition:** which parts go inside which, and what slots accept.
- **Recipes** (section 11) for the common combinations.
- **Stories per composition,** not just per prop, so visual tests cover real assemblies.
- **Code Connect** maps for the root and key parts so Figma-to-code output uses the compound API.

### Composing for agents

Compound APIs give agents more ways to go wrong (invented parts, parts outside their root, missing titles). Make the correct composition easy to find and hard to miss:

- **Show complete examples first** in docs and stories; agents copy whole examples more reliably than they assemble from part tables.
- **Type the parts strictly** and export them from one namespace (`Dialog.*`) so autocomplete and type errors catch invented parts.
- **Throw clear development errors** for parts used outside their root or missing required parts; agents read and fix errors well.
- **List allowed children** in each part's JSDoc and in the system's MCP or docs ("`Dialog.Footer` takes Buttons and `Dialog.Close`").
- **Add recipes to the agent's guidelines** (see the Agentic Design Systems tab) for the compositions teams build most.

## 14. Composition map: how each component is built

The 61 components in the A–Z aren't 61 separate builds. They share about eight internal building blocks, they're built from each other (Select uses Popover and Listbox; Icon button uses Button, Icon and Tooltip), and each picks one of the API styles from section 2. This section maps that out component by component, in code and in Figma, so you can see how the composition principles apply in real builds.

### The shared building blocks

These are internal: consumers rarely touch them directly, but every interactive component is assembled from them. Most come from a headless library (Base UI, React Aria, Radix) and are wrapped once by the system.

| Building block | Owns | Typical source |
| --- | --- | --- |
| **Press** | Button semantics, press and hover states, disabled and `focusableWhenDisabled` behavior | Native `button` + a press hook |
| **Disclosure** | Open/closed state (controlled and uncontrolled), `aria-expanded` and `aria-controls` | `useControllableState` + collapsible primitive |
| **Positioner** | Anchoring floating content to a trigger: placement, flip, collision padding, arrow | Floating UI, or the headless library's positioner |
| **Layer** | Portal, focus trap or scope, dismiss on Escape and outside click, inert background, return focus | Headless library dialog/popover layer |
| **Collection** | Items, selection model (single, multiple), disabled items, type-ahead, virtualization hooks | Headless library collection/list primitives |
| **Roving focus** | One tab stop per group; arrow keys move focus within it | Roving-tabindex or `aria-activedescendant` utility |
| **Field** | Generated ids; label, description and error wiring; `invalid`, `required`, `disabled` passed to the control | System Field context |
| **Live region** | Polite or assertive screen reader announcements | A single app-level announcer |

One more utility sits under almost everything: the render/merge helper that lets a part render as another element and merges props, handlers, classNames and refs (section 5).

### Which components use which blocks

| Component | Press | Disclosure | Positioner | Layer | Collection | Roving focus | Field | Live region |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Accordion | ● | ● |  |  |  | ● |  |  |
| Button, Toggle button, Icon button | ● |  |  |  |  |  |  |  |
| Button group, Toolbar | ● |  |  |  |  | ● |  |  |
| Calendar | ● |  |  |  | ● | ● |  | ● |
| Carousel | ● |  |  |  |  | ● |  | ● |
| Checkbox, Switch | ● |  |  |  |  |  | ● |  |
| Chip group, Segmented control | ● |  |  |  | ● | ● |  |  |
| Color picker | ● | ● | ● | ● |  | ● | ● |  |
| Combobox, Search with suggestions |  | ● | ● | ● | ● |  | ● | ● |
| Command palette |  | ● |  | ● | ● |  |  | ● |
| Context menu, Dropdown menu, Menu bar | ● | ● | ● | ● | ● | ● |  |  |
| Data table | ● |  |  |  | ● | ● |  | ● |
| Date picker | ● | ● | ● | ● | ● | ● | ● | ● |
| Dialog, Drawer |  | ● |  | ● |  |  |  |  |
| Disclosure | ● | ● |  |  |  |  |  |  |
| File upload | ● |  |  |  |  |  | ● | ● |
| Input, Textarea, Number input |  |  |  |  |  |  | ● |  |
| Listbox |  |  |  |  | ● | ● | ● |  |
| Navigation (side nav) | ● | ● |  |  |  |  |  |  |
| Pagination, Stepper | ● |  |  |  |  |  |  |  |
| Popover | ● | ● | ● | ● |  |  |  |  |
| Radio group, Rating |  |  |  |  | ● | ● | ● |  |
| Select | ● | ● | ● | ● | ● |  | ● |  |
| Slider |  |  |  |  |  |  | ● |  |
| Tabs | ● |  |  |  | ● | ● |  |  |
| Toast | ● |  |  |  |  |  |  | ● |
| Tooltip |  | ● | ● |  |  |  |  |  |
| Tree view | ● | ● |  |  | ● | ● |  |  |

Fixing a block fixes every row that uses it. A focus-return bug in Layer is one fix for eleven components, and a type-ahead improvement in Collection reaches menus, selects, listboxes and trees at once. That's the strongest argument for building on shared blocks instead of per-component logic.

### Leaf components: configured with props

These single-element components have no parts and no slots beyond an icon prop. They're the atoms every other build reuses. In Figma they're variant sets with boolean and instance-swap properties.

| Component | API style | Parts / slots | Can render as | Built from | Figma build |
| --- | --- | --- | --- | --- | --- |
| Button | Props | `iconStart`, `iconEnd` | Link (`render`) | Press, Spinner, Icon | Variant set (variant × size × state); booleans for icons; instance swap for the icon |
| Icon button | Props, `label` required | `icon` | Link, menu trigger | Button + Icon + Tooltip | Variant set; icon as instance swap; tooltip shown in docs, not baked in |
| Toggle button | Props | `icon` | — | Button + pressed state | Variant with `pressed` true/false |
| Link | Props | `iconEnd` | Router link (`render`) | Native `a`, Icon | Text style + variants (inline, standalone); external icon boolean |
| Badge | Props | — | — | Visually hidden (for count labels) | Variant set (tone × variant); text property for the count |
| Tag | Props | `icon` | — | Icon | Variant set (tone × size); icon boolean + swap |
| Avatar | Props + optional parts (Image, Fallback) | Image, Fallback, status | — | Image loading state, Visually hidden | Variant set (size × shape); image fill; status boolean |
| Icon | Props | — | — | SVG source | One component per icon, color bound to a variable |
| Kbd | Props | — | — | Native `kbd` | Small text component; keys as text property |
| Divider | Props | `label` | — | `hr` or decorative element | Variant (orientation); label boolean |
| Spinner | Props | — | — | Live region (label) | Variant set (size); motion in prototype only |
| Skeleton | Props + a `loading` wrapper | — | — | Visually hidden, `aria-busy` | Variant set (shape) |
| Progress | Parts (Root, Label, Track, Indicator, Value) | Label, Value | — | Native `progress`/`meter` semantics | Variant (shape × size); width bound to a number variable for demos |
| Visually hidden | Props | children | `as` (narrow union) | CSS clip pattern | Not built in Figma; documented only |

### Slotted and container components

These components have a fixed layout and named regions. They compose other components into their slots and own the spacing between regions. In Figma, native slots and base components do most of the work here.

| Component | API style | Parts / slots | Can render as | Built from | Figma build |
| --- | --- | --- | --- | --- | --- |
| Card | Slot parts | Media, Header (Title, Description), Body, Footer; Link stretches over the card | `as` (article, li) | Box, Link | Base parts (`_Card/Header`, `_Card/Footer`); Body and Footer as slots; variants for surface |
| Alert | Slot parts | Title, Description, Actions; icon | — | Icon, Icon button (dismiss), Live region | Variant set (tone); Actions as a slot; dismiss boolean |
| Banner | Props + Action part | message (children), Action | — | Icon, Link/Button, Icon button | Variant (tone); action and dismiss booleans |
| Empty state | Props + Actions slot | illustration, title, description, Actions | — | Heading, Button | Variant (kind, size); Actions slot with Button preferred |
| List | Compound (List, Item) + slots | Item: Start, Content (Title, Description), End | Item as link or button | Stack, Divider, Avatar/Checkbox in Start | `_List/Item` base; Start and End slots with preferred instances (Avatar, Icon, Checkbox, Tag, Switch) |
| Header (app bar) | Slot parts | Brand, Nav, Search, Actions, Account, MobileMenu | — | Navigation, Search, Icon button, Dropdown menu (account) | Layout frame with slots per region; responsive variants |
| Breadcrumb | Compound (Root, Item, Link) | separator, overflow menu | Link as router link | Link, Dropdown menu (collapsed items) | Item base component; separator as a property; overflow variant |
| Button group | Container | Buttons as children | — | Button, Roving focus (if toolbar-like), Dropdown menu (split) | Auto layout frame; `attached` variant; slot for buttons |
| Pagination | Props, parts for custom layouts | Prev, Pages, Next, PageSize, Summary | Page links (`getPageHref`) | Button, Link, Select (page size) | Variant (full, compact, simple) |
| Stepper | Compound (Stepper, Step) | Step: Indicator, Title, Description; Separator | Step as link | Press, Icon | `_Step` base with status variant; auto layout for orientation |
| Form field | Compound (Root, Label, Control, Description, Error) | Control is a slot for any input | Control `render` | Field context | `_Field` base wrapping any control instance; error and description booleans |
| Table | Parts over native elements | Caption, Head, Row, HeaderCell, Body, Cell, Foot | — | Native table | Cell and row base components; table built with auto layout rows |
| Navigation | Compound (Root, Section, Group, Item) or `items` data | Item: icon, label, badge | Item as router link | Disclosure (groups), Badge, Tooltip (rail) | `_Nav/Item` base with state variants; collapsed rail variant |

### Overlay compounds

Overlays are everything that appears above the page. They share one shape (Root → Trigger + Content) and two building blocks (Positioner for anchored overlays, Layer for anything that traps or dismisses). Learn Popover and you've learned the family. In Figma, overlays are built as an open state shown next to the trigger, with content regions as slots.

| Component | API style | Parts / slots | Can render as | Built from | Figma build |
| --- | --- | --- | --- | --- | --- |
| Popover | Compound | Root, Trigger, Portal, Content, Title, Arrow, Close | Trigger, Close | Press, Disclosure, Positioner, Layer (non-modal) | `_Popover/Surface` base; Content as a slot; arrow and side variants |
| Tooltip | Compound + `content` shortcut | Root, Trigger, Content, Arrow; Provider for shared delay | Trigger | Disclosure, Positioner (hover and focus) | Small variant set (side); documented beside triggers, not inside them |
| Dialog | Compound | Root, Trigger, Portal, Overlay, Content, Title (required), Description, Body, Footer, Close | Trigger, Close | Disclosure, Layer (modal), Button, Icon button | `_Dialog/Header`, `_Dialog/Footer` bases; Body and Footer slots; size variants |
| Drawer | Compound, same parts as Dialog | Header, Title, Body, Footer, Close | Trigger, Close | Disclosure, Layer (modal or not), resize handle | Same bases as Dialog; side variant |
| Dropdown menu | Compound | Root, Trigger, Content, Item, Group, Label, Separator, CheckboxItem, RadioGroup, RadioItem, Sub, SubTrigger, SubContent | Trigger, Item (as link) | Press, Disclosure, Positioner, Layer, Collection, Roving focus, Kbd | `_Menu/Item` base with variants (default, checkbox, radio, submenu, danger); menu surface with an items slot |
| Context menu | Compound, Dropdown menu's parts | Trigger wraps the target area | Trigger | Everything Dropdown menu uses, positioned at the pointer | Reuses the menu bases; documented with an example target |
| Menu bar | Compound | Root, Menu (Trigger + Content) | Triggers | Dropdown menu × n + Roving focus across triggers | Bar frame with menu trigger instances; menus reuse menu bases |
| Command palette | Compound | Dialog, Input, List, Group, Item, Empty | Item | Dialog (Layer), Combobox logic (Collection, Live region), Kbd | Built from Dialog and List item bases; example states (results, empty) |
| Toast | Imperative `toast()` + parts | Toaster (Viewport), Root, Title, Description, Action, Close | Action | Live region, Button, Icon button, Layer (viewport only, no trap) | Variant set (tone); stacked example frame |

### Collection and navigation compounds

These components manage a set of items: selection, keyboard movement between items, and type-ahead. All of them are Collection + Roving focus underneath, which is why their keyboard behavior can be consistent. In Figma they're built from an item base component with state variants, repeated inside a container with a slot.

| Component | API style | Parts / slots | Can render as | Built from | Figma build |
| --- | --- | --- | --- | --- | --- |
| Disclosure | Compound | Root, Trigger, Panel | Trigger | Press, Disclosure | Trigger base with expanded variant; Panel as a slot |
| Accordion | Compound | Root, Item, Header, Trigger, Content | Trigger | Disclosure × n, Roving focus (optional), heading | `_Accordion/Item` base (expanded variant); Content slot |
| Tabs | Compound | Root, List, Tab, Indicator, Panel | Tab (rarely; route tabs use nav links) | Press, Collection (single select), Roving focus | `_Tab` base (state variants); tab list with a slot; Panel slot |
| Segmented control | Compound | Root, Item | — | Press, Collection, Roving focus (radio-group semantics) | `_Segment` base (selected variant); container with items slot |
| Chip (group) | Compound (ChipGroup, Chip) | Chip: icon/avatar, label, remove | — | Press, Collection, Roving focus, Icon button (remove) | `_Chip` base (selected, removable variants) |
| Toolbar | Compound | Root, Button, ToggleGroup, Toggle, Separator, Link | Button (e.g. as a Popover trigger) | Roving focus, Toggle button, Icon button, Divider | Auto layout bar; items slot with preferred instances |
| Listbox | Compound | Root, Section, Option | — | Collection, Roving focus, Field | `_Listbox/Option` base (selected, focused, disabled); section header base |
| Select | Compound | Root, Label, Trigger, Value, Icon, Popup, Group, Item, ItemText, ItemIndicator | Trigger | Field, Press, Disclosure, Positioner, Layer, Listbox | Trigger component (states) + popup built from Listbox option bases |
| Combobox | Compound | Root, Label, Input, Trigger, Popup, List, Group, Item, Empty, Loading | Item (render function) | Field, Input, Disclosure, Positioner, Layer, Listbox, Live region | Input-based trigger + Listbox popup; states: typing, results, empty, loading |
| Search | Props; Combobox when suggestions are on | Input, icon, clear, scope | — | Input, Icon button (clear), Combobox | Input variant with search icon; suggestion state reuses Combobox |
| Tree view | Compound with render function | Root, Item, Chevron, Label, nested Items | Item content | Collection, Roving focus, Disclosure per node | `_Tree/Item` base with level and expanded variants; indentation via padding variable |
| Data table | Data-driven (columns) + parts | Toolbar, Table, Header, Row, Cell, BulkActions, Pagination | Cells (renderers) | Table parts, Checkbox, Press (sort), Collection (selection), Pagination, Empty state, Skeleton | Built from Table cell and row bases; toolbar and bulk-actions slots |
| Carousel | Compound | Root, Viewport, Slide, Prev, Next, Indicators, PlayPause | Prev, Next | Press, Roving focus (indicators), Live region | Viewport frame with slides slot; control bases |

### Form controls and composite inputs

Every form control plugs into Field, so labels, hints, errors and `invalid` work the same way everywhere. The composite inputs at the bottom of the table are compositions of compositions: Date picker is Field + DateField + Popover + Calendar.

| Component | API style | Parts / slots | Can render as | Built from | Figma build |
| --- | --- | --- | --- | --- | --- |
| Input | Props; InputGroup for addons | prefix, suffix, clear | — | Field, Icon button (clear, reveal) | Variant set (size × state); prefix/suffix slots |
| Textarea | Props | Field.Count | — | Field, Live region (count) | Variant set (state); auto-height example |
| Number input | Compound | Root, Decrement, Input, Increment | — | Field, Input, Press (steppers) | Input variant with stepper buttons as instances |
| Checkbox | Props; CheckboxGroup compound | Indicator, label, description | — | Press, Field (group legend), Icon (check, dash) | Variant set (checked × state); `_Checkbox/Box` base; group frame |
| Radio group | Compound (RadioGroup, Radio) | Radio: indicator, label, description | — | Collection (single select), Roving focus, Field | `_Radio` base (selected × state); card variant built on Card base |
| Switch | Props | Thumb, label, description | — | Press, Field | Variant set (on × state × size) |
| Slider | Compound | Root, Track, Range, Thumb (one per value), Marks, Output | — | Field, keyboard and pointer handling, Visually hidden (thumb labels) | Track and thumb bases; range variant with two thumbs |
| Rating | Props | — | — | Radio group (interactive) or Icon + text (read-only) | Variant (value, read-only) built from icon instances |
| File upload | Compound | Root, Dropzone, Trigger, Hint, List, FileItem | Trigger | Press, Field, Progress, Icon button (remove, retry), Live region | Dropzone variants (idle, drag-over, error); `_FileItem` base with status variant |
| Calendar | Compound with render function | Root, Header (Prev, Heading, Next), Grid, Cell | Cell content | Press, Collection (dates), Roving focus (grid), Live region (month change) | `_Calendar/Cell` base with every day state; month grid built with auto layout |
| Date picker | Compound | Root, Field, Trigger, Popover, Calendar | Trigger | Field, DateField, Popover, Calendar (see diagram) | Assembled from Input, Popover surface and Calendar instances |
| Color picker | Compound | Root, Trigger, Content, Area, HueSlider, AlphaSlider, Input, Swatches | Trigger | Popover, Slider, Input, Roving focus (swatches), Field | Popover surface with area, slider and swatch bases as slots |

### Compositions of compositions

*[Diagram: date picker decomposed · 4 components, 5 building blocks]*

The date picker shows why the layering pays off. It adds almost no new logic of its own: positioning, focus trapping, dismissal, label wiring and keyboard movement all come from blocks that other components already use and test. The same holds in Figma: it's assembled from Input, Popover and Calendar instances instead of drawn from scratch, so a change to the Calendar cell or the popover surface flows into the Date picker automatically.

When you plan a new component, find its row neighbors in the map first. If it needs a floating list, it's built on Popover and Listbox; if it's a set of mutually exclusive options, it's Collection + Roving focus with radio semantics. New logic should be the exception, and new building blocks rarer still.

---

# Component Slots

Slots are where the system meets product content. A slot is a named place in a component where the consumer puts their own content, while the component keeps control of layout, spacing and accessibility wiring. Get slots right and teams rarely need to detach or fork a component; get them wrong and every new need becomes a prop, a fork or a broken layout. Component Composition 4 introduces the three ways to write slots in React. This tab goes further: naming, what a slot owns, constraints, accessibility, Figma, docs and testing, plus a catalog of the slots in the standard components.

## 1. One word, several meanings

"Slot" means different things in different tools, and teams talk past each other when they don't say which one they mean.

| Term | Where | What it is |
| --- | --- | --- |
| **Slot (the concept)** | Everywhere | A named region in a component that accepts consumer content: `start`, `title`, `actions` |
| **Slot prop** | React | A prop that takes a `ReactNode`: `<ListItem end={<Tag>Admin</Tag>} />` |
| **Slot part** | React compound components | A child component that fills a region: `<Card.Footer>` |
| **`children`** | React | The default slot, the one main content region |
| **`<slot>` and named slots** | Web Components, Vue; snippets in Svelte | The platform or framework feature for the same idea |
| **`Slot` (the primitive)** | Radix and shadcn/ui | The component behind `asChild`, which merges props onto its child. It's element control, not a content region (Component Composition 5) |
| **`slot` prop** | React Aria Components | Tells a child which region of its parent it fills, so the parent can pass it props: `<Heading slot="title">` inside a Dialog |
| **`data-slot`** | shadcn/ui and many systems | A stable attribute that names a part for styling and tests (Component Composition 10) |
| **Figma slot** | Figma | A native component property for a free-form content area, generally available since June 2026 (Design to Code 2) |

In this tab, "slot" means the concept. When the mechanism matters, the text names it.

## 2. When a region should be a slot

Four tools can fill a region of a component. Pick the narrowest one that covers real use.

| Tool | Use when the content is… | Example |
| --- | --- | --- |
| **Text prop** | Always plain text | `label="Email notifications"` |
| **Enum or icon prop** | One of a known set | `tone="danger"`, `icon={<TrashIcon />}` from the icon set |
| **Slot** | Varied, but the region's position and size are fixed | List item `end`: a Tag, a Switch, a timestamp or a menu |
| **Part** | Optional, repeatable, or needs its own props and wiring | `Dialog.Footer`, `Card.Media`, `Tabs.Tab` |

Signals that a region needs to become a slot:

- **Prop requests that name content types:** `badgeText`, `avatarUrl`, `showTimestamp`, `secondaryAction`. Each is one case of a slot.
- **High detach rates in Figma** on one component, where people detach to put something different in the same spot (Decision Frameworks 5.2).
- **`className` overrides and wrappers** in product code that position extra content inside the component.
- **Forks** that differ from the original only in one region.

Signals that a slot is the wrong answer:

- The content always has the same shape. A slot adds freedom nobody needs and makes the component harder to lint and document.
- The region is behavior, not content. A dismiss button with fixed placement and label is a prop (`onDismiss`), not an `actions` slot.
- Teams use the slot to change the layout of the whole component. That's a sign the component needs parts, or that it's two components.

## 3. The slot vocabulary

Slot names are an API, and the same name must mean the same thing in every component, in Figma and in the docs. Agree on a small vocabulary early and use only those names.

| Name | Holds | Used in |
| --- | --- | --- |
| `start` / `end` | Leading and trailing content of a row: avatar, icon, checkbox, tag, switch, meta text | List item, Tree item, Menu item, Table cell, Header |
| `iconStart` / `iconEnd` | One icon, sized and colored by the component | Button, Link, Badge, Tab |
| `prefix` / `suffix` | Inline adornments inside a text field: currency, unit, search icon, a clear button | Input, Number input, Combobox input |
| `media` | An image, video, illustration or map at the edge of a container | Card, Empty state, Dialog |
| `title` / `description` | The heading and supporting text of a container; the title usually names it for assistive tech | Card, Dialog, Alert, Empty state, List item |
| `actions` | One or more buttons or links that act on the container | Card, Alert, Banner, Empty state, Page header, Toast |
| `children` | The main content | Every container |
| `footer` / `header` | A full-width band at the bottom or top | Card, Dialog, Drawer, Popover, Sidebar |
| `indicator` | A visual state marker: chevron, check, radio dot | Accordion, Select, Checkbox, Menu item |
| `empty` / `loading` | What renders when there's no content, or while it loads | Combobox, Data table, List, Select |

Rules for names:

- **Logical, never physical.** `start` and `end`, not `left` and `right`, so slots flip in right-to-left layouts.
- **Role, not content.** `actions`, not `buttons`; `media`, not `image`.
- **Plural when it holds several.** `actions` holds a group; `indicator` holds one thing.
- **Same name in every layer.** The prop, the part (`Card.Actions`), the `data-slot` value (`card-actions`), the Figma slot and its layer name, and the docs heading all match.

## 4. What the slot owns and what the content owns

The contract of a slot is a division of labor. The component owns the region; the content owns itself.

| The slot owns | The content owns |
| --- | --- |
| Position in the layout and its order in the DOM | Its own internal layout |
| Spacing between the slot and its neighbors (`gap`) | Its own padding |
| Alignment and how the region grows, shrinks or truncates | Its own text and its truncation inside the space it gets |
| Default size and color for icons placed in it | Its own colors beyond the inherited defaults |
| Collapsing when empty | Being present or absent |
| Accessibility wiring between regions (`aria-labelledby`, `aria-describedby`) | Its own name, role and state |

Techniques that keep the contract:

- **Spacing comes from `gap`, never margins.** Content in a slot should have no outer margin; the component's `gap` spaces regions, and an empty region adds no space.
- **Don't render empty wrappers.** If `end` is undefined, render no `end` element, so `gap` doesn't leave a hole.
- **Icons inherit.** Icons use `currentColor`, and the slot sets a default size: `[data-slot="button"] > svg { width: 1rem; height: 1rem; }`. Let an explicit size class win.
- **The container can respond to what's in its slots.** With `:has()`, a header switches to two columns only when it has an action, with no extra prop:

```css
[data-slot="card-header"]:has([data-slot="card-action"]) {
  grid-template-columns: 1fr auto;
}
```

- **Pass props down by context, not by cloning.** A parent can tell a Button in its `actions` slot to be small, or a Heading in its `title` slot to take an ID, through context the child reads. React Aria Components does this with its `slot` prop; your own system can do it with a context per part. Avoid `React.cloneElement` on slot content: it breaks as soon as the content is wrapped.

## 5. Constraining what goes in a slot

Every slot sits somewhere between fully open and fully fixed. Choose deliberately, per slot.

| Level | How | Good for |
| --- | --- | --- |
| **Open** | Accept any `ReactNode`; no guidance | `children` of a generic container |
| **Guided** | Accept any `ReactNode`; docs list allowed content; Figma preferred instances match the list | Most slots: `end`, `actions`, `media` |
| **Linted** | A lint rule flags known bad content: interactive elements inside interactive slots, a second primary button in `actions` | Slots where misuse is common and costly |
| **Data, not elements** | Accept data and render it yourself: `actions={[{ label, onClick }]}` | When every use must look and behave the same: toast actions, table row actions |

One trap: TypeScript can't restrict which component is passed as a slot. Every JSX expression has the same type, `JSX.Element`, so `end?: ReactElement<SwitchProps>` won't stop someone passing a `<Tag>`. If a slot truly must hold one kind of thing, take data or a narrow prop instead of an element. Don't inspect `children` at runtime to enforce it either; that breaks with wrappers and fragments (Component Composition 12).

## 6. Accessibility in slots

Slots split one widget across content that different people write, so the component has to connect the pieces.

- **Title slots name their container.** The root generates an ID, the title part uses it, and the container points at it with `aria-labelledby`. Make the title required on Dialog and Drawer, with a visually hidden option and a development warning when it's missing.
- **Description slots describe it.** Same pattern with `aria-describedby`, only when a description is present.
- **Let consumers set the heading level.** A title slot that always renders an `h2` is wrong half the time. Accept `as` or `render`, or a `level` prop, with a sensible default.
- **DOM order is reading and focus order.** Render slots in the order people read them. Don't reorder visually with CSS `order` or `row-reverse`, which puts focus order out of step with what people see.
- **No interactive content inside an interactive slot.** A button inside a clickable card, or a link inside a button, is invalid and unpredictable for keyboard and screen reader users. Use the stretched link pattern: the card's title link covers the card, and the `actions` slot sits above it.
- **Decorative content stays silent.** Icons in `start` or `iconStart` are `aria-hidden` unless they carry meaning that the text doesn't.
- **Icon-only content still needs a name.** An Icon button in `end` needs its own `aria-label`; the slot can't supply one.
- **Announcements belong to the component.** If slot content changes and people need to know (a result count, a status), the component owns the live region, not the content.

## 7. Slots in code

### Props as slots

```tsx
import { tv } from 'tailwind-variants';

const listItem = tv({
  slots: {
    base: 'flex items-center gap-3 py-2',
    start: 'shrink-0 text-fg-muted',
    content: 'min-w-0 flex-1',
    title: 'truncate font-medium',
    description: 'text-sm text-fg-muted',
    end: 'shrink-0',
  },
});

type ListItemProps = Omit<React.ComponentProps<'li'>, 'title'> & {
  start?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  end?: React.ReactNode;
};

export function ListItem({ start, title, description, end, className, ...props }: ListItemProps) {
  const s = listItem();
  return (
    <li data-slot="list-item" className={s.base({ className })} {...props}>
      {start && <span data-slot="list-item-start" className={s.start()}>{start}</span>}
      <span data-slot="list-item-content" className={s.content()}>
        <span data-slot="list-item-title" className={s.title()}>{title}</span>
        {description && <span data-slot="list-item-description" className={s.description()}>{description}</span>}
      </span>
      {end && <span data-slot="list-item-end" className={s.end()}>{end}</span>}
    </li>
  );
}
```

tailwind-variants' `slots` keeps each region's classes, and their variants, in one place, so a `size` variant can change the title and the gap together.

### Slot parts that wire accessibility

```tsx
const CardContext = createContext<{ titleId: string } | null>(null);

export function Card({ children, ...props }: React.ComponentProps<'article'>) {
  const titleId = useId();
  return (
    <CardContext value={{ titleId }}>
      <article data-slot="card" aria-labelledby={titleId} {...props}>{children}</article>
    </CardContext>
  );
}

export function CardTitle({ as: Heading = 'h3', ...props }: { as?: 'h2' | 'h3' | 'h4' } & React.ComponentProps<'h3'>) {
  const ctx = use(CardContext);
  if (!ctx) throw new Error('Card.Title must be inside Card');
  return <Heading id={ctx.titleId} data-slot="card-title" {...props} />;
}
```

If the title is optional, only set `aria-labelledby` when a title has registered itself, so the card never points at an ID that doesn't exist.

### Slots and Server Components

Slots are how client components hold server-rendered content. A client component can't import a server component, but it can receive one through `children` or a slot prop:

```tsx
// page.tsx (a server component)
<Sidebar header={<TeamSwitcher />} footer={<UsageMeter />}>
  <ProjectList />
</Sidebar>
```

`Sidebar` can be a client component with its own state; `UsageMeter` and `ProjectList` can still fetch data on the server. Design layout components with slots and they work on both sides of the boundary.

## 8. Slots in Figma

Figma's native slots (Design to Code 2) let the Figma component match code region for region. The rules that keep them in sync:

| In code | In Figma |
| --- | --- |
| Slot prop or slot part, named `actions` | A slot property named `actions` on a layer named `Actions` |
| Allowed content listed in docs | Preferred instances set to the same list; turn on "Only allow preferred instances" for slots that are guided strictly |
| Region renders nothing when empty | The slot's auto layout collapses with no content, and the parent's gap closes |
| Default content in stories | Realistic default content in the main component's slot, so new instances look finished |
| `start` / `end` | Slots named `start` and `end`; check them in a mirrored right-to-left example |
| Content limits (one to three actions) | Min and max children on the slot (they warn, they don't block) |

Migrating a library from placeholder swaps to slots:

1. Inventory components that use a placeholder instance or a hidden "swap me" layer, and rank them by detach rate.
2. Convert the placeholder frame to a slot (Convert to slot), name it to match code, and set preferred instances.
3. Publish as a minor release with a note: existing instances keep working, and new content goes in the slot.
4. Update the Code Connect mapping so the slot maps to the code slot.
5. Watch the detach rate for the next month. If it doesn't drop, the slot is in the wrong place or too narrow.

## 9. Documenting slots

Every component page with slots gets a slots table next to the props table.

| Slot | Accepts | Required | Empty behavior | Notes |
| --- | --- | --- | --- | --- |
| `start` | Avatar, Icon, Checkbox | No | Collapses | Icons are decorative unless labeled |
| `title` | Text, or a Link for a navigable item | Yes | n/a | Names the item for assistive tech |
| `description` | Text | No | Collapses | Two lines, then truncates |
| `end` | Tag, Switch, Icon button, meta text | No | Collapses | Only one interactive element |

Then:

- **Show real content in each slot,** one example per allowed type, so people copy the right thing.
- **Show the don'ts:** two primary buttons in `actions`, a button inside a clickable card, a paragraph in `title`.
- **Write slot metadata for agents.** List each slot with its accepted components in the component's metadata, so the docs catalog, `llms.txt` and agent guidance all draw from one place (Agentic Design Systems 3).

## 10. Testing slots

Slots multiply the states a component can be in. Test them at each layer of Component Testing:

- **Empty, one, many:** every optional slot with nothing in it (no stray wrapper, no extra gap), with one item, and at the documented maximum.
- **Extreme content:** a long title next to a wide `end`, a tall `media`, an RTL story where `start` and `end` swap sides.
- **Accessibility wiring:** the container's name comes from the title slot; the description is linked only when present; tab order follows reading order.
- **Visual regression:** one story per allowed type of slot content, not just the default.
- **Lint:** rules for slot misuse, like interactive elements inside interactive slots, with test cases taken from real violations (Component Testing 6).

## 11. Slot catalog

The slots in the standard components (Component A–Z), with what each accepts.

| Component | Slots | Typical content | Notes |
| --- | --- | --- | --- |
| Button | `iconStart`, `iconEnd` | One icon | Sized by the button; spinner replaces it while loading |
| Input | `prefix`, `suffix` | Unit, currency, icon, Icon button | Interactive suffixes need their own labels |
| Form field | `label`, `description`, `errorMessage`, control as `children` | Text; one control | Wires `aria-describedby` and `aria-invalid` |
| List item | `start`, `title`, `description`, `end` | Avatar, Checkbox, Tag, Switch, meta | One interactive element in `end` |
| Menu item | `start` (icon), `children`, `end` (shortcut, submenu indicator) | Icon, text, Kbd | No buttons inside items |
| Card | `media`, `title`, `description`, `children`, `actions`, `footer` | Image, text, Buttons | Stretched link for clickable cards |
| Dialog | `title`, `description`, `children`, `footer` | Text, form, Buttons | Title required; footer holds the actions |
| Drawer | `title`, `description`, `children`, `footer` | Same as Dialog | Footer sticks to the bottom on long content |
| Alert | `icon`, `title`, `description`, `actions` | Icon from tone, text, Buttons or Links | Icon defaults from `tone` |
| Banner | `children`, `actions` | Text, one Link or Button | One action, at most |
| Empty state | `media`, `title`, `description`, `actions` | Illustration, text, Buttons | One primary action |
| Toast | `title`, `description`, `actions` | Text, one action | Actions as data for consistency |
| Page header | `title`, `description`, `actions`, `children` (breadcrumb, tabs) | Heading, Buttons, Breadcrumb | Actions collapse into a menu on narrow screens |
| Header (app bar) | Brand, Nav, Search, Actions, Account | Logo, Navigation, Icon buttons | Products fill regions; the system owns collapse |
| Data table | Toolbar, `emptyState`, cells | Filters, Empty state, cell content | Cells are slots with column-level rules |
| Combobox, Select | `empty`, `loading`, item `children` | Text, Spinner, rich rows | Rich rows still need a text value for typeahead |
| Tabs | Tab `icon`, `children`; Panel `children` | Icon, text, Count | Keep counts out of the accessible name or say them clearly |

## 12. Slot anti-patterns

| Anti-pattern | Looks like | Why it hurts | Instead |
| --- | --- | --- | --- |
| Physical names | `left`, `right`, `leftIcon` | Wrong in right-to-left layouts | `start`, `end`, `iconStart` |
| Prop and slot for one region | `title` and `titleNode`, `icon` and `renderIcon` | Two ways to do one thing; docs and agents pick either | One slot that accepts text or a node |
| Empty wrappers | `<div class="end"></div>` when `end` is undefined | Extra gap, empty layout boxes | Render the wrapper only when there's content |
| Margins in slot content | A Tag with `margin-left: 8px` to sit in `end` | Wrong in every other place the Tag is used | The slot's `gap` spaces it |
| Cloning slot content | `cloneElement(end, { size: 'sm' })` | Breaks when the content is wrapped | Context the content reads |
| Layout escape hatch | `layout` slot that replaces the whole body | The component no longer guarantees anything | Parts, or a different component |
| Nested interactive content | A Button in the `actions` of a card that's itself a button | Invalid markup, broken keyboard and screen reader behavior | Stretched link pattern |
| Too many slots | Ten optional regions on one container | Combinations nobody designed or tested | Fewer slots, or compound parts with recipes |
| Slots Figma doesn't have | Code has `actions`; Figma uses a hidden layer and detaches | Designs drift from what's buildable | Native Figma slot with the same name |

## 13. Checklist

### New or changed slot

- [ ] The region needs varied content; a text, enum or icon prop wouldn't cover real use
- [ ] Named from the slot vocabulary, logical not physical
- [ ] Constraint level chosen (open, guided, linted, data) and written in the docs
- [ ] Collapses cleanly when empty, with spacing from `gap`
- [ ] Accessibility wiring in place: title, description, focus order, no nested interactive content
- [ ] Figma slot with the same name, preferred instances matching the docs, and realistic default content
- [ ] Code Connect maps the Figma slot to the code slot
- [ ] Slots table on the docs page, with examples and don'ts
- [ ] Stories for empty, one, many, extreme content and RTL
- [ ] Slot metadata updated for the catalog and agent guidance

---

# Component Testing

A component is a contract, and tests are how you keep it. This tab covers what to test and who tests it: design checks that happen before any code exists, engineering tests that guard behavior and accessibility, visual regression, and lint rules that catch mistakes in the editor before a test ever runs. Tool names are current as of November 2026; the layers and the rules carry over to whatever replaces them.

## 1. The testing layers

*[Diagram: testing layers · from lint in the editor to sign-off before release]*

No single kind of test covers a component. Each layer catches a different class of bug at a different cost, and the cheap layers should catch as much as they can so the expensive ones stay small.

| Layer | What it catches | Typical tools | Runs | Owned by |
| --- | --- | --- | --- | --- |
| **Design checks** | Missing states, unbound values, contrast, broken resizing, props that don't match code | Figma variables, Check designs, lint plugins, a stress-test page | While designing, before handoff | Designer |
| **Static analysis** | Type errors, raw values, banned imports, misuse of the API, missing labels | TypeScript, ESLint, Stylelint, token schema validation | On save, pre-commit, every PR | Engineer, with rules owned by the system team |
| **Unit and interaction** | Broken behavior: props, events, keyboard, controlled and uncontrolled state | Vitest, Testing Library, Storybook `play` functions | Every PR | Engineer |
| **Automated accessibility** | Missing names, invalid ARIA, contrast in rendered output | axe-core in unit tests and Storybook | Every PR | Engineer |
| **Visual regression** | Unintended visual change in any story, theme or direction | Chromatic, Playwright screenshots | Every PR | Engineer runs it, designer approves visual changes |
| **Manual accessibility** | What automation can't judge: announcements, focus order, reading order, usability with assistive tech | VoiceOver, NVDA, keyboard, zoom | New or changed interactive components | Accessibility owner |
| **Parity review** | Drift between the Figma component and the coded one | Side-by-side review in Storybook and Figma | Before a component leaves `labs` | Designer and engineer together |
| **Consumer checks** | Breakage in real products: CSS conflicts, bundler issues, API assumptions | Canary releases, smoke tests in the largest consuming apps | Before each release | System team, with consuming teams |

Two rules keep the stack healthy. First, push every check as far left as it will go: a lint rule that blocks a raw hex value is cheaper than a visual diff that shows the wrong gray. Second, never let automation stand in for judgment. Automated accessibility checks find a minority of real issues, and a passing visual diff only means nothing changed, not that it was right to begin with.

## 2. Design considerations

Design testing starts before handoff. A component that ships with a missing state or a resizing bug was usually broken in Figma first.

### Test the spec, not just the screen

Run every component through the states matrix (Components 1) and check each cell exists, in every mode the system supports:

- **States:** every row of the matrix, including the ones that are easy to skip: focus-visible, loading, read-only, invalid, and disabled with a reason.
- **Modes:** light, dark, high contrast if you support it, each density, each brand.
- **Direction:** an RTL version of anything with icons, chevrons or asymmetric padding.
- **Content extremes:** a one-character label, a 60-character label, a label in German, no items, one item, a thousand items, a missing image, a name with no avatar.
- **Size and zoom:** the smallest container the component claims to support, and how it reflows at 320px wide.

### Stress-test the Figma component

Keep a stress-test page for each component in the library file. It holds instances with extreme content, every variant in every mode, and nested use inside its most common parents. Before publishing a change:

1. **Unbound values:** every fill, stroke, radius, spacing and type value is bound to a variable or style. Check designs or a lint plugin finds the rest.
2. **Resizing:** stretch each instance and swap in long content. Auto layout should grow, wrap or truncate as the spec says, never clip or overlap.
3. **Contrast:** check text and non-text contrast in every mode, including focus rings against every surface they can sit on.
4. **Hit targets:** interactive parts are at least 24 by 24px, with spacing that meets WCAG 2.5.8.
5. **Property parity:** component property names and values match the code props (`variant`, `size`, `disabled`), so Code Connect maps cleanly and designers and engineers say the same words.
6. **Instance swaps and overrides:** slots accept the instances they should and reject the ones they shouldn't (preferred values set), and common overrides survive a library update.

### Usability-test the hard ones

Most components don't need their own usability study. The ones that do are new interaction patterns and the components people misuse most: combobox, date picker, data table, multi-select, anything with drag and drop. Test them inside a realistic task ("find and assign the reviewer for this request"), not in isolation, using a prototype built from the real system so the behavior matches what ships. Watch for:

- Whether people recognize what the control is and what it will do before they use it.
- Where they look for an action that the component hides (an overflow menu, a hover-only button).
- Errors and recovery: what happens after a wrong selection, and whether they can undo it.
- Keyboard and screen reader users, as participants and not only as a later audit.

### Review what was built

The parity review (Design to Code 1) is the designer's test of the coded component. Walk the states matrix in Storybook, side by side with the Figma component, in every theme and in RTL. Log each mismatch as a bug against whichever side is wrong; sometimes the code is right and Figma is out of date.

### Design's definition of done

| Check | Done when |
| --- | --- |
| States | Every cell in the states matrix exists, in every mode |
| Tokens | No unbound values in the component or its stress-test page |
| Content | Extremes, pseudo-localized and RTL examples on the stress-test page |
| Accessibility | Contrast passes in every mode; focus states drawn; hit targets meet 2.5.8; keyboard and announcement notes written for engineering |
| API | Figma properties match the agreed code props |
| Review | Parity review signed off, mismatches fixed or logged |

## 3. Engineering considerations

### Test the contract, not the implementation

A component test should fail when a consumer would notice a change, and pass through any refactor a consumer wouldn't notice. Test the public contract:

- **Rendering:** the right role, name and state for each prop combination.
- **Behavior:** events fire with the documented arguments; keyboard interaction matches the APG pattern.
- **State:** controlled (`value` + `onChange`) and uncontrolled (`defaultValue`) both work, and a controlled component never changes its own value.
- **Pass-through:** refs forward to the documented element; `aria-*`, `data-*` and native attributes reach the DOM; `className` merges instead of replacing.
- **Edge cases:** empty, loading, error, very long content, rapid repeated input.
- **Server rendering:** the component renders without `window`, and hydrates without a mismatch.

Don't test:

- **Styles through snapshots.** A DOM snapshot of class names fails on every refactor and catches nothing a visual test wouldn't catch better.
- **Internals.** No assertions on internal state, private hooks or the number of renders.
- **The headless library.** If the system builds on Base UI or React Aria, test your wiring and your additions, not their focus management.

### Query the way people use it

Testing Library's query order follows how people find things on a page. Use `getByRole` with a name first, then `getByLabelText`, then `getByText`. Reach for `getByTestId` only when nothing a user could perceive identifies the element. A test that can't find a button by its role and name has found an accessibility bug.

Use `user-event`, not `fireEvent`, so tests type, tab and click the way a person does, with the full sequence of events in between.

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { Switch } from './switch';

test('turns on with Space and reports its state', async () => {
  const user = userEvent.setup();
  const onCheckedChange = vi.fn();
  render(<Switch label="Email notifications" onCheckedChange={onCheckedChange} />);

  const toggle = screen.getByRole('switch', { name: 'Email notifications' });
  expect(toggle).not.toBeChecked();

  await user.tab();
  expect(toggle).toHaveFocus();
  await user.keyboard(' ');

  expect(toggle).toBeChecked();
  expect(onCheckedChange).toHaveBeenCalledTimes(1);
});

test('has no axe violations when disabled', async () => {
  const { container } = render(<Switch label="Email notifications" disabled />);
  expect(await axe(container)).toHaveNoViolations();
});
```

### Stories as tests

Every story is already a test case: it renders a known state. Storybook's Vitest addon runs each story in a real browser, and `play` functions add interactions and assertions to it. Write a story for each meaningful state, then add `play` to the ones with behavior.

```tsx
import { expect, within } from 'storybook/test';

export const FiltersAsYouType: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Country' });
    await userEvent.type(input, 'por');

    const page = within(canvasElement.ownerDocument.body);
    await expect(page.getByRole('option', { name: 'Portugal' })).toBeVisible();
    await expect(page.queryByRole('option', { name: 'Spain' })).toBeNull();

    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(input).toHaveValue('Portugal');
  },
};
```

Popups, menus and tooltips usually render in a portal outside the story's root, so query the document body for them, as above. Querying only `canvas` is the most common reason an overlay test can't find an element that's plainly on screen.

### What to test by component type

| Type | Examples | Must cover |
| --- | --- | --- |
| **Leaf** | Button, Badge, Link, Icon | Role and name; each variant renders; disabled and loading behavior; `render` / `asChild` keeps behavior; ref forwarding |
| **Form control** | Input, Checkbox, Switch, Select | Label association; controlled and uncontrolled; `name` and `value` submit with a form; invalid state sets `aria-invalid` and links the error; required |
| **Overlay** | Dialog, Popover, Tooltip, Menu | Opens from the trigger by pointer and keyboard; focus moves in and returns to the trigger; Escape and outside click dismiss; scroll lock; nested overlays close in order |
| **Collection** | Tabs, Listbox, Tree view, Data table | Roving focus or `aria-activedescendant`; arrow keys, Home and End; typeahead; selection modes; disabled items are skipped; large lists stay usable |
| **Composite** | Combobox, Date picker, Command palette | Every part's keyboard contract together; async loading and empty states; the input and the popup stay in sync; announcements for result counts |

### Compound components

Compound components (Component Composition 3) can be assembled wrong. Test the supported assemblies, and make the unsupported ones fail loudly: a part rendered outside its root should throw a clear development error ("`Tabs.Tab` must be inside `Tabs.Root`"), and a test should prove it does. Test the convenience wrapper and the composed version against the same expectations, so they can't drift.

### Keep tests fast and deterministic

Flaky tests teach people to ignore failures. Most flakiness in component tests comes from the same handful of sources:

- **Animation and transitions:** disable them in the test environment, or wait for the end state with `findBy*` instead of fixed timeouts.
- **Time:** fake timers for debounce and delays; a fixed date for calendars and relative times.
- **Fonts and layout:** for anything that measures text, use a real browser (Vitest browser mode, Storybook, Playwright), not jsdom, which has no layout.
- **Shared state:** reset portals, scroll locks and global listeners between tests.
- **Network:** mock async sources at the network layer (MSW) so stories and tests share the same fixtures.

## 4. Accessibility testing

Accessibility testing runs at three depths, and a component needs all three before it's stable.

| Depth | What it covers | How |
| --- | --- | --- |
| **Automated** | Missing names, invalid roles and attributes, duplicate IDs, contrast in rendered output | axe in unit tests and in every Storybook story; set the a11y addon to fail CI (`parameters.a11y.test = 'error'`) |
| **Scripted** | Keyboard contract, focus order and focus return, `aria-expanded` and other state changes | Interaction tests and `play` functions that drive the component only with the keyboard |
| **Manual** | What a person hears and experiences: announcement wording, live regions, reading order, zoom, forced colors | The accessibility review in Workflows and Playbooks 9 |

Things worth automating that teams often leave to manual review:

- **Keyboard-only paths.** Write at least one interaction test per component that never uses the pointer.
- **Forced colors and reduced motion.** Playwright can emulate both (`page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })`); snapshot the forced-colors version of anything with custom focus rings or borders drawn as backgrounds.
- **Zoom and reflow.** Snapshot stories at a 320px viewport to catch content that's cut off or scrolls in two directions.
- **Target size.** A small custom check that measures interactive elements in each story against 24 by 24px.

What only people can judge: whether the announcement makes sense ("12 results" vs. "list, 12 items"), whether the focus order matches the visual order in a real layout, and whether the component is usable, not just valid. Keep the manual screen reader matrix small and fixed (VoiceOver with Safari, NVDA with Chrome or Firefox, plus TalkBack or iOS VoiceOver for mobile components) so it actually gets run.

## 5. Visual regression testing

Visual regression compares screenshots of each story against an approved baseline and flags what changed. It's the only layer that sees what users see, and the one most likely to drown a team in noise.

### What to capture

- Every story, in every theme, in LTR and RTL. Add density and brand only where they change layout.
- Interaction states that matter visually: hover, focus-visible, open. Set them from a `play` function or with pseudo-state parameters, not by hand.
- One or two viewport widths for components that respond to their container.
- A pseudo-localized story per component (Foundations 6).

Multiply stories by modes before turning everything on. Two themes, two directions and two widths turn 400 stories into 3,200 snapshots per run. Snapshot only changed stories on pull requests (Chromatic's TurboSnap does this from the dependency graph) and run the full set on `main`.

### Make snapshots stable

- Run in one browser version and one OS image; self-hosted Playwright suites should use the official Docker image so local and CI renders match.
- Load fonts before capture and wait for them (`document.fonts.ready`).
- Disable animations and carets; freeze time; use fixed images and data.
- Avoid pixel thresholds as a fix for flakiness. A threshold loose enough to hide anti-aliasing noise also hides a 1px border change.

### Reviewing diffs

A visual diff is a question, not an answer: "this changed, was it meant to?" Treat the review like code review.

- **Intended changes** are approved by a designer when they change how a component looks, and by an engineer otherwise.
- **Unintended changes** block the pull request.
- **Token changes** touch many components at once. Review them as a batch, against the token diff, with the designer who proposed the change.

## 6. Lint testing

Lint rules are the cheapest tests a system has. They run in the editor as people type, they explain themselves in the error message, and many fix themselves. Most of the rules a system cares about (tokens only, system components only, no deprecated APIs) are enforced by lint long before any test runs (Governance 9).

### Two kinds of lint

A design system needs lint in two places, with different rules and different audiences.

| | Lint inside the system | Lint the system ships |
| --- | --- | --- |
| **Who it's for** | The system team and contributors | Every product team using the system |
| **What it enforces** | How components are built: tokens only, accessible markup, no cross-component imports, docs present | How components are used: system components over look-alikes, no deprecated props, no raw values in product code |
| **Where it lives** | The system repo's config | A published package (`@acme/eslint-plugin`, `@acme/stylelint-config`) with a `recommended` config |
| **Severity** | Errors from day one | Starts at warn; moves up the severity ladder as adoption grows |

### The lint stack

| Layer | Catches | Tools |
| --- | --- | --- |
| **Types** | Wrong props, missing required props, invalid variant values, deprecated APIs (`@deprecated` shows as a strikethrough in editors) | TypeScript in strict mode |
| **Code** | Hooks misuse, missing labels and invalid ARIA in JSX, banned imports, raw values in `className` and `style`, system-specific misuse | ESLint with `jsx-a11y`, `react-hooks` and custom rules; Oxlint or Biome where speed matters |
| **Styles** | Hex, rgb and named colors; spacing and radii off the scale; `!important`; z-index outside the layer tokens | Stylelint with `color-no-hex`, `function-disallowed-list` and `declaration-strict-value` |
| **Tokens** | Malformed token files, broken aliases, a semantic token pointing at another semantic token where the tiers don't allow it, missing modes | DTCG schema validation plus custom checks in the token build |
| **Docs and copy** | Missing sections on a component page, broken links, off-voice words in examples | Markdown lint, a docs page check, Vale for voice and terminology |
| **Design files** | Unbound values, detached instances, layers that should use a library style | Check designs, Figma lint plugins, library analytics |

### Rules worth writing

| Rule | Catches | Default severity | Autofix |
| --- | --- | --- | --- |
| `no-raw-color` | Hex, rgb, hsl and oklch values in JSX classes and styles | Error inside the system; warn for consumers | No; the message names the closest token |
| `no-restricted-imports` | Imports from internal paths, or third-party libraries the system replaces | Error | No |
| `prefer-system-component` | `<button>`, `<select>` and look-alike libraries where a system component exists | Warn | Sometimes, for one-to-one swaps |
| `no-deprecated-props` | Props past their deprecation notice | Warn during the window, error after | Yes, when the codemod is a rename |
| `require-accessible-name` | Icon buttons, inputs and dialogs with no label | Error | No |
| `no-spacing-off-scale` | Arbitrary spacing values (`p-[13px]`, `margin: 13px`) | Warn | Yes, to the nearest step when it's unambiguous |

Restricting imports needs no custom code:

```js
// eslint.config.js
export default [
  {
    rules: {
      'no-restricted-imports': ['error', {
        paths: [{ name: 'react-select', message: 'Use Combobox from @acme/ui.' }],
        patterns: [{ group: ['@acme/ui/*/internal', '@acme/ui/dist/*'], message: 'Import from @acme/ui entry points.' }],
      }],
    },
  },
];
```

Styles need a few core rules and one plugin:

```json
{
  "plugins": ["stylelint-declaration-strict-value"],
  "ignoreFiles": ["tokens/**"],
  "rules": {
    "color-no-hex": true,
    "color-named": "never",
    "function-disallowed-list": ["rgb", "rgba", "hsl", "hsla", "oklch"],
    "scale-unlimited/declaration-strict-value": [
      ["/color$/", "fill", "stroke", "z-index"],
      { "ignoreValues": ["transparent", "inherit", "currentColor", "none"] }
    ]
  }
}
```

The token files are ignored because they're the one place raw values belong.

### Writing a custom rule

A custom ESLint rule is a short function over the syntax tree. Keep each rule to one job, and write the message so it tells people what to use instead.

```js
// packages/eslint-plugin/rules/no-raw-color.js
const RAW = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(/i;

export default {
  meta: {
    type: 'problem',
    docs: { description: 'Use color tokens instead of raw color values' },
    messages: { raw: 'Raw color "{{value}}". Use a semantic color token, like text-fg-muted.' },
    schema: [],
  },
  create(context) {
    const check = (node) => {
      const match = typeof node.value === 'string' && node.value.match(RAW);
      if (match) context.report({ node, messageId: 'raw', data: { value: match[0] } });
    };
    return {
      'JSXAttribute[name.name="className"] Literal': check,
      'JSXAttribute[name.name="style"] Property > Literal': check,
    };
  },
};
```

### Testing the lint rules

Lint rules are code, and a rule with no tests either misses what it's meant to catch or flags code it shouldn't. Every custom rule gets a test file with valid and invalid cases. Collect the invalid cases from real code the rule was written to stop, and the valid cases from the near misses that shouldn't be flagged.

```js
// packages/eslint-plugin/rules/no-raw-color.test.js
import { RuleTester } from 'eslint';
import rule from './no-raw-color.js';

new RuleTester({
  languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
}).run('no-raw-color', rule, {
  valid: [
    '<p className="text-fg-muted" />',
    '<div style={{ color: "var(--color-fg-muted)" }} />',
    '<a href="#top" className="link" />',
  ],
  invalid: [
    { code: '<p className="text-[#6b7280]" />', errors: [{ messageId: 'raw' }] },
    { code: '<div style={{ color: "rgb(0 0 0)" }} />', errors: [{ messageId: 'raw' }] },
  ],
});
```

`RuleTester` uses the test runner's `describe` and `it`, so run it under Vitest with `globals: true` or assign them to `RuleTester` first. Stylelint configs are tested the same way: run the config against fixture files that should pass and fail, and assert on the warnings. When a rule ships an autofix, add an `output` to each invalid case so the fix itself is tested.

Also test the shipped configs as a whole. A fixture project that installs `@acme/eslint-plugin` and lints a known file catches broken exports, peer dependency problems and rules that crash on syntax the unit tests didn't cover.

### Rolling out a new rule

1. **Measure first.** Run the rule across the main consuming repos and count violations before anyone sees it.
2. **Ship at warn**, with a message that names the fix and links to the docs.
3. **Suppress the existing violations** (ESLint bulk suppressions, or a baseline file) so the rule blocks new violations without forcing a cleanup of old ones on day one. Track the suppression count on the health dashboard.
4. **Provide a codemod** when the fix is mechanical.
5. **Promote to error** once most teams comply (Governance 9). Never promote a rule that a large share of code still breaks; people will turn it off.

Agents follow lint too. Coding agents that run the linter after each change fix most violations without being told, so a good rule set is also some of the most effective agent guidance a system has (Agentic Design Systems 4).

## 7. Testing in CI and release

| When | What runs | Blocks |
| --- | --- | --- |
| **On save** | TypeScript and lint in the editor | Nothing; fast feedback |
| **Pre-commit** | Lint and format on staged files only | The commit, for errors |
| **Pull request** | Types, lint, unit and interaction tests, axe on every story, visual regression on changed stories, bundle size per entry | Merge, for any failure or unapproved visual change |
| **Main** | Full visual regression, full test suite, docs build | The release |
| **Release candidate** | Canary build installed in the largest consuming apps; their smoke tests and visual tests run against it | Publishing |
| **Nightly or weekly** | Cross-browser runs (Chromium, Firefox, WebKit), full accessibility scan of the docs site, consumer lint report | Nothing; results go to the health dashboard |

Keep the pull request checks under about ten minutes. When they grow past that, run only what the change touches (affected packages, changed stories) and move the rest to `main`.

Consumer testing finds what the system's own tests can't: CSS order conflicts, bundler differences, and products that relied on behavior nobody documented. Test a release candidate in at least the two or three products with the most usage before publishing a minor, and in every product that opted in before a major.

## 8. Who tests what

| Activity | Designer | Engineer | Accessibility owner | System lead | Product teams |
| --- | --- | --- | --- | --- | --- |
| States matrix and stress-test page | Owns | Reviews | Reviews | | |
| Figma lint and property parity | Owns | Reviews | | | |
| Usability testing of complex components | Owns | Joins | Joins | Approves the study | Recruit participants |
| Unit, interaction and story tests | | Owns | Reviews | | |
| Lint rules and their tests | Suggests rules | Owns | Suggests rules | Approves severity changes | Report false positives |
| Visual diff approval | Approves visual changes | Approves the rest | | | |
| Manual accessibility review | | Fixes | Owns | | |
| Parity review | Owns | Owns | | | |
| Canary and consumer checks | | Runs | | Owns | Run their suites |

## 9. Checklists

### Before a component merges

- [ ] Every state in the states matrix has a story, in every theme and in RTL
- [ ] Interaction tests cover the keyboard contract with no pointer events
- [ ] Controlled and uncontrolled use, ref forwarding and attribute pass-through are tested
- [ ] axe passes for every story; the a11y addon fails CI on violations
- [ ] Visual diffs are reviewed and intended changes approved
- [ ] Lint passes with no new suppressions
- [ ] No test depends on a timeout, the current date or animation timing

### Before a component leaves `labs`

- [ ] Design's definition of done (section 2) is met
- [ ] Manual accessibility review signed off (Workflows and Playbooks 9)
- [ ] Parity review complete, with mismatches fixed or logged
- [ ] Pseudo-localized story and real-language spot checks done (Foundations 6)
- [ ] Usability tested, if it's a new interaction pattern or a complex composite

### Before a new lint rule ships

- [ ] Valid and invalid test cases from real code, plus an `output` for any autofix
- [ ] Violation count measured across consuming repos
- [ ] Message names the fix and links to the docs
- [ ] Severity set, with a date or adoption threshold for promotion
- [ ] Codemod available if the fix is mechanical

---

# Design to Code

How design and code stay one system: a single source of truth for each decision, a Figma library built the way code is built, and documentation that serves both people and agents. System Architectures nests under this tab and shows how tokens, packages, Figma and docs fit together.

## 1. Design–code parity

The system has one source of truth for each kind of decision, and every other surface is generated from it or checked against it. Tokens usually live in code (a JSON repo) and sync to Figma; components live in code and are mirrored in Figma.

### Figma library structure

- **Separate libraries by layer:** Foundations (variables and styles), Core components, Icons, and Patterns/templates. Products consume them; they don't edit them.
- **Variables map 1:1 to tokens.** Same names, same tiers. Hide the primitive collection from publishing and give the semantic collection modes (light, dark, brand). Scope variables so a spacing token can't be applied as a fill.
- **Component properties mirror code props.** If code has `variant`, `size`, `disabled` and an `icon` slot, Figma has the same variant properties, a boolean, and an instance-swap property, with the same names and values.
- **Auto layout everywhere,** with padding and gap bound to spacing variables, so resizing behaves like the coded component.
- **Describe each component in Figma** with a link to its docs page and code.

### Keeping them in sync

| Practice | What it prevents |
| --- | --- |
| Token pipeline (DTCG JSON → Style Dictionary → CSS/iOS/Android + Figma variables via plugin or REST API) | Hand-copied hex values drifting |
| Figma Code Connect | Dev Mode showing generic CSS instead of the real component code and props |
| Shared naming spec for components, props, parts and tokens | Translation errors in handoff |
| Visual regression tests on code + periodic Figma vs. Storybook audits | Silent visual drift |
| Detach and override tracking (Figma library analytics) | Teams forking components without telling you |
| One release note covering both Figma and code | "It's in Figma but not shipped" confusion |

Ship design and code together: a component isn't released until it exists in both, with matching API, states and docs. If one has to lead, let code lead and mark the Figma component "beta".

## 2. Building the system in Figma

Build a Figma system the way code is built: tokens as variables first, then components that only read those variables, split across a few libraries that publish independently. Make every name match code. Figma's 2025–2026 releases (slots, DTCG import/export, extended collections, Check designs, Code Connect UI, the MCP server) bring Figma much closer to how code works. The facts below come from Figma's docs as of October 2026.

### What changed in 2025–2026

| Feature | Status | Plan |
| --- | --- | --- |
| [Slots](https://help.figma.com/hc/en-us/articles/38231200344599) (a component property for free-form content) | Generally available (June 2026) | All plans |
| [Extended collections](https://help.figma.com/hc/en-us/articles/36346281624471) (multi-brand theming) | Shipped Nov 2025 | Enterprise only |
| Native variable import/export in DTCG JSON | Shipped late 2025 | Paid plans (exact gating not stated) |
| More [variable modes](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables) | Professional 10, Organization 20 per collection | Starter: none |
| [Check designs](https://help.figma.com/hc/en-us/articles/39592284074263-Check-designs-in-Figma) (built-in linter) | Shipped; June 2026 added contrast, library-mismatch and detach checks | Organization, Enterprise |
| [Code Connect](https://help.figma.com/hc/en-us/articles/23920389749655-Code-Connect) UI (map components in Figma, with GitHub and AI help) | Shipped | Professional and up (Pro: 1 library, 1 framework) |
| [Figma MCP server](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server) | Generally available; remote server recommended; write-to-canvas free during beta | Remote: all plans |
| [Grid auto layout](https://help.figma.com/hc/en-us/articles/31289469907863-Use-the-grid-auto-layout-flow) | Shipped (Config 2025) | All plans |
| Library guidelines (markdown rules the Figma agent reads) | Open beta | Paid plans |
| Motion variables (timing, easing) and publishable animation styles | Open beta | Not stated |
| Code sources in libraries; centralized design systems | Closed beta / preview | Not stated |

### Plan gating

| Capability | Starter | Professional | Organization | Enterprise |
| --- | --- | --- | --- | --- |
| Variable modes per collection | 0 | 10 | 20 | Figma says unlimited with extended collections; other sources say 40 (conflicting) |
| Publish libraries | No | Yes | Yes | Yes |
| Org-wide libraries, shared fonts | No | No | Yes | Yes |
| Branching and merging | No | No | Yes | Yes |
| Library analytics | No | No | Yes | Yes |
| Check designs | No | No | Yes | Yes |
| Extended collections; Variables and Library Analytics REST APIs | No | No | No | Yes |
| Dev Mode, Code Connect | No | Yes | Yes | Yes |

Source: [Figma plans and features](https://help.figma.com/hc/en-us/articles/360040328273-Figma-plans-and-features). Hard limit: 5,000 variables per collection.

### Build order

1. **Create the library files:** `[DS] Foundations`, `[DS] Icons`, `[DS] Components`, `[DS] Patterns`. Components subscribe to Foundations; Patterns subscribe to Components.
2. **Primitives collection** (`_Primitives`, one mode): color ramps, spacing scale, radii, type sizes. The `_` prefix hides it from publishing.
3. **Semantic collections:** `Color` with Light / Dark / High-contrast modes; `Spacing` and `Radius`; `Typography` with modes for density or breakpoints if you need them. Every value aliases a primitive.
4. **Scope every variable** (e.g. `bg/*` to frame and shape fill only) and set code syntax for Web, iOS and Android.
5. **Text and effect styles** whose properties are bound to typography and color variables.
6. **Multi-brand (Enterprise only):** extend the semantic collection once per brand and override only the values that differ.
7. **Icons library:** one component per icon, one frame size, color bound to a semantic variable.
8. **Base components** (`_Base/Button`) that hold shared structure and aren't published.
9. **Public components:** variants and properties that mirror code props, auto layout everywhere, slots for content areas, a description and doc link on each.
10. **Document in the file:** cover, changelog, usage notes, a Deprecated page.
11. **Publish** with release notes, and have a few pilot files accept the update.
12. **Connect to code:** Code Connect mappings, the MCP server, and library guidelines for the Figma agent.
13. **Govern:** run Check designs, review analytics monthly, route changes through branches.

### File and library architecture

- **Split by layer** so publishes stay small and product files enable only what they need: Foundations (variables, styles), Icons, Components, Patterns/templates.
- **Org vs. team libraries:** on Organization and Enterprise, admins enable core libraries for everyone; keep product-specific kits as team libraries.
- **Pages inside a library file:** Cover · Changelog · Getting started · Foundations · one page per component · Base (private) · Deprecated. Each component page shows the component set, a property table, do/don't examples and accessibility annotations.
- **File names** carry no version numbers: `[DS] Components – Web`. Versions live in the changelog page and publish notes.
- **[Branching](https://help.figma.com/hc/en-us/articles/360063144053-Guide-to-branching)** (Organization and up): libraries publish only from main, so merge first. Merges are all-or-nothing, comments don't carry across, and Figma checkpoints main before each merge.
- **Publishing:** every publish asks for a description. Write it as release notes: what changed, whether it breaks anything, what subscribers must do. Subscribers compare old and new before accepting.

### Variables

| Type | Binds to |
| --- | --- |
| Color | Fills, strokes, effect colors, gradient stops |
| Number | Font size, line height, letter and paragraph spacing, radius, padding, gap, width and height (incl. min/max), stroke, opacity, effects, layout guides |
| String | Text content, font family, font weight/style |
| Boolean | Layer visibility; can also drive variant properties |

- **Two layers are usually enough:** primitives (hidden, one mode) and semantics (with modes). Add component-level variables only when a semantic token can't express the difference. Figma's own [token architecture guide](https://www.figma.com/resource-library/design-token-architecture/) says the same.
- **Alias semantic to primitive,** never semantic to semantic, because chains get hard to maintain.
- **Scope everything.** Color scopes: frame fill, shape fill, text fill, stroke, effects. Number scopes: gap/padding, radius, font properties, opacity, size, stroke. Scoping cleans up the pickers and improves Check designs suggestions.
- **Code syntax:** up to three names per variable (Web, iOS, Android), shown in Dev Mode snippets.
- **Hide from publishing** per variable, or prefix the collection with `_` or `.`.

**Extended collections (Enterprise).** Each brand's child collection inherits names, modes, scopes and order from the parent and can only override values; you can't add variables or modes in a child. Overriding a color's value or its opacity locks both. To migrate: export each brand's mode as JSON, extend the parent, import the JSON into the child, on the main branch. Subscribers must re-apply modes after updating.

**Import and export (DTCG JSON).** Right-click a mode → Export mode, or a collection → Export modes. Import by dropping JSON files into a new collection (each file becomes a mode) or with Import mode on an existing one. Supported: color, dimension (px), font family, duration (s), number, boolean, string. Nested groups become `/` paths.

**APIs and Tokens Studio.** The Plugin API reads and writes variables on any plan; the Variables REST API is Enterprise only. Default to native variables now. Keep Tokens Studio or a Git sync if tokens must live in Git as the source of truth, or if you need computed or composite tokens that variables can't hold (the available comparisons date from 2024, so check them against your needs).

### Styles vs. variables

Variables hold one value per mode; styles hold composite values and can be built from variables.

| Need | Use | How it connects |
| --- | --- | --- |
| Solid color, spacing, radius | Variable | Direct |
| Typography | Text style | Bind family, weight, size, line height and letter spacing to variables so modes switch the type scale |
| Shadows, blurs | Effect style | Effect color and values accept variables |
| Gradients, multiple fills, image fills | Color style | Gradient stops accept color variables |
| Layout grids (now "layout guides") | Grid style | Properties accept number variables |

Keep solid colors as variables, not color styles: Check designs can bind to variables but can't swap color styles.

### Components

| Property type | Use it for | Code equivalent |
| --- | --- | --- |
| Variant | Mutually exclusive options | Enum props: `size`, `variant`, `state` |
| Boolean | Showing or hiding a layer | `hasIcon`, `showHelper` |
| Instance swap (with preferred values) | Choosing from a curated set, like icons | Icon or sub-component prop |
| Text | Editable labels | `label`, `children` as text |
| Slot | Free-form content areas | `children` or named slots |

- **Slots** replace the old "placeholder swap" hack. Convert a nested frame with Convert to slot (Cmd/Ctrl+Shift+S) or Wrap in new slot. Optional settings: preferred instances, Only allow preferred instances, min/max children (violations warn, they don't block). You can't bind a slot to the top-level layer or put component properties on layers inside a slot, and removing a slot property wipes instance content. Code Connect supports slots; MCP support was listed as coming soon. Figma has a [migration guide](https://help.figma.com/hc/en-us/articles/38607529833751-Migrate-a-library-to-using-slots); Component Slots 8 covers matching Figma slots to code.
- **Nested instances:** expose a child's properties at the top level (Properties → Expose properties from → Nested instances), e.g. an Input's icon.
- **Avoid variant explosion:** use variants only for real enums, and booleans and instance swaps for everything else.
- **Auto layout everywhere:** hug and fill, wrap, min/max sizes, gap and padding bound to spacing variables. Use the grid flow for row-and-column layouts (spanning children must be set to fill).
- **Base components** prefixed `_` or `.` (or Hide when publishing) hold shared structure consumers shouldn't insert.
- **Name like code:** property names and values match the code exactly (`size = sm | md | lg`); layers are named by role (`Label`, `LeadingIcon`), never `Frame 42`. The MCP server and Figma's agent read these names.
- **Interactive components:** wire hover, pressed and focus variants with While hovering, While pressing and On click so prototypes inherit them.
- **Descriptions and doc links** on every component set: purpose, when not to use it, link to the docs. They show in Assets, Dev Mode and MCP context.

### Accessibility in Figma

- **Contrast:** Check designs flags failures and suggests WCAG AA or AAA replacements (Organization and up). On other plans use a contrast plugin.
- **Focus is a real variant** (`state = focus`) using a tokenized focus ring, not an overlay layer.
- **High contrast and reduced motion** are modes on the semantic collections.
- **[Annotations](https://help.figma.com/hc/en-us/articles/20774752502935-Add-measurements-and-annotate-designs)** in Dev Mode have an Accessibility category. Use it on each component page for roles, labels, tab order and keyboard behavior. Creating annotations needs a Full seat; viewing needs Full or Dev.

### Handoff and code

- **Dev Mode** (paid, Full or Dev seat): inspect with code-syntax variable names, Ready for dev statuses, annotations.
- **Code Connect CLI:** lives in the repo. Template files (`.figma.ts`) are now the recommended format; the framework-specific parsers are no longer maintained. Publish with `npx figma connect publish`.
- **Code Connect UI:** map components inside Figma, link GitHub or enter paths, one Figma component to many frameworks (React, SwiftUI, Compose), with per-mapping instructions for AI.
- **Figma MCP server:** the remote server is recommended (the desktop one runs on `127.0.0.1:3845`). Its design-context tool defaults to React + Tailwind and returns your Code Connect components when mapped. The remote server works from a pasted link, not your current selection. Write-to-canvas needs the remote server and a Full seat.
- **Library guidelines** (open beta): attach 3–8 markdown files (overview, components, anti-patterns) to a published library so Figma's agent follows your rules. Keep the total under 100 KB (cap 200 KB). See Figma's [guide to helping AI understand your system](https://help.figma.com/hc/en-us/articles/38978644498199-AI-workflows-collection-Best-practices-to-help-Figma-AI-understand-your-design-system).
- **Check designs:** flags hard-coded color, type, radius and spacing, wrong or missing libraries, detached components and contrast. Runs on one page at a time, up to 25,000 layers, from the right-click menu, Ready for dev, or Actions.

### Governance and maintenance

- **[Library analytics](https://help.figma.com/hc/en-us/articles/360039238353-View-and-explore-library-analytics)** (Organization and up): inserts and detaches for components, styles, variables and modes, over 30, 60 or 90 days or 12 months. Export CSV; the REST API is Enterprise only.
- **Treat high-detach components as backlog.** The usual cause is a missing property or slot.
- **Deprecate in four steps:**
  1. Rename to `Deprecated/…` and point the description at the replacement.
  2. Move it to the Deprecated page and say so in the release notes.
  3. After a grace period, Hide when publishing, then publish.
  4. Never delete something still in use; deleting detaches every instance.
- **Move, don't copy:** use Figma's move-published-components flow between libraries so instances stay linked.
- **Styles to variables migration:** create variables, bind them inside the existing styles so consumers don't break, then bind components directly. Use Check designs to find leftovers.
- **Rebrands and splits:** use Swap library in the Libraries panel.
- **Plugins people rely on** (not re-checked for this doc): Tokens Studio (Git sync, computed tokens), Variables Import/Export, Design Lint (linting on plans without Check designs), Stark and Able (accessibility).

### Naming conventions

| Thing | Convention | Example |
| --- | --- | --- |
| Components | Slash paths by family | `Button/Primary`, `Form/Input` |
| Variables | Slash paths, role-based | `color/text/secondary`, `space/inset/md` |
| Component properties | Exactly the code prop name | `size`, `variant`, `hasIcon` |
| Property values | Lower-case code enum values | `sm`, `md`, `lg` |
| Layers | Role names | `Label`, `LeadingIcon`, `Container` |
| Private items | `_` or `.` prefix | `_Base/Button`, `_Primitives` |
| Deprecated items | `Deprecated/` prefix | `Deprecated/OldBanner` |

**Do:**

- Alias semantics to primitives and scope every variable
- Set code syntax before handoff
- Mirror code props one-to-one, with descriptions and doc links
- Use slots for content areas
- Use branches for big changes and release notes on every publish
- Write library guidelines for the agent

**Don't:**

- Publish primitives to consumers
- Chain semantic aliases
- Make a variant for every boolean
- Delete styles or components still in use
- Leave layers named `Frame 42`
- Plan around Enterprise-only features (extended collections, REST variables API) on Professional or Organization

## 3. Documentation

Teams use the system through its documentation. If a team has to ask in Slack how to use something, the docs have failed. Write for two readers: a person skimming for the right answer, and an AI agent that will read every word literally.

### Every component page has

1. **Summary sentence.** What it is and when to reach for it, in one line.
2. **Live example** with the most common configuration, editable or copyable.
3. **When to use / when not to use,** each pointing to the alternative ("For navigation, use Link, not Button").
4. **Anatomy** with numbered parts that match the code and Figma names.
5. **Variants and sizes,** shown side by side with guidance on choosing.
6. **States,** including error, loading and disabled.
7. **Do / Don't pairs** with real UI, not abstract boxes. One rule per pair.
8. **Content guidelines:** label length, casing, tone.
9. **Accessibility:** keyboard map, screen reader output, what the consumer must provide (e.g. an accessible name for icon-only buttons).
10. **Props / API table,** generated from code types so it never drifts.
11. **Related components and patterns.**
12. **Status and changelog:** stable, beta, deprecated; version introduced; recent changes.

### Writing rules

- Lead with the rule, then the reason: "Use one primary button per view. More than one dilutes the main action."
- Name tokens and components exactly as they appear in code.
- Prefer real product examples over lorem ipsum.
- Keep foundations pages short and prescriptive. A color page lists roles and allowed pairings, not color theory.
- Every page has an owner and a "last reviewed" date.

### Tooling

Common stacks: Storybook for live components (often with MDX docs), a docs platform such as zeroheight, Supernova or a custom site for guidelines, and Figma for design specs. Whatever the stack, make it searchable and link code, Figma and guidance from each page.

---

# System Architectures

How the parts of a design system fit together: where each decision lives, how it flows to every platform, and how the pieces are packaged and shipped. Pick the simplest architecture that covers your products; every extra layer is something to maintain.

## 1. The whole system at a glance

*[Diagram: system layers · 6 layers, 5 delivery channels]*

Dependencies point down only: products use patterns and components, components use primitives and tokens, and nothing reaches past a layer to raw values. Every layer reaches people and agents through the same five channels, so each channel must stay in sync with the code.

## 2. Token architecture and pipeline

*[Diagram: token pipeline · 1 source, 5 outputs]*

Tokens live once, as data, in version control. Every platform's values, the Figma variables and the docs tables are generated from that source, so a change is reviewed once and lands everywhere in the same release. Designers who change variables in Figma export them back as a pull request instead of editing the outputs.

### File structure

```text
tokens/
  primitives/
    color.json          ramps: blue.100–900, gray.0–1000
    dimension.json      space.0–64, radius.0–full
    typography.json     families, sizes, weights, line heights
    motion.json         durations, easings
  brands/
    brand-a.json        maps brand roles to primitives
    brand-b.json
  semantic/
    color.light.json    text, surface, border, action, status, focus
    color.dark.json
    color.high-contrast.json
    space.json          inset, stack, inline roles
    type.json           composite text styles
  component/            only where a component must diverge
    button.json
build/
  config.js             platforms, transforms, filters
  checks/contrast.js    fails CI when a declared pairing drops below 4.5:1
```

Pipeline rules: nobody edits outputs by hand; each token carries a `$description`; contrast and naming checks run in CI; generated files ship in their own package (e.g. `@acme/tokens`) so every distribution model can use them.

## 3. Theming and multi-brand architecture

Themes and brands are values, not code. Components read only semantic tokens, and a theme or brand swaps the values behind them. No part of a component should know which brand it's in.

### Three axes, kept separate

| Axis | Examples | Implemented as | Changes at runtime? |
| --- | --- | --- | --- |
| Color mode | Light, dark, high contrast | Mode of the semantic color collection; `data-theme` attribute | Yes, per user preference |
| Brand | Product A, Product B, white-label customer | Brand layer between primitives and semantics; separate CSS file or `data-brand` attribute | Usually at build or app load |
| Density | Compact, comfortable | Mode of spacing and size tokens; `data-density` | Sometimes, per user or per screen |

The axes multiply (2 brands × 3 modes × 2 densities = 12 combinations), so test the combinations that ship, not just each axis alone.

### Token layering for multi-brand

```text
primitives/          raw palettes per brand (brand-a/blue.600, brand-b/teal.600)
brand/               maps each brand's primitives into shared roles (brand.primary, brand.accent)
semantic/            color.action.primary = {brand.primary}  (one file, every brand)
  modes: light, dark, high-contrast
component/ (optional) button.primary.bg = {color.action.primary}
```

### What a brand may and may not change

| Brands may change | Brands may not change |
| --- | --- |
| Palette, typefaces, radius scale, illustration, logo | Component APIs and behavior |
| Elevation style, motion feel within limits | Accessibility guarantees (contrast floors, focus visibility) |
| Density defaults | Semantic token names |

Write this down. Without it, every brand request turns into a fork.

## 4. Code and package architecture

*[Diagram: package dependencies · monorepo]*

Split packages along the layers so each can version and ship on its own schedule and lower layers never import from higher ones. Tokens and icons have no dependencies; the component package wraps an external headless library so it can be swapped without breaking the public API.

### Monorepo layout

```text
packages/
  tokens/        generated outputs + source JSON (no runtime deps)
  icons/         SVG source → React components, sprite, native assets
  react/         styled components; peer deps: react, react-dom
    src/button/  Button.tsx, button.css, Button.test.tsx, Button.stories.tsx, Button.figma.ts
  patterns/      compositions built only from @acme/react
  codemods/      migrations per major
  eslint-plugin/ system lint rules (banned imports, raw values)
apps/
  docs/          docs site
  storybook/     workbench and visual tests
.changeset/      versioning
```

Rules: one folder per component, holding code, styles, tests, stories and the Code Connect file; a public `index.ts` per package and nothing imported from internal paths; dependency direction enforced by lint; each package's `peerDependencies` kept minimal.

## 5. Distribution models compared

How the system reaches products shapes everything else: how updates spread, how much consumers can customize, and how much drift you'll see.

| Model | How it works | Updates | Customization | Drift | Best for |
| --- | --- | --- | --- | --- | --- |
| Versioned npm packages | Products install `@acme/ui`; semver releases | `npm update` + codemods | Props and theming only | Low | Several products, strong governance |
| Copy-in registry (shadcn style) | CLI copies component source into each product | Manual or diff-based | Full: teams own the code | High | Small teams, heavily custom products |
| Hybrid | Tokens and primitives as packages; compositions via a registry | Mixed | Full above the primitive layer | Medium | Mid-size orgs wanting speed and a stable core |
| Web components | Framework-agnostic custom elements | Package updates | Via CSS parts and properties | Low | Many frameworks across the org |
| CDN / hosted CSS | A stylesheet and scripts loaded at runtime | Instant for everyone | Low | Very low | Marketing sites, CMS-driven pages |
| Monorepo source import | Products in the same repo import the system source directly | Immediate | Props and theming | Low, but every change hits everyone at once | One company, one repo |

Whatever the model, tokens should be a separate package or file that every model can consume.

## 6. Multi-platform architecture

Share decisions across platforms, not code. Tokens, principles, content and accessibility requirements are shared; components are built natively on each platform with the same names and APIs where it makes sense.

| Layer | Shared across web, iOS, Android? | How |
| --- | --- | --- |
| Principles, content, voice | Yes | One docs site |
| Tokens | Yes | One JSON source, generated to CSS, Swift and Kotlin/Compose |
| Icons | Yes | One SVG source, exported to each platform's format |
| Component names and anatomy | Mostly | Same names and parts; platform conventions win where they conflict (e.g. iOS action sheets) |
| Component behavior | Partly | Follow each platform's native patterns and accessibility APIs |
| Component code | No (unless cross-platform framework) | Native SwiftUI and Compose libraries, or React Native, or web views |
| Docs | Yes, with platform tabs | One page per component with web, iOS and Android sections |

Rules: platform teams join the same RFCs; a component isn't "done" until each target platform either ships it or documents why not; parity status per component is visible in the docs.

## 7. Figma and documentation architecture

Figma and the docs site mirror the code architecture so a designer, an engineer and an agent all find the same thing in the same place under the same name.

### Figma

```text
[DS] Foundations       variables (_Primitives hidden, Color, Spacing, Radius, Typography), text and effect styles
[DS] Icons             one component per icon, color bound to a semantic variable
[DS] Components – Web  core components; Code Connect mapped; library guidelines attached
[DS] Components – iOS  platform library if components differ
[DS] Patterns          templates and compositions (forms, tables, empty states)
[Brand] Marketing      brand-only assets, separate from product UI
```

Dependencies run one way: Patterns use Components, Components use Foundations and Icons. Product files enable only what they need. See Building the system in Figma, in the Design to Code tab, for the build details.

### Documentation site

| Section | Contents | Source of truth |
| --- | --- | --- |
| Getting started | Install, setup per platform, how to get help | Docs (hand-written) |
| Principles, content, accessibility | Guidance | Docs (hand-written) |
| Foundations | Token tables, color, type, spacing pages | Generated from token JSON |
| Components | Usage guidance + live examples + props | Guidance hand-written; examples from Storybook; props from types |
| Patterns | Problem, solution, components used | Docs (hand-written) |
| Changelog, roadmap, status | Releases, what's coming, component status | Generated from releases and a status file |
| Contributing | Process, templates, definition of done | Docs (hand-written) |
| For agents | `llms.txt` or an agent index, rules file, MCP setup | Generated + hand-written (see the Agentic tab) |

Generate everything that can drift (props, tokens, status) and hand-write everything that needs judgment.

## 8. Reference stacks by team size

Match the architecture to the team that has to maintain it. These are common 2026 combinations, not endorsements; swap any piece for its equivalent.

|  | Solo or tiny (1–2 people, 1 product) | Mid-size (3–8 people, 2–5 products) | Large (8+ people, many products or brands) |
| --- | --- | --- | --- |
| Tokens | Tailwind v4 `@theme` or a CSS variables file | DTCG JSON + Style Dictionary, synced to Figma variables | DTCG JSON in its own package; multi-brand layers; extended collections in Figma |
| Components | shadcn/ui copied in, customized | Own package on Base UI / Radix / React Aria, cva variants | Own packages per layer; possibly web components or native libraries per platform |
| Styling | Tailwind | Tailwind or CSS Modules | Zero-runtime CSS (vanilla-extract, Panda, StyleX) or CSS Modules with token variables |
| Distribution | In-repo | Private npm + Changesets | Monorepo with per-package versions; hybrid registry for compositions |
| Docs | Storybook | Storybook + a docs site | Docs platform (custom, zeroheight, Supernova) + Storybook + agent index |
| Figma | One library file | Split Foundations / Icons / Components | Org libraries, branching, analytics, Check designs |
| Quality | Lint + axe | + visual regression, Code Connect | + policy as code, health dashboard, a11y program |
| Governance | You | Centralized team, intake, releases | Hybrid model, council, RFCs, support policy |

---

# Governing Design Systems (Advanced)

Governance is the set of decision rights, processes and feedback loops that decide what enters the system, what leaves it, and what product teams may do outside it. This tab starts with where governance fits in the product life cycle and the basics every system needs, then goes deeper for systems with several products, many contributors, and real consequences when the system changes. Decision Frameworks and Workflows and Playbooks nest under it.

## 1. Where governance fits in the product life cycle

Governance isn't a phase or a final gate. It runs alongside every phase of the product life cycle as a set of light touchpoints where product work meets the system. Its job is to catch divergence early, while changing course costs a conversation instead of a rebuild, and to feed what product teams learn back into the system.

*[Diagram: product life cycle · 7 phases, governance touchpoint in each]*

| Phase | What the product team is doing | Governance touchpoint | Output |
| --- | --- | --- | --- |
| Discover / strategy | Setting the quarter's goals and bets | System roadmap lined up with product roadmaps; known gaps raised through intake | Shared roadmap commitments |
| Define / requirements | Writing the PRD or brief | Gap check: which components and patterns exist, what's missing; RFC for anything new; system a11y and content standards pulled into requirements | List of system needs, RFCs |
| Design | Exploring and refining flows | Design with libraries; a system rep in crit; exception requests made here, not after build; Check designs | Designs on the system, approved exceptions |
| Build | Implementing | Lint and CI enforce tokens and components; contribution path for gaps; office hours | Code on the system; contributions |
| Test / QA | Verifying | Accessibility review; design QA against the system; visual regression | Sign-offs, bugs filed upstream |
| Launch | Releasing | Adoption measured; exceptions logged with expiry dates | Adoption data, exceptions register |
| Iterate / measure | Learning from use | Analytics and detach data feed intake; local components used by 3+ teams promoted; system deprecations scheduled into product roadmaps | System requests, migrations planned |
| Retire | Sunsetting a feature | Local components removed; system usage counts updated | Cleaner inventory |

### Three things that make this work

- **Shift left.** The cheapest governance happens in Discover and Define, when a product lead hears "that component doesn't exist yet; here's the RFC path" before anyone designs around it.
- **Two life cycles meet here.** Products move through their own cycle; each system component moves through its own life cycle (proposed, beta, stable, deprecated; see the Workflows tab). Governance is the interface between them: product needs become system proposals, and system deprecations become product migration work.
- **Use the product team's rituals.** Add system touchpoints to the planning, PRD templates, crit and definition of done the product team already has, rather than adding meetings.

## 2. Governance basics: team models and contribution

Governance is how the system's decisions get made, and it matters more than any single component. Write down who decides, how to propose a change and how long each step takes, then publish it.

### Team models

| Model | How it works | Works when | Risk |
| --- | --- | --- | --- |
| Solitary | One product team builds a system for itself; others may copy it | Early, one product | Becomes that team's system; others don't trust it |
| Centralized | A dedicated system team builds and supports it for everyone | Several products, budget for a team | Bottleneck; drifts away from product reality |
| Federated | Designers and engineers from product teams own the system together, part-time | Strong culture, peers with time | Nobody's full-time job, so it stalls |
| Hybrid | A small core team owns foundations, quality and releases; product teams contribute components | Most mid-to-large orgs | Needs a clear contribution process to work |

### Contribution workflow

*[Diagram: contribution flow · 5 steps, 1 decision]*

A proposal that fits the system is built with the core team; one that doesn't stays in the product and is promoted once three or more teams need it.

Each contribution size has its own path:

- **Fix** (bug, a11y defect, doc error): open a PR directly; the core team reviews it within a set time (e.g. 2 working days).
- **Enhancement** (new variant or prop): short proposal with use cases from at least two teams, then a PR.
- **New component or pattern:** a full proposal with research, an audit of existing solutions, an API sketch and design, then a paired build.

### Decision-making

- **Decision records.** Log every significant decision (what, why, alternatives, date, who) so it isn't relitigated.
- **Intake and triage.** One front door (a form, board or channel), triaged weekly. Every request gets a yes / not now / no and the reason.
- **Office hours and critiques.** A standing time for teams to bring work, so divergence is caught before it ships.
- **Definition of done.** Design, code, docs, a11y review, tests, Figma, release note. Contributions meet the same bar as core work.

## 3. Decision rights

Most governance fights are arguments about who gets to decide. Publish a decision-rights matrix so every kind of change has exactly one accountable owner and contributors know whom to convince.

**R** = does the work · **A** = makes the call (one per row) · **C** = consulted before · **I** = informed after

| Decision | System lead | System designers | System engineers | Product designers | Product engineers | Accessibility | Brand | Steering group |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Principles and scope (what the system covers) | A | C | C | C | C | C | C | C |
| New primitive token or palette change | C | A/R | R | I | I | C | C | I |
| New semantic token | I | A/R | R | C | C | C | I | — |
| New core component | A | R | R | C | C | C | I | I |
| New variant or prop on a core component | I | A/R | R | C | C | C | — | — |
| Component API naming | C | C | A/R | I | C | — | — | — |
| Accessibility sign-off | I | R | R | — | — | A | — | — |
| Breaking change and its timing | A | R | R | C | C | I | I | C |
| Deprecation of a component | A | R | R | C | C | I | — | I |
| Exception to use a non-system solution | C | C | C | R | R | C | — | A (for core areas) |
| Brand expression (type, color, illustration) | C | C | I | I | I | C | A | I |
| Roadmap priorities | A | C | C | C | C | C | C | C |
| Funding and headcount | C | — | — | — | — | — | — | A |

Rules that keep the matrix honest:

- One A per row. Two accountable people means nobody is.
- Write down the tie-breaker. If the system lead and a product lead disagree, it goes to the steering group within a set time (e.g. 5 working days), not to whoever escalates loudest.
- Accessibility can block as well as advise. If the accessibility lead isn't accountable for sign-off, the system's a11y guarantees are only opinions.
- Revisit the matrix every 6–12 months; decision rights should move as the system matures.

## 4. Operating models and how they evolve

No team model is permanent. Systems usually move from solitary to centralized to hybrid, and evidence should trigger each move, not a reorg. The models are in section 2; this section covers when to change them.

| From → To | Trigger | What to set up first | Risk in the transition |
| --- | --- | --- | --- |
| Solitary → Centralized | A second or third product adopts the system; requests start outpacing one team's spare time | Dedicated headcount, intake, release cadence, a support channel | The original team feels it lost its system; keep them as early adopters |
| Centralized → Hybrid | Backlog grows faster than the core team can build; teams build look-alikes while they wait | Contribution process, definition of done, review capacity, contributor docs | Core team becomes reviewers only and loses craft; protect build time |
| Hybrid → Federated (more) | Strong contributors in most product teams; core work is mostly stewardship | Clear ownership per component area, a guild or council, rotating roles | Nobody owns quality; keep a small core accountable for foundations and releases |
| Any → Platform team | System is infrastructure for many orgs (multiple brands, platforms, companies) | Product management for the system, SLAs, versioned support windows | Distance from product reality; embed liaisons in product teams |

Signs the current model is failing:

- Requests wait more than a quarter, and teams fork components to ship.
- The same component exists in three products with three APIs.
- Contributions sit in review for weeks.
- Nobody can say who owns a component.
- The system team can't name its top three consumers' current priorities.

## 5. Intake, triage and service levels

Every request comes through one front door, gets a type label and a first response within a published time, and is scored the same way. Teams forgive a "no" much faster than silence.

### Request types and response times

| Type | Example | First response | Resolution target |
| --- | --- | --- | --- |
| Bug: blocking | Dialog traps focus permanently; release broke builds | Same working day | Patch within 2 working days |
| Bug: accessibility | Missing label, contrast failure | 2 working days | Next patch release |
| Bug: other | Visual misalignment | 5 working days | Prioritized in triage |
| Question / support | "Which component for this?" | 1 working day | Answered, and docs updated if it was a doc gap |
| Enhancement | New prop or variant | 5 working days | Decision (yes / later / no) within 2 weeks |
| New component or pattern | A new date range picker | 5 working days | Decision within 4 weeks, after an RFC if accepted |
| Exception request | Using a third-party chart library | 5 working days | Decision within 2 weeks (see section 8) |

These numbers are starting points. Publish your own and report against them.

### Triage rubric

Score each accepted request 1–3 on each factor, multiply by the weight, and sort the backlog by the total.

| Factor | Weight | 1 | 3 |
| --- | --- | --- | --- |
| Reach: teams or screens affected | 3 | One team | Most products |
| Severity: user or legal impact | 3 | Cosmetic | Blocks users or fails WCAG |
| Alignment with roadmap and principles | 2 | Tangential | Directly on the roadmap |
| Evidence: research, usage data, repeat requests | 2 | Anecdote | Multiple sources |
| Effort (inverted: smaller is better) | 1 | Weeks | Hours |

### Triage meeting (weekly, 30–45 minutes)

1. New requests: label, score, assign an owner or answer.
2. Aging items: anything past its target gets a decision or a note to the requester.
3. Duplicates: merge and tell everyone involved.
4. Publish the outcome in the channel or board so requesters don't have to ask.

## 6. Contribution at scale

Contribution scales only when contributing costs a product team less than building locally. That takes clear levels, fast reviews and credit.

### Contribution levels

| Level | What the contributor does | System team does | Review gates |
| --- | --- | --- | --- |
| 1. Report | Files a bug or need with screenshots and context | Everything else | Triage only |
| 2. Fix | Opens a PR for a bug, doc or a11y fix | Reviews and releases | Code review, visual diff |
| 3. Extend | Adds a variant or prop after a short proposal | Reviews API and design | API review, design review, a11y check |
| 4. Build | Designs and builds a new component through an RFC, paired with a system designer and engineer | Pairs, reviews, owns after release | RFC approval, design crit, API review, a11y sign-off, docs review |
| 5. Own | Long-term owner of a component area (e.g. data display) | Sets standards, reviews releases | Same as build, plus ownership agreement |

### Making it cheap

- **Contributor guide:** local setup in under 30 minutes, the definition of done, and a worked example PR.
- **Templates:** RFC, component README, Storybook story, test file, Figma component page.
- **Review SLA:** first review within 2 working days; reviewers are scheduled, not volunteered.
- **Pairing for level 4:** a system designer and engineer join the contributor for kickoff and API review.
- **Budget it with product leads:** contribution time is planned work in the product team's sprint, agreed in advance with the team's manager.

### Credit and recognition

- Contributor names in release notes and on the component's docs page.
- A contributors page or leaderboard by quarter.
- Contribution counted in performance reviews, agreed with design and engineering leadership.
- Owners (level 5) get a seat in the design system council.

## 7. RFCs and decision records

Use an RFC (request for comments) before work starts on anything hard to reverse: new components, token architecture changes, breaking changes, new platforms. Use a decision record (ADR) afterward to capture what was decided and why. RFCs prevent wasted builds; ADRs prevent relitigating.

### RFC process

1. **Draft** with the template below. Link real screens and usage data.
2. **Open for comment** for a fixed window (e.g. 5–10 working days), announced in the system channel and to affected teams.
3. **Review** in the weekly system crit; the accountable owner from the decision-rights matrix decides.
4. **Record** the outcome (accepted, accepted with changes, rejected, deferred) in an ADR and link it from the RFC.
5. **Close the loop** with everyone who commented.

### RFC template

```markdown
# RFC: <title>
Status: Draft | In review | Accepted | Rejected | Deferred
Author(s): · Accountable decider: · Comment window closes: <date>

## Problem
What users or teams can't do today. Evidence: screens, counts, research.

## Proposal
The change, with design and API sketches.

## Alternatives considered
Including "do nothing" and "solve it in the product".

## Impact
Who must change what. Breaking? Migration plan? Figma, code, docs, platforms.

## Accessibility
APG pattern, keyboard map, screen reader behavior, risks.

## Open questions
```

### Decision record template

```markdown
# ADR-042: <decision in one line>
Date: · Decider: · Status: Accepted | Superseded by ADR-0xx

## Context
What forced the decision.

## Decision
What we chose.

## Consequences
What gets easier, what gets harder, what we'll revisit and when.
```

Keep ADRs numbered in the system repo. Never delete one; supersede it instead.

## 8. Exceptions and divergence

Teams will diverge from the system, so make sure they do it in the open. A published exception policy turns hidden forks into tracked, temporary decisions and shows the system team where the system falls short.

### Three kinds of divergence

| Kind | Example | Policy |
| --- | --- | --- |
| **Extension** | A product-specific component built from system parts (an invoice row) | Allowed without approval. Must use system tokens and components inside. |
| **Override** | Changing a system component's styling or behavior locally | Allowed for a documented reason, with an issue filed upstream. Tracked by lint (`className` overrides on core components). |
| **Replacement** | Using a non-system component or library for something the system covers (a third-party date picker) | Needs an approved exception with an expiry date. |

### Exception request

A short form covers what the team needs, why the system's version doesn't work, which alternative they'll use, how it meets accessibility requirements and when they'll revisit it. The decider from the matrix approves it, rejects it or offers a faster system fix.

### Rules

- Every exception expires (e.g. 6 months) and gets reviewed. Most become a roadmap item or a removal.
- Exceptions are public. List them in the docs so other teams don't repeat the request.
- Exceptions are feedback. Three exceptions for the same need make a roadmap item.
- **The paved road:** make the system path the fastest path (templates, generators, agent context). Divergence falls when compliance is the easy option.

## 9. Enforcement: quality gates and policy as code

Guidelines that people must remember are suggestions; checks that run automatically are governance. Encode the rules that matter in tooling, and save human review for judgment calls.

### Where each rule is enforced

| Rule | In design (Figma) | In code (editor and CI) | In docs and agents |
| --- | --- | --- | --- |
| No hardcoded colors, spacing, radii | Check designs or a lint plugin flags unbound values | Stylelint / ESLint rules ban raw hex, px outside the scale | Agent instructions say "tokens only" and name them |
| Use system components, not look-alikes | Library analytics: detach rates | Lint bans importing restricted packages or deep paths; codemods catch known look-alikes | Code Connect maps make agents emit system components |
| Accessibility | Contrast checks, focus variants required | axe in unit tests and Storybook; a11y addon set to fail CI | Component docs include keyboard and ARIA requirements |
| Deprecated APIs | Deprecated page, hidden from publishing | `@deprecated` types, lint warnings, then errors after the window | Docs mark deprecated items and name replacements |
| Visual consistency | Library updates reviewed before publish | Visual regression tests on every PR | — |
| Definition of done | Component page checklist in the Figma file | PR template with required checks | Docs page template |

### Severity ladder

1. **Info:** shown in the editor, never blocks.
2. **Warn:** shown in CI, counted on the health dashboard.
3. **Error:** blocks merge. Reserve it for accessibility failures, deprecated APIs past their window, and banned imports.

Move a rule up the ladder only after most teams already comply. Otherwise you train people to disable the linter. Component Testing 6 covers writing, testing and rolling out lint rules.

## 10. Versioning, releases and deprecation

Teams come to trust a system one release at a time, through predictable versions, honest changelogs and no breaking change without a migration path.

### Semantic versioning for a design system

| Bump | Code examples | Design examples |
| --- | --- | --- |
| Major (2.0.0) | Removed or renamed prop, component or token; changed default behavior; dropped a framework version | Visual change that alters layout (sizes, spacing), removed variant |
| Minor (1.4.0) | New component, prop, variant or token; deprecation warnings added | New Figma variant or property |
| Patch (1.4.1) | Bug and a11y fixes that don't change the API | Fixing a misaligned layer or wrong token binding |

Decide the gray areas up front. Is a color tweak a patch or a breaking change? (Usually minor, but announce it, because screenshot tests will fail.) Is a new required ARIA prop breaking? (Yes.) Write the policy down.

### Release practice

- Version the whole library or each package, and say which. One version is simpler for consumers; per-package versions suit large monorepos.
- Write changelogs for humans. Group by Breaking / Added / Fixed / Deprecated. Each breaking entry says what to change, with a before/after snippet. Tools like Changesets generate them from PR notes.
- Keep a steady cadence (e.g. minor every two weeks, majors at most once or twice a year) with pre-releases (`next`, `beta`) for early adopters.
- Post release notes in the channels people read (Slack, email), not only in the repo.
- Match Figma releases to code releases, with the same version noted in the library description.

### Deprecation, step by step

1. **Announce** the deprecation and its replacement in a minor release. Mark it in docs and Figma.
2. **Warn** at runtime in development (console warning once per component) and with lint rules or TypeScript `@deprecated`.
3. **Provide a codemod** for mechanical migrations (prop renames, import moves).
4. **Measure** remaining usage across repos.
5. **Remove** in the next major, no sooner than the announced window (e.g. one major or six months).

Migration support is part of the release. For each major, publish a migration guide, offer office hours and pair with heavy users on the upgrade. A major nobody adopts splits your user base in two.

## 11. Support and breaking-change policy

When many products depend on the system, its release policy is a promise. Write it down: which versions get fixes, how much breakage a year is acceptable, and how much notice teams get.

| Policy | A reasonable default |
| --- | --- |
| Supported versions | Current major gets features and fixes; previous major gets security and accessibility fixes for 12 months |
| LTS (long-term support) | Optional, for products with slow release cycles; one LTS major at a time, fixes only |
| Major release frequency | At most 1–2 a year, on a published calendar |
| Breaking-change budget | A cap per major (e.g. changes that need under 1 day of migration per product). Anything larger is split or delayed. |
| Notice period | Deprecations announced at least one minor release and 3 months before removal |
| Migration support | Codemods for mechanical changes, a migration guide per major, office hours, and pairing for the top consumers |
| Visual changes | Announced in release notes even when semver says patch; teams with screenshot tests need warning |
| Hotfixes | Backported to every supported major |

Measure the cost of each major (consumer hours, from a quick survey) and report it. When majors are expensive, teams stop upgrading and the system splits into versions nobody maintains.

## 12. Governance calendar, health reviews and anti-patterns

### Governance calendar

| Cadence | Forum | Who | Purpose |
| --- | --- | --- | --- |
| Weekly | Triage | System team | Score and answer new requests (section 5) |
| Weekly | Office hours | System team + anyone | Unblock teams, catch divergence early |
| Bi-weekly | Design and API crit | System team + contributors | Review RFCs and in-progress components |
| Every release | Release review | System lead, eng lead | Go / no-go, release notes, visual diffs |
| Monthly | Council | Component owners, product design and eng reps, a11y, brand | Roadmap trade-offs, exceptions, cross-team decisions |
| Quarterly | Health review | Steering group | Scorecard below, funding, priorities |
| Yearly | Audit and charter review | All of the above | Inventory, decision-rights matrix, principles |

### Quarterly health scorecard

| Area | Measure | Healthy signal |
| --- | --- | --- |
| Adoption | Share of product UI from the system; repos on latest major | Rising, or stable at a high level |
| Fidelity | Detach and override rates; lint warnings per KLOC | Falling |
| Responsiveness | Requests answered within SLA; median time to decision | Over 90% within SLA |
| Quality | Open a11y defects; regressions shipped | Trending to zero |
| Contribution | Merged contributions from outside the core team | Rising |
| Satisfaction | Consumer survey score | Stable or rising |
| Cost of change | Hours per major migration | Falling |

### Anti-patterns

- **The gatekeeper:** every change needs the system lead. Fix with a decision-rights matrix and delegated ownership.
- **The suggestion box:** requests go in and nothing comes out. Fix with SLAs and public triage.
- **Governance theater:** councils and RFCs for trivial changes. Scale process to risk; fixes don't need an RFC.
- **The shadow system:** a product team quietly builds its own library. Usually a responsiveness failure; talk to them before policing.
- **Lint without help:** errors that tell teams what's wrong but not what to use instead. Every rule message names the replacement.
- **Frozen system:** fear of breaking changes stops all evolution. Use a breaking-change budget and codemods instead of never changing.

---

# Decision Frameworks

The same decisions land on a design system owner's desk again and again. For each recurring scenario, this tab gives the questions that settle it, the realistic options, a default call for when the answers are unclear, and the traps. Treat each default as a starting position to argue against, not a rule. Who makes each call is in the decision-rights matrix on the Governance tab.

## 1. How to decide anything

Before debating the answer, classify the decision. Two questions set how much process it deserves: how hard is it to undo, and how many teams does it reach? Most decisions are small and reversible, and whoever owns them should make them quickly. Only the top-right quadrant needs an RFC.

*[Diagram: decision types · reversibility × blast radius]*

### The six-step method for anything in the top half

1. **Frame it** as a question with options, not a proposal to approve: "How should we support dense tables?" not "Approve CompactTable".
2. **Name the decider** from the decision-rights matrix, and who is consulted.
3. **Gather evidence:** usage counts, audit screenshots, affected teams, the cost of doing nothing.
4. **Test options against principles.** The principle that settles it should be quotable in the decision record.
5. **Decide by a date,** with "disagree and commit" once it's made.
6. **Record and announce** it, with the alternatives you rejected and a date to revisit.

## 2. Quick reference

| Scenario | First question to ask | Default call | Section |
| --- | --- | --- | --- |
| Should this be in the system? | Do 3+ teams need it? | Not yet: build it locally from system parts | 3.1 |
| Variant, prop or new component? | Does the role or keyboard behavior change? | Same role: variant; different role: new component | 3.2 |
| A brand wants its own version | Is the difference visual, structural or behavioral? | Visual goes in brand tokens; never fork the API | 3.3 |
| Two teams want opposite things | Is it the same user problem? | Same problem: add a mode; different: two components | 4.1 |
| Everything is urgent | What does each delay actually cost? | Rank by cost of delay ÷ effort; give interim paths | 4.2 |
| Saying no | What can they do instead? | Decision, reason, alternative, open door | 4.3 |
| A team wants a third-party library | Is it a specialist domain? | One org-wide choice, wrapped in a system component | 5.1 |
| High detach rates | What are people changing? | Treat it as research; add the missing prop or slot | 5.2 |
| A deadline bypasses the system | Is the deadline fixed? | Let them ship with tokens, an expiring exception and a migration owner | 5.3 |
| Breaking change | Can it be additive? | Additive now, deprecate, remove in the next major with a codemod | 6.1 |
| Rebrand or refresh | Are products on semantic tokens? | Ship it as a new theme behind a flag | 6.2 |
| Rewrite or evolve | Can old and new run side by side? | Strangler: replace piece by piece | 6.3 |
| Build or adopt the foundation | How much brand and API control do you need? | Your components on headless primitives | 7.1 |
| Add a platform | Who has that platform's expertise? | Tokens and icons first, components later | 7.2 |
| Accessibility vs brand | Which pairings fail, exactly? | Accessibility is the floor; derive accessible tones from the brand hue | 8.1 |
| Token naming dispute | Does a semantic token already fit? | Reuse, else a semantic token named by role | 8.2 |
| "Let us override styles" | What are they changing, and how often? | Layout overrides allowed; repeated visual ones become props | 8.3 |
| Agent-made contribution | Does it meet the same bar? | Same gates, a named human owner | 9.1 |
| Adopt an AI tool | Which job does it remove? | One-month pilot with an evaluation set | 9.2 |
| Sponsor leaves | Which leader benefits most now? | Bring the scorecard and a story within a month | 10.1 |
| Shadow system appears | Why did they build it? | Fix the cause, offer a merge path | 10.2 |
| Asked to cut scope | What protects the most value? | Keep foundations, quality, support; pause expansion | 10.3 |

## 3. Scope decisions

### 3.1 Does it belong in the system?

*[Diagram: does it belong in the system · 3 questions, 4 outcomes]*

This is the most frequent decision and the one that shapes the system most. The default leans toward *not yet*: a component earns its place by being needed repeatedly, and a local build made from system tokens and parts is a healthy outcome, not a failure. Revisit local builds when a third team asks.

**Traps:** adding a component because one important team asked; building for hypothetical future needs; refusing everything and pushing teams to fork.

### 3.2 New variant, new prop, or new component?

| Signal | Choose |
| --- | --- |
| Same purpose and behavior, different emphasis or size | A **variant** of the existing component |
| Same component, an independent on/off feature | A **boolean prop** (watch the combinations) |
| Same container, unpredictable content | A **slot** |
| Different purpose, behavior or ARIA role, even if it looks similar | A **new component** (Link vs Button, Tag vs Chip) |
| A set of existing components arranged a certain way | A **pattern** |

**Default:** if the accessibility role or keyboard behavior changes, it's a different component. If only the look changes, it's a variant. If the API gains a prop with every request, stop and redesign it around slots or composition.

### 3.3 A brand or product wants its own version of a component

**Ask:** is the difference visual (tokens can do it), structural (layout or parts), or behavioral?

**Default:** visual differences go in the brand's token layer; structural ones in a slot or variant if more than one brand needs them; behavioral differences are a separate component or a local extension. A brand never forks a core component's API.

**Traps:** brand-specific props (`isBrandB`) inside core components.

## 4. Requests and conflicts

### 4.1 Two teams want opposite things

**Situation:** Team A wants the table compact with inline editing; Team B wants it spacious with row-click to a detail page. Both are important consumers.

**Ask:**

1. Are they solving the same user problem, or two different problems that look similar?
2. Can both be met with one API (a `density` prop, an optional editing mode) without a combinatorial mess?
3. Which need is shared by more teams, today and on the roadmap?
4. Does either request conflict with a principle?

| Option | When it fits | Cost |
| --- | --- | --- |
| One component, configurable | Same problem, difference is a mode (density, editable) | API grows; test every combination |
| Two components | Genuinely different problems (a data grid vs a list of links) | More to maintain; clear naming needed |
| Shared primitive, two compositions | Same internals, different behavior | Most design and build work up front |
| Pick one, the other stays local | One need is niche | The other team may feel unserved |

**Default:** go back to the user problem. If it's the same problem, add a mode; if it's different, build two things whose names make the difference obvious. Bring both teams into one review so they hear each other's constraints.

**Traps:** splitting the difference into a component nobody wants; deciding by which team escalates; adding both behaviors as unrelated boolean props.

### 4.2 Everything is urgent

**Situation:** five teams each say their request blocks a launch this quarter.

**Ask:**

1. Which launches are real, dated and visible to leadership? Ask for the date and the consequence of missing it.
2. Which requests have a workaround (a local component, an existing component with limitations)?
3. Which requests overlap so one piece of work serves several teams?
4. What is the cost of delay per request, roughly?

**Default:** rank by cost of delay ÷ effort, favoring work that unblocks several teams at once. Offer every team you can't serve now a sanctioned interim path (a documented local component or an approved exception that expires), and a date. Publish the ranking so the trade-offs are visible.

**Traps:** first-come-first-served; trying to do all five at 20% each; quietly cutting quality (accessibility, docs) to fit; letting the loudest stakeholder set priority. If it happens every quarter, it's a capacity problem: take it to the steering group with numbers.

### 4.3 Saying no well

**Situation:** a request doesn't fit the system.

A good no has four parts:

1. **The decision,** plainly: "We won't add a sixth button variant."
2. **The reason,** tied to a principle or data: "Five variants already cover the 40 uses we audited; a sixth would blur the hierarchy."
3. **The alternative:** "Use `secondary` with an icon, or build a local `PromoButton` from system tokens."
4. **The door left open:** "If two more teams need it, we'll revisit; here's how to flag it."

**Traps:** silence (worse than no); "not now" with no date or criteria; saying yes to avoid conflict and then delivering late.

## 5. Divergence

### 5.1 A team wants to use a third-party library

**Situation:** a team wants a charting library, a rich-text editor or another company's date picker instead of a system component, or because there isn't one.

**Ask:**

1. Does the system cover this today? If yes, what specifically fails for them?
2. Is it a complex domain the system shouldn't own (charts, maps, rich text, video)?
3. Can it be themed with system tokens and meet the accessibility bar?
4. What's the cost of it spreading to other teams: bundle size, licensing, maintenance, inconsistency?

| Option | When it fits |
| --- | --- |
| Approve and wrap | Complex domain the system won't build; wrap it in a thin system component so it's themed, accessible and swappable later |
| Approve as a time-boxed exception | System version is coming; the team can't wait |
| Fix the system instead | The gap is small and others will hit it |
| Decline | The system covers it and the reasons are preference |

**Default:** for specialist domains, adopt one library org-wide and wrap it instead of letting each team pick its own. For anything the system covers, fix the gap or grant a time-boxed exception.

**Traps:** five teams, five chart libraries; approving without an accessibility check; exceptions with no expiry.

### 5.2 A component has high detach or override rates

**Situation:** analytics show a system component is detached in Figma or overridden in code far more than others.

**Ask:**

1. *What* are people changing? Look at a sample of detached instances and overrides.
2. Is it one missing property, a missing slot, or a fundamentally wrong design?
3. Is it one team or many?
4. Is the component used in contexts it wasn't designed for?

| Finding | Response |
| --- | --- |
| Same small change everywhere | Add the property or variant |
| Varied content changes | Add a slot |
| Used for a different job | Document the right component, or build the missing one |
| One team, unusual need | Help them build a local extension |
| Design is wrong | Redesign with the teams that detach most |

**Default:** treat detaches as user research, not violations. Interview two or three of the heaviest detachers before changing anything.

**Traps:** policing instead of listening; adding a prop for every override until the component is unmaintainable.

### 5.3 A deadline means bypassing the system

**Situation:** a launch is in two weeks, and the fastest route is to build custom UI outside the system.

**Ask:**

1. Is the deadline real and fixed?
2. Can the system team pair with them to close the gap in time?
3. What would it cost to bring the custom UI back onto the system after launch?
4. Is there an accessibility or brand risk in shipping it as-is?

**Default:** let them ship, with conditions: build from system tokens even without system components; log it as an exception with an expiry; schedule the migration in their next cycle with a named owner. Pair with them if the gap is something others will need too.

**Traps:** blocking the launch (the system becomes the enemy); approving without the follow-up, so "temporary" becomes permanent; skipping accessibility because it's "just for launch".

## 6. Change

### 6.1 Ship a breaking change, defer it, or avoid it

**Situation:** a better API or design means existing consumers must change code or designs.

**Ask:**

1. Can it be made non-breaking (a new prop alongside the old, an alias, a new component next to the old one)?
2. How many usages are affected, across how many teams? (Measure; don't guess.)
3. Can a codemod do most of the migration?
4. What does *not* changing cost: accessibility bugs, confusion, blocked features?
5. Is there a major release planned soon to bundle it into?

| Option | When it fits |
| --- | --- |
| Additive now, remove later | Almost always possible; ship the new way in a minor, deprecate the old |
| Bundle into the next major | Several breaking changes are queued; keeps upgrades rare |
| Ship a major now | Accessibility or security fix that can't wait |
| Don't change | Benefit is small and migration cost is large |

**Default:** additive first, deprecate with a window, remove in the next scheduled major, with a codemod. Count it against the breaking-change budget.

**Traps:** breaking changes in minors; majors with many unrelated changes and no codemods; visual changes shipped as patches without warning.

### 6.2 A rebrand or visual refresh

**Situation:** brand is changing colors, type or shape, and wants it live everywhere on a date.

**Ask:**

1. Is it a token-level change (colors, type, radius) or does it change components' structure?
2. Are all products on semantic tokens, or do some hardcode values?
3. Must it switch everywhere at once, or can it roll out per product?
4. Do the new colors pass contrast in every mode?

**Default:** treat it as a new theme, not an edit. Build the new brand as a mode or brand layer behind a flag, switch products over individually or all at once when ready, then remove the old theme in a major. Find and fix hardcoded values first, because that's where rebrands fail.

**Traps:** editing primitives in place on launch day; discovering hardcoded values two days before launch; brand overriding accessibility floors.

### 6.3 Rewrite (v2) or evolve

**Situation:** the system's foundations are dated (old styling approach, poor accessibility, inconsistent APIs) and someone proposes starting over.

**Ask:**

1. What exactly is wrong, and can each problem be fixed incrementally?
2. Can old and new run side by side so products migrate one screen at a time?
3. Who maintains v1 while v2 is built, and for how long?
4. What will make teams migrate, and what will it cost them?

| Option | When it fits | Main risk |
| --- | --- | --- |
| Evolve in place | Problems are local (some components, some tokens) | Slow; the old architecture lingers |
| Strangler (new layer alongside old) | Architecture must change but products can't stop | Two systems in production for a long time |
| Full rewrite | Foundations unworkable and few consumers | Long freeze; adoption of v2 stalls |

**Default:** strangler. Ship new foundations (tokens, primitives) that both old and new components can use, rebuild components one by one with codemods, and retire v1 per component rather than all at once.

**Traps:** a v2 that takes a year with no releases; announcing v1's end before v2 is proven; underestimating migration cost for consumers.

## 7. Technology

### 7.1 Build the foundation or adopt one

**Situation:** starting or rebuilding the component layer: build from scratch, build on a headless library, or adopt a full open-source system and theme it.

| Option | Fits when | You give up |
| --- | --- | --- |
| Adopt a full system (Material, Carbon, Fluent) and theme it | Small team, no strong brand requirements, need breadth fast | Visual identity and API control; upgrades on their schedule |
| Build on headless primitives (Base UI, React Aria, Radix) | You need your own look and API with proven accessibility | Some build time; dependency on the primitive library |
| Copy-in starter (shadcn) and own it | Small team, React + Tailwind, heavy customization | Central updates; drift between products |
| Build from scratch | Unusual platform or requirements no library meets | Years of accessibility edge cases you must now own |

**Default:** build your branded components on a headless primitive library, which gives most product companies the best balance of control and accessibility. Wrap it so you can swap the primitive without breaking your public API.

**Traps:** building your own combobox and focus management; adopting a full system and then fighting its look for years.

### 7.2 Add a platform (iOS, Android, another framework)

**Ask:**

1. How many teams and users are on that platform, and what do they use now?
2. Do you have people with that platform's expertise?
3. Can you start with tokens and icons only, before components?

**Default:** expand in layers: tokens and icons first (cheap, high value), then guidance, then native components for the most-used 10–15, built by or with that platform's engineers. Don't promise parity on day one.

**Traps:** web engineers building native components alone; forcing web patterns onto native platforms.

### 7.3 Choose a distribution model

See the comparison in the System Architectures tab. **Default:** versioned packages for anything shared by several products; copy-in for prototypes and highly custom products; tokens as their own package in every case.

## 8. Quality conflicts

### 8.1 Accessibility vs brand

**Situation:** the brand color fails contrast as text or on buttons, or a brand-preferred style hides focus or relies on color alone.

**Ask:**

1. Exactly which pairings fail, at which sizes, in which modes?
2. Can the brand color stay for large or decorative uses while a darker or lighter tone handles text and controls?
3. Is there a legal or contractual accessibility requirement?

**Default:** accessibility is a floor, not a trade-off. Keep the brand hue and derive accessible tones from it (a darker shade for text and fills with white text, the original for large display or decoration). Show the brand team the options side by side; most accept a tone shift when the hue survives.

**Traps:** a one-off exception that becomes the default; fixing it in one product only; shipping "we'll fix it later".

### 8.2 Token naming and tier disputes

**Situation:** someone wants a new token, and the team argues over its name or whether it's semantic or component-level.

**Ask:**

1. Does an existing semantic token already express this role?
2. Is the need a role ("subtle surface for selected rows") or a single component's quirk?
3. Would the name still make sense after a rebrand and in dark mode?

**Default:** reuse an existing semantic token if one fits; otherwise add a semantic token named by role. Add a component token only when one component must diverge from the shared role. Never name tokens by appearance.

**Traps:** a new token for every request; component tokens for everything "just in case"; names that describe color (`blue-bg`).

### 8.3 Flexibility vs consistency ("just let us pass a className")

**Ask:** what are teams trying to change, and how often? If it's the same change, it's a missing prop or variant. If it's varied layout, it's a missing slot or composition API. If it's visual restyling of core components, it's a principle conversation.

**Default:** allow `className` for layout (margins, width, position) and track it; discourage visual overrides with lint; turn repeated overrides into props.

**Traps:** banning all overrides (teams fork instead); allowing all overrides (the system becomes a suggestion).

## 9. AI decisions

### 9.1 Accept a contribution an agent made

**Situation:** a PR or Figma change to the system was largely written by an AI agent.

**Ask:**

1. Does it meet the same definition of done as human work: API review, a11y sign-off, tests, docs?
2. Did a person who understands the change review every line and state, or only skim it?
3. Does it introduce anything new (props, tokens, patterns) that skipped the RFC path?
4. Is the change easy to reverse if something's wrong?

**Default:** judge the change, not the author. Agent-made contributions go through the same contribution level and gates as human ones, with a named human accountable for them. Be strictest on new APIs and tokens and most lenient on mechanical changes (codemods, doc fixes) that tests can verify.

**Traps:** waving through large agent PRs because tests pass; banning agent work outright and losing the productivity; letting agents add tokens or props without the usual decision.

### 9.2 Adopt an AI tool for the system (MCP server, Figma agent, generators)

**Ask:**

1. Which concrete job does it remove or speed up (audits, docs, Figma-to-code, migrations)?
2. Does it read from your sources of truth (tokens, Code Connect, docs), or from its own guesses?
3. Can you measure the effect with a small evaluation set before rolling it out?
4. What data leaves your company, and on which plan or license?

**Default:** pilot one tool on one job for a month with an evaluation set, measure output quality and time saved, then decide. Invest first in the machine-readable layer (types, token descriptions, Code Connect, rules files), because it improves every tool at once.

**Traps:** adopting several tools at once; trusting vendor claims without your own evaluation; generating docs nobody reviews.

## 10. Organization

### 10.1 Your executive sponsor leaves or loses interest

**Ask:** who else benefits most from the system today, with evidence? Which metric would a new sponsor care about?

**Default:** within a month, bring the quarterly scorecard and one strong story to the new leader or the next most-invested leader, framed in their goals. Line up two or three product leads to speak for the system. Don't wait for the budget cycle.

**Traps:** assuming the system's value is self-evident; arguing for the system's survival instead of for what it delivers.

### 10.2 A team is building a shadow system

**Situation:** a product team has quietly started its own component library.

**Ask:**

1. Why? Speed, missing components, a different platform, disagreement with the design, or a team that wasn't consulted?
2. Is anything they built good enough to fold into the main system?
3. Who in their leadership sponsored it?

**Default:** treat it as feedback before it's a violation. Meet them, find what the main system failed to give them, offer a merge path (their best components contributed upstream, the rest migrated), and fix the gap that caused it. Escalate only if they refuse after the gap is addressed.

**Traps:** escalating first; forcing a migration without fixing the cause, so it happens again.

### 10.3 You're asked to cut scope or headcount

**Ask:** which work protects the most value per person: foundations, accessibility, support, or new components?

**Default:** protect, in this order: (1) foundations and releases that products depend on, (2) accessibility and quality fixes, (3) support and responsiveness, (4) new components. Pause expansion (new platforms, new patterns) first. Tell consumers plainly what changes and what stays.

**Traps:** cutting support first, which drives teams to fork; quietly lowering quality instead of visibly lowering scope.

## 11. Decision habits and traps

### Habits

- Name the decision type first (section 1) so the process matches the stakes.
- Decide with data you can show: usage counts, audit screenshots, survey quotes. Shown data turns opinions into trade-offs.
- Write down who decides before the debate starts.
- **Disagree and commit:** once the accountable owner decides, everyone ships it, and the decision gets a review date.
- Record it in a decision record, with the alternatives you rejected and why.
- Revisit on a schedule, not when someone reopens it in a meeting.

### Traps

| Trap | What it looks like | Counter |
| --- | --- | --- |
| Loudest voice wins | Priority follows escalation | Published scoring and decision rights |
| Consensus paralysis | Every decision needs everyone's agreement | One accountable owner; consulted is not a veto |
| Sunk cost | Keeping a component because it took months | Decide on future cost, not past effort |
| Novelty bias | Adopting the newest library or AI tool by default | Pilot with an evaluation set |
| Over-generalizing | Building for every hypothetical use | Wait for three real uses |
| Under-communicating | Decisions made but not announced | Release notes, decision log, a channel post |
| Reopening decided questions | The same debate every quarter | Link the decision record; reopen only with new evidence |

---

# Workflows and Playbooks

Repeatable, step-by-step procedures for the work a design system team does every week. Each playbook names the trigger, the steps in order, who owns each step, and what exists when it's done. Adapt the owners to your team model; keep the order.

## 1. Component lifecycle

*[Diagram: component lifecycle · 6 stages, 1 decision]*

Every component carries one of these statuses in code, Figma and docs at all times. Beta means the API may still change; stable means it follows the support and breaking-change policy; deprecated means it works but warns, with a named replacement and a removal date.

## 2. New component, end to end

**Trigger:** an accepted request for a component that three or more teams need. **Done when:** it's released in code and Figma with docs, and two teams use it.

| # | Step | Owner | Output |
| --- | --- | --- | --- |
| 1 | Audit: collect every existing version across products (screenshots, code links, usage counts) | System designer | Inventory board |
| 2 | Research: interview 2–3 teams on needs and edge cases; check how 3–5 public systems handle it | System designer | Needs list, reference notes |
| 3 | RFC: problem, proposal, API sketch, alternatives, a11y pattern | Designer + engineer | RFC, approved by the accountable owner |
| 4 | Anatomy and API: agree part names and props across Figma and code | Designer + engineer | API spec, naming table |
| 5 | Design: all variants, the full states matrix, every theme, responsive behavior, content rules | System designer | Figma component (draft branch) |
| 6 | Accessibility spec: APG pattern, keyboard map, screen reader output, focus behavior | Designer + a11y | A11y annotations |
| 7 | Build on a headless primitive, with tokens only | System engineer | Component, stories |
| 8 | Tests: unit, interaction, axe, visual regression | System engineer | Green CI |
| 9 | Reviews: design crit, API review, a11y sign-off with a screen reader pass | Reviewers per the decision matrix | Sign-offs |
| 10 | Docs page: summary, when to use, do/don't, props (generated), a11y | Designer | Docs page |
| 11 | Connect: Code Connect mapping, library guidelines, agent docs | Engineer | Mappings |
| 12 | Release as beta: code (prerelease tag) and Figma (marked beta) together | System lead | Release notes |
| 13 | Pilot with 2 teams; fix what they find | System team + pilots | Changes, feedback log |
| 14 | Promote to stable, announce it, and plan migration of the old versions found in step 1 | System lead | Stable release, migration tickets |

## 3. Token change

**Trigger:** a request to add, change or remove a token (a new brand color, a contrast fix, a spacing change). **Done when:** the change is live on every platform and in Figma, with consumers told.

1. **Classify the change.** New token (minor), value change (minor, but a visual change), rename or removal (major). Decide whether it's primitive or semantic; most requests should be semantic.
2. **Check impact.** Search code and Figma analytics for every use of the token. List affected components and products.
3. **Check contrast and modes.** For color, verify every allowed pairing in every mode (light, dark, high contrast, each brand).
4. **Edit the source.** Change the token JSON in the repo on a branch; never edit generated outputs or Figma by hand first.
5. **Build outputs.** CI runs the pipeline (e.g. Style Dictionary) and produces CSS variables, iOS, Android and the Figma variable import.
6. **Visual diff.** Run visual regression across components; review every changed snapshot.
7. **Review.** The accountable owner approves (see the decision-rights matrix); brand approves brand colors; a11y approves contrast-sensitive changes.
8. **Release code and Figma together.** Import into Figma variables on a branch, merge, and publish with the same version number.
9. **Announce.** Release notes with before/after swatches; for renames, a codemod and the deprecation window.
10. **Clean up.** When the window closes, remove the deprecated tokens and confirm nothing references them.

## 4. Design-to-code handoff

**Trigger:** a product feature design is ready to build. **Done when:** shipped UI matches the design using system components, with differences agreed rather than discovered.

1. **Design with the library only.** Every element is a system instance or a documented extension; run Check designs (or a lint plugin) for unbound values and detached instances.
2. **Annotate what the system can't express.** Use Dev Mode annotations for interaction details, edge cases, content rules and accessibility (heading levels, focus order, labels).
3. **Mark frames Ready for dev.** Only those frames are in scope.
4. **Walkthrough (15–30 minutes).** Designer and engineer review states, responsive behavior and anything new. New patterns go to the system team as requests instead of being built as one-offs.
5. **Build from Code Connect.** Engineers (or their agents via the Figma MCP server) get real component code and props, not generated CSS.
6. **Fill gaps the right way.** If a component lacks a prop you need, request it, use a documented extension, or file an exception. Don't fork silently.
7. **Design QA.** Check the build against the frames in a preview environment, on real devices and with a keyboard. Log differences as bugs or agreed changes.
8. **Close the loop.** Update the Figma file to match what shipped, and send any system gaps you hit to intake.

## 5. Release

**Trigger:** the release calendar, or a hotfix. **Done when:** the version is published in every channel and consumers know what changed.

- [ ] Changesets merged; version bump matches the semver policy (check visual changes too)
- [ ] CI green: unit, interaction, axe, visual regression, type checks, bundle size
- [ ] Visual diffs reviewed by a system designer
- [ ] Breaking changes have a migration guide and, where possible, a codemod
- [ ] Prerelease tested by at least one consuming product (for minors and majors)
- [ ] Figma library changes merged from branch and published with the same version in the description
- [ ] Docs site deployed; changelog and props tables regenerated
- [ ] Code Connect mappings and agent docs updated for new or changed APIs
- [ ] Packages published; tags pushed
- [ ] Release notes posted where teams read them, with before/after visuals and who contributed
- [ ] Watch the support channel for 48 hours; be ready to hotfix

## 6. Deprecation and migration at scale

**Trigger:** a component, prop or token is being replaced. **Done when:** usage reaches zero and the old API is removed in a major.

1. **Measure usage** across all repos (import scans) and Figma (library analytics). List consumers by size.
2. **Ship the replacement first,** stable and documented. Never deprecate into a gap.
3. **Announce** in a minor release: what's deprecated, the replacement, the removal date, and the migration guide.
4. **Mark it everywhere:** `@deprecated` in types, a dev-only console warning (once per component), a lint rule at warn, "Deprecated/" in Figma with the replacement in the description, a banner on the docs page.
5. **Automate the move:** a codemod for mechanical changes; in Figma, swap instances with the library swap tools.
6. **Run migration sprints** with the largest consumers: pair, run the codemod, fix the rest.
7. **Track the burndown** of remaining usages weekly and publish it.
8. **Escalate the lint rule** to error once the deadline passes.
9. **Remove** in the next major; confirm zero references; close the ADR.

## 7. Interface inventory and system audit

**Trigger:** starting a system, before a major version, or yearly. **Done when:** you have a prioritized list of what to build, merge, fix and remove.

1. **Scope it:** which products, platforms and flows. Pick the top 10–20 flows by traffic.
2. **Screenshot and collect** every instance of each UI category (buttons, inputs, modals, tables, colors, type sizes) into a shared board, grouped by category. This is Brad Frost's interface inventory.
3. **Scan the code:** count imports of system vs. local components, raw hex values, unique font sizes and spacing values.
4. **Pull Figma analytics:** inserts, detaches and the most overridden components.
5. **Run accessibility checks:** automated scans of key flows plus a keyboard pass.
6. **Score each category** on inconsistency (number of variations), usage, and accessibility risk.
7. **Decide per category:** adopt (system version exists, migrate), build (no system version), fix (system version has gaps), or retire.
8. **Publish the findings** with the most striking examples ("27 button styles, 61 grays"). The findings are your best tool for buy-in.
9. **Turn it into the roadmap** and re-run the counts each quarter to show progress.

## 8. Onboarding a product team

**Trigger:** a product team adopts the system, or a new hire joins. **Done when:** the team ships a feature with the system without help.

| Week | Activity | Output |
| --- | --- | --- |
| 0 | Kickoff with the team's design and eng leads: their roadmap, constraints, existing UI | Adoption plan with a first target flow |
| 1 | Setup: install packages, enable Figma libraries, configure lint, add agent context to their repo | Working setup in their codebase |
| 1 | Training: 60-minute walkthrough of tokens, components, docs, how to ask for help and contribute | Recording and slides |
| 2–4 | First flow built with a system pairing partner; office hours available | One shipped flow |
| 4 | Retro: what was missing, confusing or slow | Requests filed, docs fixed |
| Ongoing | A named champion in the team joins the champions network | Champion |

Hand the team a starter kit: a getting-started page, a page template in Figma, a starter repo or generator, the support channel, and a list of the 10 components that cover most screens.

## 9. Accessibility review and regression hotfix

### Accessibility review (for every new or changed interactive component)

1. **Spec check:** the component maps to an APG pattern; deviations are justified in the RFC.
2. **Automated:** axe passes in Storybook for every story and theme.
3. **Keyboard:** reach every control with Tab; operate it with the documented keys; focus is always visible; Escape and focus return work.
4. **Screen reader:** VoiceOver + Safari and NVDA + Chrome or Firefox. Check that name, role, state and changes are announced correctly.
5. **Zoom and reflow:** nothing is lost at 200% zoom or at 320px width.
6. **Motion and contrast:** the component respects reduced motion, and contrast is checked in every mode.
7. **Sign-off** by the accessibility owner; known limitations listed on the docs page.

### Regression hotfix (a release broke something)

1. **Acknowledge** in the support channel within an hour, with what's known and a workaround (e.g. pin the previous version).
2. **Assess** severity and scope: which versions, which components, which products.
3. **Fix or revert:** if the fix isn't obvious within a few hours, revert the change and release.
4. **Release a patch** and backport it to supported majors.
5. **Verify** with the teams who reported it.
6. **Post-incident review** within a week: blameless, with one or two concrete process changes (e.g. a missing visual test).
7. **Communicate** the outcome in the next release notes.

## 10. First 90 days

**Trigger:** you're starting a system from nothing, or you've just inherited one (new job, reorg, the previous owner left). **Done when:** you have a charter people agreed to, one shipped win teams noticed, and a roadmap for the next two quarters.

The first 90 days decide whether the system is seen as a service or as a tax. Listen before you build, ship something small and visible early, and leave the big rewrite until you've earned trust.

| Phase | Weeks | Goal | Do | Output |
| --- | --- | --- | --- | --- |
| Listen | 1–4 | Know what exists and what hurts | Interview 8–12 people across design, engineering, product and accessibility. Run an interface inventory (playbook 7). Read the code: how components are installed, versioned and overridden. Check Figma library analytics and code usage | A findings doc: top 5 pains, what to keep, what to stop |
| Decide | 5–8 | Agree what the system is for | Draft the charter (vision, scope, non-goals). Pick the team model and decision rights. Choose 1–2 quick wins from the pains. Present findings to leadership with a cost-of-doing-nothing number | Signed-off charter, RACI, quick-win plan |
| Deliver | 9–13 | Prove value and set the rhythm | Ship the quick wins. Start a release cadence, changelog and office hours. Set up intake. Pick 2–3 adoption metrics and take a baseline | First release, intake channel, baseline metrics, two-quarter roadmap |

### If you're inheriting a system

- Don't announce a v2. Find out why the current one looks the way it does; most odd decisions had a reason.
- Map who depends on what before changing anything: which apps pin which versions, which teams forked.
- Fix trust first: stale docs, broken Figma links, unanswered requests. These fixes are cheap, and everyone notices them.
- Keep the previous owner's contributors close. They become either your first champions or your loudest critics.

### If you're starting from zero

- Start with tokens and the 5–8 components every team rebuilds (Button, Input, Select, Checkbox, Dialog, Toast, Card, Table), not a full A–Z.
- Pull them out of the best existing product code rather than designing from a blank file.
- Pilot with one product team that ships often, then expand.
- Write the contribution model on day one, even if you're the only contributor.

### Quick wins that work

- A token set that fixes color contrast failures across products.
- One component every team rebuilds, shipped with docs, Figma and code in parity.
- A searchable docs site or a working Figma library search.
- A response-time promise on requests (for example, two business days) that you keep.

Read next: Strategy and Leadership for the charter and roadmap, Governance for team models and decision rights, and Decision Frameworks section 10 for the organizational calls you'll face.

---

# Strategy and Leadership

A design system is a product whose customers are product teams, and it needs the same things any product needs: a clear charter, a roadmap, funding, sponsors and proof of value. This tab is for the person accountable for the system as a program, not just its components.

## 1. Vision, charter and scope

Write a one-page charter before building anything big. It settles scope arguments in advance and gives sponsors something to sign.

```markdown
# <System name> charter

## Mission (one sentence)
Help <which teams> ship <what quality> faster by <how>.

## Customers
Which products, platforms and teams are in scope this year. Which are explicitly not.

## What we own
Tokens, core components, Figma libraries, docs, accessibility of system parts, releases.

## What we don't own
Product-specific components, page layouts, product accessibility beyond our parts, marketing sites.

## Principles
3–5, each one a trade-off (see Foundations, section 2).

## Success measures
3–4 metrics with targets for the year (see section 7).

## Team and decision rights
Who is on the team; link to the decision-rights matrix.

## Sponsor
The executive who funds it and breaks ties.
```

The usual scope traps are saying yes to every platform at once, owning product-specific components "just for now", and promising a full redesign alongside a system launch. Start narrow (one platform, the 10–15 components that cover most screens) and expand on evidence.

## 2. Team structure and roles

A system team is a small product team. In a small team one person can hold several of these roles, but none of the work can be skipped.

| Role | Owns | Typical first hire when |
| --- | --- | --- |
| System lead (design or eng) | Strategy, roadmap, stakeholders, decision rights | Day one; often a staff designer or engineer |
| Product designer(s) | Foundations, component design, Figma libraries, guidance | Day one |
| Design engineer / front-end engineer(s) | Component code, tokens pipeline, tooling, releases | Day one; a design engineer who does both is the most valuable early hire |
| Accessibility specialist | Standards, reviews, sign-off, training | Once several products depend on the system, or sooner in regulated industries |
| Content designer | Voice, UI copy standards, docs writing | When docs and patterns grow |
| Product / program manager | Intake, roadmap process, adoption programs, reporting | Past \~5 people or \~5 consuming teams |
| Developer experience / tooling engineer | Lint, codemods, CI, agent context, analytics | When migrations and enforcement become the bottleneck |
| Platform engineers (iOS, Android) | Native libraries | When those platforms are in scope |

Quoted ratios vary widely. A common heuristic is roughly one system team member per 10–20 product designers and engineers served. Treat it as a starting point for the conversation; your backlog age and SLA performance tell you more.

Career paths need deliberate attention, because systems work is easy to under-recognize. Define what senior and staff impact look like here (influence across teams, adoption, quality outcomes) so people can grow without leaving the system.

## 3. Roadmapping

A system roadmap balances four kinds of work. If any one gets zero capacity for a quarter, the system drifts: no new components and teams fork; no adoption work and nobody migrates; no debt work and quality erodes.

| Bucket | Examples | Typical share of capacity |
| --- | --- | --- |
| Foundations | Tokens, theming, dark mode, type scale, accessibility baselines | 15–25% |
| Components and patterns | New components, variants, patterns | 30–40% |
| Adoption and support | Office hours, migrations, onboarding, docs, agent context | 20–30% |
| Quality and debt | Bugs, a11y fixes, test coverage, tooling, dependency upgrades | 15–25% |

The shares are a starting point; shift them deliberately and say why.

### Practices

- Roadmap by outcome. "Checkout and admin can ship forms without custom inputs by Q2" beats "Build DatePicker".
- Tie items to consumers' roadmaps. Ask each top consumer for their next two quarters, and line system work up with what they'll build.
- Publish a now / next / later view with confidence levels in the docs.
- Reserve 10–15% of capacity for unplanned work so urgent requests don't break commitments.
- Review the roadmap quarterly with the steering group, alongside the health scorecard.

## 4. Funding and headcount

### Funding models

| Model | How it works | Strength | Weakness |
| --- | --- | --- | --- |
| Central platform budget | Funded like infrastructure from a shared budget | Stable; long-term work possible | Must keep proving value to stay funded |
| Tax / chargeback | Each product org contributes headcount or budget | Consumers feel ownership | Funders expect priority for their requests |
| Project-funded | Tied to a launch, rebrand or redesign | Easy to start | Ends when the project ends; the system decays |
| Volunteer / side project | Time borrowed from product teams | Free to start | Stalls when priorities shift; rarely survives a year |

Most durable systems move to a central platform budget once three or more products depend on them.

### The business case

Build it from your own numbers; borrowed industry stats persuade nobody.

1. **Duplication cost:** from the audit, count duplicate implementations (e.g. 9 date pickers) × estimated build and maintenance hours each.
2. **Speed:** time to build a typical screen with and without the system, measured on a pilot.
3. **Quality and risk:** accessibility defects found per release, the cost of an audit or legal exposure, how long a rebrand would take today.
4. **Consistency:** user-facing evidence (support tickets, usability findings) caused by inconsistent UI.
5. **The ask:** headcount, timeline, and what you'll report each quarter.

Present it as leverage: one fix, or one brand change, ships to every product.

## 5. Stakeholders and influence

The system team rarely has authority over the teams it serves, so it leads through influence: being useful, being visible, and making allies.

| Stakeholder | What they care about | What to bring them |
| --- | --- | --- |
| Executive sponsor | Speed, cost, brand, risk | Quarterly scorecard, one strong story, the next ask |
| Product design leads | Quality, craft, their team's time | Early input on RFCs, faster delivery, credit for contributions |
| Engineering leads | Velocity, stability, upgrade cost | Clear versioning, codemods, low-cost upgrades, performance numbers |
| Product managers | Shipping their roadmap | System work lined up with their dates; no surprise breakage |
| Brand and marketing | Consistent expression | A seat on brand-related decisions; brand tokens they control |
| Accessibility and legal | Compliance | Conformance status per component, audit trail |
| Individual designers and engineers | Getting unblocked today | Fast answers, good docs, working agent context |

### Habits that build influence

- Build a champions network: one person per product team, with early access and a monthly call.
- Run demo days with before/after screens built in hours instead of weeks.
- When you say no, offer an alternative and give the reason.
- Make other people look good: credit contributors and the teams that adopted first in every update.
- Meet teams in their rituals. Join their planning and design reviews instead of asking them to come to yours.

## 6. Maturity assessment

Use this to find where you are and what to work on next. The stages follow the shape of Sparkbox's [Design System Maturity Model](https://sparkbox.com/foundry/design_system_maturity_model); the checks are this guide's.

| Area | Stage 1: Building v1 | Stage 2: Growing adoption | Stage 3: Scaling | Stage 4: Healthy product |
| --- | --- | --- | --- | --- |
| Foundations | Ad-hoc styles; some variables | Token file, light/dark | Tiered tokens, pipeline, Figma variables in sync | Multi-brand/modes, contrast checks in CI |
| Components | A handful, one platform | Core set (\~15–25) with docs | Full set, beta/stable statuses, a11y sign-off | Patterns layer; parity across platforms |
| Adoption | One product | Several products, measured manually | Measured automatically; most new UI uses the system | Migration of legacy UI largely done |
| Governance | Informal | Intake and releases | Decision rights, RFCs, contribution levels | Support policy, council, health reviews |
| Team and funding | Side project | Dedicated people | Funded team with a lead and roadmap | Platform budget, career paths, PM |
| Agents and tooling | None | Lint for raw values | Code Connect, MCP, agent docs | Agents in maintenance workflows with review gates; evals |

Score each area, pick the one or two weakest that block the most, and make them next quarter's focus. Don't try to move every row at once.

## 7. Reporting value

Report quarterly in one page. Lead with outcomes in the business's language, then the evidence.

```markdown
# <System> — Q<n> report

## Headline
One sentence: what changed for product teams this quarter.

## Outcomes
- Adoption: <x>% of product UI from the system (was <y>%)
- Speed: <team> built <flow> in <n> days using the system (previous comparable: <m> days)
- Quality: <n> accessibility defects fixed at the source, shipped to <k> products
- Satisfaction: consumer score <s> (was <t>)

## Shipped
Top 3–5 releases, with the teams who asked for them.

## Responsiveness
Requests answered within SLA: <p>%. Median time to decision: <d> days.

## Story
One team's before/after, in their words.

## Next quarter
Top 3 outcomes we're committing to.

## Asks
Decisions or support needed from leadership.
```

Keep the metrics stable from quarter to quarter so trends are visible, and pair every number with a real example.

## 8. Adoption and measuring success

A system that isn't used doesn't exist. Measure adoption, quality and speed, and report them in terms leadership already cares about: time to ship, defects and consistency.

### Metrics that matter

| Area | Metric | How to collect it |
| --- | --- | --- |
| Adoption (code) | Share of UI components in product code that come from the system; number of repos on the latest major | Static analysis of imports (e.g. a script scanning JSX), dependency scans |
| Adoption (design) | Library inserts per week; share of Figma files using the library | Figma library analytics |
| Fidelity | Detach rate and override rate per component | Figma library analytics; `className` override counts in code |
| Coverage | Share of recurring UI needs met by the system; open requests by age | Audits, intake board |
| Quality | Open a11y and bug defects per component; time to fix | Issue tracker labels |
| Speed | Time from design to shipped for a typical feature, before vs. after; time to build a new screen | Team estimates, cycle-time data |
| Satisfaction | Designer and engineer satisfaction score; would-recommend | Quarterly survey (keep it to 5 questions) |
| Freshness | Versions behind latest, per product | Dependency scans |

A high detach rate shows where the system doesn't fit real needs. Interview the teams before blaming them.

### Driving adoption

- Make the right thing the easy thing: templates, starter kits, a CLI or copy-paste snippets, good defaults.
- Embed early. Join kickoff and design review for new projects instead of auditing after launch.
- Name champions in each product team who get early access and a voice in the roadmap.
- Offer migration help for legacy screens: codemods, office hours, pairing.
- Share wins where product teams used the system to ship faster.

### Making the case to leadership

- Frame it as leverage: one fix ships to every product.
- Show the cost of the status quo: count duplicated buttons, modals or date pickers across products, and the hours each one took.
- Show the risk: accessibility lawsuits and audits, rebrand cost, inconsistent experience across a suite.
- Tie the roadmap to company goals (e.g. a dark mode for a key customer, a rebrand date, an accessibility commitment).

---

# Agentic Design Systems

A design system now has two kinds of users: people, and AI agents that read the system and generate UI with it. This tab is written for two roles. Builders make the system legible and enforceable for agents, and use agents to maintain it. Consumers use agents to design and build product UI that stays inside the system.

## 1. How agents use a design system

*[Diagram: agent loop · 4 context sources, 1 check gate]*

Builders own the left column and the checks: context the agent can retrieve, and gates it can run on itself. Consumers write the prompt, review the output, and log every mistake so the next round of rules and lint catches it.

## 2. Current tools (October 2026)

The plumbing has settled. Most mature public systems now ship an MCP server that agents query for components, tokens and guidance, often alongside skills (on-demand instruction packs) and a short rules file. Documentation lags behind: in zeroheight's 2026 survey, 48% of teams run an MCP server but only 17% rate their docs "very AI-ready" ([zeroheight](https://zeroheight.com/resources/state-of-ai-in-design-systems/)).

| Tool | For builders | For consumers | Status |
| --- | --- | --- | --- |
| [Figma MCP server](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts) | Search libraries, add Code Connect maps, generate a rules file (`create_design_system_rules`) | Design context, variables, screenshots and Code Connect snippets from a frame link | GA; some tools remote-only |
| [Figma write-to-canvas](https://developers.figma.com/docs/figma-mcp-server/write-to-canvas) | Agents create components, variants, variables and auto layout from your library | Generate screens in Figma from system components | Beta; Professional plan and up |
| [Figma agent](https://www.figma.com/blog/figma-agent-and-design-systems/) | Adherence audits, bulk swaps, naming cleanup, draft docs | Generate and remix designs | Open beta, paid plans |
| [Figma library guidelines](https://help.figma.com/hc/en-us/articles/43509372175511-Add-guidelines-files-to-a-design-library) | Markdown rules attached to a library for Figma's agent (3–8 files, under 100 KB) | Agent follows your rules automatically | Beta; not used by MCP or Make |
| [Code Connect](https://developers.figma.com/docs/code-connect) | Map Figma components to real code (`.figma.ts` templates or in-Figma UI) | Agents import your components instead of guessing | GA; Professional and up |
| [Figma Make kits](https://help.figma.com/hc/en-us/articles/43602393097239-Write-design-system-guidelines-for-Make-kits) | Package your npm library + guidelines folder | Prototypes built from real components | Shipping |
| [Storybook MCP](https://storybook.js.org/docs/ai/mcp/overview) | Component manifest from stories, JSDoc and docgen | List and show docs, preview stories, run tests with a11y results | Preview |
| [shadcn MCP and skills](https://ui.shadcn.com/docs/mcp) | Private namespaced registries | Agents browse, search and install registry items | GA |
| [v0 Design Systems 2.0](https://v0.app/docs/design-systems-2) | Import a package, repo, Figma or Storybook; saved as a team skill | v0 builds only with components and props it can verify | Shipping |
| [Atlassian ADS](https://atlassian.design/get-started/develop/with-ai) | ESLint `ensure-design-token-usage`; DESIGN.md | Public MCP server, CLI (`ads-cli docs button`) | Public |
| [IBM Carbon MCP](https://carbondesignsystem.com/developing/carbon-mcp/overview/) | — | Components, tokens, icons, guidance for React and Web Components | Public preview |
| [GitHub Primer MCP](https://primer.style/product/getting-started/foundations/mcp) | Token lint for CSS | 21 tools incl. components, patterns, tokens, alt-text review | Shipping |
| [Shopify Polaris (Dev MCP)](https://shopify.dev/docs/api/polaris/using-mcp) | — | Polaris web components across Shopify surfaces | Shipping |
| [Supernova MCP](https://www.supernova.io/blog/design-system-mcp-servers) | Read and write docs, tokens, components | Retrieval | Shipping (vendor source only) |
| zeroheight MCP, [Knapsack](https://docs.knapsack.cloud/intelligent-tools) | Drift checks (Knapsack add-on) | Read-only docs retrieval | Shipping |
| [AGENTS.md / CLAUDE.md](https://code.claude.com/docs/en/memory) | Repo rules files; path-scoped rules | Agents follow repo conventions | De facto standard |
| [llms.txt](https://llmstxt.org/) | Markdown index of your docs site | Agents find the right page | Informal proposal, widely used |

### What practitioners report (zeroheight, 2026, 123 respondents)

- 82% use AI in some form; 74% use Claude and 56% Figma Make.
- Documentation is where teams are most satisfied with AI (63%); design generation has a net satisfaction of −53.
- 59% see AI-built UI bypassing the system, and 50% say it's causing real problems.

zeroheight's own webinar pages quote different headline numbers, so treat these figures as directional.

## 3. Builder: making a system agent-ready

An agent-ready system lets an agent find the right component, use it with valid props and tokens, and check its own work, without a human pasting docs into the chat. Build each layer below on top of what you already have.

| Layer | What to provide | Why it matters to agents |
| --- | --- | --- |
| Tokens | DTCG JSON with a `$description` on every token; semantic names | Agents pick tokens by meaning; descriptions stop `gray-600` guesses |
| Component types | Precise TypeScript props with JSDoc on every prop and an `@summary` on each export | Agents read types first; comments explain intent |
| Stories | One concept per story, with a summary of when to use it; tag deprecated or anti-pattern stories `!manifest` (Storybook) so agents don't learn from them | Stories become the agent's examples ([Storybook AI best practices](https://storybook.js.org/docs/ai/best-practices)) |
| Code Connect | A mapping for every Figma component | Figma-to-code agents import real components instead of rebuilding them |
| Figma hygiene | Semantic layer names, every value bound to a variable, component properties named like code props | The MCP server passes these names straight to the agent |
| Retrieval | An MCP server (your docs platform's, Storybook's, or your own) and/or skills | Agents fetch just what they need |
| Entry point | A short `AGENTS.md` / `CLAUDE.md` in consuming repos that names the system, its MCP or skill, and the hard rules | The one file every agent reads first |
| Docs index | `llms.txt` plus a Markdown version of each docs page | Agents can find and read docs without scraping HTML |
| Guardrails | Lint rules for raw values and banned imports; a11y tests runnable by the agent | Enforced at no token cost; agents fix their own errors |

Retrieval works better than dumping everything into context. Atlassian built the same login screen with four kinds of context and found that a single DESIGN.md file used about 92% more tokens than its MCP server (7.21M vs 3.75M average), varied far more between runs, and led the agent to re-create components instead of importing them. Atlassian recommends MCP or skills for production work, paired with lint rules, and DESIGN.md for art direction and quick prototypes. They note the results aren't conclusive ([Atlassian](https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice)).

## 4. Builder: writing guidance agents follow

Agents follow written rules literally, so write fewer, sharper rules about the things they can't infer. For library and Make-kit guidelines, Figma recommends many small files linked from an overview, starting with color, spacing and radius because those affect output most ([Figma](https://help.figma.com/hc/en-us/articles/43602393097239-Write-design-system-guidelines-for-Make-kits)).

### Structure

```text
guidelines/
  Guidelines.md        overview: what the system is, how to import it, the 10 hard rules, links below
  setup.md             packages, providers, CSS imports, build config
  foundations/
    color.md           semantic roles, allowed pairings, what never to do
    spacing.md
    typography.md
  components/
    button.md          when to use, when not, props, do/avoid examples
    dialog.md
  composition/
    forms.md           how components combine into patterns
  anti-patterns.md     the mistakes agents actually make, with fixes
```

### Writing rules

- Be imperative and specific: "Use `Button variant=\"primary\"` at most once per view" beats "Use primary buttons sparingly".
- Give a do, an avoid and a why for every rule that matters, with a code example of each.
- Use decision trees for look-alikes: "Navigates? Link. Acts? Button. Sets a value from a list? Select."
- Name exact tokens and props, never descriptions of them.
- Cut generic design advice. Agents already know "use whitespace"; tell them what's unique to your system.
- Keep entry files short. Claude Code's docs suggest keeping each rules file under about 200 lines and using path-scoped rules for specifics ([Claude Code](https://code.claude.com/docs/en/memory)).
- Don't let files contradict or duplicate each other; agents can't resolve the conflict.
- Grow anti-patterns.md from real output: every time an agent gets something wrong, add the case and the fix.

### Example entry file for a consuming repo

```markdown
# UI rules

This app uses the Acme design system (@acme/react, @acme/tokens).

- Look up components and props with the acme-ds MCP server before writing UI. Never invent props.
- Use only Acme components for buttons, inputs, menus, dialogs, tables. Never build these from div.
- Colors, spacing, radius and type come from tokens. No hex, rgb or px literals in styles.
- Every interactive element needs an accessible name. Icon-only buttons use IconButton with label.
- Run `npm run lint && npm run test:a11y` before finishing. Fix every error.
- If a component is missing, stop and say so. Don't build a replacement.
```

## 5. Builder: agents that maintain the system

Agents are best at the high-volume, low-judgment work that eats a system team's week. Keep humans in charge of what belongs in the system, naming, visual quality and anything breaking.

| Task | What the agent does | Review gate |
| --- | --- | --- |
| Design audits | Finds hard-coded values, duplicate and detached components in Figma (Figma agent, Check designs) | Designer triages findings |
| Code audits | Scans repos for raw values, look-alike components, deprecated APIs | System team prioritizes |
| Token changes | Edits token JSON, regenerates outputs, opens a PR with visual diffs | Owner approves; brand and a11y where relevant |
| Bulk Figma changes | Swaps components and tokens, fixes naming (`small` → `sm`) | Test on a duplicate library first; review before publish |
| Migrations | Runs codemods across repos and fixes what codemods miss | Spot-check and merge per repo |
| Docs | Drafts component pages from code, stories and ADRs | Human edits for judgment: when to use, do/don't |
| Code Connect | Suggests and writes mappings | Engineer verifies props map correctly |
| Specs for other platforms | Generates platform specs from one source (Uber uses skills to spec seven platforms) | Platform leads review |
| Triage | Labels and de-duplicates incoming requests, drafts answers from docs | System team sends or edits |

Prefer deterministic tools where they exist. Figma's AI-workflows guidance splits work between skills (judgment) and plugins or scripts (deterministic). For anything you can specify exactly, a lint rule or codemod is cheaper and more reliable than an agent.

## 6. Consumer: building product UI with agents

The goal is product UI that an agent builds faster and that a reviewer can't tell apart from careful, hand-built system work.

### Setup (once per repo)

1. Install the system packages and its lint plugin.
2. Connect the system's MCP server (or skill) and the Figma MCP server to your agent.
3. Add the entry rules file (see section 4) naming the system, its MCP, and the checks to run.
4. Make the checks runnable by the agent: `lint`, `typecheck`, `test:a11y`, Storybook tests.

### Prompting

- Start from the system, not a blank page: "Build the billing settings page using Acme components. Look up Field, Select and Switch first."
- Give the design source: a Figma frame link, or a description that names components and states.
- Name the states: loading, empty, error, disabled, long content, mobile.
- Work in small steps: one component or section at a time, reviewed before the next.
- Tell it what not to do: "Don't add new components; if something is missing, list it."
- Ask for a self-check: "Run lint and a11y tests and fix every issue before you finish."

### Review what agents get wrong most

| Check | Look for |
| --- | --- |
| Imports | Only from the system's public entry; no local look-alikes |
| Props | Every prop exists and uses allowed values; no invented variants |
| Values | No raw colors, px or font sizes; tokens everywhere |
| States | All states handled, not just the happy path |
| Accessibility | Names on icon buttons, labels on fields, focus order, headings |
| Content | Copy follows voice and casing rules |
| Gaps | Anything missing from the system logged as a request, not hacked around |

## 7. Consumer: Figma to code, and agent-generated designs

### Figma → code

1. Design with library components only, with variables bound and layers named.
2. Paste the frame link into an agent connected to the Figma MCP server. It calls the design-context tool, which returns structure, variables and any Code Connect snippets.
3. Pair it with the system's own MCP so the agent can check props and guidance.
4. Start narrow (one card or section) and expand once the output is right.
5. Without Code Connect, the agent gets generic React + Tailwind and has to guess which components to use; with it, it imports yours. Figma's guidance puts it bluntly: without the mapping, "the model is guessing" ([Figma](https://www.figma.com/blog/design-systems-ai-mcp/)).

### Agent-generated designs in Figma

- Write-to-canvas (beta) lets an agent build frames, components and variables in Figma using your libraries, via Figma's `figma-use` and `figma-generate-design` skills ([Figma](https://developers.figma.com/docs/figma-mcp-server/write-to-canvas)).
- Name the libraries, components and modes in the prompt; build in steps in the same session so the agent keeps context.
- Treat output as a draft: before handoff, check that every element is a library instance and every value is bound.

### Prototyping with the real system

| Option | How it gets your system | Good for |
| --- | --- | --- |
| Figma Make + a kit | Your npm package plus a guidelines folder | Clickable prototypes from designers |
| v0 Design Systems 2.0 | Imports your package, repo, Figma or Storybook; team default enforced | Fast coded prototypes |
| Agent in a starter repo | Your packages, MCP and rules file | Prototypes that can become production code |

Brad Frost calls this "DS+AI": coded prototypes built only from system components, rather than unconstrained vibe coding ([Brad Frost](https://bradfrost.com/blog/post/agentic-design-systems-in-2026/)).

## 8. Consumer: a prototyping environment for product designers

If product designers are going to prototype with the Figma MCP server, the design system team should hand them a paved road: one preconfigured starter repo. With it, a designer goes from a Figma frame to a shareable coded prototype without any engineering setup, and every prototype is built from real system components.

*[Diagram: designer prototyping environment]*

### Three ways designers can prototype

| Route | What the designer does | Output | Best for |
| --- | --- | --- | --- |
| Agent + Figma MCP + starter repo | Pastes a frame link and a prompt into Claude Code or Cursor | Coded prototype on real components, with a preview URL | Realistic interaction, data states, usability tests, handoff |
| Figma Make with your kit | Prompts inside Figma Make, using the kit the system team published | Prototype in Figma's environment | Quick explorations without a local setup |
| Write-to-canvas | An agent builds frames in Figma from your libraries (beta) | Figma designs, not code | Generating variations and screens to refine by hand |

The rest of this section covers the first route, which needs the most setup and gives the most realistic result.

### What the system team provides

| Item | Contents |
| --- | --- |
| Prototype starter repo | A light app shell (e.g. Vite + React), system packages and theme provider installed, a router with an example page, mock-data helpers, and `lint` and `test:a11y` scripts |
| MCP config, committed | Figma MCP plus the system's MCP (or Storybook MCP) preconfigured, so connecting is one approval |
| Prototype rules file | An `AGENTS.md` / `CLAUDE.md` tuned for prototypes (below) |
| Setup script | `npm run setup`: installs dependencies, checks Node, and verifies the MCP connections |
| Prompt library | Tested prompts for common jobs: build from a frame, add states, wire navigation, add mock data, make it responsive |
| Preview deploys | Each push gets a URL (e.g. Vercel or Netlify previews), labeled as a prototype |
| Support | A channel, weekly office hours, and a short recorded walkthrough |

### One-time setup for a designer

1. Accounts: a Figma seat that can use the MCP server (Figma's remote server works on all plans; the desktop server needs a Dev or Full seat on a paid plan), access to the agent (Claude Code or Cursor), GitHub access to the starter repo, and the preview-deploy account.
2. Install: Node (LTS), Git, and the agent's app or CLI. The system team's walkthrough covers this on Mac and Windows.
3. Get the starter: clone the prototype repo (or use it as a template), then run `npm run setup`.
4. Connect Figma: start the agent in the repo; approve the Figma MCP server and sign in to Figma when prompted.
5. Smoke test: ask the agent to "build the example card from \<frame link> using system components", then run `npm run dev` and open the local URL.

### Config files in the starter repo

`.mcp.json` (Claude Code project config; the system and Storybook URLs are placeholders for your own):

```json
{
  "mcpServers": {
    "figma": { "type": "http", "url": "https://mcp.figma.com/mcp" },
    "acme-ds": { "type": "http", "url": "https://design.acme.com/mcp" },
    "storybook": { "type": "http", "url": "http://localhost:6006/mcp" }
  }
}
```

`AGENTS.md` for prototypes:

```markdown
# Prototype rules

This is a prototype repo for designers. Speed matters, but everything must be built from the Acme design system.

- Before writing UI, look up components with the acme-ds MCP server. Never invent components or props.
- When given a Figma link, use the Figma MCP server for structure and variables, then map to Acme components.
- Use Acme tokens for every color, space, radius and font. No raw values.
- Use mock data from src/mocks. Never call real APIs or use real customer data.
- Build every state the designer names: loading, empty, error, long content, mobile.
- After each change, run `npm run lint` and fix all errors. Then tell the designer what you built and what's missing from the system.
- If a component doesn't exist, build the closest version from Acme parts and add it to MISSING.md.
```

### Daily workflow

1. Design the flow in Figma with library components; name layers and bind variables.
2. In the starter repo, ask the agent to build one screen from a frame link. Review it in the browser.
3. Iterate in small prompts: states, interactions, navigation, responsive behavior.
4. Push to get a preview URL; share it in crit or a usability session.
5. Log anything the agent couldn't build from the system in `MISSING.md`; the system team reviews these weekly as intake.

### Guardrails for prototypes

- Prototypes aren't production. Keep them in a separate repo or folder; production code goes through engineering.
- Keep real data and credentials out of prototype repos.
- Keep lint on. It's what keeps prototypes on the system without anyone policing them.
- Label previews as prototypes, and expire old preview links.
- Promotion path: when a prototype graduates, engineers rebuild or harden it using the same components; the prototype is the spec, not the code that ships.

### Rolling it out

Pilot with 3–5 designers for a month. Measure time from frame to first shareable prototype, how much of the prototype code uses system components, and what lands in `MISSING.md`. Fix the kit, then open it to everyone with office hours for the first few weeks.

## 9. Guardrails, evaluation and governance

Agents multiply output, including mistakes. Put the checks where they run automatically, and hold agent-generated work to the same bar as human work.

| Risk | Guardrail |
| --- | --- |
| Shadow UI that bypasses the system | Team-default system in prototyping tools; adherence audits in Figma; import scans in CI |
| Hallucinated components or props | Retrieval via MCP rather than memory; strict TypeScript; Storybook manifests that exclude anti-patterns |
| Hard-coded values | Lint with autofix to tokens (e.g. Atlassian's `ensure-design-token-usage`); Figma Check designs |
| Accessibility regressions | Agent-runnable axe and interaction tests; people still do screen reader passes for new patterns |
| Agents changing the system itself | Duplicate-library testing, PR review, revision history on skills and rules, deterministic tools for rule enforcement |
| Over-trust | Required human review; small batches; diffs and screenshots on every agent PR |

### Evaluating your agent context

No independent benchmarks for this exist yet, so test your own setup:

1. Pick 5–10 representative tasks (a settings page, a table with filters, a dialog flow).
2. Run each with your current agent context, several times.
3. Score each run: correct imports, valid props, zero raw values, a11y tests pass, states covered, human edits needed.
4. Change one thing (a rules file, an MCP, a component doc) and re-run.
5. Track the scores and the token cost over time, the way Atlassian compared context types.

### Governance additions

- Agent context files (rules, guidelines, skills) are part of the system: versioned, reviewed and released with it.
- Agent-authored contributions to the system go through the same contribution levels and gates as human ones.
- Log what agents get wrong; it's the best input for the next round of docs and lint rules.

## 10. Checklists

### Agent-ready system

- [ ] Tokens in DTCG JSON, each with a description
- [ ] Typed props with JSDoc on every component and prop
- [ ] Stories with summaries; deprecated stories excluded from agent manifests
- [ ] Code Connect mapping for every Figma component
- [ ] Figma layers named semantically; all values bound to variables
- [ ] An MCP server or skill exposing components, tokens and guidance
- [ ] Guidelines split into small files, with an anti-patterns file
- [ ] `llms.txt` and Markdown versions of docs pages
- [ ] Lint rules for raw values and banned imports, with messages naming the replacement
- [ ] A11y and interaction tests the agent can run
- [ ] An entry rules file template for consuming repos
- [ ] An evaluation set of tasks, re-run when context changes

### Agent-assisted feature

- [ ] Agent connected to the system MCP and Figma MCP; rules file present
- [ ] Design source given (frame link or named components and states)
- [ ] Built in small steps, each reviewed
- [ ] Lint, types and a11y tests pass
- [ ] Review table in section 6 checked
- [ ] Missing components filed as system requests

---

# Reference

The look-up material: the people who shaped the field, what to read and study next, and the checklists and glossary to keep open while you work.

## 1. Who's who in design systems

A small group shaped the field: writers and consultants who named the ideas, leads of a few public systems who proved them at scale, and engineers whose tools made them practical. Roles are as published on the linked page; current jobs may be out of date.

### Thinkers and writers

| Person | Known for |
| --- | --- |
| [Brad Frost](https://bradfrost.com/about/) | *Atomic Design*; Pattern Lab and Styleguides.io; teaches courses on design systems, tokens, and AI with design systems |
| [Nathan Curtis](https://conffab.com/presenter/nathan-curtis/) | Co-founded EightShapes (2006); *Modular Web Design* (2009); the most-read body of articles on system team models, versioning and contribution |
| [Alla Kholmatova](https://www.smashingmagazine.com/design-systems-book/) | *Design Systems* (Smashing, 2017): systems as a shared design language, functional vs. perceptual patterns, interface inventories |
| [Dan Mall](https://podrocket.logrocket.com/guests/dan-mall) | Ran the systems consultancy SuperFriendly for 10+ years; [*Design That Scales*](https://kirkusreviews.com/book-reviews/dan-mall/design-that-scales) (Rosenfeld, 2023); Design System University |
| [Josh Clark](https://bigmedium.com/about/) | Principal at Big Medium, which builds enterprise systems and argues the hard parts are people and politics; co-writing *Sentient Design* on AI-era interfaces |
| [Jina Anne](https://smashingmagazine.com/2019/11/smashing-podcast-episode-3/) | Credited with starting design tokens (the Sass site's token file, then Salesforce's Theo); Salesforce Lightning Design System; founded the Clarity conference; co-chairs the W3C Design Tokens group |
| [Yesenia Perez-Cruz](https://abookapart.com/products/expressive-design-systems) | *Expressive Design Systems* (A Book Apart, 2019): keeping brand expression inside a consistent system; led Vox Media's system |
| [Amy Hupe](https://www.smashingmagazine.com/2020/01/smashing-podcast-episode-7/) | Content strategy and documentation for the GOV.UK Design System, including how people contribute to it |
| [Marco Suarez](https://designbetterpodcast.com/p/design-systems-handbook) | Lead author of the *Design Systems Handbook* (InVision/DesignBetter), with Jina Anne, Katie Sylor-Miller, Diana Mounter and Roy Stanfield |
| [Nicole Sullivan](https://en.wikipedia.org/wiki/OOCSS) | Object-Oriented CSS: separate structure from skin and container from content. A precursor of component thinking and BEM. |
| [Donnie D'Amato](https://www.smashingmagazine.com/person-of-the-week/donnie-damato/) | Design systems architect writing on token architecture and modes; runs the designtokens.fyi glossary |

### Leaders of major public systems

| Person | Known for |
| --- | --- |
| [Matías Duarte](https://design.google/library/matias-duarte-material-design-ux) | Founded Google's Material Design and led it into Material You |
| [Karri Saarinen](https://www.figma.com/blog/this-twitter-storm-shows-design-systems-are-still-up-for-debate/) | Led Airbnb's Design Language System; "Building a Visual Language" (unified, universal, iconic, conversational) |
| [Diana Mounter](https://designbetterpodcast.com/p/diana-mounter) | Led GitHub's Primer design systems team; *Design Systems Handbook* co-author |
| [Josh Black](https://github.com/joshblack) | Technical lead on IBM Carbon; now builds Primer at GitHub |
| [Nate Baldwin](https://adobe.design/authors/nate-baldwin) | Adobe Spectrum color, tokens and components; created Leonardo, a palette generator driven by contrast ratios |
| [Tim Paul](https://gds.blog.gov.uk/2020/02/28/podcast-gov-uk-design-system/) | Launched the GOV.UK Design System (2018); by 2020 used in 300+ services with an estimated £17M a year saved |
| [Kaelig Deloumeau-Prigent](https://www.w3.org/groups/cg/design-tokens) | Co-chair of the W3C Design Tokens Community Group, which defines the shared token format |

### Engineers behind the tools

| Person | Known for |
| --- | --- |
| [Brent Jackson](https://jxnblk.com/) | Styled System, Theme UI (the `sx` prop and theme spec), Rebass, MDX Deck |
| [Mark Dalgleish](https://github.com/markdalgleish) | Co-created CSS Modules; created SEEK's Braid design system and Playroom; vanilla-extract |
| [Adam Wathan](https://github.com/adamwathan) | Tailwind CSS; co-wrote *Refactoring UI* |
| [shadcn](https://ui.shadcn.com/) | shadcn/ui at Vercel: open-code components you copy in and own |
| [Devon Govett](https://github.com/devongovett) | React Aria and React Spectrum at Adobe; also Parcel and Lightning CSS |
| [Segun Adebayo](https://github.com/segunadebayo) | Chakra UI, Ark UI, Zag (UI logic as state machines), Panda CSS |
| [Colm Tuite](https://www.siliconrepublic.com/start-ups/modulz-acquisition-workos-enterprise-software-open-source-ui) | Co-founded Modulz, makers of Radix Primitives and Stitches (acquired by WorkOS, 2022) |
| [Danny Banks](https://conferences.oreilly.com/oscon/oscon-or-2019/public/schedule/speaker/304973.html) | Created Style Dictionary at Amazon: one token source exported to CSS, iOS and Android |
| [Max Stoiber](https://conferences.oreilly.com/fluent/fl-ca-2017/public/schedule/speaker/270571.html) | Co-created styled-components with Glen Maddern, which popularized CSS-in-JS for component libraries |

## 2. Books, methods and further reading

If you read three things, read *Atomic Design* for the model, Kholmatova's *Design Systems* for the language, and Dan Mall's *Design That Scales* for the operating side; then follow Nathan Curtis for everything about teams and releases.

### Books

| Book | Author | Publisher, year | Best for |
| --- | --- | --- | --- |
| [Atomic Design](https://atomicdesign.bradfrost.com/) | Brad Frost | Self-published, 2016 (free online) | The atoms → pages model and the workflow behind a pattern library |
| [Design Systems](https://www.smashingmagazine.com/design-systems-book/) | Alla Kholmatova | Smashing, 2017 | Systems as a shared design language: functional and perceptual patterns, from research at Airbnb, Atlassian, TED and others |
| [Design That Scales](https://designsystem.university/books/design-that-scales) | Dan Mall | Rosenfeld Media, 2023 | Running a system as a sustainable practice; why reuse efforts fail |
| [Expressive Design Systems](https://abookapart.com/products/expressive-design-systems) | Yesenia Perez-Cruz | A Book Apart, 2019 | Keeping brand expression inside a consistent system (A Book Apart no longer sells books; find a copy elsewhere) |
| [Design Systems Handbook](https://www.designbetter.com/books) | Marco Suarez, Jina Anne, Katie Sylor-Miller, Diana Mounter, Roy Stanfield | InVision / DesignBetter, 2017 | A free end-to-end primer: planning, design, build, governance |
| [Laying the Foundations](https://www.designsystemfoundations.com/) | Andrew Couldwell | Self-published | Practical, plain-language guide to creating, documenting and selling a system |
| [Building Design Systems](https://link.springer.com/978-1-4842-4513-2) | Sarrah Vesselov, Taurie Davis | Apress, 2019 | Short and practical, drawn from GitLab's Pajamas: inventory, design language, buy-in |
| [Inclusive Components](https://www.smashingmagazine.com/printed-books/inclusive-components/) | Heydon Pickering | Smashing, 2019 | Building accessible components one pattern at a time: tabs, menus, dialogs, tooltips |
| [Form Design Patterns](https://www.smashingmagazine.com/printed-books/form-design-patterns/) | Adam Silver | Smashing, 2018 | Inclusive form components and patterns |
| [Refactoring UI](https://www.refactoringui.com/) | Adam Wathan, Steve Schoger | Self-published PDF | Tactical visual design (spacing, type, color scales) that feeds straight into tokens |
| [Modular Web Design](https://www.oreilly.com/library/view/modular-web-design/9780321638311/) | Nathan Curtis | New Riders, 2009 | The precursor to component libraries; historical context |
| [Strategic Writing for UX](https://www.oreilly.com/library/view/strategic-writing-for/9781098174323/) (2nd ed.) | Torrey Podmajersky | O'Reilly, 2025 | Voice strategy and UI text, now including AI-generated content |
| [Microcopy: The Complete Guide](https://www.microcopybook.com/) | Kinneret Yifrah | Nemala, 2nd ed. 2019 | Error messages, calls to action, voice and tone standards |
| [Content Design](https://contentdesign.london/store/the-content-design-book) (2nd ed.) | Sarah Winters, Rachel Edwards | Content Design London | Evidence-led content design for the content layer of a system |

Not books, but close: [Subatomic](https://designtokenscourse.com/), Brad and Ian Frost's video course on design tokens, and [The Design System Guide](https://thedesignsystem.guide), Romina Kavcic's free step-by-step guide.

### Methods and frameworks

| Method | The idea in one line |
| --- | --- |
| [Atomic Design](https://atomicdesign.bradfrost.com/) | Atoms, molecules, organisms, templates, pages: a mental model for composing UI and organizing a library |
| [Design tokens spec (DTCG)](https://www.designtokens.org/) | The shared token file format. The first stable version, 2025.10, was released Oct 28, 2025, with modes, OKLCH and P3 color, and aliases. A W3C Community Group spec, not a W3C Recommendation. |
| [EightShapes team models](https://eightshapes.com/articles/team-models-for-scaling-a-design-system) | Solitary, centralized and federated teams (Nathan Curtis) |
| [Releasing Design Systems](https://medium.com/eightshapes-llc/releasing-design-systems-57fca91a23f6) | Curtis's six-part series: outputs, cadence, versions, breaking changes, dependencies, process |
| [Visual breaking change](https://medium.com/eightshapes-llc/visual-breaking-change-in-design-systems-1e9109fac9c4) | Color, type and spacing changes can break adopters even when semver says they shouldn't |
| [Adopting Design Systems](https://medium.com/eightshapes-llc/adopting-design-systems-71e599ff660a) | Curtis's playbook for working with adopting teams |
| [Design System Maturity Model](https://sparkbox.com/foundry/design_system_maturity_model) | Sparkbox (Ben Callahan): Building v1 → Growing adoption → Surviving the teenage years → Evolving a healthy product |
| [Pace layers](https://bigmedium.com/ideas/design-system-pace-layers-slow-fast.html) | Josh Clark: the system should move slower than products and curate what's proven |
| [A global design system](https://bradfrost.com/blog/post/a-global-design-system/) | Brad Frost's 2024 proposal for a shared, themeable web-component library of common UI. Still a proposal. |
| [Component-Driven Development](https://www.componentdriven.org/) | Build UI bottom-up from isolated components, then assemble screens |

### Public systems to study

| System | Company | Study it for |
| --- | --- | --- |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | UK Government Digital Service | Research-backed, accessible patterns; public roadmap and contribution model |
| [Material Design 3](https://m3.material.io/) | Google | Dynamic color; M3 Expressive's motion and shape (2025) |
| [Carbon](https://carbondesignsystem.com/) | IBM | Enterprise data viz, AI patterns, an MCP server for agents |
| [Atlassian Design System](https://atlassian.design/) | Atlassian | Mature tokens, AI UI patterns, a CLI that gives agents system context |
| [Primer](https://primer.style/) | GitHub | Separate product and brand libraries; primitive tokens; Octicons |
| [Spectrum](https://spectrum.adobe.com/) | Adobe | One system across React and Web Components; React Aria underneath |
| [Polaris](https://shopify.dev/docs/api/polaris) | Shopify | Rebuilt as web components |
| [Fluent 2](https://fluent2.microsoft.design/) | Microsoft | Cross-platform: web, iOS, Android, Windows |
| [Lightning Design System 2](https://www.lightningdesignsystem.com/) | Salesforce | Where design tokens started; CSS-hook theming in SLDS 2 |
| [USWDS](https://designsystem.digital.gov/) | US GSA | Government-scale tokens and utilities |
| [Gestalt](https://gestalt.pinterest.systems/) | Pinterest | Clear docs and accessibility guidance |
| [Paste](https://github.com/twilio-labs/paste) | Twilio | Accessible React system with strong documentation |
| [Radix Themes](https://www.radix-ui.com/themes) | WorkOS | Headless primitives plus a themed layer |
| [Component Gallery](https://component.gallery/) | Iain Bean | Not a system: compares 60 components across 95 systems |

### Keep learning

| Resource | Type | Status (Oct 2026) |
| --- | --- | --- |
| [zeroheight Design Systems Report](https://report.zeroheight.com) | Annual survey | 2026 report out March 17, 2026: resourcing, adoption, AI, documentation |
| [Into Design Systems](https://www.intodesignsystems.com/) | Online conference, meetups | Next: AI Design Systems Conference, Mar 10–11, 2027 |
| [Figma Config](https://config.figma.com/) | Conference | Config 2027: May 25–27, San Francisco |
| [SmashingConf](https://smashingconf.com/) | Conferences, workshops | Design system workshops running Nov–Dec 2026 |
| [Clarity](https://www.clarityconf.com/) | Conference (Jina Anne) | Last edition Dec 2025; no 2026 date found |
| [Design.Systems](https://design.systems/) | Slack community, newsletter | Active, volunteer-run |
| [Nathan Curtis](https://nathanacurtis.substack.com) | Newsletter | Live |
| [Dan Mall Teaches](https://danmallteaches.substack.com) | Newsletter | Weekly; 2026 activity unconfirmed |
| [Patterns Podcast](https://podcasts.apple.com/podcast/patterns-podcast/id1491843793) | Podcast | Formerly the Design Systems Podcast (Knapsack) |
| [Sparkbox Foundry](https://sparkbox.com/foundry) | Articles, maturity assessment | Live |

## 3. Checklists and glossary

### New token

- [ ] A real need: at least two uses, and no existing token fits
- [ ] Named by purpose at the right tier (semantic, not primitive, if components use it)
- [ ] Value set for every mode (light, dark, high contrast, brands)
- [ ] Contrast checked for every pairing it is allowed in
- [ ] Description says where it is used
- [ ] Added to the pipeline, Figma variables and docs in the same release

### New component

- [ ] Proposal approved: use cases from at least two teams, audit of existing solutions
- [ ] Anatomy and part names agreed across design and code
- [ ] API reviewed: prop names consistent with the rest of the library, composition over flags
- [ ] Full states matrix designed and built, in every theme
- [ ] Keyboard and screen reader behavior follows the APG pattern; tested manually
- [ ] Only semantic or component tokens used, no raw values
- [ ] Figma component with matching properties, auto layout and variable bindings
- [ ] Code Connect mapping
- [ ] Stories, unit tests, visual regression and axe checks
- [ ] Docs page complete (summary, when to use, do/don't, a11y, props)
- [ ] Changelog entry and release note

### Release

- [ ] Version bump matches the semver policy
- [ ] Breaking changes have a migration guide and codemod where possible
- [ ] Visual diffs reviewed
- [ ] Figma library published with the same version
- [ ] Release note posted where teams will see it

### System audit (yearly or before a major)

- [ ] Inventory of components across products; duplicates flagged
- [ ] Hardcoded values and detached components counted
- [ ] Contrast and keyboard audit of every component
- [ ] Docs pages checked for owner and last-reviewed date
- [ ] Unused tokens and components identified for deprecation
- [ ] Adoption and satisfaction metrics compared with last year

### Glossary

| Term | Meaning |
| --- | --- |
| Design token | A named design decision stored as data (color, size, duration) |
| Primitive token | Raw value with no meaning attached (`blue.600`) |
| Semantic token | A token named for its role that points to a primitive (`text.danger`) |
| Mode / theme | A set of values for semantic tokens (dark, high contrast, brand) |
| Variant | A mutually exclusive version of a component (`primary`, `secondary`) |
| Slot | A named place in a component where consumers insert their own content |
| Compound component | A component split into parts that work together (`Tabs`, `Tabs.List`, `Tabs.Panel`) |
| Headless component | Behavior and accessibility without styling |
| Detach | Breaking a Figma instance's link to its main component |
| Codemod | A script that rewrites code automatically during a migration |
| APG | WAI-ARIA Authoring Practices Guide: keyboard and ARIA patterns per widget |
| DTCG | W3C Design Tokens Community Group, which defines the shared token file format |
| Code Connect | Figma feature that maps design components to real code snippets |
