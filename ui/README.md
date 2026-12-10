# Kisan Lens

A browser-based prototype of a multilingual crop disease advisory experience for corn, potato, paddy, and tomato.

## Run locally

1. Install Node.js 18 or newer.
2. Open a terminal in this project folder and run:

   ```powershell
   node server.js
   ```

3. Open `http://localhost:8000` on this computer. The server also prints a same-Wi-Fi network address; open that address on another device connected to the same network. Allow access on private networks if Windows Firewall asks.

Press `Ctrl+C` in the terminal to stop the server. No npm packages or build step are needed. The server listens on the local network, so only run it on a trusted network. Device location in the store finder requires HTTPS or localhost; it will not work from a plain HTTP network address.

## Prototype behavior

- Choose a crop, add a JPG/PNG/WebP photo (up to 10 MB), and switch between English, Kannada, and Hindi.
- Open the separate Government Scheme Navigator to explore selected national agriculture programmes using a farmer profile. It provides official links, does not determine eligibility, and never collects or links bank details. Profile selections are processed in the browser and are not saved or sent to external sites.
- Select a sample condition to preview translated symptoms, prevention, and management guidance.
- View condition-specific general treatment steps and report a qualitative symptom severity; the estimate is user-selected, not derived from image analysis.
- Sample advisory history (crop, selected condition, self-reported extent, and time) is stored in this browser only and can be cleared.
- The photo preview is generated locally in the browser; it is not uploaded.
- View generic pesticide active-ingredient/formulation names in the treatment guidance only where an exact crop-and-target match appears in the official CIB&RC use table. Unmatched samples explicitly show that no exact match was verified; no brands or doses are given.
- The store map requests device location automatically on page load. The browser asks for permission, and approved coordinates are sent to Google Maps to find nearby shops. Automatic location requires HTTPS or localhost; there is no manual location fallback.

**This is not an AI diagnosis system yet.** The current build does not inspect image pixels, predict disease, or measure disease severity. Sample conditions and the severity category are selected manually and are explicitly labeled as examples. History records sample advisories, not confirmed detections. Do not use the advisory content as a substitute for local agricultural expertise.

The official crop-use reference is maintained by India's Directorate of Plant Protection, Quarantine & Storage. A listed use is not a diagnosis or local treatment recommendation: verify current registration, restrictions, and the exact product label, and ask a local KVK/agriculture officer before use. Google Maps results may be incomplete and do not confirm licensing or availability.

To enable real predictions, connect a validated model with a documented class-label mapping for each crop, then evaluate it on independent field images before presenting predictions or confidence scores.
