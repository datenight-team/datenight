---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/watchlist/page.tsx","src/app/watched/page.tsx","src/app/match-night/page.tsx","src/app/recommendations/page.tsx","src/app/add/page.tsx","src/app/settings/page.tsx"]
---

# Date Night: whole app, opening on Tonight

**Mode:** operate. **Audience:** two people choosing and rating films, mostly one-handed on a phone in a dim room; a desktop for curating.
**Job:** agree on a film that can be watched now, then record both verdicts and enjoy the reveal.
**Constraints:** every current feature stays. Blind ratings, thumbs plus a required quote, no accounts, simple scope. Light and dark are equal. Not a streaming service, a media-server admin panel or a Valentine's card. Marking a film watched never deletes its file; Clean up from Plex deletes it on request and reports failure. Fix all 24 critique findings in .impeccable/critique/.
**Open decisions:** none.

## Direction contract

- **THESIS:** Date Night is about two people facing one film. It refuses the category default, a poster grid with a download queue attached.
- **OWN-WORLD:** Flat gouache color from Polish film posters: ultramarine ground, one marigold field, tomato and mint as the two people, plum as a support. Bagel Fat One for names and film titles at display size, Familjen Grotesk for everything else. Slightly off-true cut edges on the one large field; standard controls everywhere.
- **STORY:** They see tonight's film, agree or pass, watch it, rate it separately, and see both verdicts turn over together.
- **FIRST VIEWPORT:** Phone: app name and ready count, then a marigold field holding two cut-paper profiles with closed eyes, the film's real poster between them, its title, year and runtime, and a full-width "Watch this tonight" beside "Not tonight". Other ready films follow, above a standard five-item bottom bar. Desktop: the same field beside the ready list, with a left sidebar.
- **FORM:** Polish School film poster, position 3 in the ordered list. seed:4b77f544fa44c8d6. Signature move: the two profiles keep their eyes closed until both verdicts exist, then open them together at the reveal. The tilt of the thumbs and the shape of the gap show agreement or disagreement without relying on color.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
