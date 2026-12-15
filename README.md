# Rohans Web Worlds

An interactive, browser-based 3D village where visitors choose a destination and explore themed worlds.

## Run it

This is a static site. Open `index.html` through a local web server or publish the repository with GitHub Pages. Three.js is loaded as an ES module from jsDelivr, so the first load needs an internet connection.

## Current worlds

- **Christmas World** — snowy North Pole-inspired portal linking to [xmas.rohansweb.co.uk](https://xmas.rohansweb.co.uk/).
- **Science World** — glowing science and discovery hub.
- **Nature World** — forest and outdoor exploration.
- **Space World** — planets and orbital rings.
- **Ocean World** — underwater coral-inspired world.
- **Dinosaur World** — prehistoric jungle-inspired destination.
- **Creative World** — colourful building and design district.
- **Games World** — arcade-inspired play zone.

The village, buildings, portals, trees, lighting and snow are currently generated procedurally in Three.js. The worlds are selectable from the 3D scene or the destination strip. Drag to rotate the view and use the mouse wheel or trackpad to zoom.

## Google Santa Tracker inspiration and asset credits

The Christmas village layout takes inspiration from the scene-based approach and welcoming village experience of Google's open-source Santa Tracker.

Reference project: https://github.com/google/santa-tracker-web

Google's repository states that its image and audio assets are CC-BY licensed and its other source code is Apache-2.0 licensed. Before copying any specific asset into this project, check the exact file's origin and attribution requirements and include the required credit. This project currently uses original procedural Three.js geometry rather than copying Google's artwork or audio.

## Customising

The destination list and each world's text, accent colour, position and external URL are defined near the top of the module script in the `worlds` array in `index.html`. Add a new world object and a matching themed scene in `makeWorld()`.

## Hosting

For GitHub Pages, enable Pages for the repository's `main` branch and root folder. Point the desired domain at the published Pages site using the domain's DNS settings.
