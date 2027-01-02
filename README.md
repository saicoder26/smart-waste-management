# SMART AI TEACHER

A static, voice-led classroom for practising maths and English. Choose a topic, difficulty, and teacher language, then answer each question aloud.

The cosmic-classroom home screen features a cartoon teacher, a switch to the robot teacher, and a light/dark appearance toggle.
Telugu lessons use Telugu prompts and number words. Clear Telugu speech also depends on a Telugu text-to-speech voice being installed in the browser or device.

## Run locally

Serve the repository with a local static server (for example, VS Code Live Server) and open its `http://localhost` URL; do not rely on opening the file directly for voice access. Allow microphone permission and use a browser with Web Speech API support (for example, Chrome or Edge). The microphone remains active during a class so recognition can continue between questions. Speech recognition may require an internet connection and uses the browser's speech service.

## Publish with GitHub Pages

1. Push `index.html`, `style.css`, and `script.js` to your repository.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the branch and repository root, then save.
4. Open the published HTTPS URL and allow microphone access.

There is no build step or backend required. The voice features depend on browser support; the rest of the site is static.
