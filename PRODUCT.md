# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** the two people in the household that runs this app, a couple with a standing movie date night and a taste for Criterion Collection films. When their needs conflict with anyone else's, theirs win.

**Secondary:** other couples who self-host it. The repo is public and MIT-licensed, and they are welcome, but they do not drive design decisions.

Jobs, by situation:

- **On the couch, on a phone, often in a dim room:** pick tonight's film, or rate one right after it ends.
- **Alone, on a phone, in a spare moment:** add a film, or swipe through Match Night.
- **At a desktop or laptop:** curate the list, paste links, manage downloads and settings.

## Product Purpose

Date Night replaces the couple's shared spreadsheet. It makes it easy to add films, see what is ready to watch, and keep a record of what each of them thought. The fun is meant to start after the film, when both verdicts are revealed.

## Positioning

A watchlist for exactly two people, where neither sees the other's verdict until both have given one. That shared record of agreement and disagreement then feeds what to watch next.

## Operating Context

- Self-hosted in Docker on a home lab, next to the household's media stack.
- Seerr manages downloads, and Plex holds a "Date Night" collection of available films in watch order.
- TMDB supplies film metadata and streaming availability. Claude supplies recommendations.
- Films enter by pasting an IMDB or Criterion link, by a Match Night match, from a recommendation, or by CSV import.

## Capabilities and Constraints

**What it does**

- **Watchlist:** an ordered list with search, filters, download status and streaming availability on the household's services.
- **Watched:** past films with both verdicts, filterable by agreed, disagreed, or still needing one person's review.
- **Match Night:** each person votes on candidate films separately and in their own time. A mutual thumbs up adds the film to the watchlist.
- **Recommendations:** two consensus picks and one wild card, based on films both people liked, with an optional Criterion-only filter.

**Must not break**

- **Blind ratings:** neither person sees the other's verdict until both have rated.
- **Verdict format:** thumbs up or down plus a required critic's quote, in the style of Siskel and Ebert. No stars or numeric scores.
- **No accounts:** two named people tap their own name. No login, passwords or profiles.
- **Simple scope:** adding films and managing what to watch stay the focus. New features must not crowd them.

**Technical facts**

- Only the TMDB key is needed to add films. Seerr, Plex and Claude are optional, and the app must stay usable without them.
- Names are configurable, so copy and layouts cannot assume particular names or lengths.
- Recommendations take roughly 15 to 30 seconds. Match Night can pause for a few seconds while it refills its deck.
- Marking a film watched never deletes its file, and can be undone until someone rates it. Deleting the file is a separate, confirmed choice that goes through Seerr.

**Terminology:** Watch List, Watched, Match Night, Verdict, Critic's Quote, Consensus, Wild Card.

**Undecided**

- The app opens on Tonight, which offers one film that can be watched now. Mutual Match Night picks come first, then the list's own order.
- The watchlist's order can be changed from each film's window.

## Brand Commitments

- The name is **Date Night**.
- Existing copy is warm and lightly playful about film ("Consulting the cinema oracle…").

## Evidence on Hand

- `data/criterion-catalog.json`: the bundled Criterion title list.
- `datenight-*.png` at the repo root: README screenshots. They predate the current interface, so do not use them as a visual reference.
- There are no testimonials, usage figures or press. Do not invent any.

## Product Principles

1. **Two people, equal voices.** Every shared decision or verdict gives both people the same say.
2. **Protect the reveal.** Nothing may hint at a verdict before both are in.
3. **Keep it simple enough to use from the couch.** The common tasks should be easy on a phone, one-handed, at the end of an evening.
4. **The film comes first.** Download and sync plumbing supports the choice of what to watch and should not compete with it.
5. **Degrade quietly.** A missing or failing integration must not block the list, the ratings or the history.

## Accessibility & Inclusion

No specific needs or formal standard have been established. Dim-room phone use is a confirmed condition.
