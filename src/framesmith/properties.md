---
title: Elements & properties
description: Every Framesmith element and what each of its properties does.
---

# Elements & properties

Pick an element and the **Properties** panel shows its settings in sections:

- **Name**: the element's name. Logic boxes and Run Lua find it by this. Short, no spaces.
- **Size & place**: width, height, and its anchor: which of its 9 points sticks to which point of its **frame** (or a sibling), and how far away.
- **Look**: the settings below, different for each element.
- **Layer**: strata and level (what's drawn on top), start hidden, see-through.
- **Line up**: shows instead when several elements are picked.

Every element also has a **Tooltip**: text shown when the mouse is over it.

![A label picked, with its Properties](/assets/framesmith/tutorial/livetext.jpg)

Hover any setting in game for a longer explanation.

## Frame

A plain box to hold other things.

| Setting | Does |
|---|---|
| Background | Its look: `none`, `flat`, `tooltip` or `dialog` |
| Fill color / Edge color | Colors of the background |
| Drag to move | Players can drag it |
| Clip children | Things inside it are cut off at its edges |

## Window

A frame with a title bar and a close button.

| Setting | Does |
|---|---|
| Title | The text on the title bar |
| Look | Which game window style it copies |
| Drag to move | Players can drag it by the title |
| Escape closes it | Pressing Escape closes it, like the game's own windows |

## Button

| Setting | Does |
|---|---|
| Text | What's written on it. Long text ends in "..." instead of spilling out. |
| Style | Panel button, close X, icon button or plain |
| Icon | The picture, for icon buttons |
| On click | A quick action without logic: `none`, `say` (prints its text), `close window`, `toggle next` |
| Live text | Text that keeps itself up to date |

## Label

| Setting | Does |
|---|---|
| Text | The text |
| Font | Which game font and size |
| Line up / Up/down | Left, center, right; top, middle, bottom |
| Color | Text color |
| Wrap lines | Long text goes onto more lines instead of being cut |
| Live text | Text that keeps itself up to date, like `{zone}` |

## Checkbox

| Setting | Does |
|---|---|
| Label | The text next to it |
| Ticked | Whether it starts ticked |

## Text box

| Setting | Does |
|---|---|
| Starting text | What's in it at first |
| Numbers only | Only numbers can be typed |
| Max letters | How long the text can be |

**Text area** is the same with several lines.

## Bar

| Setting | Does |
|---|---|
| Min / Max / Value | The range and how full it is |
| Color | Bar color |
| Bar art | Which game bar texture |
| Show numbers | Write the value on the bar |
| Live value / Live max | Keep it up to date, like `{player.health}` and `{player.healthmax}` |

## Picture

| Setting | Does |
|---|---|
| Picture | An icon or texture: pick one from the icon picker, or type a path or file ID |
| Tint | Color it |
| Trim icon edge | Cut off the border game icons have |
| Round | A round picture, like a portrait |
| Portrait of | A live portrait of a unit (player, target...) |
| Gray | Grayed out |

## Slider

| Setting | Does |
|---|---|
| Label | Text above it |
| Min / Max / Value | The range and where it starts |
| Step | How much one notch moves |
| Up and down | A vertical slider |

## Dropdown

| Setting | Does |
|---|---|
| Choices | The list, one per line |
| Picked | Which one is picked at first |

**Radio group** works the same, with **Options** and **Picked**.

## Scroll list

| Setting | Does |
|---|---|
| Inside height | How tall the scrolling part is |
| Background, Fill color, Edge color | Its look |

Rows inside it can be clicked.

## Tabs

| Setting | Does |
|---|---|
| Tab names | One per line; each tab gets its own page |
| Showing page | Which page you're designing right now |

Drop elements onto a page to put them on that tab.

## Item slot

| Setting | Does |
|---|---|
| Item ID | Which item it shows (with its tooltip) |
| Show how many | Shows how many you have |

## Model and Paperdoll

| Setting | Does |
|---|---|
| Unit | Whose model: player, target... |
| Turned (degrees) | Which way the model faces (Model) |
| Slot size / Show the model | Gear slot size, and whether the character shows in the middle (Paperdoll) |

## Divider and Color swatch

A **Divider** is a line with a **Color**. A **Color swatch** shows a color with a **Label**; players click it to pick a color.
