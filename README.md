# STRIKER POV

Mobile-first 1st-person gesture-dribble & fixed-power curved-shooting 3D soccer MVP built with **Three.js** and **cannon-es**.

## Play on Your Phone

https://myfirstgit7363.github.io/striker-pov/

## Gesture Controls

Draw directly anywhere on the pitch (touch on mobile, mouse drag on desktop):

- **Side Swipe (`←` / `→`)** — **Cut**: snap laterally past Red Pressers
- **Circle (`○`)** — **Marseille 360°**: spin past Orange Markers
- **Quick Zigzag / Double Cut (`←→` / `→←`)** — **Phantom Dribble**: ankle-break Purple Blockers to open the shooting lane
- **Upward Swipe (`↑` / `↖` / `↗`)** — **Fixed-Power Shot** (`27.5 m/s` locked speed; straight vs left/right banana-kick curl via Magnus force)

Desktop keyboard shortcuts: `A`/`D` Cut · `O` Marseille · `F` Phantom · `W` Straight Shoot · `Q`/`E` Left/Right Curl · `L` Physics Lab · `M` Mute · `R` Restart.

## Development

```bash
npm install
npm test      # Run gesture, cannon-es physics, and gameplay unit tests
npm run build # Rebuild dist/bundle.js for GitHub Pages
npm run dev   # Local preview server on http://localhost:4173
```
