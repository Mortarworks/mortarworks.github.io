---
title: Privacy policy
description: Tonekeeper's privacy policy. No ads, no accounts, no tracking. Usage stats only if you say yes, and bug reports only when you send one.
---

# Tonekeeper privacy policy

*Effective December 13, 2026.*

The short version: **Tonekeeper has no ads, no accounts and no tracking.** Your settings and presets stay on your phone. If you say yes, it sends anonymous usage stats once a day so I can see which features people use. If you say no, it sends nothing. Shared Presets is optional too: nothing goes out unless you open it.

## What Tonekeeper does not do

- It doesn't show ads, now or ever, in the free version or in Pro.
- It doesn't use third-party analytics, ad or tracking services.
- It doesn't need an account or a sign-in.
- It doesn't collect your name, email, location, contacts, the songs or apps you play, or anything you type into it (preset names included), unless you choose to share a preset.
- It doesn't record you. It only listens through the microphone when you run **Measure my speakers** or **Distortion check** (Pro tools), only after you tap Start, and only while the test plays. The sound is analyzed on your phone and never saved or sent. Only the result stays on your phone.

## Usage stats (only if you say yes)

Tonekeeper asks once, the second time you open it. Nothing is counted or sent until you tap **Share stats**. If you tap **Not now**, it asks again a few opens later. You can turn it off any time in **More > Usage stats**, which also deletes the random ID and everything counted on your phone. **See exactly what's sent** shows you the exact data before it goes anywhere.

If you turn it on, Tonekeeper sends this at most once a day to Mortarworks' own server (reports.mortarworks.dev, over HTTPS, no third parties):

- a random install ID made when you opt in, not tied to any account
- the app version, and whether it's the Google Play build
- your phone's maker and model, and the Android version
- whether you're on free, the trial, Pro, or the trial ended
- what you're listening through (speaker, headphones, Bluetooth...), the engine mode (all apps or per app) and the theme
- which audio effects your phone supports (yes or no for each)
- how many hours since the last send, and how many times each feature was used, counted by fixed feature names: tabs opened, Settings and Help opened, the built-in presets by name, your own presets (just "my preset", never their names), presets saved, EQ tools used, AutoEq imports, Smart EQ (learn and follow), Measure my speakers, Distortion check, the Bluetooth volume tip (fixed or hidden), themes picked, the Pro button and trial starts, bug reports sent, music controls pressed (back, play/pause, skip: they send the same media buttons headphones do, and nothing about the song is sent), and Shared Presets (opened, presets tried, shared, votes, reports, and the Shared Presets switch turned on or off). Counts only, never names you typed.

Like any web request, your IP address reaches the server. It isn't stored with the stats. It's only held in memory for up to an hour to stop abuse (rate limiting), then dropped. The server sits behind Cloudflare, which sees the IP address as the network in between, under [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/).

## Bug reports (only when you send one)

If you send a bug report from the app, it goes to the same server with what you typed and the details shown on screen before you send it: your phone, Android version, app version, which audio effects your phone supports, recent errors, and your current sound settings. Nothing is sent unless you tap Send. To stop abuse, a bug report keeps the sender's IP address with it, and the IP is deleted along with the report.

## Shared Presets (only if you open it)

Shared Presets lets you browse sound presets other people shared, and share your own. It's optional, and nothing is sent unless you open it.

- **Browsing** sends the filters you pick, plus a random share ID made on your phone. It's separate from the usage stats ID and not tied to you.
- **Sharing a preset** sends its sound settings, plus the name, device model and note you type.
- **Trying, voting on or reporting a preset** sends that action with your share ID.

Shared presets are public to other Tonekeeper users, so don't put anything personal in the name or note. You can delete your own any time in **Shared presets > My shared > ••• > Delete**. Reported presets get hidden until I check them.

The server keeps the presets you share until you delete them (or I remove them after reports). You can update a preset you shared, and the server keeps up to its last 20 versions (the sound settings and the name, note, device model and kind you typed) so you can bring an old one back. Old versions are deleted along with the preset when you delete it. It also keeps your votes, tries and reports tied to the random share ID, so it can count them.

You can turn Shared Presets off in Settings. Off hides it and nothing is sent.

To limit uploads and stop abuse, the server only ever keeps a one-way hash of your IP address, never the IP itself. The IP passes through Cloudflare like any web request.

## Permissions, and why each one is there

| Permission | Why |
|---|---|
| **Audio level ("record audio")** | Android requires this permission for any app that shows meters of what your phone is playing. Tonekeeper uses it only to draw the spectrum, level and VU meters and to let Smart EQ hear the song's balance. For those, it reads the audio your phone plays, not the microphone. The same permission lets **Measure my speakers** (about 10 seconds of noise) and **Distortion check** (short tones from bass up through the mids, 40 Hz to 2 kHz, about 90 seconds) listen through a mic, but only while the test runs after you tap Start. You pick which mic the tests use: Auto, USB mic, headset mic or phone mic. The sound is analyzed in memory and never saved or sent. Only the result is kept on your phone: the EQ curve, and for Distortion check the level where your speakers start to break up. With usage stats on, the only thing sent is a count that a test was run. You can say no: the EQ still works, but the meters, Smart EQ and the two tests stay off. |
| **Change audio settings** | To apply the equalizer and effects to your phone's sound. |
| **Notifications** | To show the "Tonekeeper is on" notification with its Turn off and Next preset buttons. Android needs that notification for an app that keeps working in the background. |
| **Run in the background / start at boot** | So your sound stays the way you set it after you leave the app or restart the phone. |
| **Notification access** (optional, you turn it on yourself) | Only to read the title and artist of the song playing, and whether it's playing or paused, so your favorite songs can have their own sound and the music controls bar can show what's playing. Tonekeeper doesn't read your other notifications, and the song info never leaves your phone. Without it, the music controls still work but show no song. |
| **Internet** | For Google Play to buy and check Tonekeeper Pro, and to send usage stats (only if you said yes) bug reports (only when you tap Send), and Shared Presets (only when you open it). |

## Buying Pro

Tonekeeper Pro is bought through Google Play. Google handles the payment under [Google's privacy policy](https://policies.google.com/privacy). Tonekeeper only asks Google Play whether Pro is owned on this device. It never sees your payment details.

## Your data

Everything you make in Tonekeeper (settings, presets, per-song and per-device choices) is stored only on your phone. Backup copies your presets to your clipboard, so you decide where they go. Uninstalling Tonekeeper deletes all of it.

<h2 id="delete-data">Delete your data</h2>

The only Tonekeeper data that ever reaches my server is:

1. **Usage stats**, only if you said yes. They're tied to a random install ID, not to you.
2. **Bug reports** you chose to send: your text, device details, and the IP address kept with the report.
3. **Shared Presets**, only if you used it: presets you shared, and your votes, tries and reports tied to a random share ID.

**To stop and delete stats on your phone:** in the app, go to More > Usage stats and turn it off. That deletes the random ID and the counts on your phone.

**To delete a preset you shared:** in the app, go to Shared presets > My shared > ••• > Delete.

**To delete what's already on the server:** email [mortarworksdev@gmail.com](mailto:mortarworksdev@gmail.com) with your install ID (shown under More > Usage stats > See exactly what's sent) or the date of your bug report. The same email covers your Shared Presets votes and share ID. It gets deleted within 30 days.

**Uninstalling Tonekeeper** deletes everything on your phone.

## Children

Tonekeeper is not aimed at children and doesn't knowingly collect personal data from anyone, children included.

## Changes

If this policy ever changes, the new version will be posted on this page with a new date. The rule stays the same: no ads, no tracking, and stats only if you say yes.

## Contact

Tonekeeper is made by Mortarworks (generalwrex). Questions? Ask on the [Mortarworks Discord](https://discord.gg/FcyJtQF74K), or email [mortarworksdev@gmail.com](mailto:mortarworksdev@gmail.com).
