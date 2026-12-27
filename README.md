![Onur · Systems integration apprentice](./assets/onur.svg)

I’m Onur, an IT apprentice in Germany. I run a Proxmox homelab and build tools to find failures that are easy to miss. [Anleitung auf Deutsch](./README.de.md)

## [WupperMap](https://github.com/Onur160903/WupperMap) · When a wheel loses contact

A road can look smooth while a wheel falls through it. On Hipkendahl in Wuppertal, the front right wheel loses contact **456.96 m** into the drive. The car stops there automatically. Select **Nachher** to inspect the same wheel on the revised curve.

The original curve passed **0 of 12** simulated drives. The revised one passed **12 of 12** in WupperMap’s model. Testing in the game engine is still ahead.

**[Watch the car stop](https://onur160903.github.io/WupperMap/radcheck.html?way=35111852)** · [See the 12-run test](https://github.com/Onur160903/WupperMap/blob/eb5c954f63623b87a92efd84f760baa55f78585b/repair.test.mjs#L133-L148) · [Run it locally](https://github.com/Onur160903/WupperMap#catch-a-wheel-losing-contact)

## [RestoreLab](https://github.com/Onur160903/RestoreLab) · Two ZIPs, one changed byte

Both backups are **769 bytes**. One race lasts three laps, the other eight. Open `config/server.ini` in Backup C to see how a checksum catches the change. The Python tool restores your own small ZIPs to a temporary folder and checks the files it reads back.

**[Compare backups](https://onur160903.github.io/RestoreLab/?case=changed&lang=en)** · [Try the Python CLI](https://github.com/Onur160903/RestoreLab#run-a-restore-drill) · [Windows and Linux tests](https://github.com/Onur160903/RestoreLab/actions/workflows/checks.yml)

## [Pocket Chat Core](https://github.com/Onur160903/pocket-chat-core) · What if the receipt arrives late?

You tap Send, lose your connection and start typing the next message. This Java library blocks a second send while the first is unresolved. When its receipt arrives, your **new draft survives**.

**[Run the example](https://github.com/Onur160903/pocket-chat-core#run-locally)** · [Read the 27 checks](https://github.com/Onur160903/pocket-chat-core/blob/main/tests/ReliabilityTests.java)

<details>
<summary>Inside my homelab</summary>

I run Hermes Agent on an Ubuntu VM. For one private project, I can start a task from my phone. Hermes checks the diff, runs the tests and sends back a branch link and commit ID. I review the changes before merging.

</details>
