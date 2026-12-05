---
title: Framesmith Companion
description: The free Windows app that writes Framesmith exports into your AddOns folder.
---

# Framesmith Companion

The game can't save files, so normally you copy your code out of the Export window. **Framesmith Companion** is a free Windows app that skips the copying: it writes your exports straight into your AddOns folder and opens them in your code editor.

It's optional. Framesmith works fully without it.

**[Download the newest version](https://github.com/Mortarworks/FramesmithCompanion/releases)**

![Framesmith Companion](/assets/framesmith/6-companion.png)

## Using it

1. In game: **File > Export**, then **Save for the Windows companion**, then `/reload`. (The game only writes saved data on a reload or logout.)
2. Run Framesmith Companion. It finds the game by itself.
3. Click **Write to AddOns**. If files are already there, they get backed up first.
4. Restart the game the first time; after that a `/reload` picks up changes.

**Write new exports by themselves** writes each new export as soon as it shows up.

In game, **Help > Framesmith Companion** (or `/fsm companion`) says whether the Companion is set up. Both sides tell you when the other one needs an update.

## Your code editor

The Companion finds the common editors on your PC: VS Code, Cursor, Windsurf, VSCodium, Zed, Sublime Text, Notepad++ and Notepad. Pick one, or point it at any editor. It can open your addon right after writing it.

## Changes made outside the game

The **Watching** tab watches your exported addons' `Design.lua`. Change one outside the game and a small pop-up asks whether to send it back to Framesmith. After a `/reload`, Framesmith offers to update the project.

## Advanced mode

Advanced mode adds tools for addon makers:

![Companion: Advanced mode](/assets/framesmith/7-companion-advanced.png)

- **Mock**: run your addon in a fake game and get a list of problems (Lua errors, calls that don't exist on Forever).
- **Errors**: the errors the game saved, each opened in your editor at the right line.
- **Tools**: check your `.toc` and Lua, git commits, release zips, a new addon from scratch, pictures to `.tga`.
- **Data**: look through your saved data files, and the Companion's backups with Restore.

## Needs

Windows with .NET Framework 4.5 or newer (Windows 10 and 11 have it). It updates itself from GitHub and never sends anything about you.

Source: [Mortarworks/FramesmithCompanion](https://github.com/Mortarworks/FramesmithCompanion). Problems with the Companion go to [its own issue list](https://github.com/Mortarworks/FramesmithCompanion/issues).
