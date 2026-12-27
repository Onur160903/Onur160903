![Onur · Systems integration apprentice](./assets/onur.svg)

I’m Onur, a systems integration apprentice in Germany. I build tools that help game developers and IT teams reproduce failures.

**[Explore three interactive examples](https://onur160903.github.io/)** · [Anleitung auf Deutsch](./README.de.md)

## [WupperMap](https://github.com/Onur160903/WupperMap) · Which bend should we test in the game?

Scanning [100 road sections](https://onur160903.github.io/WupperMap/gebiet.html?way=35111852&n=100) flagged three failures and seven warnings. On [Hipkendahl](https://onur160903.github.io/WupperMap/radcheck.html?way=35111852), the front right wheel loses contact at **456.96 m**. The revised bend passed **12 of 12** model drives, up from zero.

In a [separate physics test](https://onur160903.github.io/WupperMap/physik.html?way=35111852), the wheels found road beneath them in **67/124** checks on the original and **124/124** on the revision. The starting points were 1.61 m apart. [Keeping the original start](https://onur160903.github.io/WupperMap/physik.html?way=35111852&same=1) brought the revision down to **99/124**. That’s the line to try in the game next.

## [RestoreLab](https://github.com/Onur160903/RestoreLab) · All five files matched. Where did the record go?

After a real restart of a local test service, the [older backup](https://onur160903.github.io/RestoreLab/?lang=en&run=stale#service) returned **83.420 s**. Only the latest backup preserved the **81.050 s** lap the service had acknowledged.

## Three smaller tools

- [Pocket Chat Core](https://github.com/Onur160903/pocket-chat-core#run-locally) blocks a second send after a timeout and preserves your new draft when the receipt arrives late.
- [LoopWatch](https://github.com/Onur160903/LoopWatch#schnellstart) tracks three local HTTP services through a six-second map outage.
- [NetCheck](https://github.com/Onur160903/NetCheck#schnellstart) compares network checks before and after a reconnect without recording IP addresses or hostnames in the report.

<details>
<summary>Inside my homelab</summary>

I run Hermes Agent on an Ubuntu VM. For one private project, I can start a task from my phone. Hermes checks the diff, runs the tests and sends back a branch link and commit ID. I review the changes before merging.

</details>
