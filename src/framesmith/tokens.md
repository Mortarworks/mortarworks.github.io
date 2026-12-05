---
title: Text tokens
description: Every {token} you can use in Framesmith's live text and logic boxes.
---

# Text tokens

Tokens are words in curly brackets that the game fills in. They work in **live text** on labels, buttons and bars, and in Logic boxes like **Set Text**, **Print** and **Send Chat**.

> A label that says `Hi {player.name}, you have {gold}` shows your real name and gold.

In game, the **{}** button (in Properties and in the Logic window) lists them all and puts one in for you. `/fsm tokens` prints the list in chat.

## You

| Token | Is |
|---|---|
| `{player.name}` | your name, first name and surname |
| `{player.level}` | your level |
| `{player.health}` | your health |
| `{player.healthmax}` | your most health |
| `{player.power}` | your mana, rage or energy |
| `{player.powermax}` | your most mana, rage or energy |
| `{player.class}` | your class |
| `{player.race}` | your race |

## Target

| Token | Is |
|---|---|
| `{target.name}` | your target's name |
| `{target.level}` | your target's level |
| `{target.health}` | your target's health |

## Where and when

| Token | Is |
|---|---|
| `{zone}` | the zone you're in |
| `{subzone}` | the spot in the zone |
| `{realm}` | your realm |
| `{time}` | the time (hh:mm) |
| `{date}` | today's date |
| `{fps}` | frames per second |

## Bags, money, mail

| Token | Is |
|---|---|
| `{gold}` | your gold (whole gold only) |
| `{money}` | your money as gold, silver, copper |
| `{bags.free}` | free bag slots |
| `{bags.slots}` | all bag slots |
| `{mail.count}` | letters in your mailbox |
| `{mail.new}` | new mail? yes or no |

## From the chain

| Token | Is |
|---|---|
| `{value}` | what started this chain: the typed text, the slider's number... |
| `{args}` | everything that came with it |
| `{arg1}`, `{arg2}`... | a game event's values, one by one |

## Your data

| Token | Is |
|---|---|
| `{var.NAME}` | a variable (change NAME to its name) |
| `{saved.NAME}` | a saved value (change NAME to its name) |
| `{elementName}` | another element's value, by its name |

## Items

| Token | Is |
|---|---|
| `{count.ITEMID}` | how many you carry (change ITEMID to the item's ID) |
| `{total.ITEMID}` | how many you have, bank included |

## Health and power are "secret"

On WoW Forever, health and power values are **secret**: addons may show them, but can't do math on them or glue them into other text the usual way. Framesmith handles that for you. Text and bars show them the way the game allows. If you see a `?` where a number should be, that spot can't show a secret value. See [For coders](coders.html#secret-values) for what that means in Lua.
