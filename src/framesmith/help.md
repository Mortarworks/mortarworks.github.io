---
title: Help & FAQ
description: Answers to common Framesmith questions, and how to report a bug.
---

# Help & FAQ

## My exported addon doesn't show up

- **Restart the game** after making a new addon folder. A `/reload` only picks up changes to addons the game already knows.
- The folder name and the `.toc` name must match: `MyAddon\MyAddon.toc`.
- Check the AddOns list on the character screen: it may be turned off, or marked out of date. The `.toc`'s `## Interface` line should match your game (Framesmith fills that in for you).
- Make sure your text editor saved the files as `.toc` and `.lua`, not `.toc.txt`.

## A number shows as "?"

That spot is trying to show a **secret value** (health or power) in a way the game doesn't allow. Labels, buttons and bars can show them; math or gluing them into other text can't. See [secret values](coders.html#secret-values).

## My keys do weird things while I play

They shouldn't: Framesmith's shortcuts only work while your mouse is over your design or its windows. If something still gets in the way, [tell us](https://github.com/Mortarworks/Framesmith/issues/new/choose).

## A window is off screen or lost

**View > Reset windows** (or `/fsm panels`) puts every Framesmith window back where it started.

## Does Framesmith send anything?

Only its version number, to other Framesmith users, so it can tell you when there's a newer version. Nothing you design is sent anywhere.

## Can I share a design?

Yes. **File > Export**, then the **Design string** tab. Whoever pastes it into **File > Import** gets your design. Nothing in an import ever runs; it's only read.

## Do I need the Companion app?

No. It only saves you the copying. See [Companion app](companion.html).

## Reporting a bug

1. In game, type `/fsm bug`. Click in the big box and press <kbd>Ctrl</kbd>+<kbd>C</kbd>.
2. [Open a bug report](https://github.com/Mortarworks/Framesmith/issues/new/choose) and paste it in, with what you did and what happened.

The report has your versions and the errors Framesmith caught, which makes fixing it much faster.

## Ideas

Ideas are welcome: [open an idea](https://github.com/Mortarworks/Framesmith/issues/new/choose).
