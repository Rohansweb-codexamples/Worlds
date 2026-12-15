# Rohans Web Worlds Explorer

A folder-based React, Three.js and Vite project following the architecture of [Xmasgames](https://github.com/Rohansweb-codexamples/Xmasgames).

## Structure
- `src/worlds/`: each world has its own folder and metadata; `WorldScene.jsx` builds the shared 3D village and portals.
- `src/games/`: each activity has its own folder and entry module.
- `src/components/`: shared interface components.
- `src/three/`: Three.js helpers.
- `src/lib/`: shared browser storage utilities.
- `public/`: static assets.

## Worlds
Christmas, Science, Nature, Space, Ocean, Dinosaurs, Creative and Games. The Christmas world links to https://xmas.rohansweb.co.uk/.

The Christmas portal references Google Santa Tracker artwork already present in the Xmasgames repository. See https://github.com/google/santa-tracker-web for the upstream project and licensing/attribution notes.

## Run
`npm install` then `npm run dev`; build with `npm run build`.
