# Profile verification

27 December 2026

The [English profile](./README.md) and [German walkthrough](./README.de.md) lead with the portfolio and link to five independent repositories. The profile keeps its local SVG banner and homelab note.

## Evidence behind the examples

- [WupperMap](https://github.com/Onur160903/WupperMap/blob/0ee485917a0ec1801d36a721a2dfd231ca8d9c7d/STATUS.md) recorded 90 clear sections, seven warnings and three failures in the 100-section run. The revised Hipkendahl curve passed all twelve model drives. A separate physics test measured 67/124 and 124/124 hits from different starts. With the original start fixed, the revised surface gave 99/124. Validation with the target game vehicle is still open.
- [RestoreLab](https://github.com/Onur160903/RestoreLab/blob/082a42e9699909c6b1ea2428a431dd3efa9d392c/STATUS.md) restarted a local service from synthetic backups. The older archive passed all five file checks but returned 83.420 s instead of 81.050 s. The browser presents the recorded outcomes.
- [Pocket Chat Core](https://github.com/Onur160903/pocket-chat-core/tree/ad61985bab65724081c9d13f13ed47fab93db37d) passed 27 Java checks. The example blocked the second send and preserved the new draft when the first receipt arrived.
- [LoopWatch](https://github.com/Onur160903/LoopWatch/blob/096000c644783f9095d506745530bbc78aba42f3/STATUS.md) passed seven local tests. The browser exercise isolated HTTP 503 to the map service and recorded its recovery.
- [NetCheck](https://github.com/Onur160903/NetCheck/blob/489d1379e51cd0720669d048cf5bb5e4a14f05ce/STATUS.md) passed 16 local tests. Reports compare fixed status codes. The default checks cannot establish internet connectivity.

## Public checks on 27 December

GitHub Pages served the portfolio at commit `69d5459`. Chrome exercised all nine controls at ten widths in light and dark mode. All 26 distinct public links in the profile documents and portfolio page returned successfully, including the linked sections. GitHub lists WupperMap, pocket-chat-core, RestoreLab, LoopWatch and NetCheck as pinned repositories.

## Repeat the profile review

Run `git diff --check` and preview the Markdown with `gh api markdown -F text=@README.md -f mode=gfm`. Repeat with `README.de.md`. After deployment, open the [public profile](https://github.com/Onur160903), check the banner on narrow and wide screens, follow both guides and compare all three portfolio examples against their source projects.
