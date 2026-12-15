# DCCExpressHub Web

[Desktop and WebHub]( https://dccexpress.github.io/DCCExpressHubWeb/ ) · [English]( https://dccexpress.github.io/DCCExpressHubWeb/?lang=en ) · [Guide]( https://dccexpress.github.io/DCCExpressHubWeb/guide.html )

WebHub provides manual DCC-EX control and layout editing. Try demo mode without hardware. For USB use Chrome or Edge over HTTPS or localhost. Stop trains before disconnecting. Export layouts and locomotive profiles separately before clearing browser storage or changing origins.

The Hungarian and English homepage links to the desktop releases and source. The desktop guide supports Hungarian, English and German.

## Build

The static site works as checked in. To rebuild the controller, install dependencies in the matching DCCExpressHub alpha13 web-ui checkout alongside this repository and run `node browser-src/build.mjs`. Set HUB_UI to override the web-ui path. Run `node tests.cjs` to check the engine and locomotive profiles.

Publish the two assets referenced by studio/index.html together with that file. Keep sitemap.xml in sync with public URLs.
