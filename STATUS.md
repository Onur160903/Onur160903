# Profile verification

27 December 2026

The [English profile](./README.md) and [German walkthrough](./README.de.md) lead with the portfolio and link to five independent repositories. The covers share the portfolio’s map and mark. Follow the yellow marker to the [sports car test](https://onur160903.github.io/WupperMap/fahrwerk.html?vehicle=sport&dx=60&xray=1). The yellow marker is on the original bend. The driving lines use the revised bend.

## Wheel detail and driving demo · 27 December 2026

The circular inset uses the four recorded probes from the first Hipkendahl frame, drawn by the portfolio’s `radbild.mjs`. The renderer checks all four centres, both typefaces and the map projection for desktop and mobile in both languages. The three sports car results in the profile come from the revised bend, recorded in [spur.json](https://github.com/Onur160903/Onur160903.github.io/blob/main/spur.json). To verify all 21 offsets with WupperMap and the portfolio checked out alongside this repository, run `node examples/spur.mjs --check` from the portfolio. The map pin marks the original failure. The [3D demonstration](https://onur160903.github.io/WupperMap/fahrwelt.html?gap=1) uses a separate artificial gap. Both are model experiments. The next comparison needs four wheel traces from the game.

## Rebuild the covers

The finished images are in [assets](./assets). To generate them, place [Onur160903.github.io](https://github.com/Onur160903/Onur160903.github.io) next to this checkout. The [layout](./artwork/cover.html) reads `wuppertal.webp`, `mark.svg`, Archivo and IBM Plex Mono from that folder. The [renderer](./artwork/render.mjs) reads the first front-right miss from `hipkendahl.json`. It projects the wheel’s coordinates into the same 14 km by 10.8 km area as the [map generator](https://github.com/Onur160903/Onur160903.github.io/blob/main/examples/karte.py). The label measures distance along the road.

Use Node.js with Playwright and its Chromium installation, or set `CHROME_PATH` to a local Chrome executable. To install Playwright locally if needed, run `npm install --prefix artwork --no-save --no-package-lock playwright`. From this repository root run

```sh
node artwork/render.mjs
git diff --check
```

With Node 24, Playwright and Chrome, the script loaded both fonts, decoded both images and checked way 35111852, the 456.96 m station and the pin’s placement within 0.1 CSS pixels of the projected position. This checks artwork alignment only. The underlying map is a raster and the road surface is a model.

Road data [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL 1.0. Elevation data [Geobasis NRW](https://www.bezreg-koeln.nrw.de/geobasis-nrw) under dl-de/zero-2-0.

## Local profile checks

A local Markdown preview in Chrome loaded both language versions in light and dark mode at widths of 320, 375, 640, 641, 768 and 1440 pixels. All 24 layouts used the expected local image with no page overflow. At 640 pixels and below the source is 960 × 520. The fallback is 1680 × 560. The preview approximates GitHub styles. After deployment verify image selection on the [profile](https://github.com/Onur160903) and follow both language links and the direct sports car link.

## Evidence behind the examples

- [WupperMap](https://github.com/Onur160903/WupperMap/blob/0ee485917a0ec1801d36a721a2dfd231ca8d9c7d/STATUS.md) recorded 90 clear sections, seven warnings and three failures in the 100-section run. The revised Hipkendahl curve passed all twelve model drives. A separate physics test measured 67/124 and 124/124 hits from different starts. With the original start fixed, the revised surface gave 99/124. In the local [vehicle comparison](https://github.com/Onur160903/WupperMap/blob/main/FAHRZEUGTEST.md), only the opening curve passed all twelve reference drives out of 13 candidates. The sports car reached 62/124, 72/124 and 115/124. Its nine remaining misses on the new line all occurred at the front left. The in-game test is still open.
- [RestoreLab](https://github.com/Onur160903/RestoreLab/blob/082a42e9699909c6b1ea2428a431dd3efa9d392c/STATUS.md) restarted a local service from synthetic backups. The older archive passed all five file checks but returned 83.420 s instead of 81.050 s. The browser presents the recorded outcomes.
- [Pocket Chat Core](https://github.com/Onur160903/pocket-chat-core/tree/ad61985bab65724081c9d13f13ed47fab93db37d) passed 27 Java checks. The example blocked the second send and preserved the new draft when the first receipt arrived.
- [LoopWatch](https://github.com/Onur160903/LoopWatch/blob/096000c644783f9095d506745530bbc78aba42f3/STATUS.md) passed seven local tests. The browser exercise isolated HTTP 503 to the map service and recorded its recovery.
- [NetCheck](https://github.com/Onur160903/NetCheck/blob/489d1379e51cd0720669d048cf5bb5e4a14f05ce/STATUS.md) passed 16 local tests. Reports compare fixed status codes. The default checks cannot establish internet connectivity.

## Earlier public checks on 27 December, before this redesign

GitHub Pages served the portfolio at commit `69d5459`. Chrome exercised all nine controls at ten widths in light and dark mode. All 26 distinct public links in the profile documents and portfolio page returned successfully, including the linked sections. GitHub listed WupperMap, pocket-chat-core, RestoreLab, LoopWatch and NetCheck as pinned repositories.
