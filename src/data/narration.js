import { say,ask } from '../audio.js';
export const introNarration=()=>[say('Welcome to Multi-Step Problem Solving. Join Nova to break challenging maths questions into smaller connected calculations and build a clear solution one step at a time.')];
export const wonderNarration=()=>[say('A multi-step problem needs two or more connected calculations. The result of one step is used in the next. First identify what is known and what is asked, then plan the order.'),ask('What information do you need to find first?')];
export const storySlides=[
 {body:'Nova and the maths club are preparing a school exhibition. They must plan seating, calculate supply costs, organise travel and keep within a budget. Each question has several connected parts.'},
 {body:'The answer to one step becomes information for the next. Nova finds the total number of people before calculating how many tables are needed.'},
 {body:'Nova compares ticket bundles. She calculates the cost of several bundles, subtracts a discount and then adds a booking fee. She keeps the order clear.'},
 {body:'Nova calculates a fraction of the budget first, then subtracts that amount to find the money still available.'},
 {body:'Nova adds the ratio parts, finds the value of one part and scales both quantities to make a larger mixture.'},
 {body:'Nova records each temperature change with its sign and adds the changes in order to find the final temperature.'},
 {body:'Nova calculates area and checks that length, area and volume use the correct units.'},
 {body:'Nova estimates the totals, checks each calculation and asks whether the final result makes sense in the context.'}
];
export const storySlideNarration=index=>[say(storySlides[index].body)];
export const simulationGuidance=[
 [say('Find the total number of seats first. Then find the total number of travellers. Subtract people from seats to find empty seats.')],
 [say('Apply the discount to the original price. Calculate tax on the reduced price, then add it to find the final amount.')],
 [say('Add the ratio parts. Divide the total by the number of parts to find one part. Multiply by the red parts, then add the extra amount.')],
 [say('The mean multiplied by the number of scores gives the original total. Replace the old score with the corrected score.')],
 [say('Convert hours to minutes by multiplying by sixty. Add the extra travel minutes and the stop duration.')]
];
export const reflectNarration=()=>[say('You have practised breaking complex maths questions into smaller connected steps, calculating in order and checking the final answer.'),ask('How will you check your next multi-step solution?')];
export const encouragementNarration=()=>[say('Well done. You completed the steps in order and checked your answer.')];
