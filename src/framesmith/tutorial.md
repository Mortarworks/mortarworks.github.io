---
title: "Tutorial: a test addon"
description: Build a small working WoW Forever addon with Framesmith, step by step, from an empty screen to the AddOns list.
---

# Tutorial: a test addon

This builds a small, real addon from nothing in about 15 minutes. It doesn't do anything important; it shows every part of Framesmith once, so you know where things are.

**What it'll do:**

- A window called **Hello Test** that opens with `/hellotest`
- A line that always shows your name, zone and gold
- A **Click me** button that counts your clicks
- A **Greet me on login** checkbox, remembered between sessions, that says hi when you log in

You don't need to know any Lua.

---

## Part 1: Design it

### 1. Make a project

Type `/fsm new HelloTest`.

The project's name matters: it becomes the addon's folder (`HelloTest`), its slash command (`/hellotest`) and its saved data (`HelloTestDB`). You can change all of them later in **Tools > .toc**.

### 2. Add the window

1. Drag a **Window** from the **Toolbox** onto the middle of your screen.
2. In **Properties**, under **Name**, call it `helloWindow`. (Names are how logic boxes find things. Short, no spaces.)
3. Set **Title** to `Hello Test`.
4. Make sure **Drag to move** and **Escape closes it** are ticked.
5. Drag the gold grip in its bottom-right corner until it's about 300 wide and 180 tall. The **status bar** at the bottom shows the size while you drag.

### 3. Add the info line

1. Drag a **Label** into the window, near the top. Dropping it on the window puts it *inside* the window.
2. Name it `infoLabel`.
3. In **Live text**, type: `{player.name} in {zone}, {gold} gold`

Live text keeps itself up to date while you play. (It's further down in Properties, under **Look**.) The words in `{}` are [text tokens](tokens.html); the **{}** button lists all of them.

### 4. Add the counter

1. Drag a **Button** under the info line. Name it `countButton`, set **Text** to `Click me`, and set **On click** to `none` (logic will handle it).
2. Drag a **Label** next to the button. Name it `countLabel` and set **Text** to `0 clicks`.

### 5. Add the checkbox

Drag a **Checkbox** under the button. Name it `greetBox` and set its **Label** to `Greet me on login`.

### 6. Tidy it up

Drag things until they look right. Lines show up when edges line up with each other. To line several up exactly, Ctrl+click them and use **Edit > Line up...**.

Your **Elements** panel should now show:

```
helloWindow
  infoLabel
  countButton
  countLabel
  greetBox
```

If something isn't under `helloWindow`, drag it onto the window again (or pick it and use **In** in the Elements panel).

It should look about like this: the Toolbox on the left, Elements under it, your window in the middle, Properties on the right.

![HelloTest in the designer: Toolbox and Elements on the left, Properties and History on the right](/assets/framesmith/tutorial/design.jpg)

---

## Part 2: Make it do things

Open **Tools > Logic**. The list on the left has every box; click one to add it. Each box reads as a sentence: **click the sentence** to pick the element or type the text. To connect two boxes, **drag from the right dot** of one **to the left dot** of the next.

### Chain 1: count clicks

1. Add **On Click**. Click its sentence and pick `countButton`.
2. Add **Add to Variable**. Click it and change the variable's name to `count`, the number to `1`.
3. Add **Set Text**. Pick `countLabel`, and type `{var.count} clicks`.
4. Connect them: On Click → Add to Variable → Set Text.

It reads: *When countButton is clicked, add 1 to count, then set countLabel to "{var.count} clicks".*

### Chain 2: remember the checkbox

1. Add **On Change** and pick `greetBox`.
2. Add **Save Value**. Change the saved name to `greet`. Leave the text as `{value}` (that's the checkbox's new state).
3. Connect them.

### Chain 3: on login, load it and maybe say hi

1. Add **On Load**.
2. Add **Set Variable**: name `count`, value `0`. (So the counter starts at 0.)
3. Add **Load Value**: saved name `greet`, element `greetBox`. This ticks the checkbox if it was ticked last time.
4. Add **If Checked** and pick `greetBox`. A branch has two out dots: **yes** and **no**.
5. Add **Print** and type `Welcome back, {player.name}!`
6. Connect: On Load → Set Variable → Load Value → If Checked, and If Checked's **yes** dot → Print. Leave **no** empty.

The line at the bottom of the Logic window tells you if any box isn't connected yet. **Tidy** lines everything up.

All three chains together:

![HelloTest's three chains in the Logic window](/assets/framesmith/tutorial/logic.jpg)

---

## Part 3: Try it

Press **Test** on the menu bar.

- Click **Click me** a few times. The count goes up.
- The info line shows your real name, zone and gold.
- Tick **Greet me on login**.

![HelloTest in test mode: three clicks counted, the box ticked](/assets/framesmith/tutorial/test.jpg)

Press **Escape** to go back to designing. If something didn't work, open Logic and check the cables and the picked elements.

---

## Part 4: Make it a real addon

### 1. Export

**File > Export addon...**, then the **Addon: .toc** tab. The line under the tabs tells you the folder and file names to use. The `.toc` is already filled in: the game version, title, version and saved data.

![The Addon: .toc tab for HelloTest](/assets/framesmith/tutorial/export-toc.jpg)

The **Addon: .lua** tab has the code, with every element and logic box as plain, commented Lua:

![The Addon: .lua tab for HelloTest](/assets/framesmith/tutorial/export-lua.jpg)

### 2. Make the folder

Open `World of Warcraft\_forever_\Interface\AddOns` and make a folder called `HelloTest`.

### 3. Save the files

For each Addon tab (**Addon: .toc**, then **Addon: .lua**):

1. Click in the code box, press <kbd>Ctrl</kbd>+<kbd>A</kbd>, then <kbd>Ctrl</kbd>+<kbd>C</kbd>.
2. Paste into a text editor (Notepad is fine) and save it into the `HelloTest` folder with the name the window shows: `HelloTest.toc` and `HelloTest.lua`.

In Notepad, set **Save as type** to **All files**, or you'll get `HelloTest.toc.txt`.

Or skip this whole step with the [Companion app](companion.html): **Save for the Windows companion**, `/reload`, then **Write to AddOns**.

### 4. Restart the game

New addon folders only show up after a restart. On the character screen, **AddOns** should list **HelloTest**.

### 5. Use it

Log in and type `/hellotest`. Your window opens. Tick **Greet me on login**, `/reload`, and it says hi.

That's a real addon now. Framesmith doesn't need to be running for it to work.

---

## Where to go from here

- **Change it later**: open the project again with `/fsm open HelloTest`, change things, export again, save over the old files, `/reload`.
- **Split it into files**: **Tools > Files**. See [Exporting](exporting.html#one-file-or-many).
- **Look at the code**: open `HelloTest.lua`. It's commented and every logic box is there as plain Lua. [For coders](coders.html) explains how it's laid out.
- **More ideas**: the [How do I...](recipes.html) page has small chains for common things, and **File > Samples** has whole projects to take apart.
