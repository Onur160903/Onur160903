# Hi, I'm Onur

I'm an IT systems integration apprentice in Germany. I run a Proxmox homelab and build small tools for problems I can test myself.

## [WupperMap](https://onur160903.github.io/WupperMap/)

In a driving game, a road can look intact while a wheel falls through a gap in its collision mesh.

I built WupperMap to catch those gaps before a road goes into a game. It checks the centreline and both wheel tracks on **17,603 road sections** in Wuppertal using OpenStreetMap and terrain data from NRW.

On Hipkendahl, the original curve passed **0 of 12** simulated drives. I reshaped the curve while keeping all six protected points in place. The exported surface passed **12 of 12** drives across both directions, dry and wet conditions, and three target speeds.

The results apply to WupperMap’s model. The curve still needs testing in a game engine.

Run `node repair-batch.mjs --way 35111852` from the WupperMap repository to inspect all 12 comparisons.

[Compare the curves](https://onur160903.github.io/WupperMap/reparatur.html?way=35111852) · [Read the code](https://github.com/Onur160903/WupperMap) · [See the tests](https://github.com/Onur160903/WupperMap/blob/main/repair.test.mjs) · [View test runs](https://github.com/Onur160903/WupperMap/actions/workflows/checks.yml)

## From my phone to a Git branch

I run Hermes Agent on an Ubuntu VM. For one private project, I can send a task from my phone, have Hermes check the diff and run the tests, then get a link to the new branch and its verified commit ID. I review changes before merging them.

## [Pocket Chat Core](https://github.com/Onur160903/pocket-chat-core)

A small Java library for the moment your connection drops after you tap **Send**. It keeps the next draft intact while the first message is still waiting for a receipt.

[Run the example](https://github.com/Onur160903/pocket-chat-core#run-locally) · [Read the tests](https://github.com/Onur160903/pocket-chat-core/blob/main/tests/ReliabilityTests.java)
