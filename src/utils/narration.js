// src/utils/narration.js
// Pedagogical narration scripts for PlaceValueQuest (Grade 2 Place Value)
// 1:1 Strict Parity with scripts/generate_audio.js and UI on-screen text

function say(text) { return { text, style: 'statement' }; }
function ask(text) { return { text, style: 'question' }; }
function cheer(text) { return { text, style: 'celebration' }; }
function emphasize(text) { return { text, style: 'emphasis' }; }
function think(text) { return { text, style: 'thinking' }; }
function celebrate(text) { return { text, style: 'celebration' }; }
function instruct(text) { return { text, style: 'instruction' }; }
function encourage(text) { return { text, style: 'encouragement' }; }

// ── 01. Intro Screen ────────────────────────────────────────────────────────
export function introNarration() {
  return [
    ask("Ready to explore numbers beyond 100?"),
    say("Join Leo and Maya on an adventure to master hundreds, tens, and ones through stories, interactive labs, and boss battles!"),
    think("Let's discover how place value builds every number up to 200."),
  ];
}

// ── 02. Wonder Phase ────────────────────────────────────────────────────────
export function wonderNarration() {
  return [
    ask("I have 1 hundred, 3 tens and 5 ones. What number am I?"),
    think("Let's think about this together."),
    emphasize("When we count past ninety-nine, we reach one hundred."),
    say("One hundred is a very special number. It is made of 10 tens!"),
  ];
}

// ── 03. Story Phase (4 Panels) ──────────────────────────────────────────────
export function storyNarration(panelIdx = 0) {
  switch (panelIdx) {
    case 0:
      return [
        say("Leo and Maya visited the sunny fresh fruit market with their class."),
        say("They saw a giant wooden crate packed with 100 sweet golden mangoes!"),
        emphasize("That is 10 rows of 10 mangoes = 100!"),
        say("10 tens make One Hundred!"),
      ];
    case 1:
      return [
        say("100 is a super special number!"),
        say("The friendly storekeeper showed Leo and Maya that 100 mangoes in a crate is the same as 10 tens."),
        emphasize("On our Place Value chart: 1 in the Hundreds place, 0 in Tens, and 0 in Ones!"),
      ];
    case 2:
      return [
        say("Then the storekeeper packed an order: 1 big crate of 100 mangoes, 4 bags of 10 mangoes, and 7 single mangoes."),
        emphasize("Together, they make: 1 hundred + 4 tens + 7 ones = 147!"),
        say("100 + 40 + 7 = 147!"),
      ];
    case 3:
      return [
        say("Place value works for all numbers!"),
        say("To compare 120 and 98, look at the hundreds place first."),
        emphasize("120 has 1 hundred, but 98 has 0 hundreds."),
        cheer("That is why 120 is always greater than 98!"),
      ];
    default:
      return [say("Let's continue our place value journey!")];
  }
}

// ── 04. Simulate Phase (4 Stations) ─────────────────────────────────────────
export function simStationIntro(stationIdx = 0) {
  switch (stationIdx) {
    case 0:
      return [
        instruct("Welcome to Station A: Base-10 Block Factory!"),
        say("Stamp Hundreds flats, Tens rods, and Ones cubes to build the target number."),
        think("Use the regrouping tool when you collect 10 ones or 10 tens!"),
      ];
    case 1:
      return [
        instruct("Welcome to Station B: Mystery Number Vault!"),
        say("Turn the Hundreds, Tens, and Ones dials to decode the mystery number clues."),
        think("Match the expanded form to crack open the treasure chest!"),
      ];
    case 2:
      return [
        instruct("Welcome to Station C: Balance Scale Comparison!"),
        say("Weigh two numbers on the balance scale."),
        ask("Compare the hundreds, tens, and ones to choose less than, greater than, or equal to!"),
      ];
    case 3:
      return [
        instruct("Welcome to Station D: Number Line Rocket Launch!"),
        say("Slide the rocket to the exact target number on the number line."),
        cheer("Position the rocket accurately to launch into space!"),
      ];
    default:
      return [say("Explore the simulation station!")];
  }
}

// ── 05. Play Phase ──────────────────────────────────────────────────────────
export function playQuestionNarration(questionText) {
  return [say(questionText)];
}

export function playCorrectNarration(streak = 1) {
  if (streak >= 10) return [celebrate("Unstoppable! 10 in a row! You are a Place Value Legend!")];
  if (streak >= 5)  return [celebrate("Incredible streak! 5 in a row! You're on fire!")];
  if (streak >= 3)  return [cheer("Spot on! 3 in a row! Bonus points unlocked!")];
  return [cheer("That's correct! Well done!")];
}

export function playWrongNarration() {
  return [
    encourage("Not quite, but you're learning!"),
    think("Look at each place value column carefully and try the next one!"),
  ];
}

export function playHint1Narration() {
  return [think("Here is a helpful clue! Check the first hint.")];
}

export function playHint2Narration() {
  return [think("Here is a deeper hint to guide you to the answer.")];
}

export function districtCompleteNarration() {
  return [
    celebrate("World Complete! You conquered all 10 questions in this world!"),
    cheer("Ready to challenge the boss or travel to the next world?"),
  ];
}

export function bossStartNarration() {
  return [
    emphasize("Boss Battle activated!"),
    say("Answer all challenge questions correctly to defeat the boss and claim your badge!"),
  ];
}

export function bossWinNarration() {
  return [
    celebrate("Victory! You defeated the boss and claimed your special badge!"),
    cheer("You are truly mastering Place Value!"),
  ];
}

// ── 06. Reflect Phase ───────────────────────────────────────────────────────
export function reflectNarration() {
  return [
    say("Welcome to the Reflection Phase!"),
    think("Let's review the key rules of place value, check your understanding, and see your scorecard."),
  ];
}

export function reflectCompleteNarration() {
  return [
    celebrate("Outstanding work! You have mastered Grade 2 Place Value to 200!"),
    cheer("You've earned your Grand Master Trophy!"),
  ];
}
