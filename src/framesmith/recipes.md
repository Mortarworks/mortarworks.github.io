---
title: How do I...
description: Small Framesmith logic chains for common addon jobs.
---

# How do I...

Short chains for common jobs. Arrows mean "connect a cable from this box to the next". Element names are examples; use your own.

## Open and close my window with a slash command

> **Slash Command** `/mything` → **Toggle** `myWindow`

An exported addon already gets one slash command that opens its windows (set it in **Tools > .toc**). Add this when you want more.

## Close a window from a button

Pick the button, and in **Properties** set **On click** to `close window`. No logic needed.

Or with logic: **On Click** `closeButton` → **Hide** `myWindow`.

## Show more / less

Set a button's **On click** to `toggle next`: it shows and hides the element right after it in the Elements list.

## Do something with what was typed after the command

> **Slash Command** `/mything` → **If Value Is** `{value}` `is` `reset`<br>
> &nbsp;&nbsp;&nbsp;yes → **Set Variable** `count` to `0`<br>
> &nbsp;&nbsp;&nbsp;no → **Toggle** `myWindow`

`{value}` is the text after the command: `/mything reset` gives `reset`.

## Show something only in combat

> **On Game Event** `PLAYER_REGEN_DISABLED` → **Show** `combatAlert`<br>
> **On Game Event** `PLAYER_REGEN_ENABLED` → **Hide** `combatAlert`

## Tell my guild when I level up

> **On Game Event** `PLAYER_LEVEL_UP` → **Send Chat** `Ding {arg1}!` to `GUILD`

`{arg1}` is the event's first value, here the new level. `/fsm events` shows what each event sends.

## Show a message for a few seconds

> **Show** `banner` → **Wait** `5` → **Hide** `banner`

## Remember a setting between sessions

> **On Change** `mySlider` → **Save Value** `size` = `{value}`<br>
> **On Load** → **Load Value** `size` into `mySlider`

Works for checkboxes, sliders, text boxes, dropdowns and more. The saved data is set up in the `.toc` for you.

## Count something

> **On Click** `plusButton` → **Add to Variable** `count` `1` → **Set Text** `countLabel` `{var.count}`

Variables last until a `/reload`. To keep the number, **Save Value** it too.

## A health bar

No logic needed. Add a **Bar**, set **Live value** to `{player.health}` and **Live max** to `{player.healthmax}`. Health is a [secret value](coders.html#secret-values) on Forever, and bars are allowed to show it.

## Text that updates by itself

Use **Live text** on a label or button: `{zone} - {time}`. It refreshes twice a second; no timer box needed.

## Do something every few seconds

> **Every N Seconds** `10` → **Print** `{bags.free} bag slots free`

## Sell gray items when I open a vendor

> **On Game Event** `MERCHANT_SHOW` → **Move Items** `sell junk`

## Put stuff in the bank

> **On Game Event** `BANKFRAME_OPENED` → **Move Items** `bags to bank` `cloth`

`cloth` matches any item with "cloth" in its name. An item ID or `*` (everything) works too.

## A big banner when a boss dies

> **On Game Event** `ENCOUNTER_END` → **If Value Is** `{arg5}` `is` `1`<br>
> &nbsp;&nbsp;&nbsp;yes → **Set Text** `bossName` `{arg2}` → **Show** `banner`

`{arg5}` is 1 when you won, `{arg2}` is the boss's name. The **LootMe** sample does this fully, rares included.

## Something the boxes can't do

Use a **Run Lua** box. It can use your elements by name: `myLabel:SetText(UnitLevel("player"))`. The [code window](coders.html) has snippets to start from.
