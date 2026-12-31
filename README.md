# DCCExpressHub Web

[Desktop and WebHub]( https://dccexpress.github.io/DCCExpressHubWeb/ ) · [English]( https://dccexpress.github.io/DCCExpressHubWeb/?lang=en ) · [Guide]( https://dccexpress.github.io/DCCExpressHubWeb/guide.html )

WebHub provides manual DCC-EX control and layout editing. Try demo mode without hardware. For USB use Chrome or Edge over HTTPS or localhost. Stop trains before disconnecting. Export layouts and locomotive profiles separately before clearing browser storage or changing origins.

The Hungarian and English homepage links to the desktop releases and source. The desktop guide supports Hungarian, English and German.

## Build

The static site works as checked in. To rebuild the controller, install dependencies in the matching DCCExpressHub alpha13 web-ui checkout alongside this repository and run `node browser-src/build.mjs`. Set HUB_UI to override the web-ui path. Run `node tests.cjs` to check the engine and locomotive profiles.

Publish the two assets referenced by studio/index.html together with that file. Keep sitemap.xml in sync with public URLs.

## LocoPanel

[Magyar](docs/loco-panel.hu.md) · [English](docs/loco-panel.en.md) · [Deutsch](docs/loco-panel.de.md)

## Locomotives

[Magyar](docs/locomotives.hu.md) · [English](docs/locomotives.en.md) · [Deutsch](docs/locomotives.de.md)

## Quick Route

[Magyar](docs/quick-route.hu.md) · [English](docs/quick-route.en.md) · [Deutsch](docs/quick-route.de.md)

## Station-to-Station

[Magyar](docs/station-to-station.hu.md) · [English](docs/station-to-station.en.md) · [Deutsch](docs/station-to-station.de.md)

## Sequential movements

[Magyar](docs/sequential.hu.md) · [English](docs/sequential.en.md) · [Deutsch](docs/sequential.de.md)

After editing a chapter in all three languages, run `node docs/build-guide.cjs` to refresh the offline chapters in `guide.html`.

## User guide · v0.1.0-alpha.17

[Alpha 17 downloads](https://github.com/DCCExpress/DCCExpressHub/releases/tag/alpha17) · [Installation](https://github.com/DCCExpress/DCCExpressHub#installation) · [Raspberry Pi (64-bit)](https://dccexpress.github.io/DCCExpressHubWeb/guide.html?lang=en#raspberry-pi)

- Your first train — [HU](docs/start.hu.md) · [EN](docs/start.en.md) · [DE](docs/start.de.md)
- Manual driving with one turnout — [HU](docs/demo.hu.md) · [EN](docs/demo.en.md) · [DE](docs/demo.de.md)
- Layout editor walkthrough — [HU](docs/workshop.hu.md) · [EN](docs/workshop.en.md) · [DE](docs/workshop.de.md)
- Occupancy or reed contacts? — [HU](docs/feedback.hu.md) · [EN](docs/feedback.en.md) · [DE](docs/feedback.de.md)
- Precision braking on the layout — [HU](docs/stopping.hu.md) · [EN](docs/stopping.en.md) · [DE](docs/stopping.de.md)
- Routes and train tracking — [HU](docs/traffic.hu.md) · [EN](docs/traffic.en.md) · [DE](docs/traffic.de.md)
- Automatic signals — [HU](docs/signals.hu.md) · [EN](docs/signals.en.md) · [DE](docs/signals.de.md)
- Timetable and model clock — [HU](docs/timetable.hu.md) · [EN](docs/timetable.en.md) · [DE](docs/timetable.de.md)
- Games on the layout — [HU](docs/games.hu.md) · [EN](docs/games.en.md) · [DE](docs/games.de.md)
- Raspberry Pi installation — [English](https://dccexpress.github.io/DCCExpressHubWeb/guide.html?lang=en#raspberry-pi) · [Deutsch](https://dccexpress.github.io/DCCExpressHubWeb/guide.html?lang=de#raspberry-pi) · [Magyar](https://dccexpress.github.io/DCCExpressHubWeb/guide.html?lang=hu#raspberry-pi)
