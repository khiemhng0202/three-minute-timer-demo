# Three-minute timer: live 3D demo

Interactive playback of our RMIT OENG1272 three-minute mechanical timer (spring, gear train, balance-wheel escapement, cam-dropped bell hammer).

**Live page:** https://khiemhng0202.github.io/three-minute-timer-demo/

- Geometry is the team's SolidWorks model of 11 December 2026, with the main shaft and the end cam as two parts. Bearings and pan-head screws are drawn from catalogue sizes.
- "Side by side 3D" shows one picture for each eye, for a phone in a cardboard viewer. "Enter VR" appears in the browser of a VR headset: the trigger starts and pauses the timer, and the thumbstick turns it.
- Motion follows the angle law in `profile75.py`, the script that drives the SolidWorks playback (Cam timer.SLDASM). See `motion.js`.
- It is a kinematic playback: it shows intended motion and timing, not spring force or friction.

Files: `index.html` (page), `motion.js` (motion law), `model.json` (meshes), `three.min.js` + `OrbitControls.js` (three.js r147, MIT licence).
