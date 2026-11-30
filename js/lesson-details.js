// js/lesson-details.js — extra text for the lesson details page (lesson.html).
// The lessons themselves (topic, location, price, space, icon) come from the API.
// These descriptions are NOT in MongoDB, so they live here, looked up by topic,
// e.g. lessonDetailsList['Maths']. Loaded with <script src="js/lesson-details.js"> before the Vue app.

// One entry per topic: summary, ages, day, time, weeks, syllabus, what to bring.
let lessonDetailsList = {
  Maths:    { summary: 'Build confidence with numbers through games, puzzles and plenty of practice.',
              ages: '7–11', day: 'Monday', time: '4:00–5:00pm', weeks: 10,
              syllabus: ['Times tables and mental maths', 'Fractions, decimals and percentages', 'Shapes, angles and measuring', 'Word problems step by step', 'Mini SATs-style quizzes'],
              bring: ['Pencil and ruler', 'A calculator (optional)'] },
  English:  { summary: 'Reading, writing and spelling sessions that make stories fun to tell.',
              ages: '6–11', day: 'Tuesday', time: '4:00–5:00pm', weeks: 10,
              syllabus: ['Reading for meaning', 'Spelling patterns and phonics', 'Grammar and punctuation', 'Creative story writing', 'Speaking with confidence'],
              bring: ['A reading book', 'Notebook and pen'] },
  Music:    { summary: 'Learn to read music and play your first songs on keyboard, guitar or voice.',
              ages: '7–14', day: 'Wednesday', time: '4:30–5:30pm', weeks: 12,
              syllabus: ['Rhythm and beat', 'Reading simple notation', 'Keyboard basics', 'Singing in tune', 'End-of-term mini concert'],
              bring: ['Water bottle', 'Own instrument (optional)'] },
  Art:      { summary: 'Drawing, painting and making — explore materials and find your style.',
              ages: '5–11', day: 'Thursday', time: '3:45–4:45pm', weeks: 8,
              syllabus: ['Sketching shapes and shading', 'Colour mixing with paint', 'Collage and mixed media', 'Clay modelling', 'Build a mini portfolio'],
              bring: ['An old T-shirt or apron'] },
  Coding:   { summary: 'From Scratch to Python — build games, animations and simple websites.',
              ages: '8–14', day: 'Monday', time: '4:30–6:00pm', weeks: 10,
              syllabus: ['Thinking like a programmer', 'Loops, conditions and variables', 'Make a game in Scratch', 'First steps in Python', 'Build a one-page website'],
              bring: ['Laptop (we can lend one)'] },
  Science:  { summary: 'Hands-on experiments that explain how the world around us works.',
              ages: '7–12', day: 'Friday', time: '4:00–5:00pm', weeks: 10,
              syllabus: ['Being a scientist: fair tests', 'Forces and magnets', 'Plants and the human body', 'Materials and changing states', 'Light, sound and electricity'],
              bring: ['Notebook', 'Clothes that can get messy'] },
  Chess:    { summary: 'Learn the rules, then the tactics — and think three moves ahead.',
              ages: '6–14', day: 'Wednesday', time: '4:00–5:00pm', weeks: 8,
              syllabus: ['How each piece moves', 'Opening principles', 'Tactics: forks and pins', 'Simple checkmates', 'Friendly club tournament'],
              bring: ['Nothing — boards provided'] },
  Football: { summary: 'Skills, drills and small-sided matches with qualified coaches.',
              ages: '6–12', day: 'Tuesday', time: '4:30–5:30pm', weeks: 10,
              syllabus: ['Warm-ups and fitness', 'Passing and first touch', 'Dribbling and shooting', 'Positions and teamwork', 'Weekly mini matches'],
              bring: ['Trainers or boots', 'Shin pads', 'Water bottle'] },
  Drama:    { summary: 'Games, improvisation and scripts that build confidence on and off stage.',
              ages: '7–14', day: 'Thursday', time: '4:30–5:45pm', weeks: 10,
              syllabus: ['Drama games and warm-ups', 'Voice and movement', 'Improvisation', 'Working with a script', 'Showcase for families'],
              bring: ['Comfortable clothes'] },
  Swimming: { summary: 'Small-group lessons for beginners and improvers in a heated pool.',
              ages: '5–11', day: 'Saturday', time: '9:00–9:45am', weeks: 10,
              syllabus: ['Water confidence and floating', 'Kicking and breathing', 'Front crawl', 'Backstroke', '25m swim badge'],
              bring: ['Swimsuit and towel', 'Goggles', 'Swim hat'] },
  French:   { summary: 'Speak, sing and play your way into French with a native speaker.',
              ages: '6–11', day: 'Friday', time: '4:00–5:00pm', weeks: 10,
              syllabus: ['Greetings and introductions', 'Numbers, colours and days', 'Food and ordering in a café', 'Family and hobbies', 'Short role-plays'],
              bring: ['Notebook and pen'] },
  Robotics: { summary: 'Design, build and code robots that move, sense and solve challenges.',
              ages: '9–14', day: 'Saturday', time: '10:00–11:30am', weeks: 12,
              syllabus: ['What makes a robot?', 'Motors, sensors and circuits', 'Block coding for robots', 'Team design challenge', 'Robot obstacle race'],
              bring: ['Nothing — kits provided'] }
};

// Used for a lesson that has no entry above (e.g. a new lesson added to the database later).
let defaultDetails = {
  summary: 'More details about this lesson are coming soon.',
  ages: '5–14', day: 'Weekday', time: 'After school', weeks: 10,
  syllabus: [], bring: []
};
