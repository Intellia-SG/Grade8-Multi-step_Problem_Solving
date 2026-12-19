export const WORLDS = [
  {
    "id": 1,
    "name": "Order of Operations",
    "icon": "🧮",
    "theme": "Brackets, powers and operation order",
    "strategy": "Evaluate expressions in the correct order",
    "color": "violet",
    "setting": "calculation studio"
  },
  {
    "id": 2,
    "name": "Fraction Journeys",
    "icon": "🍰",
    "theme": "Fractions of quantities and combined parts",
    "strategy": "Find fractions, then combine or compare results",
    "color": "cyan",
    "setting": "fraction kitchen"
  },
  {
    "id": 3,
    "name": "Decimal & Percent Lab",
    "icon": "💯",
    "theme": "Discounts, increases and decimal calculations",
    "strategy": "Apply percentage changes in the correct sequence",
    "color": "amber",
    "setting": "percent plaza"
  },
  {
    "id": 4,
    "name": "Ratio & Proportion",
    "icon": "⚖️",
    "theme": "Sharing, scaling and equivalent ratios",
    "strategy": "Use ratios to find parts and scale quantities",
    "color": "emerald",
    "setting": "proportion port"
  },
  {
    "id": 5,
    "name": "Integer Expeditions",
    "icon": "🌡️",
    "theme": "Positive and negative changes",
    "strategy": "Track successive changes on a number line",
    "color": "blue",
    "setting": "integer observatory"
  },
  {
    "id": 6,
    "name": "Geometry Workshop",
    "icon": "📐",
    "theme": "Perimeter, area and volume in context",
    "strategy": "Calculate measures and use them in a second step",
    "color": "orange",
    "setting": "geometry workshop"
  },
  {
    "id": 7,
    "name": "Speed, Distance & Time",
    "icon": "🚴",
    "theme": "Travel calculations and timetables",
    "strategy": "Connect speed, distance and elapsed time",
    "color": "teal",
    "setting": "motion station"
  },
  {
    "id": 8,
    "name": "Averages & Data",
    "icon": "📊",
    "theme": "Mean, totals and changing data sets",
    "strategy": "Use averages to find totals and missing values",
    "color": "indigo",
    "setting": "data centre"
  },
  {
    "id": 9,
    "name": "Money & Budget",
    "icon": "🛍️",
    "theme": "Costs, discounts, tax and remaining budgets",
    "strategy": "Track money through several transactions",
    "color": "rose",
    "setting": "market square"
  },
  {
    "id": 10,
    "name": "Mixed Multi-Step Missions",
    "icon": "🏆",
    "theme": "Connected calculations in realistic situations",
    "strategy": "Choose and complete an ordered chain of calculations",
    "color": "violet",
    "setting": "final mission arena"
  }
];

const qs = [
  {
    "id": "w1-q1",
    "question": "Evaluate (8 + 4) × 3 − 5.",
    "answer": "31",
    "choices": [
      "-24",
      "10",
      "31",
      "15"
    ],
    "hint": "Work inside the brackets first, then multiply, then subtract.",
    "steps": [
      "Brackets: 8 + 4 = 12.",
      "Multiply: 12 × 3 = 36.",
      "Subtract: 36 − 5 = 31."
    ]
  },
  {
    "id": "w1-q2",
    "question": "Evaluate (12 + 6) × 2 − 7.",
    "answer": "29",
    "choices": [
      "-90",
      "13",
      "17",
      "29"
    ],
    "hint": "Work inside the brackets first, then multiply, then subtract.",
    "steps": [
      "Brackets: 12 + 6 = 18.",
      "Multiply: 18 × 2 = 36.",
      "Subtract: 36 − 7 = 29."
    ]
  },
  {
    "id": "w1-q3",
    "question": "Evaluate (15 + 3) × 4 − 9.",
    "answer": "63",
    "choices": [
      "-90",
      "13",
      "63",
      "18"
    ],
    "hint": "Work inside the brackets first, then multiply, then subtract.",
    "steps": [
      "Brackets: 15 + 3 = 18.",
      "Multiply: 18 × 4 = 72.",
      "Subtract: 72 − 9 = 63."
    ]
  },
  {
    "id": "w1-q4",
    "question": "Evaluate (9 + 5) × 2 − 6.",
    "answer": "22",
    "choices": [
      "13",
      "22",
      "-56",
      "10"
    ],
    "hint": "Work inside the brackets first, then multiply, then subtract.",
    "steps": [
      "Brackets: 9 + 5 = 14.",
      "Multiply: 14 × 2 = 28.",
      "Subtract: 28 − 6 = 22."
    ]
  },
  {
    "id": "w1-q5",
    "question": "Evaluate (18 + 4) × 3 − 8.",
    "answer": "58",
    "choices": [
      "58",
      "22",
      "17",
      "-110"
    ],
    "hint": "Work inside the brackets first, then multiply, then subtract.",
    "steps": [
      "Brackets: 18 + 4 = 22.",
      "Multiply: 22 × 3 = 66.",
      "Subtract: 66 − 8 = 58."
    ]
  },
  {
    "id": "w1-q6",
    "question": "Evaluate (7 + 5) × 6 − 11.",
    "answer": "61",
    "choices": [
      "-60",
      "26",
      "7",
      "61"
    ],
    "hint": "Work inside the brackets first, then multiply, then subtract.",
    "steps": [
      "Brackets: 7 + 5 = 12.",
      "Multiply: 12 × 6 = 72.",
      "Subtract: 72 − 11 = 61."
    ]
  },
  {
    "id": "w1-q7",
    "question": "Evaluate (20 + 8) × 2 − 3.",
    "answer": "53",
    "choices": [
      "53",
      "33",
      "-28",
      "27"
    ],
    "hint": "Work inside the brackets first, then multiply, then subtract.",
    "steps": [
      "Brackets: 20 + 8 = 28.",
      "Multiply: 28 × 2 = 56.",
      "Subtract: 56 − 3 = 53."
    ]
  },
  {
    "id": "w1-q8",
    "question": "Evaluate (14 + 2) × 5 − 10.",
    "answer": "70",
    "choices": [
      "-80",
      "11",
      "14",
      "70"
    ],
    "hint": "Work inside the brackets first, then multiply, then subtract.",
    "steps": [
      "Brackets: 14 + 2 = 16.",
      "Multiply: 16 × 5 = 80.",
      "Subtract: 80 − 10 = 70."
    ]
  },
  {
    "id": "w1-q9",
    "question": "Evaluate (6 + 9) × 3 − 4.",
    "answer": "41",
    "choices": [
      "29",
      "41",
      "-15",
      "14"
    ],
    "hint": "Work inside the brackets first, then multiply, then subtract.",
    "steps": [
      "Brackets: 6 + 9 = 15.",
      "Multiply: 15 × 3 = 45.",
      "Subtract: 45 − 4 = 41."
    ]
  },
  {
    "id": "w1-q10",
    "question": "Evaluate (25 + 5) × 4 − 12.",
    "answer": "108",
    "choices": [
      "-240",
      "108",
      "33",
      "22"
    ],
    "hint": "Work inside the brackets first, then multiply, then subtract.",
    "steps": [
      "Brackets: 25 + 5 = 30.",
      "Multiply: 30 × 4 = 120.",
      "Subtract: 120 − 12 = 108."
    ]
  },
  {
    "id": "w2-q1",
    "question": "A club uses 3/4 of 48 metres of ribbon for one display and 1/3 of 30 metres for another. How many metres are used altogether?",
    "answer": "46",
    "choices": [
      "32",
      "51",
      "26",
      "46"
    ],
    "hint": "Find each fraction of its quantity separately, then add the two results.",
    "steps": [
      "First amount: 3/4 × 48 = 36 m.",
      "Second amount: 1/3 × 30 = 10 m.",
      "Total used: 36 + 10 = 46 m."
    ]
  },
  {
    "id": "w2-q2",
    "question": "A club uses 2/5 of 75 metres of ribbon for one display and 1/4 of 40 metres for another. How many metres are used altogether?",
    "answer": "40",
    "choices": [
      "20",
      "40",
      "45",
      "75"
    ],
    "hint": "Find each fraction of its quantity separately, then add the two results.",
    "steps": [
      "First amount: 2/5 × 75 = 30 m.",
      "Second amount: 1/4 × 40 = 10 m.",
      "Total used: 30 + 10 = 40 m."
    ]
  },
  {
    "id": "w2-q3",
    "question": "A club uses 5/6 of 54 metres of ribbon for one display and 2/3 of 36 metres for another. How many metres are used altogether?",
    "answer": "69",
    "choices": [
      "69",
      "21",
      "72",
      "74"
    ],
    "hint": "Find each fraction of its quantity separately, then add the two results.",
    "steps": [
      "First amount: 5/6 × 54 = 45 m.",
      "Second amount: 2/3 × 36 = 24 m.",
      "Total used: 45 + 24 = 69 m."
    ]
  },
  {
    "id": "w2-q4",
    "question": "A club uses 3/8 of 64 metres of ribbon for one display and 1/5 of 50 metres for another. How many metres are used altogether?",
    "answer": "34",
    "choices": [
      "14",
      "34",
      "80",
      "39"
    ],
    "hint": "Find each fraction of its quantity separately, then add the two results.",
    "steps": [
      "First amount: 3/8 × 64 = 24 m.",
      "Second amount: 1/5 × 50 = 10 m.",
      "Total used: 24 + 10 = 34 m."
    ]
  },
  {
    "id": "w2-q5",
    "question": "A club uses 7/10 of 80 metres of ribbon for one display and 1/4 of 48 metres for another. How many metres are used altogether?",
    "answer": "68",
    "choices": [
      "44",
      "73",
      "60",
      "68"
    ],
    "hint": "Find each fraction of its quantity separately, then add the two results.",
    "steps": [
      "First amount: 7/10 × 80 = 56 m.",
      "Second amount: 1/4 × 48 = 12 m.",
      "Total used: 56 + 12 = 68 m."
    ]
  },
  {
    "id": "w2-q6",
    "question": "A club uses 2/3 of 90 metres of ribbon for one display and 3/10 of 70 metres for another. How many metres are used altogether?",
    "answer": "81",
    "choices": [
      "79",
      "39",
      "86",
      "81"
    ],
    "hint": "Find each fraction of its quantity separately, then add the two results.",
    "steps": [
      "First amount: 2/3 × 90 = 60 m.",
      "Second amount: 3/10 × 70 = 21 m.",
      "Total used: 60 + 21 = 81 m."
    ]
  },
  {
    "id": "w2-q7",
    "question": "A club uses 4/5 of 65 metres of ribbon for one display and 1/2 of 42 metres for another. How many metres are used altogether?",
    "answer": "73",
    "choices": [
      "78",
      "73",
      "31",
      "34"
    ],
    "hint": "Find each fraction of its quantity separately, then add the two results.",
    "steps": [
      "First amount: 4/5 × 65 = 52 m.",
      "Second amount: 1/2 × 42 = 21 m.",
      "Total used: 52 + 21 = 73 m."
    ]
  },
  {
    "id": "w2-q8",
    "question": "A club uses 5/8 of 96 metres of ribbon for one display and 1/3 of 60 metres for another. How many metres are used altogether?",
    "answer": "80",
    "choices": [
      "76",
      "85",
      "80",
      "40"
    ],
    "hint": "Find each fraction of its quantity separately, then add the two results.",
    "steps": [
      "First amount: 5/8 × 96 = 60 m.",
      "Second amount: 1/3 × 60 = 20 m.",
      "Total used: 60 + 20 = 80 m."
    ]
  },
  {
    "id": "w2-q9",
    "question": "A club uses 3/5 of 100 metres of ribbon for one display and 1/4 of 64 metres for another. How many metres are used altogether?",
    "answer": "76",
    "choices": [
      "76",
      "88",
      "81",
      "44"
    ],
    "hint": "Find each fraction of its quantity separately, then add the two results.",
    "steps": [
      "First amount: 3/5 × 100 = 60 m.",
      "Second amount: 1/4 × 64 = 16 m.",
      "Total used: 60 + 16 = 76 m."
    ]
  },
  {
    "id": "w2-q10",
    "question": "A club uses 7/8 of 56 metres of ribbon for one display and 2/7 of 49 metres for another. How many metres are used altogether?",
    "answer": "63",
    "choices": [
      "42",
      "35",
      "68",
      "63"
    ],
    "hint": "Find each fraction of its quantity separately, then add the two results.",
    "steps": [
      "First amount: 7/8 × 56 = 49 m.",
      "Second amount: 2/7 × 49 = 14 m.",
      "Total used: 49 + 14 = 63 m."
    ]
  },
  {
    "id": "w3-q1",
    "question": "A bag costs ₹800. A shop gives a 15% discount, then adds 5% tax to the discounted price. What is the final price?",
    "answer": "714",
    "choices": [
      "680",
      "840",
      "714",
      "720"
    ],
    "hint": "Apply the discount first. Calculate tax on the reduced price, not the original price.",
    "steps": [
      "Discount: 15% of ₹800 = ₹120.00.",
      "Discounted price: ₹800 − ₹120.00 = ₹680.00.",
      "Tax: 5% of ₹680.00 = ₹34.00.",
      "Final price: ₹714.00."
    ]
  },
  {
    "id": "w3-q2",
    "question": "A bag costs ₹1200. A shop gives a 20% discount, then adds 10% tax to the discounted price. What is the final price?",
    "answer": "1,056",
    "choices": [
      "1,320",
      "1,080",
      "1,056",
      "960"
    ],
    "hint": "Apply the discount first. Calculate tax on the reduced price, not the original price.",
    "steps": [
      "Discount: 20% of ₹1200 = ₹240.00.",
      "Discounted price: ₹1200 − ₹240.00 = ₹960.00.",
      "Tax: 10% of ₹960.00 = ₹96.00.",
      "Final price: ₹1056.00."
    ]
  },
  {
    "id": "w3-q3",
    "question": "A bag costs ₹650. A shop gives a 10% discount, then adds 8% tax to the discounted price. What is the final price?",
    "answer": "631.8",
    "choices": [
      "631.8",
      "702",
      "637",
      "585"
    ],
    "hint": "Apply the discount first. Calculate tax on the reduced price, not the original price.",
    "steps": [
      "Discount: 10% of ₹650 = ₹65.00.",
      "Discounted price: ₹650 − ₹65.00 = ₹585.00.",
      "Tax: 8% of ₹585.00 = ₹46.80.",
      "Final price: ₹631.80."
    ]
  },
  {
    "id": "w3-q4",
    "question": "A bag costs ₹1500. A shop gives a 12% discount, then adds 5% tax to the discounted price. What is the final price?",
    "answer": "1,386",
    "choices": [
      "1,575",
      "1,320",
      "1,386",
      "1,395"
    ],
    "hint": "Apply the discount first. Calculate tax on the reduced price, not the original price.",
    "steps": [
      "Discount: 12% of ₹1500 = ₹180.00.",
      "Discounted price: ₹1500 − ₹180.00 = ₹1320.00.",
      "Tax: 5% of ₹1320.00 = ₹66.00.",
      "Final price: ₹1386.00."
    ]
  },
  {
    "id": "w3-q5",
    "question": "A bag costs ₹900. A shop gives a 25% discount, then adds 10% tax to the discounted price. What is the final price?",
    "answer": "742.5",
    "choices": [
      "990",
      "765",
      "675",
      "742.5"
    ],
    "hint": "Apply the discount first. Calculate tax on the reduced price, not the original price.",
    "steps": [
      "Discount: 25% of ₹900 = ₹225.00.",
      "Discounted price: ₹900 − ₹225.00 = ₹675.00.",
      "Tax: 10% of ₹675.00 = ₹67.50.",
      "Final price: ₹742.50."
    ]
  },
  {
    "id": "w3-q6",
    "question": "A bag costs ₹2400. A shop gives a 15% discount, then adds 5% tax to the discounted price. What is the final price?",
    "answer": "2,142",
    "choices": [
      "2,040",
      "2,142",
      "2,160",
      "2,520"
    ],
    "hint": "Apply the discount first. Calculate tax on the reduced price, not the original price.",
    "steps": [
      "Discount: 15% of ₹2400 = ₹360.00.",
      "Discounted price: ₹2400 − ₹360.00 = ₹2040.00.",
      "Tax: 5% of ₹2040.00 = ₹102.00.",
      "Final price: ₹2142.00."
    ]
  },
  {
    "id": "w3-q7",
    "question": "A bag costs ₹750. A shop gives a 8% discount, then adds 12% tax to the discounted price. What is the final price?",
    "answer": "772.8",
    "choices": [
      "690",
      "780",
      "840",
      "772.8"
    ],
    "hint": "Apply the discount first. Calculate tax on the reduced price, not the original price.",
    "steps": [
      "Discount: 8% of ₹750 = ₹60.00.",
      "Discounted price: ₹750 − ₹60.00 = ₹690.00.",
      "Tax: 12% of ₹690.00 = ₹82.80.",
      "Final price: ₹772.80."
    ]
  },
  {
    "id": "w3-q8",
    "question": "A bag costs ₹1800. A shop gives a 30% discount, then adds 5% tax to the discounted price. What is the final price?",
    "answer": "1,323",
    "choices": [
      "1,323",
      "1,350",
      "1,890",
      "1,260"
    ],
    "hint": "Apply the discount first. Calculate tax on the reduced price, not the original price.",
    "steps": [
      "Discount: 30% of ₹1800 = ₹540.00.",
      "Discounted price: ₹1800 − ₹540.00 = ₹1260.00.",
      "Tax: 5% of ₹1260.00 = ₹63.00.",
      "Final price: ₹1323.00."
    ]
  },
  {
    "id": "w3-q9",
    "question": "A bag costs ₹560. A shop gives a 5% discount, then adds 10% tax to the discounted price. What is the final price?",
    "answer": "585.2",
    "choices": [
      "532",
      "616",
      "585.2",
      "588"
    ],
    "hint": "Apply the discount first. Calculate tax on the reduced price, not the original price.",
    "steps": [
      "Discount: 5% of ₹560 = ₹28.00.",
      "Discounted price: ₹560 − ₹28.00 = ₹532.00.",
      "Tax: 10% of ₹532.00 = ₹53.20.",
      "Final price: ₹585.20."
    ]
  },
  {
    "id": "w3-q10",
    "question": "A bag costs ₹2000. A shop gives a 18% discount, then adds 5% tax to the discounted price. What is the final price?",
    "answer": "1,722",
    "choices": [
      "1,722",
      "1,640",
      "1,740",
      "2,100"
    ],
    "hint": "Apply the discount first. Calculate tax on the reduced price, not the original price.",
    "steps": [
      "Discount: 18% of ₹2000 = ₹360.00.",
      "Discounted price: ₹2000 − ₹360.00 = ₹1640.00.",
      "Tax: 5% of ₹1640.00 = ₹82.00.",
      "Final price: ₹1722.00."
    ]
  },
  {
    "id": "w4-q1",
    "question": "Red and blue beads are in the ratio 3:2. There are 40 beads altogether. If 4 red beads are added and the new red group is made 2 times as large, how many red beads would that group contain?",
    "answer": "56",
    "choices": [
      "30",
      "56",
      "20",
      "24"
    ],
    "hint": "Add the ratio parts to find the value of one part. Find the red share before applying the later changes.",
    "steps": [
      "Total ratio parts: 3 + 2 = 5.",
      "One part: 40 ÷ 5 = 8.",
      "Red beads initially: 3 × 8 = 24.",
      "After adding 4: 24 + 4 = 28.",
      "Multiply by 2: 28 × 2 = 56."
    ]
  },
  {
    "id": "w4-q2",
    "question": "Red and blue beads are in the ratio 5:3. There are 64 beads altogether. If 6 red beads are added and the new red group is made 1 times as large, how many red beads would that group contain?",
    "answer": "46",
    "choices": [
      "30",
      "40",
      "47",
      "46"
    ],
    "hint": "Add the ratio parts to find the value of one part. Find the red share before applying the later changes.",
    "steps": [
      "Total ratio parts: 5 + 3 = 8.",
      "One part: 64 ÷ 8 = 8.",
      "Red beads initially: 5 × 8 = 40.",
      "After adding 6: 40 + 6 = 46.",
      "Multiply by 1: 46 × 1 = 46."
    ]
  },
  {
    "id": "w4-q3",
    "question": "Red and blue beads are in the ratio 4:3. There are 84 beads altogether. If 3 red beads are added and the new red group is made 2 times as large, how many red beads would that group contain?",
    "answer": "102",
    "choices": [
      "48",
      "102",
      "39",
      "53"
    ],
    "hint": "Add the ratio parts to find the value of one part. Find the red share before applying the later changes.",
    "steps": [
      "Total ratio parts: 4 + 3 = 7.",
      "One part: 84 ÷ 7 = 12.",
      "Red beads initially: 4 × 12 = 48.",
      "After adding 3: 48 + 3 = 51.",
      "Multiply by 2: 51 × 2 = 102."
    ]
  },
  {
    "id": "w4-q4",
    "question": "Red and blue beads are in the ratio 2:5. There are 70 beads altogether. If 2 red beads are added and the new red group is made 3 times as large, how many red beads would that group contain?",
    "answer": "66",
    "choices": [
      "25",
      "52",
      "66",
      "20"
    ],
    "hint": "Add the ratio parts to find the value of one part. Find the red share before applying the later changes.",
    "steps": [
      "Total ratio parts: 2 + 5 = 7.",
      "One part: 70 ÷ 7 = 10.",
      "Red beads initially: 2 × 10 = 20.",
      "After adding 2: 20 + 2 = 22.",
      "Multiply by 3: 22 × 3 = 66."
    ]
  },
  {
    "id": "w4-q5",
    "question": "Red and blue beads are in the ratio 7:3. There are 100 beads altogether. If 5 red beads are added and the new red group is made 1 times as large, how many red beads would that group contain?",
    "answer": "75",
    "choices": [
      "70",
      "75",
      "35",
      "76"
    ],
    "hint": "Add the ratio parts to find the value of one part. Find the red share before applying the later changes.",
    "steps": [
      "Total ratio parts: 7 + 3 = 10.",
      "One part: 100 ÷ 10 = 10.",
      "Red beads initially: 7 × 10 = 70.",
      "After adding 5: 70 + 5 = 75.",
      "Multiply by 1: 75 × 1 = 75."
    ]
  },
  {
    "id": "w4-q6",
    "question": "Red and blue beads are in the ratio 3:5. There are 96 beads altogether. If 4 red beads are added and the new red group is made 2 times as large, how many red beads would that group contain?",
    "answer": "80",
    "choices": [
      "64",
      "80",
      "42",
      "36"
    ],
    "hint": "Add the ratio parts to find the value of one part. Find the red share before applying the later changes.",
    "steps": [
      "Total ratio parts: 3 + 5 = 8.",
      "One part: 96 ÷ 8 = 12.",
      "Red beads initially: 3 × 12 = 36.",
      "After adding 4: 36 + 4 = 40.",
      "Multiply by 2: 40 × 2 = 80."
    ]
  },
  {
    "id": "w4-q7",
    "question": "Red and blue beads are in the ratio 5:4. There are 108 beads altogether. If 3 red beads are added and the new red group is made 1 times as large, how many red beads would that group contain?",
    "answer": "63",
    "choices": [
      "51",
      "64",
      "63",
      "60"
    ],
    "hint": "Add the ratio parts to find the value of one part. Find the red share before applying the later changes.",
    "steps": [
      "Total ratio parts: 5 + 4 = 9.",
      "One part: 108 ÷ 9 = 12.",
      "Red beads initially: 5 × 12 = 60.",
      "After adding 3: 60 + 3 = 63.",
      "Multiply by 1: 63 × 1 = 63."
    ]
  },
  {
    "id": "w4-q8",
    "question": "Red and blue beads are in the ratio 4:1. There are 75 beads altogether. If 5 red beads are added and the new red group is made 2 times as large, how many red beads would that group contain?",
    "answer": "130",
    "choices": [
      "20",
      "130",
      "67",
      "60"
    ],
    "hint": "Add the ratio parts to find the value of one part. Find the red share before applying the later changes.",
    "steps": [
      "Total ratio parts: 4 + 1 = 5.",
      "One part: 75 ÷ 5 = 15.",
      "Red beads initially: 4 × 15 = 60.",
      "After adding 5: 60 + 5 = 65.",
      "Multiply by 2: 65 × 2 = 130."
    ]
  },
  {
    "id": "w4-q9",
    "question": "Red and blue beads are in the ratio 2:3. There are 125 beads altogether. If 10 red beads are added and the new red group is made 1 times as large, how many red beads would that group contain?",
    "answer": "60",
    "choices": [
      "60",
      "50",
      "61",
      "85"
    ],
    "hint": "Add the ratio parts to find the value of one part. Find the red share before applying the later changes.",
    "steps": [
      "Total ratio parts: 2 + 3 = 5.",
      "One part: 125 ÷ 5 = 25.",
      "Red beads initially: 2 × 25 = 50.",
      "After adding 10: 50 + 10 = 60.",
      "Multiply by 1: 60 × 1 = 60."
    ]
  },
  {
    "id": "w4-q10",
    "question": "Red and blue beads are in the ratio 6:5. There are 132 beads altogether. If 6 red beads are added and the new red group is made 2 times as large, how many red beads would that group contain?",
    "answer": "156",
    "choices": [
      "72",
      "80",
      "156",
      "66"
    ],
    "hint": "Add the ratio parts to find the value of one part. Find the red share before applying the later changes.",
    "steps": [
      "Total ratio parts: 6 + 5 = 11.",
      "One part: 132 ÷ 11 = 12.",
      "Red beads initially: 6 × 12 = 72.",
      "After adding 6: 72 + 6 = 78.",
      "Multiply by 2: 78 × 2 = 156."
    ]
  },
  {
    "id": "w5-q1",
    "question": "A lift platform starts at a height of 12 m relative to its base. It then changes by -18 then changes by +7. What is its final elevation relative to the base?",
    "answer": "1",
    "choices": [
      "7",
      "1",
      "4",
      "-13"
    ],
    "hint": "Represent increases as positive numbers and decreases as negative numbers. Add the changes in order.",
    "steps": [
      "Start at 12 m.",
      "Apply -18: -6 m.",
      "Apply +7: 1 m.",
      "Final value: 1 m."
    ]
  },
  {
    "id": "w5-q2",
    "question": "A lift platform starts at a height of -5 m relative to its base. It then changes by +14 then changes by -9. What is its final elevation relative to the base?",
    "answer": "0",
    "choices": [
      "0",
      "18",
      "-28",
      "3"
    ],
    "hint": "Represent increases as positive numbers and decreases as negative numbers. Add the changes in order.",
    "steps": [
      "Start at -5 m.",
      "Apply +14: 9 m.",
      "Apply -9: 0 m.",
      "Final value: 0 m."
    ]
  },
  {
    "id": "w5-q3",
    "question": "A lift platform starts at a height of 8 m relative to its base. It then changes by -21 then changes by +6. What is its final elevation relative to the base?",
    "answer": "-7",
    "choices": [
      "-19",
      "7",
      "-7",
      "-4"
    ],
    "hint": "Represent increases as positive numbers and decreases as negative numbers. Add the changes in order.",
    "steps": [
      "Start at 8 m.",
      "Apply -21: -13 m.",
      "Apply +6: -7 m.",
      "Final value: -7 m."
    ]
  },
  {
    "id": "w5-q4",
    "question": "A lift platform starts at a height of -12 m relative to its base. It then changes by +20 then changes by -5. What is its final elevation relative to the base?",
    "answer": "3",
    "choices": [
      "3",
      "6",
      "13",
      "-37"
    ],
    "hint": "Represent increases as positive numbers and decreases as negative numbers. Add the changes in order.",
    "steps": [
      "Start at -12 m.",
      "Apply +20: 8 m.",
      "Apply -5: 3 m.",
      "Final value: 3 m."
    ]
  },
  {
    "id": "w5-q5",
    "question": "A lift platform starts at a height of 3 m relative to its base. It then changes by -16 then changes by +11. What is its final elevation relative to the base?",
    "answer": "-2",
    "choices": [
      "-2",
      "-24",
      "2",
      "1"
    ],
    "hint": "Represent increases as positive numbers and decreases as negative numbers. Add the changes in order.",
    "steps": [
      "Start at 3 m.",
      "Apply -16: -13 m.",
      "Apply +11: -2 m.",
      "Final value: -2 m."
    ]
  },
  {
    "id": "w5-q6",
    "question": "A lift platform starts at a height of -7 m relative to its base. It then changes by +19 then changes by -8. What is its final elevation relative to the base?",
    "answer": "4",
    "choices": [
      "4",
      "-34",
      "7",
      "20"
    ],
    "hint": "Represent increases as positive numbers and decreases as negative numbers. Add the changes in order.",
    "steps": [
      "Start at -7 m.",
      "Apply +19: 12 m.",
      "Apply -8: 4 m.",
      "Final value: 4 m."
    ]
  },
  {
    "id": "w5-q7",
    "question": "A lift platform starts at a height of 15 m relative to its base. It then changes by -24 then changes by +4. What is its final elevation relative to the base?",
    "answer": "-5",
    "choices": [
      "5",
      "-2",
      "-13",
      "-5"
    ],
    "hint": "Represent increases as positive numbers and decreases as negative numbers. Add the changes in order.",
    "steps": [
      "Start at 15 m.",
      "Apply -24: -9 m.",
      "Apply +4: -5 m.",
      "Final value: -5 m."
    ]
  },
  {
    "id": "w5-q8",
    "question": "A lift platform starts at a height of -10 m relative to its base. It then changes by +13 then changes by -6. What is its final elevation relative to the base?",
    "answer": "-3",
    "choices": [
      "9",
      "-3",
      "-29",
      "3"
    ],
    "hint": "Represent increases as positive numbers and decreases as negative numbers. Add the changes in order.",
    "steps": [
      "Start at -10 m.",
      "Apply +13: 3 m.",
      "Apply -6: -3 m.",
      "Final value: -3 m."
    ]
  },
  {
    "id": "w5-q9",
    "question": "A lift platform starts at a height of 6 m relative to its base. It then changes by -17 then changes by +12. What is its final elevation relative to the base?",
    "answer": "1",
    "choices": [
      "7",
      "-23",
      "1",
      "4"
    ],
    "hint": "Represent increases as positive numbers and decreases as negative numbers. Add the changes in order.",
    "steps": [
      "Start at 6 m.",
      "Apply -17: -11 m.",
      "Apply +12: 1 m.",
      "Final value: 1 m."
    ]
  },
  {
    "id": "w5-q10",
    "question": "A lift platform starts at a height of -3 m relative to its base. It then changes by +22 then changes by -15. What is its final elevation relative to the base?",
    "answer": "4",
    "choices": [
      "7",
      "4",
      "34",
      "-40"
    ],
    "hint": "Represent increases as positive numbers and decreases as negative numbers. Add the changes in order.",
    "steps": [
      "Start at -3 m.",
      "Apply +22: 19 m.",
      "Apply -15: 4 m.",
      "Final value: 4 m."
    ]
  },
  {
    "id": "w6-q1",
    "question": "A rectangular board is 18 cm long and 7 cm wide. A border 2 cm wide is removed from all four sides. What is the area of the remaining inner rectangle?",
    "answer": "42",
    "choices": [
      "126",
      "42",
      "118",
      "80"
    ],
    "hint": "The border is removed from both ends of the length and both ends of the width.",
    "steps": [
      "Inner length: 18 − 2 × 2 = 14 cm.",
      "Inner width: 7 − 2 × 2 = 3 cm.",
      "Inner area: 14 × 3 = 42 cm²."
    ]
  },
  {
    "id": "w6-q2",
    "question": "A rectangular board is 24 cm long and 9 cm wide. A border 3 cm wide is removed from all four sides. What is the area of the remaining inner rectangle?",
    "answer": "54",
    "choices": [
      "54",
      "204",
      "126",
      "216"
    ],
    "hint": "The border is removed from both ends of the length and both ends of the width.",
    "steps": [
      "Inner length: 24 − 2 × 3 = 18 cm.",
      "Inner width: 9 − 2 × 3 = 3 cm.",
      "Inner area: 18 × 3 = 54 cm²."
    ]
  },
  {
    "id": "w6-q3",
    "question": "A rectangular board is 15 cm long and 8 cm wide. A border 1 cm wide is removed from all four sides. What is the area of the remaining inner rectangle?",
    "answer": "78",
    "choices": [
      "78",
      "120",
      "116",
      "98"
    ],
    "hint": "The border is removed from both ends of the length and both ends of the width.",
    "steps": [
      "Inner length: 15 − 2 × 1 = 13 cm.",
      "Inner width: 8 − 2 × 1 = 6 cm.",
      "Inner area: 13 × 6 = 78 cm²."
    ]
  },
  {
    "id": "w6-q4",
    "question": "A rectangular board is 30 cm long and 12 cm wide. A border 4 cm wide is removed from all four sides. What is the area of the remaining inner rectangle?",
    "answer": "88",
    "choices": [
      "88",
      "208",
      "344",
      "360"
    ],
    "hint": "The border is removed from both ends of the length and both ends of the width.",
    "steps": [
      "Inner length: 30 − 2 × 4 = 22 cm.",
      "Inner width: 12 − 2 × 4 = 4 cm.",
      "Inner area: 22 × 4 = 88 cm²."
    ]
  },
  {
    "id": "w6-q5",
    "question": "A rectangular board is 22 cm long and 6 cm wide. A border 2 cm wide is removed from all four sides. What is the area of the remaining inner rectangle?",
    "answer": "36",
    "choices": [
      "132",
      "80",
      "124",
      "36"
    ],
    "hint": "The border is removed from both ends of the length and both ends of the width.",
    "steps": [
      "Inner length: 22 − 2 × 2 = 18 cm.",
      "Inner width: 6 − 2 × 2 = 2 cm.",
      "Inner area: 18 × 2 = 36 cm²."
    ]
  },
  {
    "id": "w6-q6",
    "question": "A rectangular board is 16 cm long and 11 cm wide. A border 3 cm wide is removed from all four sides. What is the area of the remaining inner rectangle?",
    "answer": "50",
    "choices": [
      "164",
      "176",
      "104",
      "50"
    ],
    "hint": "The border is removed from both ends of the length and both ends of the width.",
    "steps": [
      "Inner length: 16 − 2 × 3 = 10 cm.",
      "Inner width: 11 − 2 × 3 = 5 cm.",
      "Inner area: 10 × 5 = 50 cm²."
    ]
  },
  {
    "id": "w6-q7",
    "question": "A rectangular board is 28 cm long and 5 cm wide. A border 2 cm wide is removed from all four sides. What is the area of the remaining inner rectangle?",
    "answer": "24",
    "choices": [
      "78",
      "24",
      "132",
      "140"
    ],
    "hint": "The border is removed from both ends of the length and both ends of the width.",
    "steps": [
      "Inner length: 28 − 2 × 2 = 24 cm.",
      "Inner width: 5 − 2 × 2 = 1 cm.",
      "Inner area: 24 × 1 = 24 cm²."
    ]
  },
  {
    "id": "w6-q8",
    "question": "A rectangular board is 20 cm long and 14 cm wide. A border 5 cm wide is removed from all four sides. What is the area of the remaining inner rectangle?",
    "answer": "40",
    "choices": [
      "280",
      "40",
      "260",
      "135"
    ],
    "hint": "The border is removed from both ends of the length and both ends of the width.",
    "steps": [
      "Inner length: 20 − 2 × 5 = 10 cm.",
      "Inner width: 14 − 2 × 5 = 4 cm.",
      "Inner area: 10 × 4 = 40 cm²."
    ]
  },
  {
    "id": "w6-q9",
    "question": "A rectangular board is 25 cm long and 8 cm wide. A border 3 cm wide is removed from all four sides. What is the area of the remaining inner rectangle?",
    "answer": "38",
    "choices": [
      "110",
      "38",
      "200",
      "188"
    ],
    "hint": "The border is removed from both ends of the length and both ends of the width.",
    "steps": [
      "Inner length: 25 − 2 × 3 = 19 cm.",
      "Inner width: 8 − 2 × 3 = 2 cm.",
      "Inner area: 19 × 2 = 38 cm²."
    ]
  },
  {
    "id": "w6-q10",
    "question": "A rectangular board is 32 cm long and 10 cm wide. A border 4 cm wide is removed from all four sides. What is the area of the remaining inner rectangle?",
    "answer": "48",
    "choices": [
      "304",
      "168",
      "320",
      "48"
    ],
    "hint": "The border is removed from both ends of the length and both ends of the width.",
    "steps": [
      "Inner length: 32 − 2 × 4 = 24 cm.",
      "Inner width: 10 − 2 × 4 = 2 cm.",
      "Inner area: 24 × 2 = 48 cm²."
    ]
  },
  {
    "id": "w7-q1",
    "question": "A bus travels at an average speed of 48 km/h for 2 hours, then stops for 30 minutes. What is the total journey time in minutes?",
    "answer": "150",
    "choices": [
      "126",
      "150",
      "165",
      "90"
    ],
    "hint": "Convert the travel time from hours to minutes, then add the stopping time.",
    "steps": [
      "Travel time: 2 × 60 = 120 minutes.",
      "Add the stop: 120 + 30 = 150 minutes.",
      "Total journey time = 150 minutes."
    ]
  },
  {
    "id": "w7-q2",
    "question": "A bus travels at an average speed of 60 km/h for 3 hours, then stops for 45 minutes. What is the total journey time in minutes?",
    "answer": "225",
    "choices": [
      "225",
      "135",
      "240",
      "228"
    ],
    "hint": "Convert the travel time from hours to minutes, then add the stopping time.",
    "steps": [
      "Travel time: 3 × 60 = 180 minutes.",
      "Add the stop: 180 + 45 = 225 minutes.",
      "Total journey time = 225 minutes."
    ]
  },
  {
    "id": "w7-q3",
    "question": "A bus travels at an average speed of 72 km/h for 1.5 hours, then stops for 20 minutes. What is the total journey time in minutes?",
    "answer": "110",
    "choices": [
      "125",
      "110",
      "128",
      "70"
    ],
    "hint": "Convert the travel time from hours to minutes, then add the stopping time.",
    "steps": [
      "Travel time: 1.5 × 60 = 90 minutes.",
      "Add the stop: 90 + 20 = 110 minutes.",
      "Total journey time = 110 minutes."
    ]
  },
  {
    "id": "w7-q4",
    "question": "A bus travels at an average speed of 55 km/h for 2 hours, then stops for 15 minutes. What is the total journey time in minutes?",
    "answer": "135",
    "choices": [
      "135",
      "105",
      "125",
      "150"
    ],
    "hint": "Convert the travel time from hours to minutes, then add the stopping time.",
    "steps": [
      "Travel time: 2 × 60 = 120 minutes.",
      "Add the stop: 120 + 15 = 135 minutes.",
      "Total journey time = 135 minutes."
    ]
  },
  {
    "id": "w7-q5",
    "question": "A bus travels at an average speed of 80 km/h for 2.5 hours, then stops for 30 minutes. What is the total journey time in minutes?",
    "answer": "180",
    "choices": [
      "180",
      "120",
      "195",
      "230"
    ],
    "hint": "Convert the travel time from hours to minutes, then add the stopping time.",
    "steps": [
      "Travel time: 2.5 × 60 = 150 minutes.",
      "Add the stop: 150 + 30 = 180 minutes.",
      "Total journey time = 180 minutes."
    ]
  },
  {
    "id": "w7-q6",
    "question": "A bus travels at an average speed of 42 km/h for 3 hours, then stops for 25 minutes. What is the total journey time in minutes?",
    "answer": "205",
    "choices": [
      "220",
      "151",
      "205",
      "155"
    ],
    "hint": "Convert the travel time from hours to minutes, then add the stopping time.",
    "steps": [
      "Travel time: 3 × 60 = 180 minutes.",
      "Add the stop: 180 + 25 = 205 minutes.",
      "Total journey time = 205 minutes."
    ]
  },
  {
    "id": "w7-q7",
    "question": "A bus travels at an average speed of 64 km/h for 1.25 hours, then stops for 15 minutes. What is the total journey time in minutes?",
    "answer": "90",
    "choices": [
      "95",
      "105",
      "60",
      "90"
    ],
    "hint": "Convert the travel time from hours to minutes, then add the stopping time.",
    "steps": [
      "Travel time: 1.25 × 60 = 75 minutes.",
      "Add the stop: 75 + 15 = 90 minutes.",
      "Total journey time = 90 minutes."
    ]
  },
  {
    "id": "w7-q8",
    "question": "A bus travels at an average speed of 50 km/h for 4 hours, then stops for 40 minutes. What is the total journey time in minutes?",
    "answer": "280",
    "choices": [
      "280",
      "240",
      "200",
      "295"
    ],
    "hint": "Convert the travel time from hours to minutes, then add the stopping time.",
    "steps": [
      "Travel time: 4 × 60 = 240 minutes.",
      "Add the stop: 240 + 40 = 280 minutes.",
      "Total journey time = 280 minutes."
    ]
  },
  {
    "id": "w7-q9",
    "question": "A bus travels at an average speed of 90 km/h for 1.5 hours, then stops for 20 minutes. What is the total journey time in minutes?",
    "answer": "110",
    "choices": [
      "125",
      "110",
      "155",
      "70"
    ],
    "hint": "Convert the travel time from hours to minutes, then add the stopping time.",
    "steps": [
      "Travel time: 1.5 × 60 = 90 minutes.",
      "Add the stop: 90 + 20 = 110 minutes.",
      "Total journey time = 110 minutes."
    ]
  },
  {
    "id": "w7-q10",
    "question": "A bus travels at an average speed of 36 km/h for 2.5 hours, then stops for 30 minutes. What is the total journey time in minutes?",
    "answer": "180",
    "choices": [
      "180",
      "183",
      "195",
      "120"
    ],
    "hint": "Convert the travel time from hours to minutes, then add the stopping time.",
    "steps": [
      "Travel time: 2.5 × 60 = 150 minutes.",
      "Add the stop: 150 + 30 = 180 minutes.",
      "Total journey time = 180 minutes."
    ]
  },
  {
    "id": "w8-q1",
    "question": "The mean score of 5 students is 72. One score of 68 is corrected to 80. What is the new total of all scores?",
    "answer": "372",
    "choices": [
      "360",
      "372",
      "292",
      "377"
    ],
    "hint": "Find the original total by multiplying the mean by the number of students. Then replace the old score.",
    "steps": [
      "Original total: 5 × 72 = 360.",
      "Remove the old score: 360 − 68 = 292.",
      "Add the corrected score: 292 + 80 = 372."
    ]
  },
  {
    "id": "w8-q2",
    "question": "The mean score of 6 students is 15. One score of 12 is corrected to 21. What is the new total of all scores?",
    "answer": "99",
    "choices": [
      "99",
      "90",
      "78",
      "105"
    ],
    "hint": "Find the original total by multiplying the mean by the number of students. Then replace the old score.",
    "steps": [
      "Original total: 6 × 15 = 90.",
      "Remove the old score: 90 − 12 = 78.",
      "Add the corrected score: 78 + 21 = 99."
    ]
  },
  {
    "id": "w8-q3",
    "question": "The mean score of 4 students is 18. One score of 16 is corrected to 22. What is the new total of all scores?",
    "answer": "78",
    "choices": [
      "56",
      "72",
      "78",
      "82"
    ],
    "hint": "Find the original total by multiplying the mean by the number of students. Then replace the old score.",
    "steps": [
      "Original total: 4 × 18 = 72.",
      "Remove the old score: 72 − 16 = 56.",
      "Add the corrected score: 56 + 22 = 78."
    ]
  },
  {
    "id": "w8-q4",
    "question": "The mean score of 8 students is 24. One score of 20 is corrected to 28. What is the new total of all scores?",
    "answer": "200",
    "choices": [
      "192",
      "200",
      "208",
      "172"
    ],
    "hint": "Find the original total by multiplying the mean by the number of students. Then replace the old score.",
    "steps": [
      "Original total: 8 × 24 = 192.",
      "Remove the old score: 192 − 20 = 172.",
      "Add the corrected score: 172 + 28 = 200."
    ]
  },
  {
    "id": "w8-q5",
    "question": "The mean score of 5 students is 64. One score of 60 is corrected to 75. What is the new total of all scores?",
    "answer": "335",
    "choices": [
      "260",
      "340",
      "335",
      "320"
    ],
    "hint": "Find the original total by multiplying the mean by the number of students. Then replace the old score.",
    "steps": [
      "Original total: 5 × 64 = 320.",
      "Remove the old score: 320 − 60 = 260.",
      "Add the corrected score: 260 + 75 = 335."
    ]
  },
  {
    "id": "w8-q6",
    "question": "The mean score of 7 students is 12. One score of 10 is corrected to 19. What is the new total of all scores?",
    "answer": "93",
    "choices": [
      "100",
      "74",
      "84",
      "93"
    ],
    "hint": "Find the original total by multiplying the mean by the number of students. Then replace the old score.",
    "steps": [
      "Original total: 7 × 12 = 84.",
      "Remove the old score: 84 − 10 = 74.",
      "Add the corrected score: 74 + 19 = 93."
    ]
  },
  {
    "id": "w8-q7",
    "question": "The mean score of 6 students is 35. One score of 30 is corrected to 42. What is the new total of all scores?",
    "answer": "222",
    "choices": [
      "228",
      "222",
      "210",
      "180"
    ],
    "hint": "Find the original total by multiplying the mean by the number of students. Then replace the old score.",
    "steps": [
      "Original total: 6 × 35 = 210.",
      "Remove the old score: 210 − 30 = 180.",
      "Add the corrected score: 180 + 42 = 222."
    ]
  },
  {
    "id": "w8-q8",
    "question": "The mean score of 4 students is 80. One score of 76 is corrected to 92. What is the new total of all scores?",
    "answer": "336",
    "choices": [
      "336",
      "244",
      "340",
      "320"
    ],
    "hint": "Find the original total by multiplying the mean by the number of students. Then replace the old score.",
    "steps": [
      "Original total: 4 × 80 = 320.",
      "Remove the old score: 320 − 76 = 244.",
      "Add the corrected score: 244 + 92 = 336."
    ]
  },
  {
    "id": "w8-q9",
    "question": "The mean score of 9 students is 14. One score of 11 is corrected to 20. What is the new total of all scores?",
    "answer": "135",
    "choices": [
      "115",
      "126",
      "144",
      "135"
    ],
    "hint": "Find the original total by multiplying the mean by the number of students. Then replace the old score.",
    "steps": [
      "Original total: 9 × 14 = 126.",
      "Remove the old score: 126 − 11 = 115.",
      "Add the corrected score: 115 + 20 = 135."
    ]
  },
  {
    "id": "w8-q10",
    "question": "The mean score of 5 students is 48. One score of 45 is corrected to 60. What is the new total of all scores?",
    "answer": "255",
    "choices": [
      "240",
      "255",
      "195",
      "260"
    ],
    "hint": "Find the original total by multiplying the mean by the number of students. Then replace the old score.",
    "steps": [
      "Original total: 5 × 48 = 240.",
      "Remove the old score: 240 − 45 = 195.",
      "Add the corrected score: 195 + 60 = 255."
    ]
  },
  {
    "id": "w9-q1",
    "question": "A student has a budget of ₹2500. They buy supplies costing ₹780, receive a 10% discount on the supplies, and pay an additional ₹120 delivery fee. How much money remains?",
    "answer": "1,678",
    "choices": [
      "822",
      "1,600",
      "1,522",
      "1,678"
    ],
    "hint": "Calculate the discount on the supplies, subtract it from the supply cost, add delivery, then subtract from the budget.",
    "steps": [
      "Discount: 10% of ₹780 = ₹78.00.",
      "Supplies after discount: ₹780 − ₹78.00 = ₹702.00.",
      "Total paid: ₹702.00 + ₹120 = ₹822.00.",
      "Money left: ₹2500 − ₹822.00 = ₹1678.00."
    ]
  },
  {
    "id": "w9-q2",
    "question": "A student has a budget of ₹1800. They buy supplies costing ₹525, receive a 5% discount on the supplies, and pay an additional ₹75 delivery fee. How much money remains?",
    "answer": "1,226.25",
    "choices": [
      "1,200",
      "1,226.25",
      "1,173.75",
      "573.75"
    ],
    "hint": "Calculate the discount on the supplies, subtract it from the supply cost, add delivery, then subtract from the budget.",
    "steps": [
      "Discount: 5% of ₹525 = ₹26.25.",
      "Supplies after discount: ₹525 − ₹26.25 = ₹498.75.",
      "Total paid: ₹498.75 + ₹75 = ₹573.75.",
      "Money left: ₹1800 − ₹573.75 = ₹1226.25."
    ]
  },
  {
    "id": "w9-q3",
    "question": "A student has a budget of ₹3200. They buy supplies costing ₹960, receive a 15% discount on the supplies, and pay an additional ₹150 delivery fee. How much money remains?",
    "answer": "2,234",
    "choices": [
      "2,234",
      "2,090",
      "966",
      "1,946"
    ],
    "hint": "Calculate the discount on the supplies, subtract it from the supply cost, add delivery, then subtract from the budget.",
    "steps": [
      "Discount: 15% of ₹960 = ₹144.00.",
      "Supplies after discount: ₹960 − ₹144.00 = ₹816.00.",
      "Total paid: ₹816.00 + ₹150 = ₹966.00.",
      "Money left: ₹3200 − ₹966.00 = ₹2234.00."
    ]
  },
  {
    "id": "w9-q4",
    "question": "A student has a budget of ₹1500. They buy supplies costing ₹430, receive a 10% discount on the supplies, and pay an additional ₹60 delivery fee. How much money remains?",
    "answer": "1,053",
    "choices": [
      "1,053",
      "1,010",
      "447",
      "967"
    ],
    "hint": "Calculate the discount on the supplies, subtract it from the supply cost, add delivery, then subtract from the budget.",
    "steps": [
      "Discount: 10% of ₹430 = ₹43.00.",
      "Supplies after discount: ₹430 − ₹43.00 = ₹387.00.",
      "Total paid: ₹387.00 + ₹60 = ₹447.00.",
      "Money left: ₹1500 − ₹447.00 = ₹1053.00."
    ]
  },
  {
    "id": "w9-q5",
    "question": "A student has a budget of ₹4000. They buy supplies costing ₹1250, receive a 12% discount on the supplies, and pay an additional ₹180 delivery fee. How much money remains?",
    "answer": "2,720",
    "choices": [
      "2,720",
      "2,420",
      "2,570",
      "1,280"
    ],
    "hint": "Calculate the discount on the supplies, subtract it from the supply cost, add delivery, then subtract from the budget.",
    "steps": [
      "Discount: 12% of ₹1250 = ₹150.00.",
      "Supplies after discount: ₹1250 − ₹150.00 = ₹1100.00.",
      "Total paid: ₹1100.00 + ₹180 = ₹1280.00.",
      "Money left: ₹4000 − ₹1280.00 = ₹2720.00."
    ]
  },
  {
    "id": "w9-q6",
    "question": "A student has a budget of ₹2200. They buy supplies costing ₹640, receive a 8% discount on the supplies, and pay an additional ₹90 delivery fee. How much money remains?",
    "answer": "1,521.2",
    "choices": [
      "678.8",
      "1,418.8",
      "1,470",
      "1,521.2"
    ],
    "hint": "Calculate the discount on the supplies, subtract it from the supply cost, add delivery, then subtract from the budget.",
    "steps": [
      "Discount: 8% of ₹640 = ₹51.20.",
      "Supplies after discount: ₹640 − ₹51.20 = ₹588.80.",
      "Total paid: ₹588.80 + ₹90 = ₹678.80.",
      "Money left: ₹2200 − ₹678.80 = ₹1521.20."
    ]
  },
  {
    "id": "w9-q7",
    "question": "A student has a budget of ₹5000. They buy supplies costing ₹1750, receive a 20% discount on the supplies, and pay an additional ₹250 delivery fee. How much money remains?",
    "answer": "3,350",
    "choices": [
      "3,000",
      "2,650",
      "1,650",
      "3,350"
    ],
    "hint": "Calculate the discount on the supplies, subtract it from the supply cost, add delivery, then subtract from the budget.",
    "steps": [
      "Discount: 20% of ₹1750 = ₹350.00.",
      "Supplies after discount: ₹1750 − ₹350.00 = ₹1400.00.",
      "Total paid: ₹1400.00 + ₹250 = ₹1650.00.",
      "Money left: ₹5000 − ₹1650.00 = ₹3350.00."
    ]
  },
  {
    "id": "w9-q8",
    "question": "A student has a budget of ₹2800. They buy supplies costing ₹890, receive a 10% discount on the supplies, and pay an additional ₹110 delivery fee. How much money remains?",
    "answer": "1,889",
    "choices": [
      "911",
      "1,800",
      "1,711",
      "1,889"
    ],
    "hint": "Calculate the discount on the supplies, subtract it from the supply cost, add delivery, then subtract from the budget.",
    "steps": [
      "Discount: 10% of ₹890 = ₹89.00.",
      "Supplies after discount: ₹890 − ₹89.00 = ₹801.00.",
      "Total paid: ₹801.00 + ₹110 = ₹911.00.",
      "Money left: ₹2800 − ₹911.00 = ₹1889.00."
    ]
  },
  {
    "id": "w9-q9",
    "question": "A student has a budget of ₹3600. They buy supplies costing ₹1120, receive a 15% discount on the supplies, and pay an additional ₹160 delivery fee. How much money remains?",
    "answer": "2,488",
    "choices": [
      "2,320",
      "2,152",
      "1,112",
      "2,488"
    ],
    "hint": "Calculate the discount on the supplies, subtract it from the supply cost, add delivery, then subtract from the budget.",
    "steps": [
      "Discount: 15% of ₹1120 = ₹168.00.",
      "Supplies after discount: ₹1120 − ₹168.00 = ₹952.00.",
      "Total paid: ₹952.00 + ₹160 = ₹1112.00.",
      "Money left: ₹3600 − ₹1112.00 = ₹2488.00."
    ]
  },
  {
    "id": "w9-q10",
    "question": "A student has a budget of ₹2000. They buy supplies costing ₹575, receive a 5% discount on the supplies, and pay an additional ₹85 delivery fee. How much money remains?",
    "answer": "1,368.75",
    "choices": [
      "1,340",
      "1,368.75",
      "1,311.25",
      "631.25"
    ],
    "hint": "Calculate the discount on the supplies, subtract it from the supply cost, add delivery, then subtract from the budget.",
    "steps": [
      "Discount: 5% of ₹575 = ₹28.75.",
      "Supplies after discount: ₹575 − ₹28.75 = ₹546.25.",
      "Total paid: ₹546.25 + ₹85 = ₹631.25.",
      "Money left: ₹2000 − ₹631.25 = ₹1368.75."
    ]
  },
  {
    "id": "w10-q1",
    "question": "A school trip has 4 buses with 36 seats each. 127 students and 8 teachers travel. How many seats are empty?",
    "answer": "9",
    "choices": [
      "17",
      "135",
      "9",
      "144"
    ],
    "hint": "Write down the operations in the order they happen. Keep track of units and what the question asks for.",
    "steps": [
      "Total seats: 4 × 36 = 144.",
      "People travelling: 127 + 8 = 135.",
      "Empty seats: 144 − 135 = 9."
    ]
  },
  {
    "id": "w10-q2",
    "question": "A tank contains 240 L. It is filled by 35 L each minute for 4 minutes, then 18 L is used. How much water is in it?",
    "answer": "362",
    "choices": [
      "398",
      "82",
      "362",
      "122"
    ],
    "hint": "Write down the operations in the order they happen. Keep track of units and what the question asks for.",
    "steps": [
      "Water added: 35 × 4 = 140 L.",
      "After filling: 240 + 140 = 380 L.",
      "After use: 380 − 18 = 362 L."
    ]
  },
  {
    "id": "w10-q3",
    "question": "A shop packs 18 boxes with 24 pencils each. It gives 75 pencils away and shares the rest equally among 9 classes. How many pencils does each class get?",
    "answer": "39",
    "choices": [
      "39",
      "44",
      "-27",
      "507"
    ],
    "hint": "Write down the operations in the order they happen. Keep track of units and what the question asks for.",
    "steps": [
      "Pencils packed: 18 × 24 = 432.",
      "After giving away: 432 − 75 = 357.",
      "Per class: 357 ÷ 9 = 39."
    ]
  },
  {
    "id": "w10-q4",
    "question": "A cyclist rides 15 km in the first hour and 12 km in each of the next 2 hours. The cyclist then rides 9 km more. What is the total distance?",
    "answer": "48",
    "choices": [
      "51",
      "30",
      "48",
      "38"
    ],
    "hint": "Write down the operations in the order they happen. Keep track of units and what the question asks for.",
    "steps": [
      "Next two hours: 12 × 2 = 24 km.",
      "Distance before final leg: 15 + 24 = 39 km.",
      "Total: 39 + 9 = 48 km."
    ]
  },
  {
    "id": "w10-q5",
    "question": "A library has 850 books. It receives 6 boxes of 28 books and then lends 95 books. How many books remain?",
    "answer": "923",
    "choices": [
      "587",
      "1,113",
      "923",
      "783"
    ],
    "hint": "Write down the operations in the order they happen. Keep track of units and what the question asks for.",
    "steps": [
      "Books received: 6 × 28 = 168.",
      "After delivery: 850 + 168 = 1,018.",
      "After lending: 1,018 − 95 = 923."
    ]
  },
  {
    "id": "w10-q6",
    "question": "A rectangular floor is 12 m by 9 m. Tiles cover 1 m² each. If 17 tiles are broken, how many unbroken tiles are needed to cover the floor?",
    "answer": "91",
    "choices": [
      "125",
      "4",
      "6",
      "91"
    ],
    "hint": "Write down the operations in the order they happen. Keep track of units and what the question asks for.",
    "steps": [
      "Floor area: 12 × 9 = 108 m².",
      "One tile covers 1 m², so 108 tiles are needed.",
      "Subtract the 17 broken tiles: 108 − 17 = 91."
    ]
  },
  {
    "id": "w10-q7",
    "question": "A team scores 18, 24 and 21 points in three rounds. It earns a bonus of 5 points, then loses 8 points for a penalty. What is its final score?",
    "answer": "60",
    "choices": [
      "66",
      "60",
      "450",
      "68"
    ],
    "hint": "Write down the operations in the order they happen. Keep track of units and what the question asks for.",
    "steps": [
      "Round scores: 18 + 24 + 21 = 63.",
      "Add bonus: 63 + 5 = 68.",
      "Apply penalty: 68 − 8 = 60."
    ]
  },
  {
    "id": "w10-q8",
    "question": "A water bottle holds 1.5 L. A group fills 8 bottles and drinks 2.25 L altogether. How many litres remain?",
    "answer": "9.75",
    "choices": [
      "14.25",
      "10.5",
      "7.25",
      "9.75"
    ],
    "hint": "Write down the operations in the order they happen. Keep track of units and what the question asks for.",
    "steps": [
      "Total filled: 8 × 1.5 = 12 L.",
      "Subtract amount drunk: 12 − 2.25 = 9.75 L."
    ]
  },
  {
    "id": "w10-q9",
    "question": "A train leaves at 09:35 and travels for 2 hours 48 minutes. It waits 17 minutes at a station. At what time does it arrive?",
    "answer": "760",
    "choices": [
      "12:48",
      "12:23",
      "760",
      "13:00"
    ],
    "hint": "Write down the operations in the order they happen. Keep track of units and what the question asks for.",
    "steps": [
      "09:35 + 2 hours = 11:35.",
      "11:35 + 48 minutes = 12:23.",
      "12:23 + 17 minutes waiting = 12:40."
    ]
  },
  {
    "id": "w10-q10",
    "question": "A class raises ₹4,800. It spends 3/8 of the money on books and ₹650 on supplies. How much remains?",
    "answer": "2,350",
    "choices": [
      "2,450",
      "3,550",
      "4,150",
      "2,350"
    ],
    "hint": "Write down the operations in the order they happen. Keep track of units and what the question asks for.",
    "steps": [
      "Books: 3/8 × ₹4,800 = ₹1,800.",
      "Total spent: ₹1,800 + ₹650 = ₹2,450.",
      "Remaining: ₹4,800 − ₹2,450 = ₹2,350."
    ]
  }
];

export const QUESTION_BANK = WORLDS.map((_, wi) => qs.filter(q => q.id.startsWith(`w${wi+1}-`)));
export const getQuestion = (worldIndex, questionIndex) => QUESTION_BANK[worldIndex]?.[questionIndex];
