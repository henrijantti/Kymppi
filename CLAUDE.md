# Kymppitreeni

The family's 10-minute workout app. `README.md` says what it does, and `index.html` is the whole product: one file, no build step, no dependencies, works offline.

## Rules that aren't visible in the code

- **Progress lives only on each phone**, in localStorage. Renaming or reshaping a stored key wipes a child's streak, so new code must read the old shape
- Everything stays inside `index.html`: fonts, icons, sounds. It may not load anything from the network
- The interface is in Finnish. A child reads it alone, so short words and one clear button per screen
- This repo is public: first names only, no health details, no links to other private projects
- `README.md` changes in the same commit as the feature it describes
- The app is published as the Claude artifact linked in the README. Update that same artifact, never make a new one, and only after the check passes

## How much to check

- Run `node tools/check.mjs` once, at the end (about 15 seconds). It opens every profile and tab at phone size in light and dark, starts a workout and proves storage survives a reload
- Then look at the screenshots in `tools/shots/` for the screens you changed
- A wording or colour fix: run it once, look once, stop
- A change to storage, XP or streaks: also load a saved profile from before the change and confirm nothing is lost
- Not covered, so say so when it matters: real iPhone Safari, speech and sound
- Do what was asked. List other ideas at the end and leave them alone

## Visual changes

- New look or a redrawn character: show two rough directions as pictures and wait for a pick
- When it looks done, have one fresh subagent see only the screenshots and the README and name what would stop a child. Fix the blockers. Two rounds at most
