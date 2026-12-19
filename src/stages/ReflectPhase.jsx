import React,{useState} from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
export default function ReflectPhase({xp,worldResults,onComplete}) {
 const [reflection,setReflection]=useState(''),[submitted,setSubmitted]=useState(false);
 const totalStars=worldResults.reduce((a,b)=>a+(b||0),0);
 const skills=['Identify what is known and what is asked','Put calculations in a logical order','Use brackets and operation rules correctly','Calculate fractions of quantities','Apply percentage changes in sequence','Use ratios to find and scale parts','Track positive and negative changes','Calculate area, perimeter and volume','Connect speed, distance and time','Check units and verify the final result'];
 const submit=()=>{if(reflection.trim().length<12)return;setSubmitted(true);confetti({particleCount:130,spread:75,origin:{y:.65}});};
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card reflect-card">
  <div className="phase-band reflect-band"/><div className="eyebrow indigo">🏆 PHASE 5 · REFLECT & CELEBRATE</div><h2 className="phase-title">You mastered <span>multi-step problem solving!</span></h2>
  <div className="final-stats"><div><span>✨</span><b>{xp}</b><small>Total XP</small></div><div><span>★</span><b>{totalStars}/30</b><small>Stars earned</small></div><div><span>🏆</span><b>{worldResults.filter(x=>x!==null).length}/10</b><small>Worlds cleared</small></div></div>
  <h3 className="reflection-heading">Your multi-step skills</h3><div className="strategy-toolkit">{skills.map((p,i)=><div key={p}><span>{i+1}</span>{p}</div>)}</div>
  <div className="reflection-form"><label htmlFor="reflection">Which step in a multi-step problem do you find most important? Explain how you check your final answer.</label><textarea id="reflection" value={reflection} onChange={e=>setReflection(e.target.value)} placeholder="I write the steps in order because..." rows={3}/><div className="reflection-bottom"><small>{reflection.trim().length}/12 minimum characters</small><button className="btn-primary" onClick={submit} disabled={reflection.trim().length<12||submitted}>➤ {submitted?'Reflection saved':'Submit reflection'}</button></div></div>
  {submitted&&<div className="feedback-panel correct"><span>🎉</span><div><b>Quest complete!</b><p>You can now break a complex maths question into connected calculations, show each step and check whether your answer makes sense.</p></div></div>}
  <button className="btn-secondary restart-button" onClick={onComplete}>Back to the beginning</button>
 </div></section>;
}
