# Dress Up Show

A two-player dress-up game that runs in the browser and installs on an iPad home screen.
Players dress a paper doll against a timer, rate each other's runway look, earn points,
save clothes designs to a closet, and learn to code in the Spell Lab.

No build step and no server code. It is plain HTML, CSS and JavaScript.

## Files

- `index.html` is the whole game. The top of its script (between the "LILY'S PART" markers) holds the lists a child can edit: themes, colors, hats, prizes, spell color words.
- `sw.js` saves the game on the device for offline play. Online, it always fetches the newest files first.
- `manifest.webmanifest`, `*.png`, `fonts/` make it installable and fully offline (no outside requests).

## Run it on your computer

```
python3 -m http.server 8000
```

Then open http://localhost:8000

## Put it online (GitHub Pages)

Repository Settings > Pages > Deploy from a branch > `main` / root. The site appears at
`https://<username>.github.io/<repository>/`. On an iPad, open that address in Safari,
then Share > Add to Home Screen.

Points, closet designs and Spell Lab progress are saved on each device, tied to the web address.

## Notes for working on it (people and Claude)

- `index.html` is the source of truth. Edit it directly and keep it one self-contained file.
- Keep the block between `LILY'S PART` and `END OF LILY'S PART` at the top of the script simple. A child reads and edits it: plain names, short comments, one idea per item.
- No outside requests at runtime (fonts live in `fonts/`). It has to work offline.
- Touch first: big tap targets. Check a phone (390px wide) and an iPad (1180x820 and 820x1180). Wide screens get a two-column layout at 760px and up.
- The doll is an SVG string built by `doll(outfit, zoom)`. An outfit is a plain object (see `defaultOutfit()`): colors are hex strings, `null` means "no makeup", the rest are list indexes.
- Saved on the device with `localStorage`, always inside try/catch: points `lily-dress-points-v1`, closet `lily-dress-closet-v1`, Spell Lab progress `lily-dress-lab-v1`, shop purchases `lily-dress-owned-v1`, sound off `lily-dress-mute-v1`, drawings `lily-dress-art-v1`, scrapbook `lily-dress-scrapbook-v1`.
- Add any new file to the `FILES` list in `sw.js` so it works offline.

### Spell Lab

The Spell Lab runs a tiny made-up language through `castParse()`. It never runs arbitrary JavaScript.

```
hair = "pink"        top = "blue"        walk speed = 3
walk                 twirl               jump
repeat 3: twirl
```

- Color words come from `SPELL_COLORS` in the editable block. Adding a word there makes it work in spells.
- Lessons are entries in `LAB_MODULES` (code lines with `{blanks}`, word choices, a goal check, and a nudge message).
- A new spell means extending `castParse()` (reading it) and `labAct()` (playing it).
- Error messages stay short and friendly.

### Testing

Serve the folder (`python3 -m http.server 8000`) and check phone and iPad sizes. Play a round, open the Design Studio, run all four Spell Lab lessons, and confirm there are no console errors.
