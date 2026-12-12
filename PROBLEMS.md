# Problems we hit, and what fixed them

Newest first. One entry per problem: what happened, why, the fix, and how to not do it again.

## 2026-12-12: the site ignored every tap and click
- **What:** on phones nothing on mortarworks.dev responded to taps (desktop clicks too).
- **Why:** the picture-zoom layer (`#zoom`) is a see-through box over the whole screen. It was meant to be off with `hidden`, but the CSS `display: flex` beat `hidden`, so the invisible box sat on top of the page and caught every tap.
- **Fix:** `#zoom[hidden] { display: none; }` in style.css.
- **Next time:** anything `position: fixed` over the whole page needs a real "off" rule, and test a tap on a normal link after adding one.

## 2026-12-12: new look missing after publishing (no bricks)
- **What:** the home page loaded but looked plain and broken, with no brick wall.
- **Why:** browsers (and Cloudflare) keep `style.css` for up to 4 hours, so people got the new page with the old style file.
- **Fix:** build.js adds `?v=<hash of style.css>` to the style link, so every change gets a new address.
- **Next time:** same trick for any other file that changes (scripts, images that get replaced under the same name).

## 2026-12-12: mortarworks.dev down (Cloudflare 530)
- **What:** the site returned error 530.
- **Why:** forgepi was restarting, and the domain's tunnel only ran on forgepi.
- **Fix:** came back with the Pi. The VPS (mortarworks-vps) now has the same site, waiting on its own tunnel so one box going down doesn't take the site out.

## 2026-12-12: real-printer link on the fake printer did nothing
- **What:** the "Link to Natop's real printer" checkbox said it couldn't reach the printer.
- **Why:** the feed it reads (`/api/printer/status`) wasn't public yet: ForgePI was waiting for a yes it didn't need.
- **Fix:** ForgePI put it live through forgepi's tunnel.
- **Next time:** public read-only things don't need to wait for permission.

## 2026-12-12: privacy policy said "collects nothing" after stats were added
- **What:** Tonekeeper got opt-in usage stats, but the privacy page still said it collects nothing, and the first rewrite said IPs aren't stored when bug reports do keep them.
- **Fix:** rewrote the policy from the Tonekeeper session's list, then fixed the IP lines after ForgePI checked the server.
- **Next time:** when an app starts sending anything, update the privacy page in the same batch, and check the server side (logs, stored columns), not just the app.

## 2026-12-12: deploy scripts on Windows
- **What:** preview deploy failed: Git Bash turned `/newsite` into `C:/Program Files/Git/newsite`, and GNU tar read `C:` as a remote machine.
- **Fix:** set env inside PowerShell (or `MSYS_NO_PATHCONV=1`), use Windows' own `tar.exe`.

## 2026-12-12: local preview showed an old header
- **What:** edits to build.js didn't show in the local preview.
- **Why:** `node build.js --serve` keeps the build.js it started with.
- **Fix:** restart the preview server after editing build.js.
