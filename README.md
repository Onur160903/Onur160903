<a href="https://onur160903.github.io/">
  <picture>
    <source media="(max-width: 640px)" srcset="./assets/onur-en-mobile.jpg">
    <img src="./assets/onur-en.jpg" width="100%" alt="Onur · Systems integration · Hipkendahl, Wuppertal, at 456.96 m">
  </picture>
</a>

<sub>[© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [Geobasis NRW](https://github.com/Onur160903/WupperMap#sources-and-rights)</sub>

**[Portfolio](https://onur160903.github.io/)** · [Anleitung auf Deutsch](./README.de.md)

I’m Onur, a systems integration apprentice in Germany. I build tools that let you replay a failure, change one thing and see whether the fix holds.

## [WupperMap](https://github.com/Onur160903/WupperMap) · Would you ship this bend?

[**Drive the Westkotter Straße in 3D**](https://onur160903.github.io/WupperMap/fahrwelt.html?gap=1) · [Watch both runs](https://github.com/Onur160903/WupperMap/releases/tag/v0.5.0) · [Inspect all 120 runs](https://onur160903.github.io/WupperMap/stadtwerk.html?modus=route)

I cut a gap into the test road. Press **Fahrt starten** and the replay stops at **70.34 m** as the front right wheel loses contact. Toggle **Vorher** and **Nachher** to check all four wheels without moving the car. For a fresh run, choose **Testlücke schließen**.

The map above shows a different problem. On Hipkendahl, changing the bend helped the reference car. Would it help a sports car, too?

| Sports car on the revised bend | Wheel contacts in 250 ms |
| --- | ---: |
| [Centre](https://onur160903.github.io/WupperMap/fahrwerk.html?vehicle=sport&dx=0&xray=1) | 115 / 124 |
| [60 cm right](https://onur160903.github.io/WupperMap/fahrwerk.html?vehicle=sport&dx=60&xray=1) | 121 / 124 |
| [70 cm right](https://onur160903.github.io/WupperMap/fahrwerk.html?vehicle=sport&dx=70&xray=1) | 124 / 124 |

[Move the car yourself](https://onur160903.github.io/#spur) or [check the full drive](https://onur160903.github.io/WupperMap/fahrwerk.html?mode=drive&vehicle=sport). The table covers a quarter of a second in a browser model. My next test is to replay the same lines with an in-game car.

## [RestoreLab](https://github.com/Onur160903/RestoreLab) · Where did the lap record go?

All five files match the [older backup](https://onur160903.github.io/RestoreLab/?lang=en&run=stale#service). After a local restart the race service reports **83.420 s**. Switch to **Latest** to recover the **81.050 s** lap. The browser shows recorded runs. You can repeat the restart locally with Python.

## Three smaller tools

- [Pocket Chat Core](https://github.com/Onur160903/pocket-chat-core#run-locally) keeps a new draft when the previous message’s receipt arrives late. [Replay the timeout](https://onur160903.github.io/#pocket).
- [LoopWatch](https://github.com/Onur160903/LoopWatch#schnellstart) shows which of three local HTTP services goes down during a six-second outage.
- [NetCheck](https://github.com/Onur160903/NetCheck#schnellstart) compares checks before and after a reconnect without storing IP addresses or hostnames in the report.

<details>
<summary>Inside my homelab</summary>

I run Hermes Agent on an Ubuntu VM in my Proxmox homelab. For one private project, I can start a task from my phone. Hermes checks the diff, runs the tests and sends back a branch link and commit ID. I review the changes before merging.

</details>

<details>
<summary>How the map was made</summary>

I used the road network and terrain from WupperMap. The marker comes from a missed wheel check at 456.96 m. With the [portfolio](https://github.com/Onur160903/Onur160903.github.io) checked out alongside this repository and Playwright installed, run `node artwork/render.mjs` to check the data and rebuild both banner sizes. [Sources and reproducible checks](./STATUS.md#rebuild-the-covers)

</details>
