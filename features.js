// Countdown, documents checklist, read aloud. Loads after app.js
(()=>{
const css=document.createElement("style");
css.textContent="#count{font-size:1.5rem;font-weight:700;background:#fff4d1;padding:14px;border-radius:12px;text-align:center}#extra label{display:block;padding:8px 0;cursor:pointer}#extra progress{width:100%;height:16px;accent-color:#2447d6}";
document.head.appendChild(css);
const box=document.createElement("section");box.id="extra";$("results").prepend(box);
const M=["january","february","march","april","may","june","july","august","september","october","november","december"];
let done=new Set(), current=null;
const say=(en,hi)=>lang==="hi"?hi:en;

function countdown(){
  let d;
  for(const u of find("date")){
    const m=u.en.match(/(\d{1,2})\s+([a-z]+),?\s+(\d{4})/i), n=u.en.match(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/);
    if(m&&M.includes(m[2].toLowerCase())) d=new Date(+m[3],M.indexOf(m[2].toLowerCase()),+m[1]);
    else if(n) d=new Date(+n[3],n[2]-1,+n[1]);
    if(d) break;
  }
  if(!d) return say("Deadline date not found","अंतिम तारीख नहीं मिली");
  const days=Math.round((d-new Date().setHours(0,0,0,0))/86400000);
  if(days<0) return say("The deadline has passed","अंतिम तारीख निकल चुकी है");
  if(days===0) return say("Today is the last day!","आज आखिरी दिन है!");
  return say(`⏳ ${days} days left to apply`,`⏳ आवेदन के लिए ${days} दिन बाकी`);
}

function render(){
  speechSynthesis.cancel();
  if(current!==units){current=units;done=new Set();}
  box.textContent="";
  el("div",countdown(),box).id="count";
  const items=find("docs").flatMap(u=>show(u).split(/,|।/)).map(s=>s.trim().replace(/\.$/,"")).filter(Boolean);
  if(items.length){
    el("h2",say("My documents checklist","मेरे कागज़ों की सूची"),box);
    const bar=el("progress","",box), note=el("p","",box);bar.max=items.length;
    const update=()=>{bar.value=done.size;note.textContent=`${done.size} / ${items.length} `+say("ready","तैयार");};
    items.forEach((name,i)=>{
      const label=el("label","",box), c=document.createElement("input");
      c.type="checkbox";c.checked=done.has(i);
      c.onchange=()=>{c.checked?done.add(i):done.delete(i);update();};
      label.append(c," "+name);
    });
    update();
  }
  const btn=el("button",say("🔊 Read summary aloud","🔊 सारांश सुनें"),box);
  btn.onclick=()=>{
    if(speechSynthesis.speaking){speechSynthesis.cancel();return;}
    const copy=$("summaryBox").cloneNode(true);
    copy.querySelectorAll(".cite").forEach(e=>e.remove());
    const text=[...copy.children].map(e=>e.textContent).join(". ");
    const s=new SpeechSynthesisUtterance(text);
    s.lang=lang==="hi"?"hi-IN":"en-IN";
    speechSynthesis.speak(s);
  };
}

const base=summary;
summary=()=>{base();render();};
})();
// Eligibility meter and confetti
;(()=>{
  const out=$("eligOut");
  const meter=document.createElement("div");
  out.before(meter);
  $("check").addEventListener("click",()=>{
    const marks=[...out.querySelectorAll("li")].map(li=>li.textContent[0]);
    const pass=marks.filter(m=>m==="✅").length;
    const total=marks.filter(m=>"✅❌❔".includes(m)).length;
    const pct=total?Math.round(pass*100/total):0;
    const color=pct===100?"#0b7a5c":"#e07b00";
    meter.innerHTML=`<div style="width:150px;height:150px;border-radius:50%;margin:16px auto;display:grid;place-items:center;background:conic-gradient(${color} ${pct}%,#e6e8f5 0)"><div style="width:112px;height:112px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:1.8rem;font-weight:700;color:${color}">${pass}/${total}</div></div>`;
    if(total===3&&pass===3) for(let i=0;i<90;i++){
      const p=document.createElement("i");
      p.style.cssText=`position:fixed;top:-12px;left:${Math.random()*100}vw;width:9px;height:14px;z-index:99;pointer-events:none;background:hsl(${Math.random()*360},85%,55%)`;
      document.body.appendChild(p);
      p.animate([{transform:"none"},{transform:`translateY(105vh) rotate(${Math.random()*720}deg)`}],{duration:1500+Math.random()*1500,fill:"forwards"}).onfinish=()=>p.remove();
    }
  });
  $("process").addEventListener("click",()=>meter.textContent="");
  $("lang").addEventListener("click",()=>meter.textContent="");
})();
