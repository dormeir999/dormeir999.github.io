# Dor Meir · Applied Data Scientist

[Portfolio](https://dormeir999.github.io/) · [Play The Red Cable](https://dormeir999.github.io/red-cable/) · [Public résumé](https://dormeir999.github.io/Dor-Meir-CV.pdf)

The portfolio covers my work on multilingual document protection, university admissions and retail forecasting. Each case study links to the corresponding stop in a 3D street.

## Explore the street

Open the game in a WebGL 2 browser. Use **WASD** to walk, the **arrow keys** to look, **E** to interact and **M** to open the map. **G** begins the guided tour. **P** and **N** move between stops. Try **B** and then **D** to dunk. On a phone, drag to look around and use the thumb pad to move.

The story and the one-minute film also work without WebGL. The street and its objects are illustrations. The document scanner and market examples use fictional data.

## Local preview

Run `python3 -m http.server 8080 --bind 127.0.0.1` from the root of this repository and open `http://127.0.0.1:8080/`. No build, access keys or backend are required.

GitHub Pages serves the root of the main branch. The playable build is self-contained in `red-cable/index.html`. The portfolio uses local Manrope, Instrument Serif and IBM Plex Mono fonts. Their licenses are in `assets/font-licenses.txt`. Three.js and game font licenses are included in the game HTML.
