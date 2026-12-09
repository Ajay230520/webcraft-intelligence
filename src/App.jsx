import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Check, Copy, ExternalLink, Menu, Search, Volume2, VolumeX, X, Sparkles, MousePointer2 } from "lucide-react";
import StudioScene from "./StudioScene.jsx";
gsap.registerPlugin(ScrollTrigger);

const skills = [
["01","Frontend Design","designer","Before the first line","The art director","Turns a loose idea into a visual direction: hierarchy, type, colour, layout and one moment worth remembering.","npx skills add anthropics/skills --skill frontend-design","https://github.com/anthropics/skills"],
["02","Taste","designer","While shaping the page","The taste filter","Pushes past the first obvious answer. Fewer generic patterns, stronger references and a more considered finish.","npx skills add Leonxlnx/taste-skill --skill design-taste-frontend","https://github.com/Leonxlnx/taste-skill"],
["03","Impeccable","designer","When the first draft exists","The design critic","Audits an existing interface and gives practical direction on what feels generic, inconsistent or unfinished.","npx impeccable install","https://github.com/pbakaus/impeccable"],
["04","UI UX Pro Max","designer","When you need a direction","The visual library","A broad reference system for UI styles, palettes, typography pairings and design decisions.","npx skills add nextlevelbuilder/ui-ux-pro-max-skill","https://github.com/nextlevelbuilder/ui-ux-pro-max-skill"],
["05","GSAP skills","animator","When the story needs movement","The motion director","Official guidance for timelines, scroll choreography, pinned scenes, easing and performance.","npx skills add greensock/gsap-skills","https://github.com/greensock/gsap-skills"],
["06","Emil Kowalski’s skills","animator","For the small details","The interaction coach","Makes menus, buttons, toggles and feedback feel responsive, calm and natural.","npx skills@latest add emilkowalski/skills","https://github.com/emilkowalski/skills"],
["07","Three.js skills","animator","When a page needs depth","The 3D specialist","Helps an agent build real-time scenes and interactive objects without treating WebGL as decoration.","npx skills add cloudai-x/threejs-skills","https://github.com/cloudai-x/threejs-skills"],
["08","ThreeUI","library","When you need a head start","The component shelf","A React library of ready-made 3D canvases and interface components. Community and Pro have different terms.","npm install @designcodeio/threeui","https://github.com/MengTo/threeui"],
["09","Meng To’s Skills","library","When a visual needs a spark","The effects shelf","A collection of visual effects and illustration workflows to adapt selectively to your own project.","npx skills add MengTo/Skills","https://github.com/MengTo/Skills"]
].map(([id,name,kind,stage,role,desc,command,url])=>({id,name,kind,stage,role,desc,command,url}));

const references = [
["Details","Find a pattern","A searchable collection of real website sections and interactions.","https://details.so"],
["Awwwards","Study the craft","Ambitious brand experiences and the people building them.","https://www.awwwards.com"],
["Codrops","Learn by making","Experiments, tutorials and working creative-code demos.","https://tympanus.net/codrops/"],
["Hover States","Explore ideas","Unusual interactions and experimental digital work.","https://hoverstat.es"],
["SiteInspire","Find a direction","A curated index of thoughtful web design.","https://www.siteinspire.com"],
["recent.design","Motion library","A visual feed of motion and interaction references.","https://recent.design"],
["Pinterest","Collect a mood","Build a visual board before you brief your agent.","https://www.pinterest.com"]
];
const examples = [["Premotio","Motion-led presentation","https://premotio.com"],["Emblematica","Distinctive studio identity","https://emblematica.agency"],["Agrumea Farm","Product-led visual storytelling","https://agrumeafarm.it"],["Casa Momo","Place, type and atmosphere","https://casamomo.at"],["Seasats","Layered technical storytelling","https://seasats.com"],["100 Years Monet","Art-led digital experience","https://100yearsmonet.com"],["Lando Norris","Personality-led design","https://landonorris.com"]];
const checklist = ["The design direction was agreed before implementation.","The typography loads and has a deliberate hierarchy.","Every navigation item and button has a real action.","The page works at phone, tablet and desktop widths.","Reduced-motion settings are respected.","3D has a fallback and never blocks the content.","Sound is opt-in, quiet and can be switched off.","Inspiration, code and assets are credited correctly."];

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <div className="scene-static"><span>FIELD STUDY / 001</span><b>Ideas<br/>in orbit.</b></div> : this.props.children; }
}
function makeSound() {
  let context;
  return async (kind) => {
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      context ||= new Audio();
      if (context.state === "suspended") await context.resume();
      const [from,to,duration] = ({tap:[440,520,.045],select:[420,640,.085],copy:[660,880,.1],done:[520,780,.16]})[kind] || [440,520,.045];
      const osc=context.createOscillator(), gain=context.createGain();
      osc.type="sine"; osc.frequency.setValueAtTime(from,context.currentTime); osc.frequency.exponentialRampToValueAtTime(to,context.currentTime+duration);
      gain.gain.setValueAtTime(.0001,context.currentTime); gain.gain.exponentialRampToValueAtTime(.018,context.currentTime+.008); gain.gain.exponentialRampToValueAtTime(.0001,context.currentTime+duration);
      osc.connect(gain); gain.connect(context.destination); osc.start(); osc.stop(context.currentTime+duration+.01);
    } catch { /* Sound is optional. */ }
  };
}

export default function App() {
  const [soundOn,setSoundOn]=useState(false), sound=useMemo(makeSound,[]);
  const [menuOpen,setMenuOpen]=useState(false), [activeFilter,setActiveFilter]=useState("all"), [search,setSearch]=useState("");
  const [activePhase,setActivePhase]=useState("01");
  const [completed,setCompleted]=useState(()=>{try{return JSON.parse(localStorage.getItem("webcraft-checks")||"[]")}catch{return[]}});
  const [copied,setCopied]=useState("");
  const [project,setProject]=useState("A website for my idea"),[audience,setAudience]=useState("people discovering the project"),[brand,setBrand]=useState("My project"),[reference,setReference]=useState("https://www.awwwards.com"),[mood,setMood]=useState("editorial, tactile, expressive and quietly playful");
  const [promptReady,setPromptReady]=useState(false);
  const rootRef=useRef(null);
  useEffect(()=>{
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const ctx=gsap.context(()=>{
      gsap.from(".hero-kicker, .hero-title, .hero-description, .hero-actions, .hero-footnote",{y:22,opacity:0,duration:.85,stagger:.1,ease:"power3.out",delay:.12});
      gsap.from(".hero-art",{y:34,opacity:0,scale:.96,duration:1.15,ease:"power3.out",delay:.2});
      gsap.utils.toArray("[data-reveal]").forEach(node=>gsap.fromTo(node,{y:26,opacity:0},{y:0,opacity:1,duration:.75,ease:"power2.out",scrollTrigger:{trigger:node,start:"top 88%",once:true}}));
      gsap.to(".ticker-track",{xPercent:-50,duration:32,repeat:-1,ease:"none"});
    },rootRef);
    return ()=>ctx.revert();
  },[]);
  useEffect(()=>{
    const line=document.querySelector(".reading-line");
    const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;line.style.width=(max>0?window.scrollY/max*100:0)+"%";};
    window.addEventListener("scroll",update,{passive:true}); update();
    return ()=>window.removeEventListener("scroll",update);
  },[]);
  const filtered=useMemo(()=>skills.filter(s=>(activeFilter==="all"||s.kind===activeFilter)&&(s.name+" "+s.desc+" "+s.role).toLowerCase().includes(search.toLowerCase())),[activeFilter,search]);
  const phases=[{id:"01",name:"Designer",title:"Find the point of view.",text:"Give your agent a real brief, a visual reference and a reason for every design decision.",skills:"Frontend Design · Taste · Impeccable · UI UX Pro Max"},{id:"02",name:"Animator",title:"Give the idea a rhythm.",text:"Motion should guide attention, explain relationships and make feedback feel immediate.",skills:"GSAP · Emil Kowalski · Three.js"},{id:"03",name:"Library",title:"Borrow the building blocks.",text:"Start with a component when it saves time. Then adapt it until it belongs to your project.",skills:"ThreeUI · Meng To’s Skills"}];
  const prompt=`I am building ${project} for ${audience}. The brand/project name is ${brand}.

REFERENCE TO STUDY: ${reference}
VISUAL DIRECTION: ${mood}

Study the reference's typography, composition, spacing, imagery and motion. Do not copy its brand, assets or exact layout.

Before coding, propose a concise design direction: display and body fonts with working fallbacks; a restrained palette; page hierarchy; one memorable visual moment; image direction; motion plan; responsive and reduced-motion behaviour.

Wait for approval before implementation.

After approval, use React Three Fiber + Drei only for a meaningful 3D scene, GSAP for timeline/scroll choreography, and CSS for simple transitions. Prefer accessible HTML for navigation and content. Keep the page fast and usable if WebGL fails. No fake testimonials, stats or logos. Test links, buttons, keyboard paths and mobile layout. Report exactly what was tested.`;
  const scrollTo=id=>{setMenuOpen(false);if(soundOn)sound("tap");document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});};
  const copyText=async(text,key)=>{
    let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{const el=document.createElement("textarea");el.value=text;el.style.position="fixed";el.style.opacity="0";document.body.appendChild(el);el.select();try{ok=document.execCommand("copy")}catch{ok=false}el.remove()}
    setCopied(ok?key:"failed");if(ok&&soundOn)sound("copy");window.setTimeout(()=>setCopied(""),1700);
  };
  const toggleCheck=item=>{const next=completed.includes(item)?completed.filter(v=>v!==item):[...completed,item];setCompleted(next);localStorage.setItem("webcraft-checks",JSON.stringify(next));if(soundOn)sound("done");};

  return <div className="site-shell" ref={rootRef}>
    <div className="reading-line"/>
    <header className="topbar">
      <a className="brand-lockup" href="#home" aria-label="WebCraft home"><span className="brand-mark">w.</span><span>webcraft<small>FIELD NOTES FOR THE WEB</small></span></a>
      <nav className={menuOpen?"nav-links is-open":"nav-links"} aria-label="Main navigation">{[["The method","method"],["The skills","skills"],["References","references"],["Make a brief","brief"],["Field check","checklist"]].map(([label,id])=><button key={id} onClick={()=>scrollTo(id)}>{label}</button>)}</nav>
      <div className="topbar-actions"><button className="sound-toggle" onClick={()=>setSoundOn(v=>!v)} aria-pressed={soundOn} aria-label={soundOn?"Turn sound off":"Turn sound on"}>{soundOn?<Volume2 size={16}/>:<VolumeX size={16}/>}<span>{soundOn?"Sound on":"Sound off"}</span></button><button className="topbar-cta" onClick={()=>scrollTo("brief")}>Start a project <ArrowUpRight size={15}/></button><button className="mobile-menu" onClick={()=>setMenuOpen(v=>!v)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></div>
    </header>
    <main id="home">
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="kicker-dot"/> A FIELD GUIDE FOR PEOPLE WHO MAKE THINGS <span className="issue">ISSUE Nº 01 / 2026</span></div>
          <h1 className="hero-title">The web is<br/>your <em>canvas.</em></h1>
          <p className="hero-description">A good website is more than clean code. It has a point of view, a little rhythm, and details that make someone stop for a second.</p>
          <div className="hero-actions"><button className="button button-dark" onClick={()=>scrollTo("method")}>Explore the field guide <ArrowDown size={16}/></button><a className="underlined-link" href="#skills">Meet the nine skills <ArrowUpRight size={15}/></a></div>
          <div className="hero-footnote"><span>01 — 09</span><span>DESIGN / MOTION / CODE</span><span>MADE TO BE EXPLORED ↘</span></div>
        </div>
        <div className="hero-art"><div className="art-topline"><span>OBJECT STUDY / 001</span><span>MOVE YOUR POINTER ↗</span></div><div className="art-stage"><div className="art-stamp">W<br/><small>LAB</small></div><SceneBoundary><StudioScene/></SceneBoundary><div className="art-caption"><span>FIG. 01</span><span>AN IDEA TAKING SHAPE</span></div></div><div className="art-bottomline"><span>R3F / THREE.JS / REACT</span><span>INTERACTIVE STUDY</span></div></div>
      </section>
      <div className="ticker"><div className="ticker-track">{Array.from({length:2},(_,i)=><React.Fragment key={i}><span>MAKE WITH INTENTION</span><i>✳</i><span>LESS TEMPLATE, MORE TASTE</span><i>✳</i><span>LET THE DETAILS SPEAK</span><i>✳</i><span>DESIGN / MOTION / CODE</span><i>✳</i></React.Fragment>)}</div></div>
      <section className="method section-wrap" id="method">
        <div className="section-overline" data-reveal><span>01 / THE METHOD</span><span>THREE PARTS, ONE CREATIVE PROCESS</span></div>
        <div className="method-intro" data-reveal><h2>Don't just prompt.<br/><em>Direct the work.</em></h2><p>The best results happen when you give your coding agent specialist knowledge, good references and clear creative direction. Then you review the work like a designer.</p></div>
        <div className="method-layout"><div className="phase-list" role="tablist" aria-label="Creative workflow">{phases.map(p=><button key={p.id} className={activePhase===p.id?"phase-button active":"phase-button"} role="tab" aria-selected={activePhase===p.id} onClick={()=>{setActivePhase(p.id);if(soundOn)sound("select");}}><span>{p.id}</span><b>{p.name}</b><ArrowUpRight size={17}/></button>)}</div>
          <div className="phase-content" role="tabpanel">{phases.filter(p=>p.id===activePhase).map(p=><div key={p.id} className="phase-copy"><span className="phase-index">PHASE {p.id} / 03</span><h3>{p.title}</h3><p>{p.text}</p><div className="phase-related"><span>THE SKILLS</span><b>{p.skills}</b></div></div>)}<div className="phase-doodle" aria-hidden="true"><span>✳</span><i/><b>IDEA<br/>→ FORM</b></div></div>
        </div>
        <div className="process-strip" data-reveal>{[["01","Collect","A reference and a real brief."],["02","Direct","Approve the visual direction."],["03","Make","Build with the right skills."],["04","Refine","Test it like a real person."]].map(([n,t,d])=><div key={n}><span>{n}</span><b>{t}</b><small>{d}</small></div>)}</div>
      </section>
      <section className="skills-section section-wrap" id="skills">
        <div className="section-overline" data-reveal><span>02 / THE TOOLKIT</span><span>NINE SPECIALISTS, ONE BETTER WORKFLOW</span></div>
        <div className="skills-heading" data-reveal><h2>A small team<br/>of <em>very good helpers.</em></h2><p>These are the nine tools and skills covered in the original guide. Explore what each one does, then copy its install command.</p></div>
        <div className="skill-controls"><div className="filter-row">{[["all","All nine"],["designer","Designer"],["animator","Animator"],["library","Library"]].map(([id,label])=><button key={id} className={activeFilter===id?"filter-chip active":"filter-chip"} onClick={()=>{setActiveFilter(id);if(soundOn)sound("select");}}>{label}</button>)}</div><label className="skill-search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Find a skill..." aria-label="Search skills"/>{search&&<button onClick={()=>setSearch("")} aria-label="Clear search"><X size={14}/></button>}</label></div>
        <div className="skill-list">{filtered.map(s=><article className="skill-row" key={s.id}><span className="skill-number">{s.id}</span><div className="skill-main"><div className="skill-name-line"><h3>{s.name}</h3><span>{s.kind}</span></div><p>{s.desc}</p><div className="skill-meta"><span>{s.stage}</span><span>{s.role}</span></div><div className="command-line"><code>{s.command}</code><button onClick={()=>copyText(s.command,s.id)} aria-label={"Copy "+s.name+" command"}>{copied===s.id?<Check size={14}/>:<Copy size={14}/>}</button></div></div><div className="skill-actions"><button className="copy-command" onClick={()=>copyText(s.command,s.id)} aria-label={"Copy install command for "+s.name}>{copied===s.id?<Check size={16}/>:<Copy size={16}/>}<span>{copied===s.id?"Copied":"Install command"}</span></button><a href={s.url} target="_blank" rel="noreferrer" aria-label={"Open "+s.name+" source"}><ArrowUpRight size={18}/></a></div></article>)}{filtered.length===0&&<div className="no-results">No match yet. Try a different word.</div>}</div>
        <aside className="component-note"><Sparkles size={19}/><p><b>A useful distinction:</b> ThreeUI is a component library, not an agent skill. Its Community edition is MIT-licensed; Pro source has separate terms. Choose a component because it solves a real design problem.</p><a href="https://github.com/MengTo/threeui" target="_blank" rel="noreferrer">Explore ThreeUI <ArrowUpRight size={14}/></a></aside>
      </section>
      <section className="motion-section" id="motion"><div className="motion-inner section-wrap">
        <div className="section-overline light" data-reveal><span>03 / THE FEELING</span><span>ANIMATION WITH A REASON</span></div>
        <div className="motion-heading" data-reveal><h2>Make the page<br/><em>feel alive.</em></h2><p>Motion is not a checklist. It is timing, anticipation and feedback. A single well-made transition beats twenty things moving at once.</p></div>
        <div className="motion-exhibit"><div className="exhibit-copy"><span>STUDY Nº 02 / MOVEMENT</span><h3>Less noise.<br/><em>More intention.</em></h3><p>Use GSAP for sequences that need choreography. Use CSS for small states. Use 3D when it adds a sense of space you cannot get any other way.</p><a href="https://gsap.com/docs/v3/Plugins/ScrollTrigger/" target="_blank" rel="noreferrer">Read the ScrollTrigger docs <ArrowUpRight size={15}/></a></div><div className="motion-art" aria-label="Animated typographic motion study"><div className="motion-art-grid"/><div className="motion-orbit orbit-a"/><div className="motion-orbit orbit-b"/><span className="motion-glyph">↗</span><b>MOVE<br/><i>WITH</i><br/>MEANING</b><small>GSAP / SCROLL / TIMING</small></div></div>
        <div className="motion-rules">{[["01","Give motion a job","Reveal, guide, explain or confirm."],["02","Respect the rhythm","Use easing and pauses with purpose."],["03","Keep the exit clear","Reduced motion and simple fallbacks matter."]].map(([n,t,d])=><div key={n}><span>{n}</span><b>{t}</b><small>{d}</small></div>)}</div>
      </div></section>
      <section className="references-section section-wrap" id="references">
        <div className="section-overline" data-reveal><span>04 / THE REFERENCE DESK</span><span>LOOK CLOSELY. MAKE IT YOUR OWN.</span></div>
        <div className="references-heading" data-reveal><h2>Good work leaves<br/><em>clues behind.</em></h2><p>Study the decisions, not just the screenshots. Ask what the type, layout, transitions and pacing are doing for the story.</p></div>
        <div className="reference-layout"><div className="reference-list">{references.map(([name,type,note,url],i)=><a href={url} target="_blank" rel="noreferrer" key={name} className="reference-link"><span>0{i+1}</span><b>{name}</b><small>{type}</small><ArrowUpRight size={17}/><p>{note}</p></a>)}</div>
          <aside className="example-board"><div className="board-top"><span>THE PINBOARD</span><span>7 PLACES TO START</span></div><div className="board-title">Collect references.<br/><em>Find your own voice.</em></div><div className="example-links">{examples.map(([name,desc,url],i)=><a href={url} target="_blank" rel="noreferrer" key={name}><span>0{i+1}</span><div><b>{name}</b><small>{desc}</small></div><ExternalLink size={14}/></a>)}</div><p className="board-foot">Examples from the source guide. Visit each site to explore the full experience.</p></aside>
        </div>
      </section>
      <section className="brief-section section-wrap" id="brief">
        <div className="section-overline" data-reveal><span>05 / THE BRIEF BUILDER</span><span>START WITH A BETTER QUESTION</span></div>
        <div className="brief-heading" data-reveal><h2>Give your next idea<br/>a <em>proper brief.</em></h2><p>Fill in a few details. Get a prompt that asks your coding agent to study, plan and wait for your approval before it writes code.</p></div>
        <div className="brief-grid"><form className="brief-form" onSubmit={e=>{e.preventDefault();setPromptReady(true);}}>
          <label>WHAT ARE YOU MAKING?<input value={project} onChange={e=>setProject(e.target.value)} placeholder="A portfolio, shop, dashboard..."/></label>
          <label>WHO IS IT FOR?<input value={audience} onChange={e=>setAudience(e.target.value)} placeholder="Your audience"/></label>
          <label>PROJECT / BRAND NAME<input value={brand} onChange={e=>setBrand(e.target.value)} placeholder="Name of your project"/></label>
          <label>REFERENCE URL<input type="url" value={reference} onChange={e=>setReference(e.target.value)} placeholder="https://..."/></label>
          <label>HOW SHOULD IT FEEL?<textarea value={mood} onChange={e=>setMood(e.target.value)} rows={3}/></label>
          <button className="button button-orange" type="submit">Create my creative brief <ArrowUpRight size={16}/></button>
        </form><div className="brief-preview"><div className="preview-top"><span>YOUR CREATIVE DIRECTION</span><span>LIVE PREVIEW</span></div><div className="preview-mark">“</div><p>Don't ask AI to make it pretty. Give it a reason to make something <em>memorable.</em></p><div className="preview-bottom"><span>STUDY → PLAN → APPROVE → BUILD</span><span>WEBCRAFT / 001</span></div>{promptReady&&<div className="prompt-ready"><Check size={16}/> Your brief is ready below.</div>}</div></div>
        <div className="generated-prompt"><div><span>THE GENERATED PROMPT</span><p>{prompt}</p></div><button className="button button-dark" onClick={()=>copyText(prompt,"prompt")}>{copied==="prompt"?<Check size={16}/>:<Copy size={16}/>} {copied==="prompt"?"Copied":"Copy full prompt"}</button></div>
      </section>
      <section className="check-section section-wrap" id="checklist">
        <div className="section-overline" data-reveal><span>06 / BEFORE YOU SHIP</span><span>THE LAST 10 PERCENT MATTERS</span></div>
        <div className="check-heading"><div><h2>Make it work.<br/><em>Then make it right.</em></h2><p>A tiny launch ritual. Your progress stays in this browser.</p></div><div className="progress-count"><b>{Math.round(completed.length/checklist.length*100)}<small>%</small></b><span>{completed.length} / {checklist.length} CHECKED</span><i><span style={{width:(completed.length/checklist.length*100)+"%"}}/></i></div></div>
        <div className="check-items">{checklist.map((item,i)=><label className={completed.includes(item)?"check-item checked":"check-item"} key={item}><span>0{i+1}</span><input type="checkbox" checked={completed.includes(item)} onChange={()=>toggleCheck(item)}/><i>{completed.includes(item)&&<Check size={13}/>}</i><b>{item}</b><small>{completed.includes(item)?"DONE":"TO CHECK"}</small></label>)}</div>
        <div className="sound-card"><div className="sound-icon"><MousePointer2 size={18}/></div><div><b>Sound is a small detail, not a requirement.</b><p>Optional interface tones are off by default. Turn them on only if they make the experience better for you.</p></div><button className="sound-toggle" onClick={()=>setSoundOn(v=>!v)}>{soundOn?<Volume2 size={16}/>:<VolumeX size={16}/>} {soundOn?"Turn sound off":"Try sound"}</button></div>
      </section>
    </main>
    <footer className="footer"><div className="footer-main"><a className="footer-brand" href="#home">webcraft<span>.</span></a><p>Build with curiosity.<br/><em>Finish with intention.</em></p><button className="footer-up" onClick={()=>scrollTo("home")}>Back to the top <ArrowUpRight size={16}/></button></div><div className="footer-meta"><span>WEBCRAFT INTELLIGENCE / FIELD GUIDE 001</span><span>DESIGN × MOTION × CODE</span><a href="https://github.com/Ajay230520/webcraft-intelligence" target="_blank" rel="noreferrer">OPEN SOURCE REPOSITORY <ArrowUpRight size={12}/></a></div></footer>
  </div>;
}
