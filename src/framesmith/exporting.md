---
title: Exporting
description: Turn your Framesmith design into a real addon, a .lua file or a shareable string.
---

# Exporting

The game can't save files, so Framesmith shows you the code and you copy it out. The free [Companion app](companion.html) can do the copying for you.

![The Export window](/assets/framesmith/4-export.png)

Open **File > Export** (or `/fsm export`). It has tabs:

| Tab | What you get |
|---|---|
| **Lua file** | Your design as Lua, to paste into an addon you already have |
| **Addon: .toc** | The `.toc` file for a whole new addon |
| **Addon: .lua** | The code for that addon |
| **Design string** | A design string to share. Others paste it into **Import**. |

The code is clean and commented, so you can read it and keep working on it by hand.

## Playing with what you made

1. **File > Export**, then the **Addon** tabs.
2. Make a folder with your addon's name in `World of Warcraft\_forever_\Interface\AddOns`.
3. Save each file from the Export window into that folder, with the name the window shows (click in the box, <kbd>Ctrl</kbd>+<kbd>A</kbd>, <kbd>Ctrl</kbd>+<kbd>C</kbd>, paste into a text editor, save).
4. Restart the game. Your addon is in the AddOns list like any other.

After that, changes to files that already exist only need a `/reload`.

## One file or many

**Tools > Files** (or `/fsm files`) picks how the addon's code is laid out:

- **One file**: everything in one `.lua`. Simplest.
- **Split into files**: startup in `Core\Init.lua`, a `UI\<Window>.lua` per window, and your logic in `Core\Logic.lua`. Every path can be changed.

The `.toc` lists the files in the right order for you.

## The .toc

**Tools > .toc** (or `/fsm toc`) edits the `.toc`: title, notes, author, version, saved data, icon, category, dependencies and every other field a `.toc` can have. There are ready-made templates, or you can type the `.toc` by hand.

## More you can add

- **Translations** (Tools > Translations): your texts in other languages.
- **A minimap button** and an addon compartment entry for your addon.
- **Publishing files**: `.pkgmeta`, a GitHub release workflow, README and CHANGELOG, for putting your addon on CurseForge.
- **What changed since the export** (Tools menu): so you know what to copy again.

## Import

**File > Import** (or `/fsm import`) reads a design back in: exported code, a design string, or an exported addon's `Design.lua`. Nothing you import ever runs; Framesmith only reads it.

Exported addons keep their design in **Design.lua** (it isn't loaded by the game), so you can pick the project back up any time.
