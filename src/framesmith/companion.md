---
title: Framesmith Companion
description: The free Windows app that writes Framesmith exports into your AddOns folder. Setup, a walkthrough of every tab, and fixes for common problems.
---

# Framesmith Companion

The game can't save files, so normally you copy your code out of the Export window. **Framesmith Companion** is a free Windows app that skips the copying: it writes your exports straight into your AddOns folder, opens them in your code editor, and sends designs you change outside the game back to Framesmith.

It's optional. Framesmith works fully without it.

**[Download the newest version](https://github.com/Mortarworks/FramesmithCompanion/releases)** (`Framesmith-Companion.exe`, one file, no installer)

![The Exports tab](/assets/framesmith/companion/simple-exports.png)

## Set it up

1. Download `Framesmith-Companion.exe` and put it anywhere you like (a `Tools` folder, your desktop). Run it.
2. The first start asks two things: **Simple** or **Advanced**, and the **Gold** or **IDE** look. Not sure? Pick Simple. The button at the top right switches any time.
3. It looks for WoW Forever by itself. If it finds it, you're done.

If it can't find the game, or you have more than one install, use the two **Browse** buttons on the Exports tab:

- **Framesmith's saved data**: `World of Warcraft\_forever_\WTF\Account\<YOUR ACCOUNT>\SavedVariables\Framesmith.lua`
- **AddOns folder**: `World of Warcraft\_forever_\Interface\AddOns`

**About > What it uses** shows everything the Companion needs, found or missing, with a button to get anything that's missing.

## Walkthrough: from design to addon

This takes about two minutes. You need a Framesmith project with something in it (the [tutorial](/framesmith/tutorial.html) makes one).

### 1. Export in game

1. In Framesmith: **Export**.
2. On an **Addon** tab it saves the whole addon; on **Lua file** just the code. Click **Save for the Windows companion**.
3. Type `/reload`. The game only writes its saved data on a reload or logout, so the Companion can't see the export before that.

### 2. Write it

The export shows up in the Companion's list, with its folder, project, kind, time and files.

1. Click it, then **Write to AddOns**.
2. If that addon's files are already there, the Companion backs them up first (see [Undo a write](#undo-a-write)).
3. **First time for a new addon: restart the game.** WoW only finds new addon folders when it starts. After that, a `/reload` picks up every change.

Turn on **Write new exports by themselves** and step 2 happens on its own each time you export. It remembers what it already wrote, so starting the Companion doesn't rewrite everything.

### 3. Open it in your editor

Pick your editor in the list. The Companion finds VS Code, VS Code Insiders, Cursor, Windsurf, VSCodium, Zed, Sublime Text, Notepad++ and Notepad, or use **Other...** for any editor .exe. Then **Open in editor**.

Tick **Open the addon in my editor after writing it** to skip that click. No editor yet? **Get VS Code (free)** is right there.

### 4. Change the design outside the game (optional)

![The Watching tab](/assets/framesmith/companion/simple-watching.png)

Every exported addon has a `Design.lua`. If you change it outside the game (by hand, or with another tool), the **Watching** tab notices and a small pop-up in the corner asks if it should go back to Framesmith.

1. Say yes (or click **Send to Framesmith now**).
2. In game, `/reload`.
3. Framesmith asks what to do with it: **Update** the project (you can undo it), **Open as a new project**, **See it in the code window**, **Not now** (asks again next /reload) or **Ignore this change**.

Per addon you can choose **always send** or **ask first**. With **Keep watching from the tray when I close this window** on, closing the window keeps the Companion running in the tray.

In game, **Help > Framesmith Companion** (or `/fsm companion`) tells you whether the Companion is set up and talking to Framesmith.

## Updates

![The About tab](/assets/framesmith/companion/simple-about.png)

The Companion checks GitHub for new versions of itself and of Framesmith when it starts and every 6 hours. When there's something new, a gold bar shows up:

- **Open CurseForge** for a new Framesmith.
- **Update the companion** for a new Companion. It downloads the new exe from GitHub, checks it (size, SHA-256, and that it really is the Companion), swaps it in and restarts. If any check fails, it keeps the one you have.

Both checks can be turned off on the About tab. Nothing about you or your PC gets sent.

## Advanced mode

Advanced mode is for addon makers. It renames a few things (Build, Sync, IDE, auto-build), adds an output log with timestamps, and four more tabs. The **IDE** look is a dark editor style; it works in Simple too.

| Gold | IDE |
| --- | --- |
| ![Advanced mode, Gold look](/assets/framesmith/companion/advanced-exports.png) | ![Advanced mode, IDE look](/assets/framesmith/companion/ide-exports.png) |

Shortcuts: **Ctrl+B** build (write), **Ctrl+E** open in editor, **Ctrl+P** send Design.lua to Framesmith, **F5** reload the list, **Ctrl+K** run the checks, **Ctrl+M** run the mock, **Ctrl+U** check for updates, **Ctrl+1..7** switch tabs.

### Errors: fix Lua errors fast

![The Errors tab](/assets/framesmith/companion/advanced-errors.png)

1. Play, get an error, `/reload` (or log out) so the game saves it.
2. The Errors tab picks it up by itself and says how many are new. It reads BugGrabber/BugSack's list and any addon that keeps its own errors (Framesmith does).
3. **Double-click** an error. Your editor opens right at that file and line.

The same error is only listed once, with a count. Use the filter box to find one addon's errors.

**Send to Discord:** for errors from our own addons (Scrollkeeper, Tradekeeper, Bag Painter, WoWSims Gear Sync, Framesmith), this button sends the error to that addon's #bugs channel on the [Mortarworks Discord](https://discord.gg/FcyJtQF74K). A window shows exactly what goes (the error text and how often it happened) and lets you add what you were doing. Nothing about you or your PC is sent.

### Mock: test without the game

![The Mock tab](/assets/framesmith/companion/advanced-mock.png)

The Mock tab runs your addon in [Addon Mockery Forever](https://github.com/Mortarworks/AddonMockeryForever), a fake WoW Forever.

1. Pick your addon. The first time it asks to download Node and Mockery (both checked against their SHA-256), then fetches Forever's API docs. If you already have them, it uses yours.
2. **Run test** (Ctrl+M). You get a problem count: Lua errors, and calls that don't exist on Forever.
3. The scenes it drew show in the small preview. Click it (or **Open big**) for a big window, or **In browser**.
4. **Live page** gives you the fake game to click around in. It reloads when your files change.

Tick **Run the test after every build** and every export gets checked as it's written. If your addon has a `test\` or `tests\` folder with an `addonmock.json`, the mock plays that scenario.

### Tools: checks, git, release zips

![The Tools tab](/assets/framesmith/companion/advanced-tools.png)

Pick an addon, then:

- **Check TOC + Lua**: a wrong `## Interface` number, files the .toc lists that don't exist, files nothing loads, a missing or extra `end`, unclosed brackets. Each problem has a file and line.
- **Git**: commit now or after every build. The repo is kept outside the game folder, so the game folder never gets a `.git` folder.
- **Release zip**: a zip ready for CurseForge, with the version in its name. It can bump `## Version` first.
- **New addon**: a folder with a .toc and a starter .lua (saved data, slash command).
- **Image to TGA**: turns a PNG or JPG into a texture WoW can load, and tells you the path to use in code.

### Data: saved data and backups

![The Data tab](/assets/framesmith/companion/advanced-data.png)

- Browse any addon's saved data (account or character) as a tree, search it, copy a value. It's read-only, so you can't break anything here.
- Every backup the Companion made, with **Restore**, **Open folder** and **Delete**.

## Undo a write

Every time the Companion writes over files, it saves the old ones first.

1. Switch to Advanced (top right), open **Data**.
2. Find the backup by addon name and time.
3. **Restore**. What's there now gets backed up too, so you can't lose anything this way.
4. `/reload` in game.

## When something goes wrong

**My export doesn't show up in the list.**
You need a `/reload` (or logout) after **Save for the Windows companion**: that's when the game writes the file. Then click **Refresh**. Still nothing? Check that **Framesmith's saved data** points at the right account folder, since every account under `WTF\Account` has its own `Framesmith.lua`.

**I wrote it, but the addon isn't in game.**
New addon folders only show up after a full game restart. Also check the AddOns list on the character screen: the addon might be turned off, or marked out of date (**Load out of date AddOns** fixes that).

**My changes don't show up in game.**
`/reload` after each write. If you edited the code in your editor and then wrote the export again, the export wins: your hand edits get replaced (they're in the backup, see [Undo a write](#undo-a-write)). Put hand-written code in its own file that Framesmith doesn't export.

**The pop-up never asks about my Design.lua change.**
The Watching tab only watches addons the Companion wrote. Click **Look again**. If you closed the window, the tray option has to be on to keep watching.

**Framesmith says the Companion needs an update (or the other way around).**
Update whichever one is older: Framesmith from CurseForge, the Companion with **Update the companion** on the About tab.

**It says .NET Framework is too old.**
Install .NET Framework 4.8 from Microsoft (the Companion offers the link). Windows 10 and 11 already have it.

**The Mock download fails with a path that's too long.**
Your user folder is deep enough to hit Windows' 260-character limit. Set an environment variable `FRAMESMITH_DATA` to a short folder like `C:\FSM`, then start the Companion again.

**The Mock preview is blank or opens in my browser.**
The preview needs Microsoft Edge WebView2 (Windows 10 and 11 have it). Without it, the page opens in your browser instead. Everything else works the same.

**Windows SmartScreen warns about the exe.**
It's a new, unsigned app, so SmartScreen doesn't know it yet. Click **More info > Run anyway**. The source is public if you want to check it, or build it yourself.

**Something else.**
Report it on [the Companion's issue list](https://github.com/Mortarworks/FramesmithCompanion/issues). The output log (Advanced) has a **Copy** button: paste that in.

## Needs

- Windows with .NET Framework 4.5 or newer (4.8 recommended; Windows 10 and 11 have it).
- WoW Forever with Framesmith.
- Optional: a code editor, Git (Tools > Git), Node + Addon Mockery Forever (the Mock tab downloads both), WebView2 (the Mock preview).

Settings live in `%APPDATA%\Framesmith Companion\settings.txt`. The Companion never runs code from saved data or designs; it reads them as plain text, and it refuses to write anywhere outside the addon folder an export names.

Source: [Mortarworks/FramesmithCompanion](https://github.com/Mortarworks/FramesmithCompanion) (MIT).
