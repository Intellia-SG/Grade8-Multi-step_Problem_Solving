# Grade 8 — Multi-Step Problem Solving in Mathematics

A standalone React + Vite learning module focused **only on multi-step mathematical problem solving**. Learners break a complex question into connected smaller calculations, decide the order of operations, show working, keep units consistent and check the final result. The project retains the violet, gold and cyan visual style, Fredoka/Nunito typography, rounded cards, progress tracking and five-phase journey of the supplied Grade 8 reference module.

## Learning journey
- **Wonder:** what makes a problem multi-step; known information, unknowns and planning an order.
- **Story:** an eight-scene Nova story about applying connected calculations to an exhibition plan.
- **Multi-Step Lab:** five interactive stations: trip seating, discount and tax, ratios, changed averages, and journey time.
- **Practice Worlds:** 10 worlds with 10 questions each (100 total), four choices, hints and worked steps.
- **Reflect:** XP, stars, completed worlds and a written reflection on checking a solution.

## Content scope
1. Order of operations and brackets.
2. Fractions of quantities and combining fractional amounts.
3. Decimal calculations, discounts and percentage increases.
4. Ratios, sharing and scaling.
5. Positive and negative changes.
6. Perimeter/area and geometric measurement.
7. Speed, distance, travel time and unit conversion.
8. Mean, totals and corrected data.
9. Money, discounts, fees and budgets.
10. Mixed real-life multi-step missions.

The content is written for a general Grade 8 level. Teachers should align terminology and difficulty to their local syllabus before formal assessment.

## Run locally
Requires Node.js 18 or later.
```bash
npm install
npm run qa:content
npm run qa:audio
npm run dev
```
Build and preview:
```bash
npm run build
npm run preview
```
Vite writes production files to `dist/`.

## Optional ElevenLabs narration
No MP3 clips are bundled. Copy `.env.example` to `.env.local`, add your ElevenLabs API key and voice ID, then run `npm run audio:preview` to generate only three sample clips. Existing MP3 files are skipped by the normal generator. Never commit `.env.local`. Audio generation does not run during website startup.

## Vercel
Framework: Vite; Root Directory: `./`; Build Command: `npm run build`; Output Directory: `dist`; Install Command: `npm install`.
