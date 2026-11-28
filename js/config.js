// js/config.js — the address of my Express API, set ONCE for the whole site.
// Every page loads this file with <script src="js/config.js"> before its Vue app,
// and every fetch() builds its URL from it, e.g. fetch(BASE_URL + "/lessons").
//
// To switch between my own computer and the live server, swap which line is commented out:
//   - local testing: my back-end running with "npm start" on port 3000
//   - live: the API deployed on Render (use this one before publishing to GitHub Pages)

// const BASE_URL = "https://M01115149-after-school.onrender.com";   // live (Render)
const BASE_URL = "http://localhost:3000";                            // local testing
