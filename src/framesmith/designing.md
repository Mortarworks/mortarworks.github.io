---
title: Designing
description: Elements, nesting, anchors, guides and properties in Framesmith.
---

# Designing

Everything you place is a real game frame, right on your screen. What you see while designing is what your addon will look like.

![Designing right on the game screen](/assets/framesmith/1-design.png)

## Adding elements

Open the **Toolbox** (left). Every element is a tile with a small real one of it, grouped, with a search box.

- **Drag** a tile to where you want it.
- **Click** a tile to add it inside the picked frame.

## The elements

| Element | What it is |
|---|---|
| Frame | A plain box to hold other things |
| Window | A frame with a title bar, a close button, and it can be dragged |
| Button | Panel button, close X, icon button, or plain |
| Label | Text |
| Checkbox | On / off |
| Text box | One line the player types into |
| Text area | Several lines to type into |
| Radio group | Pick one of a few choices |
| Color swatch | Shows a color, click it to pick one |
| Bar | A status bar, like a health or progress bar |
| Picture | An icon or texture. Can be round, or a live portrait of a unit. |
| Divider | A line |
| Slider | Pick a number by dragging |
| Dropdown | Pick from a list |
| Scroll list | A list that scrolls. Rows can be clicked. |
| Tabs | Several pages in one frame |
| Item slot | Shows an item, with its count and tooltip |
| Model | A 3D model |
| Paperdoll | Your character with their gear |

## Ready-made pieces

The Toolbox also has whole pieces, already put together:

- **Settings window**, **Yes / No dialog**, **List window**, **Tabbed window**, **Tooltip box**
- **Unit frame**: looks like the game's player frame, with a round portrait, live name, health and mana
- **Action bar**

Use one as it is, or as a starting point. Your own pieces can be saved too, and so can **styles** (colors and fonts you reuse).

## Moving and sizing

- Drag an element to move it. Drag the **gold grips** on its sides and corners to resize it.
- Everything **snaps to the grid**. Change the grid size (2 to 64 px) in the View menu or with `/fsm grid 8`.
- While you drag, **guide lines** show when your edges or middles line up with another element. **Gold dots** mark where two sides touch.
- **Arrow keys** move the picked element 1 px. Hold **Shift** for a whole grid step.
- **Edit > Line up...** lines up edges or middles, spreads things out with even gaps, or makes them the same size.

## Picking several

**Ctrl+click** or **Shift+click** adds to what's picked. **Ctrl+A** picks everything. Right-click an element for its menu.

## Nesting

Drop an element onto a frame to put it **inside** that frame. It then moves with it, hides with it, and is clipped to it. Hold **Alt** while dropping to keep it out.

The **Elements** panel shows the tree. Use **Up / Down** to reorder, **In / Out** to nest, and **Copy / Delete**.

## Anchors

An anchor says which of an element's 9 points (corners, sides, middle) sticks to which point of its frame or of a sibling. Set it in **Properties**. Anchoring to a sibling keeps things together when one of them changes size.

## Properties

The **Properties** panel changes the picked element:

- Text, fonts, size, colors (with a color picker)
- Pictures, with an icon picker that has pages and a search
- What a button does, and a tooltip
- Layer (strata and level), start hidden, see-through
- **Live text**: text that keeps itself up to date, like `{player.health}` (see [Text tokens](tokens.html))

## Projects

Each design is a **project**, saved as you go. **File > Projects** (or `/fsm projects`) opens, copies, renames and deletes them.

## Keyboard shortcuts

Shortcuts only work while your mouse is over your design or Framesmith's windows, so they never get in the way of playing.

| Keys | Does |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> | Undo |
| <kbd>Ctrl</kbd>+<kbd>Y</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> | Redo |
| <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd> | Copy / paste |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Duplicate |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Pick everything |
| <kbd>Delete</kbd> | Delete what's picked |
| Arrow keys | Move 1 px (with <kbd>Shift</kbd>: one grid step) |
| <kbd>Escape</kbd> | Pick nothing |
