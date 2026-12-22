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
