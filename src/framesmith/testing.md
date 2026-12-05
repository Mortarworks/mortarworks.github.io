---
title: Testing
description: Test mode, running it live, the event watcher and Reload in Framesmith.
---

# Testing

## Test mode

Press **Test** on the menu bar (or `/fsm test`). Your design stops being a design and works for real: buttons click, sliders slide, the logic runs. Press **Escape** and everything goes back to exactly how it was.

![Test mode](/assets/framesmith/3-test.png)

A few boxes are careful in test mode: **Send Chat** only shows what it would have sent.

## Hide the game UI

**View > Hide game UI** (or `/fsm hide`) hides everything but your design, so you can see how it looks on its own. **Escape** brings the game's UI back.

## Run it live

`/fsm live` runs your addon for real right now, the way the exported code would, with no `/reload`. `/fsm live stop` takes it away again. Handy to check the exported code itself, not just the design.

## Watch the game's events

**Tools > Game events, live** (or `/fsm events`) lists the game's events as they happen, with their values. Click one to get an **On Game Event** box for it in Logic.

## Reload

The **Reload** button (or `/fsm reload`) does a `/reload` and brings Framesmith back just as you left it: the same project, open windows, what was picked, and test mode.

## The status bar

While you design, the status bar shows what's picked (its size and spot), how many elements you have, your fps and latency, Framesmith's memory, and your last change. Drag it anywhere; right-click puts it back. Turn it off in **View**.
