# Profile verification

27 December 2026

This repository contains the English profile, a [German walkthrough](./README.de.md) and an original SVG banner. GitHub serves the profile from the default branch `codex/profile-setup`. The project repositories contain the runnable examples.

## Checked examples

- [WupperMap](https://github.com/Onur160903/WupperMap/tree/eb5c954f63623b87a92efd84f760baa55f78585b) stopped at 456.96 m at the front right wheel on the live page. Selecting **Nachher** showed contact at the nearest sample, 457.04 m. The 12-drive comparison covers the model only.
- [RestoreLab](https://github.com/Onur160903/RestoreLab/tree/7361d23197bfd4ccea92b9e3d714a4e575e3cb8e) passed 15 Python and six Node.js tests in a fresh checkout. [Windows and Linux checks](https://github.com/Onur160903/RestoreLab/actions/runs/52091244014) passed. The deployed sample archives match the repository byte for byte.
- [Pocket Chat Core](https://github.com/Onur160903/pocket-chat-core/tree/ad61985bab65724081c9d13f13ed47fab93db37d) passed 27 Java checks. The example blocked the second send and preserved the new draft when the first receipt arrived.

## Profile review

All 16 distinct external links across the two guides returned HTTP 200. The GitHub Markdown preview with the local SVG fit 360 and 896 pixel viewports. The banner loads without third-party scripts or assets.

To repeat the review, run `git diff --check` and preview the Markdown with `gh api markdown -F text=@README.md -f mode=gfm`. Open the [public profile](https://github.com/Onur160903) and follow the German walkthrough. After a project release, recheck both language versions against the current demos and refresh any test links that no longer describe the example.
