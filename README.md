# Classbar — After-School Lessons (Front-end)

A Vue 3 web app where parents and students browse, search, sort and book after-school lessons. Built for CST3144 Full Stack Development.

## Links

| What | Link |
|---|---|
| Live site (GitHub Pages) | `https://beke83.github.io/after-school-frontend/` *(placeholder — confirm once Pages is enabled)* |
| Front-end repository | https://github.com/beke83/after-school-frontend |
| Back-end repository | `https://github.com/beke83/<back-end-repo>` *(placeholder)* |
| Back-end API (Render) | `https://<your-app>.onrender.com` *(placeholder)* |

## Features

- **Lessons page** with 12 lessons shown as cards: subject, location, price, spaces left (5-dot indicator).
- **Search as you type** across subject, location, price and spaces.
- **Teacher filter**: a "Teacher" dropdown shows only the lessons that teacher teaches (`GET /teachers/:id/lessons`). Each card also shows its teacher.
- **Sorting** by subject, location, price or spaces, ascending or descending.
- **Add to cart.** Every lesson has 5 spaces. At 0 the "Add to cart" button stays visible but is disabled, and a red "Full" tag appears.
- **Shopping cart page** (same file, `page = 'cart'`): one row per lesson with quantity and line total, a − / + quantity counter, "Remove" for the whole lesson, and "You might also like" suggestions.
- **Checkout, on the cart page**: the total, **Name** and **Phone** (with a country code dropdown in the same box), an optional **Email** for the receipt, and a **"Checkout & Pay £X"** button (Paystack, **test mode**: test cards only, no real money). The button is always visible and is enabled once the name (letters only) and phone (digits only) are valid, checked with regular expressions. No account is needed. Logged-in users get their name and email filled in, and the order appears on My account. After paying, a confirmation shows the order number, total, amount charged and a **Download receipt (PDF)** link; the receipt is also emailed.
- **My account page** (`account.html`, logged in only): profile details, every order with its lessons, total, Paid/Unpaid status and a receipt download, and a Log out button. "Hi, name" in the navbar links to it.
- **Lesson details page** (`lesson.html?id=…`) with the syllabus, schedule, tutor, what to bring and related lessons. Lessons can be added to the cart there too.
- **About page** with the booking steps and an FAQ accordion.
- **Accounts** (optional: guests can browse and book):
  - **Sign up** with live validation and a password checklist.
  - **Email verification:** a 6-digit code typed into six boxes (it moves between boxes by itself and accepts a pasted code), with "Resend code" after 60 seconds.
  - **Log in and log out.**
  - **Forgot password** in three steps.
  - When logged in, the navbar greets you (linking to My account), and your name and email are filled in at checkout.
- **Admin area** (`admin.html`, admins only):
  - a dashboard with stats;
  - lessons: add, edit in the table, delete, and sort by column;
  - teachers, each with the lessons they teach;
  - all orders;
  - users: change roles and delete accounts.
- **Light and dark mode**: follows the device setting, can be switched in the navbar, and is remembered. There's no flash of the wrong theme on load.
- **Responsive**: phone menu, layouts for phone, tablet and desktop.
- The cart is kept in `localStorage`, so it survives a refresh and is shared between pages.

> **Data:** the lessons come from the Express API with `fetch()` and `async`/`await`:
> - `GET /lessons` is called in `created()`;
> - `GET /search?q=` runs the search as you type;
> - `POST /payments/initialize`, then `POST /orders`, then `PUT /lessons/:id`, then a reload of the lessons at checkout;
> - `GET /teachers` gives the tutor's name on the details page;
> - `GET /teachers/:id/lessons` when a teacher is picked;
> - `GET /auth/me` and `GET /orders/mine` fill the My account page.
>
> The API address (`BASE_URL`) is set once, in `js/config.js`, and every page loads it.

## Tech stack

| Technology | Used for |
|---|---|
| **Vue 3** (CDN, Options API) | All page logic: `data`, `computed`, `methods`, `watch`, lifecycle hooks, `v-for`, `v-if`, `v-show`, `v-model`, `v-on`, `v-bind` |
| **Tailwind CSS** (Play CDN) | Styling, with a custom colour palette and `darkMode: 'class'` |
| **Font Awesome 6** (cdnjs) | Icons |
| **Paystack Inline JS** (`js.paystack.co/v2/inline.js`) | The card payment pop-up on the lessons page (test mode). The secret key stays on the server. |
| **Google Fonts**: Inter, JetBrains Mono | Text and the small code-style labels |
| **fetch()** (built into the browser) | Calling the Express API with `async`/`await` |
| **localStorage** | Remembering the theme and the cart |
| **GitHub Pages** | Hosting |

There are **no build tools** (no npm, Vite, webpack or `.vue` files), **no Vue Router** and **no other JavaScript libraries** (no axios or jQuery). Every page is a plain `.html` file and all paths are relative, so the site works on GitHub Pages.

**Back-end** (separate repository): Node.js + **Express.js**, **MongoDB Atlas** with the native driver (no Mongoose), hosted on **Render**, tested with **Postman**.

## Folder structure

```
frontend/
├── index.html          Home page: hero, how it works, popular subjects, stats, call to action
├── lessons.html        Lessons: search, sort, lesson cards, cart view and checkout view
├── lesson.html         Details for one lesson (opened as lesson.html?id=<lesson _id>)
├── about.html          About Classbar: booking steps and FAQ
├── signup.html         Create an account
├── verify.html         Confirm the email with the 6-digit code
├── login.html          Log in
├── forgot-password.html Reset a forgotten password (3 steps)
├── account.html        My account: profile, my orders, log out (logged in only)
├── admin.html          Admin area (admins only)
├── js/               Loaded before each page's app (no page logic)
│   ├── config.js       BASE_URL: the API address for every page
│   ├── home-data.js    Steps, subjects and stats for index.html
│   ├── about-data.js   Steps and FAQs for about.html
│   └── lesson-details.js Syllabus, schedule etc. for lesson.html
├── css/
│   └── styles.css      Colour variables, shared components, dark-mode styles
├── images/
│   └── favicon.svg     Three-bar logo icon
└── README.md
```

Each page's Vue app is written inside that page, in a `<script>` at the bottom of `<body>`, after the Vue CDN script. The `js/` folder only holds fixed text (arrays), loaded with `<script src>` before the app, which uses them in `data()`.

## Run it locally

No install or build step is needed. The lessons come from the back-end, so it has to be running:
- **Your own back-end** (the current setting): start it with `npm start` in the back-end folder. `js/config.js` points at `http://localhost:3000`.
- **Live:** in `js/config.js`, comment out the localhost line and un-comment the Render line. It's one change, and every page follows.

**Option 1: open the file.** Double-click `index.html`. It opens in your browser, because all paths are relative.

**Option 2: use a small local server** (closer to how GitHub Pages serves it). From the `frontend` folder, run either:

```bash
python -m http.server 8000
# or
npx serve .
```

Then open http://localhost:8000.

To reset the demo (cart and booked spaces), open DevTools → Application → Local Storage and delete `classbar-cart` and `classbar-booked`.

## AI use declaration

AI tools were used to help with parts of this project. The full declaration (what was used, what for, and how the output was checked) is in [AI-DECLARATION.md](AI-DECLARATION.md).
