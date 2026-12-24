<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Homepage architecture
- App emails use the managed template registry and server-only send helper; keep /lovable/ email routes self-authenticating and free of app redirects so managed previews remain reachable.
- Keep preserved original homepage sections separate from the redesigned React middle, so revisions cannot accidentally change the requested original sections.
- Use semantic global CSS tokens and the shared Button for the redesigned middle, so its controls remain consistent and themeable.
- Keep service overview cards and purpose-made visual storytelling in a separate middle-section visuals module, so slide state can update illustrations without touching preserved content.
- Keep sectors and FAQ in a separate supplement module; slice the preserved bottom at its footer boundary when placing additions, so original lower-section HTML remains unchanged.
- Keep the interactive header and grouped menu data separate from preserved homepage HTML, so navigation revisions cannot alter the original page sections.
- Keep Bid Managers and Sales & Business Development copy in document-derived data and render it with a shared solution-page module, so all supplied content survives presentation changes and both pages remain consistent with Small Businesses.
- Keep sector-page copy in source-derived data with separate presentation modules; label supplied tender rows as examples and never fabricate missing live or awarded records.
- Keep Construction example filtering in a dedicated list module with tested browser-safe data; never present illustrative notices as live data.
- Use the shared NoticeTag for procurement notice types and stages, with global semantic colour tokens; internal workflow and relevance badges remain separate concepts.
- Keep Tender Management feature copy in document-derived data with a shared page and coded-visual module; use un-nested feature routes so the Overview remains a standalone page and supplied wording survives layout revisions.
- Render the site footer from the shared SiteFooter component (Preserved part="footer" delegates to it), so every page shares one footer design.
- Keep Market Intelligence page copy in document-derived JSON rendered by one shared market-insights page module, so all four pages stay consistent and supplied wording survives layout changes.
- Sector pages derive title, canonical and breadcrumb JSON-LD from validated region/trade search params via a shared sector-seo module, so every filter combination is an indexable landing page.
- Platform Tools pages (Search Tenders, Buyer/Supplier Tracker) render from platform-tools-content.ts through one shared ToolPage directory module; API Integration has its own module reusing its CTA — keeps supplied copy intact and the three directories consistent.
- Platform search directories use an edge-to-edge filter rail and a right-hand heading, search and two-column listing area, followed only by the final CTA and document-derived FAQs; keep FAQ copy in a separate data module so presentation changes preserve the supplied wording.

- The platform dashboard renders from dashboard-data.ts through dashboard.tsx, with a four-step journey map (the pipeline step is kept in data but not shown) that decides which panels are highlighted and where each step leads, so the guidance can change without touching the layout.
- Dashboard 3 uses its own presentation module and scoped styles while reusing dashboard journey and task data, so reference-driven revisions cannot alter the other dashboards.
- Help and company pages render document-derived JSON through a shared scoped presentation module; omit editorial FAQ notes and unanswered entries so unconfirmed claims never become published answers.
- Keep About corporate values in source-derived JSON with a separate carousel module; pause automatic movement during interaction and respect reduced motion so values remain readable and accessible.
- Keep the About page presentation and scoped styles separate from Contact and FAQ, with document-derived section titles as lookups; this isolates visual revisions and prevents section reordering from dropping copy.
- Until a message delivery service is connected, the contact form composes an email rather than claiming to submit a message; this keeps enquiry delivery transparent.
- Buyer summary and full CPV views use the same category data and shared chart/list body; this keeps percentage totals consistent and avoids nested cards in locked previews.
- Keep pricing amounts and user allowances in shared browser-safe data used by cards and comparison rows, with source-derived FAQ data and scoped styling; this prevents conflicting plan information.
- Legal pages (Terms, Privacy) render source-derived JSON through one shared legal-page module with a contents rail, so long legal copy stays intact and both pages look consistent.
- Resources articles keep source-derived content and asset pointers separate from the shared reading presentation; preserve published wording and metadata and link unported related posts to their existing pages.
- The feedback form keeps questions, scales and low-score issue options in feedback-data.ts; only the two lowest answers reveal follow-up issues, and it composes an email until a delivery service exists.
- Keep the illustrative Frameworks & DPS tracker (Framework/DPS Pipeline, original platform table-plus-Gantt layout) isolated from dashboards, with browser-safe sample data and tested date/status helpers; bar colours mean status, so previews are never mistaken for live records.
- Core tender search preview (/tender-search) splits filters into status tabs (Live, Early stage, Awarded, Closed) and a procurement-type rail, with sample data and tested helpers in core-search-data.ts; this avoids overlapping stage/type filters and is never presented as live data.
- Supplier profile derives all figures from one contract list in supplier-profile-data.ts via tested helpers and reuses the buyer profile's gate, blur and card pieces, so totals cannot disagree.
- Sector and location example lists share tender-grid.tsx (checkbox rail, two-column cards) and tested tender-grid-data.ts; countdowns use a fixed sample date so server and browser match.
- Construction follows the SME Tenders layout: ConstructionTenderList owns the filter rail (with keywords) and takes heading and explore sections as slots, so search shares one state.
