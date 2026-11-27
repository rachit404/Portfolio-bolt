# Project memory

## Product intent & audience

- Personal portfolio website built with Vite + React
- Goal: transform into a scrollable, timeline-driven, frame-based animated experience using Spider-Man imagery and frames
- Audience: portfolio visitors (likely recruiters/clients)

## Brand personality & voice

- Spider-Man themed visual narrative
- Story/timeline-driven presentation; scroll as the primary interaction metaphor

## Visual design & UX direction

- Scroll-scrubbed photo sequences used instead of video (stock libraries return stills)
- Consistent section pattern across Experience, Projects, Education: sticky/pinned photo panel on left with image/counter/title swap; timeline line and markers fill progressively on right
- Projects section retains clickable "View details" opening detailed view on top of scroll experience
- Education section keeps courses and certifications displayed below the timeline
- Existing card styling preserved for consistency across the site
- Hero section not yet converted to frame-by-frame scroll story
- Images currently from stock libraries (Pexels) — city/web themed, not actual Spider-Man artwork

## Decisions, constraints & rationale

- Framework: Vite + React
- Chose scroll-scrubbed photo sequence over video because Pexels only provides still photos
- Kept existing component styles intact to maintain visual consistency
- Experience, Projects, and Education all now use the scroll-driven frame experience
- Deleted unused `ProjectCard` component (no longer imported anywhere)
- Hero section intentionally left unchanged
- Actual Spider-Man artwork not used — stock substitutes used instead (likely licensing/availability constraint)
- Build passes successfully after all conversions

## Open questions & assumptions

- Whether to extend frame-by-frame scroll effect to Hero section (user hasn't confirmed)
- Whether to source/replace stock images with actual Spider-Man artwork or approved assets
- Scroll effect not yet previewed in a browser — visual behavior unverified across all converted sections
- Licensing implications of using Spider-Man imagery not discussed