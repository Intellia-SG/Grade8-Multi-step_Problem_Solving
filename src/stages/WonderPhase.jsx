import React,{useEffect} from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate,stopNarration } from '../audio.js';
import { wonderNarration } from '../data/narration.js';
export default function WonderPhase({muted,onNext}) {
 useEffect(()=>{narrate(wonderNarration(),!muted);return ()=>stopNarration();},[muted]);
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card wonder-card">
  <div className="phase-band wonder-band"/><div className="eyebrow violet">🪜 PHASE 1 · WONDER & CURIOSITY</div>
  <h2 className="phase-title">Some questions need more than one calculation.<br/><span>Build the answer one step at a time.</span></h2>
  <div className="wonder-visual"><div className="festival-icon">🪜</div><div className="challenge-stat"><strong>4 × 36 − 135</strong><span>A multi-step challenge</span><div className="stat-divider"/><strong>One clear plan</strong><span>Find the total, identify what is used, then calculate what remains.</span></div><div className="mini-facts"><div>🧩 Break it down</div><div>✏️ Show each step</div><div>✓ Check the result</div></div></div>
  <p className="lead-copy">A multi-step problem requires two or more connected calculations. The result of one step is used in the next. To solve one, identify what is known and what is asked, decide the order of operations, calculate carefully, keep units consistent and check the final answer in context.</p>
  <div className="question-callout">❔ <span>What must you find first? Which result will you need next? How can you tell whether your final answer is reasonable?</span></div>
  <button className="btn-primary" onClick={onNext}>Meet Nova and the challenge →</button>
 </div></section>;
}
