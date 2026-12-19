import React,{useEffect,useState} from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate,stopNarration } from '../audio.js';
import { storySlideNarration } from '../data/narration.js';
const slides = [
  {
    "title": "The challenge at Summit School",
    "tag": "A story about connected calculations",
    "icon": "🪜",
    "body": "Nova and the maths club are preparing a school exhibition. They must plan seating, calculate supply costs, organise travel and keep within a budget. Each question has several connected parts.",
    "quote": "A multi-step problem is a chain of smaller questions.",
    "tip": "Find the goal and list the information before calculating."
  },
  {
    "title": "Plan the order",
    "tag": "Story stop 1 · Understand the task",
    "icon": "📝",
    "body": "The club has 4 groups of 28 visitors and 16 helpers. Nova first finds the total number of people, then uses that total to plan the number of tables.",
    "quote": "The answer to one step becomes information for the next.",
    "tip": "Write the steps in a logical order and label each result."
  },
  {
    "title": "Use the correct operations",
    "tag": "Story stop 2 · Operations",
    "icon": "➗",
    "body": "Nova compares ticket bundles. She calculates the cost of several bundles, subtracts a discount and then adds a booking fee. She keeps the order clear so the discount is applied to the correct amount.",
    "quote": "Do not combine operations before you know what each one represents.",
    "tip": "Use brackets or a written line to show which amount is calculated first."
  },
  {
    "title": "Fractions and percentages",
    "tag": "Story stop 3 · Parts of a whole",
    "icon": "🍰",
    "body": "For the exhibition, three-eighths of the budget is reserved for equipment. Nova calculates that fraction of the total first, then subtracts it to find the money still available.",
    "quote": "Find the part before finding what remains.",
    "tip": "A fraction of an amount means multiply the amount by the fraction."
  },
  {
    "title": "Ratios in a real plan",
    "tag": "Story stop 4 · Equivalent parts",
    "icon": "⚖️",
    "body": "The club mixes paint in a ratio of 2 parts blue to 3 parts white. Nova adds the ratio parts, finds one part and scales both colours to make a larger batch.",
    "quote": "A ratio describes a relationship, not the actual quantities by itself.",
    "tip": "Find the value of one part before scaling."
  },
  {
    "title": "Track changes carefully",
    "tag": "Story stop 5 · Positive and negative values",
    "icon": "🌡️",
    "body": "The outdoor temperature falls, rises and falls again during the day. Nova records each change with its sign and adds the changes in order to find the final temperature.",
    "quote": "Each change affects the current value.",
    "tip": "Use positive numbers for increases and negative numbers for decreases."
  },
  {
    "title": "Measures and units",
    "tag": "Story stop 6 · Geometry and measurement",
    "icon": "📐",
    "body": "Nova calculates the area of a display board, then uses the area to estimate how many square tiles are required. She checks that lengths and areas are not mixed.",
    "quote": "A measurement answer must match the quantity asked for.",
    "tip": "Length uses units such as cm; area uses cm²; volume uses cm³."
  },
  {
    "title": "Check the whole journey",
    "tag": "Story stop 7 · Verify the answer",
    "icon": "🔍",
    "body": "Nova reviews the exhibition plan. She checks the calculations in reverse, estimates the totals and asks whether the final result makes sense for the number of visitors and the available budget.",
    "quote": "A final answer should fit the story and the units.",
    "tip": "Reread the question and check every step, not only the last calculation."
  }
];
export default function StoryPhase({muted,onNext}) {
 const [index,setIndex]=useState(0),slide=slides[index];
 useEffect(()=>{stopNarration();if(!muted)narrate(storySlideNarration(index),true);return ()=>stopNarration();},[muted,index]);
 const change=n=>{stopNarration();setIndex(n);};
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card story-card">
  <div className="phase-band story-band"/><div className="story-top"><div className="eyebrow orange">📖 PHASE 2 · NOVA'S STORY</div><span className="slide-count">SLIDE {index+1} / {slides.length}</span></div>
  <div className="story-layout"><div className="story-art reasoning-story-art"><img src={`/assets/images/story-${index+1}.${[1,2,3,4,6].includes(index+1)?'png':'webp'}`} alt={`Nova and classmates: ${slide.tag}`} /><div className="art-caption">NOVA'S MULTI-STEP NOTEBOOK</div></div>
   <div className="story-copy"><div className="story-tag">{slide.tag}</div><h2 className="phase-title">{slide.title}</h2><p>{slide.body}</p><blockquote>{slide.quote}</blockquote><div className="story-tip">💡 <b>Think about it:</b> {slide.tip}</div></div></div>
  <div className="story-controls"><div className="dots">{slides.map((s,i)=><button key={s.title} className={i===index?'dot active':'dot'} onClick={()=>change(i)} aria-label={`Go to slide ${i+1}`}/>)}</div><div className="control-buttons"><button className="btn-secondary" onClick={()=>change(Math.max(0,index-1))} disabled={index===0}>← Back</button>{index<slides.length-1?<button className="btn-primary" onClick={()=>change(index+1)}>Next slide →</button>:<button className="btn-primary" onClick={onNext}>Open the multi-step lab →</button>}</div></div>
 </div></section>;
}
