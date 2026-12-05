---
title: Logic
description: Make your design do things with boxes and cables, no code.
---

# Logic

A window on its own just sits there. **Logic** is how you make it *do* something, without writing code.

Open it with **Tools > Logic** or `/fsm logic`.

![Logic: boxes and cables](/assets/framesmith/2-logic.png)

## The idea

You snap boxes together like a flowchart, and read them top to bottom like a sentence:

> **When** the Close button is clicked, **hide** the window.

There are three kinds of boxes:

- **Events** start a chain: *when this is clicked*, *when I level up*, *every 5 seconds*.
- **Actions** do something: *show*, *set text*, *play a sound*, *save a value*.
- **Branches** pick a path: *if this is checked, go this way, otherwise that way*.

Drag a **cable** from one box to the next. Each box shows, in small text, the Lua it turns into, so you can learn how it's done.

Right-click the empty space to add a box. **Example** builds a small working chain to look at. **Tidy** lines the boxes up. **Find** searches the boxes and lists every connection. The Logic window zooms, and a line at the bottom says what isn't wired up yet.

## Events

| Box | Starts the chain when... |
|---|---|
| On Click | an element is clicked |
| On Change | a slider, checkbox, text box or dropdown changes |
| On Show / On Hide | an element is shown or hidden |
| On Load | your addon has loaded (runs once) |
| Slash Command | the player types your command, like `/hello` |
| On Game Event | the game sends an event, like `PLAYER_LEVEL_UP` |
| Every N Seconds | on a timer |

**Game events** pass values along. Use them as `{arg1}`, `{arg2}`... in the boxes after. For example, `ENCOUNTER_END` gives the boss name as `{arg2}` and whether you won as `{arg5}`. `/fsm events` shows events live as they happen: click one to get a box for it.

## Actions

| Box | Does |
|---|---|
| Show / Hide / Toggle | Shows or hides an element |
| Set Text | Changes an element's text. Tokens like `{player.name}` work here. |
| Print | Writes a line in your chat window (only you see it) |
| Send Chat | Says something in say, party, guild... |
| Play Sound | Plays a game sound by its number |
| Set Value | Sets a slider or bar |
| Set Checked | Checks or unchecks a checkbox |
| Wait | Waits a few seconds, then carries on |
| Set Variable / Add to Variable | Remembers a value while you play, like a counter |
| Get Value | Puts an element's value into a variable |
| Save Value / Load Value | Remembers a value between sessions (saved data) |
| Run Lua | Your own code, for anything the boxes don't do |
| Move Items | Bags to bank, bank to bags, or sell junk at a vendor |
| Bags & Bank | Open, close or toggle bags, sort bags or the bank |
| AH Search Text | Fills in the Auction House search box |

## Branches

| Box | Goes one way or the other by... |
|---|---|
| If Checked | whether a checkbox is checked |
| If Shown | whether an element is shown |
| If Value Is | comparing a value: is, is not, `>`, `<`, `>=`, `<=`, contains, starts with, is empty, is not empty |

## Text that fills itself in

Anywhere a box takes text, you can use **tokens** in curly brackets. `Hi {player.name}, you have {gold}` shows your real name and gold. The **{}** button lists every token; there's a full list on the [Text tokens](tokens.html) page.

## Trying it

Press **Test** and the logic runs for real. In test mode, **Send Chat** only shows what it would have sent, so you can't spam a channel by accident.
