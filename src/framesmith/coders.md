---
title: For coders
description: Framesmith's in-game Lua editor, snippets, the exported code, and WoW Forever API notes.
---

# For coders

Framesmith is built so you never have to write code, but it doesn't get in your way when you do.

## The code window

**Tools > Code** (or `/fsm code`) is a Lua editor in the game:

- Colors and line numbers
- A **live compile check** as you type, with the error's line
- **Lint**: globals you didn't mean to make, names it doesn't know, unused or hidden locals, frames that are never placed
- **Run**, to try the code right away
- **Snippets** (`/fsm snippets`): ready-made bits of addon code
- **Import design** reads a design block back out of the code

![The code window](/assets/framesmith/5-code.png)

### Snippets

| Group | Snippets |
|---|---|
| Basics | Slash command, Colored chat message |
| Events | Event frame (loaded + login), Hook a game function |
| Saved data | Saved data with defaults |
| Timers | Run later (`C_Timer.After`), Repeat (`C_Timer.NewTicker`) |
| Frames | Movable window, Button with a click, Tooltip on hover |
| Forever | Health bar (secret values), Full player name, Item count, Money text |

## Logic boxes and Lua

Every Logic box shows the Lua it turns into. Logic is exported as `HookScript` hooks, event frames, timers and slash commands, so it sits next to any code you add. **Run Lua** boxes take any code; they can use your elements by name.

## The exported code

- Plain Lua, commented, no libraries.
- Your elements by name. Past 150 elements they move into a `ui` table (Lua allows only 200 locals in one function).
- Helpers (dropdowns, tabs, moving items...) are only added when you use them.
- The design is kept in a block at the bottom of the file (`--[=[ Framesmith design ... ]=]`), and in `Design.lua` for whole addons, so Import can read it back.
- Split exports share one namespace: elements in `ns.el`, each window built by `ns.Create<Window>()`, logic set up by `ns.SetupLogic()`, all called from `Core\Init.lua` on `ADDON_LOADED`.

## WoW Forever notes

WoW Forever runs the modern client on classic content, and a few things differ from what older guides say.

### Secret values

`UnitHealth`, `UnitHealthMax`, `UnitPower` and `UnitPowerMax` return **secret** values. An addon can't `..` them, `tostring` them, do math on them, or use them as a `gsub` replacement. It *can* hand them to:

- `FontString:SetText()` and `:SetFormattedText()`
- `StatusBar:SetValue()` and `:SetMinMaxValues()`

`issecretvalue(v)` tells you if a value is secret. So to show "Health: 1234":

```lua
label:SetFormattedText("Health: %s", UnitHealth("player"))   -- works
label:SetText("Health: " .. UnitHealth("player"))            -- error on Forever
```

Framesmith's tokens and boxes already do this for you.

### Names have a surname

`UnitName("player")` returns two values on Forever: first name **and** surname. A full name is both:

```lua
local first, last = UnitName("player")
local full = last and last ~= "" and (first .. " " .. last) or first
```

### Moved functions

Some old globals don't exist; use the `C_` versions, like `C_Item.GetItemCount` and `C_CurrencyInfo.GetCoinText`.

### No combat log

`COMBAT_LOG_EVENT_UNFILTERED` is restricted for addons on Forever. Use events like `ENCOUNTER_END`, `BOSS_KILL` or `UNIT_HEALTH` instead.
