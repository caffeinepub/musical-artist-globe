# Musical Artist Globe

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Interactive 3D globe rendered with Three.js / React Three Fiber
- Rotation (click-drag) and zoom (scroll/pinch) controls via OrbitControls
- A curated dataset (~50–80) of well-known musical artists with birthplace lat/lon and birth year (1900–2050 scale)
- Each artist rendered as a glowing point/spike extruding from the globe surface
- Altitude of the spike represents birth year on a normalized 1900–2050 timescale (earlier = lower, later = higher)
- Hover tooltip showing artist name, birthplace, and birth year
- Legend / color scale showing the year-to-altitude mapping
- Time-range filter slider so users can isolate artists by era
- Backend storing artist data: name, birthplace label, lat, lon, birth year, genre

### Modify
- None (new project)

### Remove
- None

## Implementation Plan
1. Backend: Motoko canister with `Artist` record type (id, name, birthplace, lat, lon, birthYear, genre). Seed with ~60 well-known artists across eras and geographies. Expose `getArtists()` query.
2. Frontend: React Three Fiber scene with a sphere (globe), Earth texture, OrbitControls for rotation/zoom.
3. Map each artist's lat/lon to a 3D point on the sphere surface; extrude a spike whose length scales linearly from birthYear 1900 (min) to 2050 (max).
4. Color-code spikes by era (cool blues for early, warm reds for recent).
5. Raycaster-based hover to display a floating tooltip card.
6. Sidebar/overlay with a vertical timeline legend.
7. Filter slider (1900–2050) to show/hide artists by birth year range.
