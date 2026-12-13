# Polyglot Path

An English course from Starter to C2, built as a static website: floating-island levels, interactive lessons, quizzes, and native-quality recordings in American and British English.

## Run it locally

```bash
python3 -m http.server 8765 --directory site
```

Then open http://localhost:8765.

## Project layout

- `site/` is the website: plain HTML, CSS and JavaScript, with Three.js for the 3D islands.
- `site/lessons/` holds the in-depth lesson content for each level.
- `site/audio/` holds the recordings (US and UK), named by a hash of the text.
- `brand/` holds the logo source (Inkscape SVG) and exports.
- `tools/make-audio.mjs` records any missing audio with the Piper text-to-speech engine. It needs Piper and the `en_US-lessac-medium` and `en_GB-alan-medium` voices in `tools/`.
