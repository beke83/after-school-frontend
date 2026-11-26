// js/home-data.js — the fixed text shown on the home page (index.html).
// Same idea as products.js in our labs: plain arrays, loaded with <script src="js/home-data.js">
// before the page's Vue app, which puts them into data(). Not lesson data — that comes from the API.

// "How it works" steps (rendered with v-for). featured: true = the highlighted card.
let stepsArray = [
  { title: 'Pick a lesson', text: 'Browse maths, music, coding, sport and more.',  icon: 'fa-magnifying-glass', tag: 'browse', colour: 'red' },
  { title: 'Add to cart',   text: 'Every class has 5 spaces — add one per child.', icon: 'fa-cart-plus',        tag: 'choose', colour: 'yellow' },
  { title: 'Check out',     text: 'Just a name and phone number. No account.',      icon: 'fa-circle-check',     tag: 'booked', colour: 'green', featured: true }
];

// "Popular subjects" grid. colour picks the tag/icon colour; featured: true = highlighted card.
let subjectsArray = [
  { name: 'Maths',    icon: 'fa-calculator',   colour: 'yellow', blurb: 'Times tables to GCSE prep.' },
  { name: 'English',  icon: 'fa-book-open',    colour: 'red',    blurb: 'Reading, writing and spelling.' },
  { name: 'Science',  icon: 'fa-flask',        colour: 'green',  blurb: 'Hands-on experiments.' },
  { name: 'Coding',   icon: 'fa-code',         colour: 'yellow', blurb: 'Scratch, Python and web.', featured: true },
  { name: 'Music',    icon: 'fa-music',        colour: 'red',    blurb: 'Piano, guitar and singing.' },
  { name: 'Art',      icon: 'fa-palette',      colour: 'green',  blurb: 'Drawing, painting, making.' },
  { name: 'Football', icon: 'fa-futbol',       colour: 'yellow', blurb: 'Skills, drills and matches.' },
  { name: 'Chess',    icon: 'fa-chess-knight', colour: 'red',    blurb: 'Think three moves ahead.' }
];

// The stats strip under the subjects.
let statsArray = [
  { value: '10+', label: 'subjects to choose from' },
  { value: '5',   label: 'spaces per class', featured: true },
  { value: '6',   label: 'local locations' }
];
