# Three-minute timer: live 3D demo

Interactive playback of our RMIT OENG1272 three-minute mechanical timer (spring, gear train, balance-wheel escapement, cam-dropped bell hammer).

**Live page:** https://khiemhng0202.github.io/three-minute-timer-demo/

- Geometry comes from the team's STL exports and laser-cut gear DXFs, placed with the positions in "Parts at start.json". Bearings and screws are drawn from catalogue sizes.
- Motion follows the angle law in `profile75.py`, the script that drives the SolidWorks playback (Cam timer.SLDASM). See `motion.js`.
- It is a kinematic playback: it shows intended motion and timing, not spring force or friction.

Files: `index.html` (page), `motion.js` (motion law), `model.json` (meshes), `three.min.js` + `OrbitControls.js` (three.js r147, MIT licence).
