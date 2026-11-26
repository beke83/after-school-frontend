// js/about-data.js — the fixed text shown on the About page (about.html).
// Same idea as products.js in our labs: plain arrays, loaded with <script src="js/about-data.js">
// before the page's Vue app, which puts them into data().

// "How booking works" steps. The last one is the featured card.
let aboutStepsArray = [
  { id: 1, title: 'Browse',      icon: 'fa-magnifying-glass', text: 'Search and sort lessons by subject, location, price or spaces.' },
  { id: 2, title: 'Add to cart', icon: 'fa-cart-plus',        text: 'Add one space per child. Every class has 5 spaces.' },
  { id: 3, title: 'Check out',   icon: 'fa-lock',             text: 'Just a name and phone number — no account needed.' },
  { id: 4, title: 'Attend',      icon: 'fa-flag-checkered',   text: 'Turn up after school and enjoy the lesson.' }
];

// FAQ items. `open` says whether the answer is showing; all start closed.
let faqsArray = [
  { id: 1, open: false, question: 'How many spaces per lesson?',
    answer: 'Every lesson has 5 spaces, so groups stay small and every child gets attention. When they are gone, the lesson shows as "Full".' },
  { id: 2, open: false, question: 'Can I book more than one space?',
    answer: 'Yes. Click "Add to cart" once for each child — two children in Maths means adding Maths twice. You can also book several different lessons in one checkout.' },
  { id: 3, open: false, question: 'How do I cancel?',
    answer: 'Call us on the number in your confirmation at least 48 hours before the first lesson and we will free up your space.' },
  { id: 4, open: false, question: 'Where are lessons held?',
    answer: 'At 6 local venues: Hendon, Colindale, Brent Cross, Golders Green, Mill Hill and Edgware. Each lesson card shows its location.' },
  { id: 5, open: false, question: 'How do I pay?',
    answer: 'You reserve your space online with just a name and phone number, then pay at the first lesson. Online payment is coming soon.' },
  { id: 6, open: false, question: 'Who teaches the lessons?',
    answer: 'Experienced, DBS-checked tutors and coaches who specialise in their subject. You can see each tutor on the lesson details page.' }
];
