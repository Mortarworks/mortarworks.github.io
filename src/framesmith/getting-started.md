---
title: Getting started
description: Install Framesmith and make your first addon in a few minutes.
---

# Getting started

## Install

Get Framesmith from [CurseForge](https://www.curseforge.com/wow/addons/framesmith), with the CurseForge app or by unzipping it into `World of Warcraft\_forever_\Interface\AddOns`. Start the game.

## First time

Type `/fsm`. A short setup asks two things:

- **Simple or Advanced.** Simple keeps the windows clean. Advanced shows every option. You can switch any time in **Tools > Settings**.
- **Classic or Modern look.**

Then there's a short tour. You can see it again with `/fsm tour`.

## The screen

While you design, Framesmith puts a few windows around your screen:

![The designer: Toolbox and Elements left, Properties and History right, the menu bar on top](/assets/framesmith/tutorial/design.jpg)

| Window | What it's for |
|---|---|
| **Menu bar** (top) | File, Edit, View, Tools, Help, plus Undo / Redo, Test, Reload and Done |
| **Toolbox** (left) | Every element you can add. Drag one onto the screen. |
| **Elements** | Everything in your design, as a tree. Pick, reorder, nest. |
| **Properties** (right) | Change the picked element: text, size, colors, pictures, what it does... |
| **History** | Every change by name. Click one to go back to it. |
| **Status bar** | What's picked, its size and spot, and a few stats |

Every one of them can be dragged. **View > Reset windows** puts them all back.

## Your first addon: a greeting window

1. Type `/fsm`. You start with a frame called `mainFrame`.
2. From the **Toolbox**, drag a **Window** onto the screen. In **Properties**, set its title to `Hello`.
3. Drag a **Label** into the window, and a **Button** under it. Set the button's text to `Greet me`.
4. Open **Tools > Logic**. Add an **On Click** box and pick your button. Add a **Set Text** box, pick your label, and type `Hi {player.name}!`. Drag a cable from On Click to Set Text.
5. Press **Test** and click your button. The label says hi to you, using your real name. Press **Escape** to go back to designing.
6. **File > Export**, then the **Addon** tabs. Follow [Exporting](exporting.html) to turn it into a real addon.

That's the whole idea. Everything else is more elements, more boxes, and more ways to get it out.

Ready for a real one? **[Tutorial: a test addon](tutorial.html)** builds a whole addon, with a counter, a saved setting and a slash command, and takes it all the way into your AddOns list.

## Samples

**File > Samples** (or `/fsm sample`) opens ready-made projects with their logic wired up. Open one, press Test, then look at how it's built.

| Sample | What it shows |
|---|---|
| Showcase | Every element and every box in one tabbed window |
| LootMe | A big "loot the boss" banner when a boss or rare you fought dies |
| Live player info | Text that keeps itself up to date |
| Remembers its settings | Saving checkboxes and sliders between sessions |
| Settings with a slash command | A settings window you open with your own `/command` |
| Level-up announcer | Reacting to a game event, optionally telling your guild |
| Combat alert | Showing something when combat starts |
| Gold tracker | How much gold you made since you logged in |
| Mail notifier, Bank helper, Junk seller, AH shopping list | Bags, bank, vendor and Auction House boxes |
| Click counter, Slider readout, Greeter, Show more / less, Countdown | Small ones, good for learning one idea at a time |
