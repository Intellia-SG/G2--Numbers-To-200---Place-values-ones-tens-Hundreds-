// src/data/questionBank.js
// 100 Comprehensive Questions for PlaceValueQuest across 10 Themed Worlds (Grade 2 Math)

export const DISTRICTS = [
  { id: 0, name: 'Tens & Ones Village',  icon: '🏡', boss: { name: 'Digit Dragon',     emoji: '🐲', reward: 'Tens & Ones Badge 🏡' } },
  { id: 1, name: 'The Hundred Crate',    icon: '📦', boss: { name: 'Crate Captain',    emoji: '📦', reward: 'Century Master Badge 📦' } },
  { id: 2, name: 'Place Value Palace',   icon: '🏰', boss: { name: 'Chart Champion',   emoji: '🏰', reward: 'Place Chart Star 🏰' } },
  { id: 3, name: 'Expanded Form Forest', icon: '🌲', boss: { name: 'Expanded Enchanter', emoji: '🧙', reward: 'Expansion Wizard 🌲' } },
  { id: 4, name: 'Mystery Number Cave',  icon: '🗝️', boss: { name: 'Riddle Sphinx',    emoji: '🦁', reward: 'Decoder Hero 🗝️' } },
  { id: 5, name: 'Greater or Less Lagoon',icon: '⚖️', boss: { name: 'Scale Sentinel',  emoji: '⚖️', reward: 'Balance Champion ⚖️' } },
  { id: 6, name: 'Number Line Orbit',    icon: '🚀', boss: { name: 'Cosmic Cruiser',   emoji: '🚀', reward: 'Navigator Badge 🚀' } },
  { id: 7, name: 'Trading Tower',        icon: '🔄', boss: { name: 'Bundle Beast',     emoji: '🦍', reward: 'Regrouping Master 🔄' } },
  { id: 8, name: 'Factory & Shop Mart',  icon: '🏭', boss: { name: 'Master Maker',     emoji: '🏭', reward: 'Factory Genius 🏭' } },
  { id: 9, name: 'Grand Place Arena',    icon: '👑', boss: { name: 'Place Value King', emoji: '👑', reward: 'Grand Master Crown 👑' } },
];

const RAW_QUESTIONS = [
  // ── WORLD 0: TENS & ONES VILLAGE (Questions 1 - 10) ────────────────────────
  {
    id: 1, districtId: 0, category: 'COUNT TENS & ONES', visual: 'blocks',
    questionText: "Leo has 4 ten-rods and 7 unit cubes. What number do they make?",
    options: ['47', '74', '407', '147'],
    correctAnswer: '47',
    explanation: "4 tens = 40, and 7 ones = 7. Adding them gives 40 + 7 = 47.",
    hint1: "Count the tens first: 10, 20, 30, 40...",
    hint2: "Now add 7 ones: 40 + 7 = 47.",
    visualData: { hundreds: 0, tens: 4, ones: 7, total: 47 }
  },
  {
    id: 2, districtId: 0, category: 'COUNT TENS & ONES', visual: 'blocks',
    questionText: "Maya counts 6 ten-rods and 3 unit cubes. What number is this?",
    options: ['63', '36', '603', '60'],
    correctAnswer: '63',
    explanation: "6 tens = 60, plus 3 ones = 63.",
    hint1: "6 tens make 60.",
    hint2: "60 + 3 = 63.",
    visualData: { hundreds: 0, tens: 6, ones: 3, total: 63 }
  },
  {
    id: 3, districtId: 0, category: 'PLACE VALUE', visual: 'chart',
    questionText: "In the number 85, what is the value of the digit 8?",
    options: ['80', '8', '800', '18'],
    correctAnswer: '80',
    explanation: "The digit 8 is in the tens place, so its value is 8 tens = 80.",
    hint1: "The 8 is in the tens place.",
    hint2: "8 tens = 80.",
    visualData: { hundreds: 0, tens: 8, ones: 5, total: 85 }
  },
  {
    id: 4, districtId: 0, category: 'PLACE VALUE', visual: 'chart',
    questionText: "In the number 92, what digit is in the ones place?",
    options: ['2', '9', '20', '90'],
    correctAnswer: '2',
    explanation: "In 92, 9 is in the tens place and 2 is in the ones place.",
    hint1: "The ones place is the rightmost digit.",
    hint2: "The rightmost digit in 92 is 2.",
    visualData: { hundreds: 0, tens: 9, ones: 2, total: 92 }
  },
  {
    id: 5, districtId: 0, category: 'BUILD NUMBER', visual: 'blocks',
    questionText: "Which collection of base-10 blocks makes 59?",
    options: ['5 tens and 9 ones', '9 tens and 5 ones', '5 hundreds and 9 ones', '5 tens and 0 ones'],
    correctAnswer: '5 tens and 9 ones',
    explanation: "5 tens (50) + 9 ones (9) = 59.",
    hint1: "59 has 5 in the tens place and 9 in the ones place.",
    hint2: "5 tens and 9 ones make 59.",
    visualData: { hundreds: 0, tens: 5, ones: 9, total: 59 }
  },
  {
    id: 6, districtId: 0, category: 'COUNT TENS & ONES', visual: 'blocks',
    questionText: "How many tens are needed to make 70?",
    options: ['7', '70', '17', '10'],
    correctAnswer: '7',
    explanation: "7 tens equal 70 (7 × 10 = 70).",
    hint1: "Count by 10s: 10, 20, 30, 40, 50, 60, 70.",
    hint2: "That is 7 tens.",
    visualData: { hundreds: 0, tens: 7, ones: 0, total: 70 }
  },
  {
    id: 7, districtId: 0, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "What is 30 + 8 in standard form?",
    options: ['38', '83', '308', '380'],
    correctAnswer: '38',
    explanation: "30 + 8 = 38.",
    hint1: "Put 3 in the tens place and 8 in the ones place.",
    hint2: "3 tens and 8 ones = 38.",
    visualData: { hundreds: 0, tens: 3, ones: 8, total: 38 }
  },
  {
    id: 8, districtId: 0, category: 'WORD PROBLEM', visual: 'blocks',
    questionText: "Sam baked 4 trays of 10 cookies and 6 single cookies. How many cookies in total?",
    options: ['46 cookies', '64 cookies', '40 cookies', '56 cookies'],
    correctAnswer: '46 cookies',
    explanation: "4 trays of 10 = 40 cookies. 40 + 6 single cookies = 46 cookies.",
    hint1: "4 trays of 10 = 40.",
    hint2: "40 + 6 = 46.",
    visualData: { hundreds: 0, tens: 4, ones: 6, total: 46 }
  },
  {
    id: 9, districtId: 0, category: 'COMPARE', visual: 'blocks',
    questionText: "Which is greater: 7 tens or 6 tens and 9 ones?",
    options: ['7 tens (70)', '6 tens and 9 ones (69)', 'They are equal', 'Neither'],
    correctAnswer: '7 tens (70)',
    explanation: "7 tens = 70. 6 tens and 9 ones = 69. 70 is greater than 69.",
    hint1: "7 tens is 70.",
    hint2: "6 tens and 9 ones is 69. 70 > 69.",
    visualData: { hundreds: 0, tens: 7, ones: 0, total: 70 }
  },
  {
    id: 10, districtId: 0, category: 'REVERT VALUE', visual: 'chart',
    questionText: "What number has 9 tens and 0 ones?",
    options: ['90', '9', '900', '19'],
    correctAnswer: '90',
    explanation: "9 tens and 0 ones = 90.",
    hint1: "9 in tens place, 0 in ones place.",
    hint2: "90.",
    visualData: { hundreds: 0, tens: 9, ones: 0, total: 90 }
  },

  // ── WORLD 1: THE HUNDRED CRATE (Questions 11 - 20) ──────────────────────────
  {
    id: 11, districtId: 1, category: 'MAKING 100', visual: 'blocks',
    questionText: "How many tens are in 1 hundred?",
    options: ['10 tens', '100 tens', '1 ten', '5 tens'],
    correctAnswer: '10 tens',
    explanation: "10 tens make 1 hundred (10 × 10 = 100).",
    hint1: "Count by tens up to 100.",
    hint2: "10, 20, 30, 40, 50, 60, 70, 80, 90, 100 — that is 10 tens.",
    visualData: { hundreds: 1, tens: 0, ones: 0, total: 100 }
  },
  {
    id: 12, districtId: 1, category: 'COUNT HUNDREDS', visual: 'blocks',
    questionText: "Leo sees 1 hundred flat and 2 unit cubes. What number is this?",
    options: ['102', '120', '12', '201'],
    correctAnswer: '102',
    explanation: "1 hundred, 0 tens, and 2 ones = 102.",
    hint1: "There is 1 hundred and 2 ones. Look at the tens place.",
    hint2: "0 tens means there is a 0 in the middle: 102.",
    visualData: { hundreds: 1, tens: 0, ones: 2, total: 102 }
  },
  {
    id: 13, districtId: 1, category: 'MAKING 100', visual: 'blocks',
    questionText: "If you have 8 tens, how many more tens do you need to make 100?",
    options: ['2 tens (20)', '3 tens (30)', '1 ten (10)', '8 tens (80)'],
    correctAnswer: '2 tens (20)',
    explanation: "8 tens + 2 tens = 10 tens = 100.",
    hint1: "8 + ? = 10 tens.",
    hint2: "8 + 2 = 10, so 2 more tens are needed.",
    visualData: { hundreds: 1, tens: 0, ones: 0, total: 100 }
  },
  {
    id: 14, districtId: 1, category: 'COUNT HUNDREDS', visual: 'blocks',
    questionText: "What number is shown by 1 hundred flat and 3 ten-rods?",
    options: ['130', '103', '310', '13'],
    correctAnswer: '130',
    explanation: "1 hundred (100) + 3 tens (30) = 130.",
    hint1: "1 hundred is 100.",
    hint2: "3 tens is 30. 100 + 30 = 130.",
    visualData: { hundreds: 1, tens: 3, ones: 0, total: 130 }
  },
  {
    id: 15, districtId: 1, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "What is 100 + 10 equal to?",
    options: ['110', '101', '111', '10010'],
    correctAnswer: '110',
    explanation: "100 + 10 = 110 (one hundred ten).",
    hint1: "1 hundred and 1 ten.",
    hint2: "110.",
    visualData: { hundreds: 1, tens: 1, ones: 0, total: 110 }
  },
  {
    id: 16, districtId: 1, category: 'COUNT HUNDREDS', visual: 'blocks',
    questionText: "How many ones make 1 hundred?",
    options: ['100 ones', '10 ones', '1000 ones', '50 ones'],
    correctAnswer: '100 ones',
    explanation: "100 single units (ones) equal 1 hundred.",
    hint1: "1 hundred is 100 individual cubes.",
    hint2: "100 ones.",
    visualData: { hundreds: 1, tens: 0, ones: 0, total: 100 }
  },
  {
    id: 17, districtId: 1, category: 'NUMBER AFTER', visual: 'chart',
    questionText: "What number comes immediately after 99?",
    options: ['100', '101', '90', '110'],
    correctAnswer: '100',
    explanation: "99 + 1 = 100. One hundred comes directly after 99.",
    hint1: "Add 1 to 99.",
    hint2: "99 + 1 = 100.",
    visualData: { hundreds: 1, tens: 0, ones: 0, total: 100 }
  },
  {
    id: 18, districtId: 1, category: 'COUNT HUNDREDS', visual: 'blocks',
    questionText: "What number is shown by 1 hundred flat, 0 tens, and 8 ones?",
    options: ['108', '180', '18', '801'],
    correctAnswer: '108',
    explanation: "1 hundred, 0 tens, and 8 ones = 108.",
    hint1: "Remember the 0 in the tens place.",
    hint2: "1 hundred + 8 ones = 108.",
    visualData: { hundreds: 1, tens: 0, ones: 8, total: 108 }
  },
  {
    id: 19, districtId: 1, category: 'MAKING 100', visual: 'blocks',
    questionText: "Maya has 5 tens and Sam has 5 tens. Together they have:",
    options: ['1 hundred (100)', '50', '55', '10'],
    correctAnswer: '1 hundred (100)',
    explanation: "5 tens (50) + 5 tens (50) = 10 tens = 100.",
    hint1: "5 tens + 5 tens = 10 tens.",
    hint2: "10 tens = 1 hundred (100).",
    visualData: { hundreds: 1, tens: 0, ones: 0, total: 100 }
  },
  {
    id: 20, districtId: 1, category: 'COUNT HUNDREDS', visual: 'chart',
    questionText: "Which number is read as 'one hundred five'?",
    options: ['105', '150', '115', '501'],
    correctAnswer: '105',
    explanation: "105 = one hundred five.",
    hint1: "1 hundred and 5 ones (0 tens).",
    hint2: "105.",
    visualData: { hundreds: 1, tens: 0, ones: 5, total: 105 }
  },

  // ── WORLD 2: PLACE VALUE PALACE (Questions 21 - 30) ─────────────────────────
  {
    id: 21, districtId: 2, category: 'PLACE VALUE CHART', visual: 'chart',
    questionText: "In the number 147, what digit is in the hundreds place?",
    options: ['1', '4', '7', '100'],
    correctAnswer: '1',
    explanation: "In 147: 1 is Hundreds, 4 is Tens, 7 is Ones.",
    hint1: "The leftmost digit in a 3-digit number is the hundreds place.",
    hint2: "The hundreds digit is 1.",
    visualData: { hundreds: 1, tens: 4, ones: 7, total: 147 }
  },
  {
    id: 22, districtId: 2, category: 'PLACE VALUE CHART', visual: 'chart',
    questionText: "In the number 163, what is the value of the digit 6?",
    options: ['60', '6', '600', '16'],
    correctAnswer: '60',
    explanation: "The digit 6 is in the tens place, so its value is 6 tens = 60.",
    hint1: "6 is in the tens place.",
    hint2: "6 tens = 60.",
    visualData: { hundreds: 1, tens: 6, ones: 3, total: 163 }
  },
  {
    id: 23, districtId: 2, category: 'PLACE VALUE CHART', visual: 'chart',
    questionText: "In the number 189, what is the value of the digit 1?",
    options: ['100', '10', '1', '180'],
    correctAnswer: '100',
    explanation: "The digit 1 is in the hundreds place, so its value is 100.",
    hint1: "The 1 represents 1 hundred.",
    hint2: "Value = 100.",
    visualData: { hundreds: 1, tens: 8, ones: 9, total: 189 }
  },
  {
    id: 24, districtId: 2, category: 'PLACE VALUE CHART', visual: 'blocks',
    questionText: "What number has 1 hundred, 5 tens, and 4 ones?",
    options: ['154', '145', '514', '541'],
    correctAnswer: '154',
    explanation: "1 hundred + 5 tens + 4 ones = 154.",
    hint1: "Hundreds = 1, Tens = 5, Ones = 4.",
    hint2: "154.",
    visualData: { hundreds: 1, tens: 5, ones: 4, total: 154 }
  },
  {
    id: 25, districtId: 2, category: 'PLACE VALUE CHART', visual: 'chart',
    questionText: "In 170, what digit is in the ones place?",
    options: ['0', '7', '1', '70'],
    correctAnswer: '0',
    explanation: "In 170, the ones digit is 0.",
    hint1: "Look at the rightmost position.",
    hint2: "The ones digit is 0.",
    visualData: { hundreds: 1, tens: 7, ones: 0, total: 170 }
  },
  {
    id: 26, districtId: 2, category: 'BUILD NUMBER', visual: 'blocks',
    questionText: "What number is 1 hundred flat, 9 ten-rods, and 9 unit cubes?",
    options: ['199', '190', '991', '109'],
    correctAnswer: '199',
    explanation: "100 + 90 + 9 = 199.",
    hint1: "1 hundred, 9 tens, 9 ones.",
    hint2: "199.",
    visualData: { hundreds: 1, tens: 9, ones: 9, total: 199 }
  },
  {
    id: 27, districtId: 2, category: 'PLACE VALUE CHART', visual: 'chart',
    questionText: "In which number does the digit 5 have a value of 50?",
    options: ['152', '125', '105', '512'],
    correctAnswer: '152',
    explanation: "In 152, the 5 is in the tens place (5 tens = 50).",
    hint1: "Look for 5 in the tens column (the middle digit).",
    hint2: "152 has 5 tens.",
    visualData: { hundreds: 1, tens: 5, ones: 2, total: 152 }
  },
  {
    id: 28, districtId: 2, category: 'PLACE VALUE CHART', visual: 'chart',
    questionText: "In which number does the digit 4 have a value of 4?",
    options: ['134', '143', '140', '413'],
    correctAnswer: '134',
    explanation: "In 134, the 4 is in the ones place (value = 4).",
    hint1: "Look for 4 in the ones place (the rightmost digit).",
    hint2: "In 134, 4 is in the ones place.",
    visualData: { hundreds: 1, tens: 3, ones: 4, total: 134 }
  },
  {
    id: 29, districtId: 2, category: 'BUILD NUMBER', visual: 'blocks',
    questionText: "What number is made of 1 hundred and 8 tens?",
    options: ['180', '108', '810', '18'],
    correctAnswer: '180',
    explanation: "1 hundred (100) + 8 tens (80) + 0 ones = 180.",
    hint1: "1 in hundreds, 8 in tens, 0 in ones.",
    hint2: "180.",
    visualData: { hundreds: 1, tens: 8, ones: 0, total: 180 }
  },
  {
    id: 30, districtId: 2, category: 'PLACE VALUE CHART', visual: 'chart',
    questionText: "What is the standard form of 'one hundred seventy-six'?",
    options: ['176', '167', '761', '1706'],
    correctAnswer: '176',
    explanation: "One hundred seventy-six = 176.",
    hint1: "1 hundred, 7 tens, 6 ones.",
    hint2: "176.",
    visualData: { hundreds: 1, tens: 7, ones: 6, total: 176 }
  },

  // ── WORLD 3: EXPANDED FORM FOREST (Questions 31 - 40) ───────────────────────
  {
    id: 31, districtId: 3, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "What is the expanded form of 135?",
    options: ['100 + 30 + 5', '10 + 30 + 5', '100 + 3 + 5', '100 + 35'],
    correctAnswer: '100 + 30 + 5',
    explanation: "135 has 1 hundred (100), 3 tens (30), and 5 ones (5).",
    hint1: "Break 135 into hundreds, tens, and ones.",
    hint2: "100 + 30 + 5.",
    visualData: { hundreds: 1, tens: 3, ones: 5, total: 135 }
  },
  {
    id: 32, districtId: 3, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "What number is 100 + 60 + 2?",
    options: ['162', '126', '612', '1062'],
    correctAnswer: '162',
    explanation: "100 + 60 + 2 = 162.",
    hint1: "Combine the parts: 100, 60, and 2.",
    hint2: "162.",
    visualData: { hundreds: 1, tens: 6, ones: 2, total: 162 }
  },
  {
    id: 33, districtId: 3, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "What is the expanded form of 109?",
    options: ['100 + 9', '100 + 90', '10 + 9', '100 + 0 + 90'],
    correctAnswer: '100 + 9',
    explanation: "109 = 100 + 0 tens + 9 ones = 100 + 9.",
    hint1: "There are 0 tens, so we write 100 + 9.",
    hint2: "100 + 9 = 109.",
    visualData: { hundreds: 1, tens: 0, ones: 9, total: 109 }
  },
  {
    id: 34, districtId: 3, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "What number is 100 + 40?",
    options: ['140', '104', '14', '410'],
    correctAnswer: '140',
    explanation: "100 + 40 = 140.",
    hint1: "1 hundred and 4 tens.",
    hint2: "140.",
    visualData: { hundreds: 1, tens: 4, ones: 0, total: 140 }
  },
  {
    id: 35, districtId: 3, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "Complete the expanded form: 184 = 100 + ___ + 4",
    options: ['80', '8', '800', '18'],
    correctAnswer: '80',
    explanation: "184 = 100 + 80 + 4. The missing tens value is 80.",
    hint1: "The tens digit is 8.",
    hint2: "8 tens = 80.",
    visualData: { hundreds: 1, tens: 8, ones: 4, total: 184 }
  },
  {
    id: 36, districtId: 3, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "Complete the expanded form: 197 = ___ + 90 + 7",
    options: ['100', '10', '1', '190'],
    correctAnswer: '100',
    explanation: "197 = 100 + 90 + 7. The missing hundreds value is 100.",
    hint1: "The hundreds digit is 1.",
    hint2: "1 hundred = 100.",
    visualData: { hundreds: 1, tens: 9, ones: 7, total: 197 }
  },
  {
    id: 37, districtId: 3, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "What is the expanded form of 118?",
    options: ['100 + 10 + 8', '100 + 1 + 8', '10 + 10 + 8', '100 + 18'],
    correctAnswer: '100 + 10 + 8',
    explanation: "118 = 100 + 10 + 8.",
    hint1: "1 hundred (100) + 1 ten (10) + 8 ones (8).",
    hint2: "100 + 10 + 8.",
    visualData: { hundreds: 1, tens: 1, ones: 8, total: 118 }
  },
  {
    id: 38, districtId: 3, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "Which number is equal to 100 + 70 + 3?",
    options: ['173', '137', '713', '1730'],
    correctAnswer: '173',
    explanation: "100 + 70 + 3 = 173.",
    hint1: "1 in hundreds, 7 in tens, 3 in ones.",
    hint2: "173.",
    visualData: { hundreds: 1, tens: 7, ones: 3, total: 173 }
  },
  {
    id: 39, districtId: 3, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "Complete the expanded form: 150 = 100 + ___",
    options: ['50', '5', '500', '15'],
    correctAnswer: '50',
    explanation: "150 = 100 + 50.",
    hint1: "5 tens = 50.",
    hint2: "100 + 50 = 150.",
    visualData: { hundreds: 1, tens: 5, ones: 0, total: 150 }
  },
  {
    id: 40, districtId: 3, category: 'EXPANDED FORM', visual: 'chart',
    questionText: "What is 100 + 80 + 8 in standard form?",
    options: ['188', '180', '881', '1088'],
    correctAnswer: '188',
    explanation: "100 + 80 + 8 = 188.",
    hint1: "1 hundred, 8 tens, 8 ones.",
    hint2: "188.",
    visualData: { hundreds: 1, tens: 8, ones: 8, total: 188 }
  },

  // ── WORLD 4: MYSTERY NUMBER CAVE (Questions 41 - 50) ────────────────────────
  {
    id: 41, districtId: 4, category: 'MYSTERY RIDDLE', visual: 'blocks',
    questionText: "Riddle: I have 1 hundred, 2 tens, and 6 ones. What number am I?",
    options: ['126', '162', '216', '621'],
    correctAnswer: '126',
    explanation: "1 hundred (100) + 2 tens (20) + 6 ones (6) = 126.",
    hint1: "Put 1 in hundreds, 2 in tens, 6 in ones.",
    hint2: "126.",
    visualData: { hundreds: 1, tens: 2, ones: 6, total: 126 }
  },
  {
    id: 42, districtId: 4, category: 'MYSTERY RIDDLE', visual: 'chart',
    questionText: "Riddle: I am greater than 140 but less than 145. My ones digit is 3. What number am I?",
    options: ['143', '142', '144', '134'],
    correctAnswer: '143',
    explanation: "Between 140 and 145 with a ones digit of 3 is 143.",
    hint1: "Numbers between 140 and 145 are: 141, 142, 143, 144.",
    hint2: "The only one ending in 3 is 143.",
    visualData: { hundreds: 1, tens: 4, ones: 3, total: 143 }
  },
  {
    id: 43, districtId: 4, category: 'MYSTERY RIDDLE', visual: 'blocks',
    questionText: "Riddle: I have 1 hundred, 0 tens, and 7 ones. What number am I?",
    options: ['107', '170', '17', '701'],
    correctAnswer: '107',
    explanation: "1 hundred + 0 tens + 7 ones = 107.",
    hint1: "There are 0 tens, so place 0 in the middle.",
    hint2: "107.",
    visualData: { hundreds: 1, tens: 0, ones: 7, total: 107 }
  },
  {
    id: 44, districtId: 4, category: 'MYSTERY RIDDLE', visual: 'chart',
    questionText: "Riddle: My hundreds digit is 1, tens digit is 9, and ones digit is 4. What number am I?",
    options: ['194', '149', '914', '491'],
    correctAnswer: '194',
    explanation: "1 in hundreds, 9 in tens, 4 in ones = 194.",
    hint1: "Hundreds = 1, Tens = 9, Ones = 4.",
    hint2: "194.",
    visualData: { hundreds: 1, tens: 9, ones: 4, total: 194 }
  },
  {
    id: 45, districtId: 4, category: 'MYSTERY RIDDLE', visual: 'chart',
    questionText: "Riddle: I am 10 more than 155. What number am I?",
    options: ['165', '145', '156', '175'],
    correctAnswer: '165',
    explanation: "155 + 10 = 165 (the tens digit increases by 1).",
    hint1: "Add 1 to the tens digit in 155.",
    hint2: "5 tens + 1 ten = 6 tens → 165.",
    visualData: { hundreds: 1, tens: 6, ones: 5, total: 165 }
  },
  {
    id: 46, districtId: 4, category: 'MYSTERY RIDDLE', visual: 'chart',
    questionText: "Riddle: I am 10 less than 180. What number am I?",
    options: ['170', '190', '179', '160'],
    correctAnswer: '170',
    explanation: "180 − 10 = 170 (the tens digit decreases from 8 to 7).",
    hint1: "Subtract 1 ten from 8 tens.",
    hint2: "8 tens − 1 ten = 7 tens → 170.",
    visualData: { hundreds: 1, tens: 7, ones: 0, total: 170 }
  },
  {
    id: 47, districtId: 4, category: 'MYSTERY RIDDLE', visual: 'chart',
    questionText: "Riddle: I am 1 more than 169. What number am I?",
    options: ['170', '168', '179', '160'],
    correctAnswer: '170',
    explanation: "169 + 1 = 170.",
    hint1: "9 ones + 1 one = 1 ten.",
    hint2: "6 tens becomes 7 tens → 170.",
    visualData: { hundreds: 1, tens: 7, ones: 0, total: 170 }
  },
  {
    id: 48, districtId: 4, category: 'MYSTERY RIDDLE', visual: 'blocks',
    questionText: "Riddle: I have 1 hundred and 15 ones. What number am I?",
    options: ['115', '150', '151', '105'],
    correctAnswer: '115',
    explanation: "1 hundred (100) + 15 ones (15) = 115 (or 1 hundred, 1 ten, 5 ones).",
    hint1: "15 ones = 1 ten and 5 ones.",
    hint2: "100 + 10 + 5 = 115.",
    visualData: { hundreds: 1, tens: 1, ones: 5, total: 115 }
  },
  {
    id: 49, districtId: 4, category: 'MYSTERY RIDDLE', visual: 'chart',
    questionText: "Riddle: I have 1 hundred, equal tens and ones, and my tens digit is 3. What number am I?",
    options: ['133', '130', '103', '313'],
    correctAnswer: '133',
    explanation: "Hundreds = 1, Tens = 3, Ones = 3 → 133.",
    hint1: "Both tens and ones digits are 3.",
    hint2: "133.",
    visualData: { hundreds: 1, tens: 3, ones: 3, total: 133 }
  },
  {
    id: 50, districtId: 4, category: 'MYSTERY RIDDLE', visual: 'chart',
    questionText: "Riddle: I am 100 more than 75. What number am I?",
    options: ['175', '157', '750', '1075'],
    correctAnswer: '175',
    explanation: "75 + 100 = 175.",
    hint1: "Add 1 to the hundreds place of 75.",
    hint2: "100 + 75 = 175.",
    visualData: { hundreds: 1, tens: 7, ones: 5, total: 175 }
  },

  // ── WORLD 5: GREATER OR LESS LAGOON (Questions 51 - 60) ─────────────────────
  {
    id: 51, districtId: 5, category: 'COMPARE NUMBERS', visual: 'chart',
    questionText: "Which statement is true comparing 145 and 138?",
    options: ['145 > 138', '145 < 138', '145 = 138', '138 > 145'],
    correctAnswer: '145 > 138',
    explanation: "Both numbers have 1 hundred. Compare tens: 4 tens is greater than 3 tens, so 145 > 138.",
    hint1: "Hundreds are the same (1). Compare the tens: 4 vs 3.",
    hint2: "4 tens > 3 tens, so 145 is greater (>).",
    visualData: { hundreds: 1, tens: 4, ones: 5, total: 145 }
  },
  {
    id: 52, districtId: 5, category: 'COMPARE NUMBERS', visual: 'chart',
    questionText: "Which symbol makes this statement true: 120 ___ 98?",
    options: ['>', '<', '=', '+'],
    correctAnswer: '>',
    explanation: "120 has 1 hundred, while 98 has 0 hundreds. Therefore, 120 > 98.",
    hint1: "Compare the hundreds place first.",
    hint2: "120 has 1 hundred, 98 has none. 120 > 98.",
    visualData: { hundreds: 1, tens: 2, ones: 0, total: 120 }
  },
  {
    id: 53, districtId: 5, category: 'COMPARE NUMBERS', visual: 'chart',
    questionText: "Which symbol makes this true: 167 ___ 176?",
    options: ['<', '>', '=', '-'],
    correctAnswer: '<',
    explanation: "Both have 1 hundred. In tens: 6 tens is less than 7 tens. So 167 < 176.",
    hint1: "Compare the tens digit: 6 tens vs 7 tens.",
    hint2: "6 < 7, so 167 < 176.",
    visualData: { hundreds: 1, tens: 6, ones: 7, total: 167 }
  },
  {
    id: 54, districtId: 5, category: 'ORDER NUMBERS', visual: 'chart',
    questionText: "Which number is the greatest?",
    options: ['182', '128', '180', '179'],
    correctAnswer: '182',
    explanation: "182 has 1 hundred, 8 tens, and 2 ones, which is greater than 180, 179, and 128.",
    hint1: "Look at the tens first: 182 and 180 have 8 tens.",
    hint2: "Compare ones: 182 has 2 ones, 180 has 0 ones. 182 is greatest.",
    visualData: { hundreds: 1, tens: 8, ones: 2, total: 182 }
  },
  {
    id: 55, districtId: 5, category: 'ORDER NUMBERS', visual: 'chart',
    questionText: "Which number is the smallest?",
    options: ['105', '150', '115', '151'],
    correctAnswer: '105',
    explanation: "105 has 0 tens, while the others have 1 or 5 tens. 105 is the smallest.",
    hint1: "Compare tens: 105 has 0 tens.",
    hint2: "105 is smaller than 115, 150, and 151.",
    visualData: { hundreds: 1, tens: 0, ones: 5, total: 105 }
  },
  {
    id: 56, districtId: 5, category: 'COMPARE NUMBERS', visual: 'chart',
    questionText: "Which is equal to 100 + 50 + 4?",
    options: ['154', '145', '150', '105'],
    correctAnswer: '154',
    explanation: "100 + 50 + 4 = 154.",
    hint1: "Add the three parts together.",
    hint2: "154.",
    visualData: { hundreds: 1, tens: 5, ones: 4, total: 154 }
  },
  {
    id: 57, districtId: 5, category: 'ORDER NUMBERS', visual: 'chart',
    questionText: "Order these numbers from least to greatest: 132, 119, 154",
    options: ['119, 132, 154', '154, 132, 119', '119, 154, 132', '132, 119, 154'],
    correctAnswer: '119, 132, 154',
    explanation: "119 (1 ten) < 132 (3 tens) < 154 (5 tens).",
    hint1: "Compare the tens digits: 1, 3, 5.",
    hint2: "Least to greatest: 119, 132, 154.",
    visualData: { hundreds: 1, tens: 1, ones: 9, total: 119 }
  },
  {
    id: 58, districtId: 5, category: 'COMPARE NUMBERS', visual: 'chart',
    questionText: "Which number makes this true: 160 < ___ < 165?",
    options: ['163', '159', '166', '170'],
    correctAnswer: '163',
    explanation: "163 is between 160 and 165.",
    hint1: "The number must be greater than 160 and smaller than 165.",
    hint2: "163 fits between 160 and 165.",
    visualData: { hundreds: 1, tens: 6, ones: 3, total: 163 }
  },
  {
    id: 59, districtId: 5, category: 'COMPARE NUMBERS', visual: 'chart',
    questionText: "Which statement is false?",
    options: ['109 > 190', '156 > 152', '180 < 185', '199 > 198'],
    correctAnswer: '109 > 190',
    explanation: "109 has 0 tens and 190 has 9 tens, so 109 < 190. The statement 109 > 190 is FALSE.",
    hint1: "Check 109 vs 190. Does 109 have more tens than 190?",
    hint2: "109 has 0 tens, 190 has 9 tens. 109 > 190 is false.",
    visualData: { hundreds: 1, tens: 0, ones: 9, total: 109 }
  },
  {
    id: 60, districtId: 5, category: 'COMPARE NUMBERS', visual: 'chart',
    questionText: "What symbol belongs in the box: 100 + 40 ___ 100 + 4?",
    options: ['>', '<', '=', '+'],
    correctAnswer: '>',
    explanation: "100 + 40 = 140. 100 + 4 = 104. 140 > 104.",
    hint1: "140 vs 104.",
    hint2: "140 > 104.",
    visualData: { hundreds: 1, tens: 4, ones: 0, total: 140 }
  },

  // ── WORLD 6: NUMBER LINE ORBIT (Questions 61 - 70) ──────────────────────────
  {
    id: 61, districtId: 6, category: 'NUMBER LINE', visual: 'chart',
    questionText: "Which number is halfway between 100 and 120 on a number line?",
    options: ['110', '105', '115', '112'],
    correctAnswer: '110',
    explanation: "110 is exactly halfway between 100 and 120 (100 + 10 = 110).",
    hint1: "Find the middle of 100 and 120.",
    hint2: "110.",
    visualData: { hundreds: 1, tens: 1, ones: 0, total: 110 }
  },
  {
    id: 62, districtId: 6, category: 'NUMBER LINE', visual: 'chart',
    questionText: "On a number line counting by 10s: 140, 150, ___, 170. What is missing?",
    options: ['160', '155', '165', '180'],
    correctAnswer: '160',
    explanation: "Counting by 10s: 140, 150, 160, 170.",
    hint1: "Add 10 to 150.",
    hint2: "150 + 10 = 160.",
    visualData: { hundreds: 1, tens: 6, ones: 0, total: 160 }
  },
  {
    id: 63, districtId: 6, category: 'NUMBER LINE', visual: 'chart',
    questionText: "Is 164 closer to 160 or 170 on a number line?",
    options: ['160', '170', 'Exactly halfway', '180'],
    correctAnswer: '160',
    explanation: "164 is 4 units from 160 and 6 units from 170, so it is closer to 160.",
    hint1: "Look at the ones digit (4).",
    hint2: "4 is less than 5, so 164 is closer to 160.",
    visualData: { hundreds: 1, tens: 6, ones: 4, total: 164 }
  },
  {
    id: 64, districtId: 6, category: 'NUMBER LINE', visual: 'chart',
    questionText: "Is 187 closer to 180 or 190 on a number line?",
    options: ['190', '180', 'Exactly halfway', '200'],
    correctAnswer: '190',
    explanation: "187 has a ones digit of 7 (≥ 5), so it is closer to 190 (3 away vs 7 away).",
    hint1: "187 is 3 away from 190 and 7 away from 180.",
    hint2: "It is closer to 190.",
    visualData: { hundreds: 1, tens: 8, ones: 7, total: 187 }
  },
  {
    id: 65, districtId: 6, category: 'NUMBER LINE', visual: 'chart',
    questionText: "On a number line, what number is 5 units greater than 145?",
    options: ['150', '140', '155', '146'],
    correctAnswer: '150',
    explanation: "145 + 5 = 150.",
    hint1: "Count forward 5 from 145.",
    hint2: "145 + 5 = 150.",
    visualData: { hundreds: 1, tens: 5, ones: 0, total: 150 }
  },
  {
    id: 66, districtId: 6, category: 'NUMBER LINE', visual: 'chart',
    questionText: "What number comes 10 before 135?",
    options: ['125', '145', '130', '120'],
    correctAnswer: '125',
    explanation: "135 − 10 = 125.",
    hint1: "Subtract 1 from the tens digit (3 becomes 2).",
    hint2: "125.",
    visualData: { hundreds: 1, tens: 2, ones: 5, total: 125 }
  },
  {
    id: 67, districtId: 6, category: 'NUMBER LINE', visual: 'chart',
    questionText: "On a number line, which point is directly between 190 and 200?",
    options: ['195', '192', '198', '190'],
    correctAnswer: '195',
    explanation: "195 is the midpoint between 190 and 200.",
    hint1: "Halfway between 190 and 200 is 195.",
    hint2: "195.",
    visualData: { hundreds: 1, tens: 9, ones: 5, total: 195 }
  },
  {
    id: 68, districtId: 6, category: 'NUMBER LINE', visual: 'chart',
    questionText: "Counting forward by 2s: 112, 114, 116, ___. What comes next?",
    options: ['118', '120', '117', '119'],
    correctAnswer: '118',
    explanation: "116 + 2 = 118.",
    hint1: "Add 2 to 116.",
    hint2: "118.",
    visualData: { hundreds: 1, tens: 1, ones: 8, total: 118 }
  },
  {
    id: 69, districtId: 6, category: 'NUMBER LINE', visual: 'chart',
    questionText: "Counting backward by 10s: 200, 190, 180, ___. What comes next?",
    options: ['170', '160', '175', '190'],
    correctAnswer: '170',
    explanation: "180 − 10 = 170.",
    hint1: "Subtract 10 from 180.",
    hint2: "170.",
    visualData: { hundreds: 1, tens: 7, ones: 0, total: 170 }
  },
  {
    id: 70, districtId: 6, category: 'NUMBER LINE', visual: 'chart',
    questionText: "Between which two tens does the number 173 sit?",
    options: ['170 and 180', '160 and 170', '173 and 174', '100 and 200'],
    correctAnswer: '170 and 180',
    explanation: "173 is greater than 170 and less than 180, so it sits between 170 and 180.",
    hint1: "Look at the tens value: 17 tens = 170.",
    hint2: "170 and 180.",
    visualData: { hundreds: 1, tens: 7, ones: 3, total: 173 }
  },

  // ── WORLD 7: TRADING & REGROUPING TOWER (Questions 71 - 80) ────────────────
  {
    id: 71, districtId: 7, category: 'REGROUPING', visual: 'blocks',
    questionText: "If you have 10 one-unit cubes, you can trade them for:",
    options: ['1 ten-rod', '1 hundred flat', '2 ten-rods', '10 tens'],
    correctAnswer: '1 ten-rod',
    explanation: "10 ones regroup to make exactly 1 ten.",
    hint1: "10 ones = 1 ten.",
    hint2: "1 ten-rod.",
    visualData: { hundreds: 0, tens: 1, ones: 0, total: 10 }
  },
  {
    id: 72, districtId: 7, category: 'REGROUPING', visual: 'blocks',
    questionText: "If you have 10 ten-rods, you can trade them for:",
    options: ['1 hundred flat', '1 ten-rod', '100 hundred flats', '20 tens'],
    correctAnswer: '1 hundred flat',
    explanation: "10 tens regroup to make 1 hundred (10 × 10 = 100).",
    hint1: "10 tens = 100.",
    hint2: "1 hundred flat.",
    visualData: { hundreds: 1, tens: 0, ones: 0, total: 100 }
  },
  {
    id: 73, districtId: 7, category: 'REGROUPING', visual: 'blocks',
    questionText: "Leo has 1 hundred, 3 tens, and 14 ones. After trading 10 ones for 1 ten, he has:",
    options: ['1 hundred, 4 tens, 4 ones (144)', '1 hundred, 3 tens, 4 ones (134)', '1 hundred, 5 tens, 4 ones (154)', '144 tens'],
    correctAnswer: '1 hundred, 4 tens, 4 ones (144)',
    explanation: "14 ones = 1 ten + 4 ones. Add 1 ten to 3 tens = 4 tens. Total = 144.",
    hint1: "Trade 10 ones for 1 ten.",
    hint2: "3 tens + 1 ten = 4 tens, with 4 ones left = 144.",
    visualData: { hundreds: 1, tens: 4, ones: 4, total: 144 }
  },
  {
    id: 74, districtId: 7, category: 'REGROUPING', visual: 'blocks',
    questionText: "Maya has 14 tens. She trades 10 tens for 1 hundred. What does she have now?",
    options: ['1 hundred and 4 tens (140)', '14 hundreds (1400)', '4 hundreds and 1 ten', '104'],
    correctAnswer: '1 hundred and 4 tens (140)',
    explanation: "14 tens = 10 tens (1 hundred) + 4 tens (40) = 140.",
    hint1: "10 tens becomes 1 hundred.",
    hint2: "1 hundred and 4 tens = 140.",
    visualData: { hundreds: 1, tens: 4, ones: 0, total: 140 }
  },
  {
    id: 75, districtId: 7, category: 'REGROUPING', visual: 'blocks',
    questionText: "Which is another way to show 130?",
    options: ['13 tens', '3 hundreds and 1 ten', '1 hundred and 30 tens', '13 ones'],
    correctAnswer: '13 tens',
    explanation: "13 tens = 13 × 10 = 130.",
    hint1: "1 hundred is 10 tens. 10 tens + 3 tens = 13 tens.",
    hint2: "13 tens = 130.",
    visualData: { hundreds: 1, tens: 3, ones: 0, total: 130 }
  },
  {
    id: 76, districtId: 7, category: 'REGROUPING', visual: 'blocks',
    questionText: "Which is another way to show 150?",
    options: ['15 tens', '1 hundred and 5 ones', '50 tens', '150 hundreds'],
    correctAnswer: '15 tens',
    explanation: "15 tens = 15 × 10 = 150.",
    hint1: "10 tens (100) + 5 tens (50) = 15 tens.",
    hint2: "15 tens.",
    visualData: { hundreds: 1, tens: 5, ones: 0, total: 150 }
  },
  {
    id: 77, districtId: 7, category: 'REGROUPING', visual: 'blocks',
    questionText: "Sam has 1 hundred, 11 tens, and 2 ones. What number is this?",
    options: ['212', '112', '122', '1112'],
    correctAnswer: '212',
    explanation: "11 tens = 1 hundred + 1 ten. 1 hundred + 1 hundred = 2 hundreds. 2 hundreds, 1 ten, 2 ones = 212.",
    hint1: "11 tens = 100 + 10.",
    hint2: "100 + 100 + 10 + 2 = 212.",
    visualData: { hundreds: 2, tens: 1, ones: 2, total: 212 }
  },
  {
    id: 78, districtId: 7, category: 'REGROUPING', visual: 'blocks',
    questionText: "Unbundle 1 ten into ones. How many ones do you get?",
    options: ['10 ones', '100 ones', '1 one', '5 ones'],
    correctAnswer: '10 ones',
    explanation: "1 ten breaks down into 10 single ones.",
    hint1: "1 ten = 10 ones.",
    hint2: "10 ones.",
    visualData: { hundreds: 0, tens: 1, ones: 0, total: 10 }
  },
  {
    id: 79, districtId: 7, category: 'REGROUPING', visual: 'blocks',
    questionText: "Unbundle 1 hundred into tens. How many tens do you get?",
    options: ['10 tens', '100 tens', '1 ten', '20 tens'],
    correctAnswer: '10 tens',
    explanation: "1 hundred breaks down into 10 tens.",
    hint1: "1 hundred = 10 tens.",
    hint2: "10 tens.",
    visualData: { hundreds: 1, tens: 0, ones: 0, total: 100 }
  },
  {
    id: 80, districtId: 7, category: 'REGROUPING', visual: 'blocks',
    questionText: "Which amount is equal to 100 + 60 + 12?",
    options: ['172', '162', '112', '1612'],
    correctAnswer: '172',
    explanation: "60 + 12 = 72. 100 + 72 = 172.",
    hint1: "Regroup 12 ones into 1 ten and 2 ones.",
    hint2: "6 tens + 1 ten = 7 tens. 100 + 70 + 2 = 172.",
    visualData: { hundreds: 1, tens: 7, ones: 2, total: 172 }
  },

  // ── WORLD 8: FACTORY & SHOP MART (Questions 81 - 90) ────────────────────────
  {
    id: 81, districtId: 8, category: 'REAL WORLD FACTORY', visual: 'blocks',
    questionText: "The Pencil Factory packs 100 pencils in a big crate, 10 pencils in a box, and single pencils in a pouch. If a school orders 1 crate, 5 boxes, and 8 loose pencils, how many pencils did they buy?",
    options: ['158 pencils', '185 pencils', '518 pencils', '150 pencils'],
    correctAnswer: '158 pencils',
    explanation: "1 crate (100) + 5 boxes of 10 (50) + 8 loose (8) = 158 pencils.",
    hint1: "1 crate = 100, 5 boxes = 50, 8 loose = 8.",
    hint2: "100 + 50 + 8 = 158.",
    visualData: { hundreds: 1, tens: 5, ones: 8, total: 158 }
  },
  {
    id: 82, districtId: 8, category: 'REAL WORLD FACTORY', visual: 'blocks',
    questionText: "A toy store has 1 crate of 100 toy cars, 7 packs of 10 cars, and 0 loose cars. How many cars in total?",
    options: ['170 cars', '107 cars', '17 cars', '710 cars'],
    correctAnswer: '170 cars',
    explanation: "100 + 70 + 0 = 170 cars.",
    hint1: "1 hundred and 7 tens.",
    hint2: "170.",
    visualData: { hundreds: 1, tens: 7, ones: 0, total: 170 }
  },
  {
    id: 83, districtId: 8, category: 'REAL WORLD FACTORY', visual: 'blocks',
    questionText: "The bakery makes 1 big tin of 100 cookies, 0 bags of 10, and 9 single cookies. How many cookies were baked?",
    options: ['109 cookies', '190 cookies', '19 cookies', '901 cookies'],
    correctAnswer: '109 cookies',
    explanation: "1 hundred (100) + 0 tens (0) + 9 ones (9) = 109 cookies.",
    hint1: "0 in the tens place: 100 + 9.",
    hint2: "109 cookies.",
    visualData: { hundreds: 1, tens: 0, ones: 9, total: 109 }
  },
  {
    id: 84, districtId: 8, category: 'REAL WORLD FACTORY', visual: 'blocks',
    questionText: "Maya needs 134 stickers. The shop sells sheets of 100, strips of 10, and single stickers. How should she buy them?",
    options: ['1 sheet, 3 strips, 4 singles', '3 sheets, 1 strip, 4 singles', '1 sheet, 4 strips, 3 singles', '13 strips, 40 singles'],
    correctAnswer: '1 sheet, 3 strips, 4 singles',
    explanation: "134 = 1 hundred (1 sheet) + 3 tens (3 strips) + 4 ones (4 singles).",
    hint1: "100 + 30 + 4.",
    hint2: "1 sheet of 100, 3 strips of 10, 4 singles.",
    visualData: { hundreds: 1, tens: 3, ones: 4, total: 134 }
  },
  {
    id: 85, districtId: 8, category: 'REAL WORLD FACTORY', visual: 'chart',
    questionText: "A farmer collected 162 eggs. How many full cartons of 10 eggs can be made from 162 eggs?",
    options: ['16 cartons (with 2 left over)', '6 cartons', '1 carton', '162 cartons'],
    correctAnswer: '16 cartons (with 2 left over)',
    explanation: "162 has 16 tens (16 × 10 = 160) and 2 ones remaining.",
    hint1: "10 tens (100) + 6 tens (60) = 16 tens.",
    hint2: "16 full cartons of 10 with 2 eggs left over.",
    visualData: { hundreds: 1, tens: 6, ones: 2, total: 162 }
  },
  {
    id: 86, districtId: 8, category: 'REAL WORLD FACTORY', visual: 'chart',
    questionText: "A bookstore received 1 crate of 100 books and 8 boxes of 10 books. How many books arrived?",
    options: ['180 books', '108 books', '810 books', '18 books'],
    correctAnswer: '180 books',
    explanation: "100 + 80 = 180 books.",
    hint1: "1 hundred + 8 tens.",
    hint2: "180 books.",
    visualData: { hundreds: 1, tens: 8, ones: 0, total: 180 }
  },
  {
    id: 87, districtId: 8, category: 'REAL WORLD FACTORY', visual: 'chart',
    questionText: "Leo has 125 beads and Maya has 152 beads. Who has more beads?",
    options: ['Maya (152 beads)', 'Leo (125 beads)', 'They have the same amount', 'Cannot tell'],
    correctAnswer: 'Maya (152 beads)',
    explanation: "Both have 1 hundred. Maya has 5 tens while Leo has 2 tens. 152 > 125.",
    hint1: "Compare the tens digit: 5 tens vs 2 tens.",
    hint2: "Maya has 152, which is greater than 125.",
    visualData: { hundreds: 1, tens: 5, ones: 2, total: 152 }
  },
  {
    id: 88, districtId: 8, category: 'REAL WORLD FACTORY', visual: 'chart',
    questionText: "The candy shop sold 100 lollipops on Friday, 40 on Saturday, and 5 on Sunday. How many lollipops were sold in all 3 days?",
    options: ['145 lollipops', '154 lollipops', '140 lollipops', '105 lollipops'],
    correctAnswer: '145 lollipops',
    explanation: "100 + 40 + 5 = 145 lollipops.",
    hint1: "Add 100 + 40 + 5.",
    hint2: "145.",
    visualData: { hundreds: 1, tens: 4, ones: 5, total: 145 }
  },
  {
    id: 89, districtId: 8, category: 'REAL WORLD FACTORY', visual: 'chart',
    questionText: "A library has 195 children's storybooks. If they buy 5 more, how many will they have?",
    options: ['200 books', '190 books', '196 books', '205 books'],
    correctAnswer: '200 books',
    explanation: "195 + 5 = 200.",
    hint1: "Count forward 5 from 195.",
    hint2: "195 + 5 = 200 (two hundred).",
    visualData: { hundreds: 2, tens: 0, ones: 0, total: 200 }
  },
  {
    id: 90, districtId: 8, category: 'REAL WORLD FACTORY', visual: 'chart',
    questionText: "A toy company packs 200 robot toys in 2 giant crates. How many toys are in each crate if they are equal?",
    options: ['100 toys', '50 toys', '10 toys', '20 toys'],
    correctAnswer: '100 toys',
    explanation: "200 ÷ 2 = 100. 1 hundred toys per crate.",
    hint1: "Half of 200 is 100.",
    hint2: "100 toys.",
    visualData: { hundreds: 1, tens: 0, ones: 0, total: 100 }
  },

  // ── WORLD 9: GRAND PLACE ARENA (Questions 91 - 100) ─────────────────────────
  {
    id: 91, districtId: 9, category: 'MASTERY CHALLENGE', visual: 'chart',
    questionText: "What number is made of 1 hundred, 7 tens, and 8 ones?",
    options: ['178', '187', '718', '871'],
    correctAnswer: '178',
    explanation: "100 + 70 + 8 = 178.",
    hint1: "1 in hundreds, 7 in tens, 8 in ones.",
    hint2: "178.",
    visualData: { hundreds: 1, tens: 7, ones: 8, total: 178 }
  },
  {
    id: 92, districtId: 9, category: 'MASTERY CHALLENGE', visual: 'chart',
    questionText: "In 164, what is the value of the digit 6?",
    options: ['60', '6', '600', '16'],
    correctAnswer: '60',
    explanation: "The digit 6 is in the tens place, so its value is 60.",
    hint1: "6 is the middle digit (tens place).",
    hint2: "6 tens = 60.",
    visualData: { hundreds: 1, tens: 6, ones: 4, total: 164 }
  },
  {
    id: 93, districtId: 9, category: 'MASTERY CHALLENGE', visual: 'chart',
    questionText: "Which is the correct expanded form of 192?",
    options: ['100 + 90 + 2', '10 + 90 + 2', '100 + 9 + 2', '100 + 92'],
    correctAnswer: '100 + 90 + 2',
    explanation: "192 = 100 + 90 + 2.",
    hint1: "1 hundred, 9 tens, 2 ones.",
    hint2: "100 + 90 + 2.",
    visualData: { hundreds: 1, tens: 9, ones: 2, total: 192 }
  },
  {
    id: 94, districtId: 9, category: 'MASTERY CHALLENGE', visual: 'chart',
    questionText: "Which number is 10 less than 173?",
    options: ['163', '183', '172', '153'],
    correctAnswer: '163',
    explanation: "173 − 10 = 163 (the tens digit changes from 7 to 6).",
    hint1: "Subtract 1 ten from 7 tens.",
    hint2: "7 tens − 1 ten = 6 tens → 163.",
    visualData: { hundreds: 1, tens: 6, ones: 3, total: 163 }
  },
  {
    id: 95, districtId: 9, category: 'MASTERY CHALLENGE', visual: 'chart',
    questionText: "Which comparison statement is correct?",
    options: ['185 > 158', '185 < 158', '185 = 158', '158 > 185'],
    correctAnswer: '185 > 158',
    explanation: "185 has 8 tens while 158 has 5 tens. 185 > 158.",
    hint1: "Compare tens: 8 tens vs 5 tens.",
    hint2: "8 tens > 5 tens, so 185 > 158.",
    visualData: { hundreds: 1, tens: 8, ones: 5, total: 185 }
  },
  {
    id: 96, districtId: 9, category: 'MASTERY CHALLENGE', visual: 'blocks',
    questionText: "What number is represented by 1 hundred flat, 0 ten-rods, and 6 unit cubes?",
    options: ['106', '160', '16', '601'],
    correctAnswer: '106',
    explanation: "100 + 0 + 6 = 106.",
    hint1: "0 in the tens place.",
    hint2: "106.",
    visualData: { hundreds: 1, tens: 0, ones: 6, total: 106 }
  },
  {
    id: 97, districtId: 9, category: 'MASTERY CHALLENGE', visual: 'chart',
    questionText: "What number is 100 more than 89?",
    options: ['189', '198', '890', '1089'],
    correctAnswer: '189',
    explanation: "89 + 100 = 189.",
    hint1: "Add 1 to the hundreds place.",
    hint2: "100 + 89 = 189.",
    visualData: { hundreds: 1, tens: 8, ones: 9, total: 189 }
  },
  {
    id: 98, districtId: 9, category: 'MASTERY CHALLENGE', visual: 'chart',
    questionText: "Which number comes directly before 200?",
    options: ['199', '190', '198', '100'],
    correctAnswer: '199',
    explanation: "200 − 1 = 199. 199 comes immediately before 200.",
    hint1: "Subtract 1 from 200.",
    hint2: "199.",
    visualData: { hundreds: 1, tens: 9, ones: 9, total: 199 }
  },
  {
    id: 99, districtId: 9, category: 'MASTERY CHALLENGE', visual: 'chart',
    questionText: "How many tens are in the number 160?",
    options: ['16 tens', '6 tens', '1 ten', '160 tens'],
    correctAnswer: '16 tens',
    explanation: "160 = 16 × 10 = 16 tens (10 tens in the hundred + 6 tens).",
    hint1: "1 hundred is 10 tens. 10 + 6 = 16 tens.",
    hint2: "16 tens.",
    visualData: { hundreds: 1, tens: 6, ones: 0, total: 160 }
  },
  {
    id: 100, districtId: 9, category: 'FINAL BOSS CHALLENGE', visual: 'chart',
    questionText: "Final Boss Question: What number has 2 hundreds, 0 tens, and 0 ones?",
    options: ['200', '20', '2', '2000'],
    correctAnswer: '200',
    explanation: "2 hundreds + 0 tens + 0 ones = 200 (Two Hundred!). You are now a Place Value Grand Master!",
    hint1: "2 in the hundreds place, zeros elsewhere.",
    hint2: "200.",
    visualData: { hundreds: 2, tens: 0, ones: 0, total: 200 }
  },
];

export default RAW_QUESTIONS;
