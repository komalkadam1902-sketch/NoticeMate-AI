(()=>{
const box=document.createElement("section");$("results").append(box);
const first=(k,re)=>find(k).find(u=>re.test(u.en));
function simple(){
  const out=[];
  let u,m;
  if(u=first("rules",/(\d+)\s*to\s*(\d+)\s*years/i)){m=u.en.match(/(\d+)\s*to\s*(\d+)/);out.push([u,`You must be ${m[1]} to ${m[2]} years old.`]);}
  if(u=first("rules",/income.*Rs\.?\s*[\d,]+/i)){m=u.en.match(/Rs\.?\s*([\d,]+)/i);out.push([u,`Your family should earn Rs. ${m[1]} or less in a year.`]);}
  if(u=first("rules",/category\s*:/i)){m=u.en.split(":")[1].trim();out.push([u,/all/i.test(m)?"People of every category can apply.":`Only these groups can apply: ${m}.`]);}
  if(u=first("date",/last date/i)){m=u.en.match(/is\s+(.+?)\.?$/i);if(m)out.push([u,`Send your form before ${m[1]} ends.`]);}
  return out;
}
function draw(){
  box.textContent="";
  el("h2","My action plan",box);
  const plan=el("ol","",box);
  [["Collect your documents",find("docs")[0]],["Apply on the official portal",find("portal")[0]],["Submit before the last date",find("date")[0]]].forEach(([step,u])=>{
    const li=el("li",step+": "+(u?u.en:"not given in the document"),plan);
    if(u)el("span",u.ref,li,"cite");
  });
  const easy=el("button","Explain in simple words",box), list=el("div","",box);
  list.hidden=true;
  const rows=simple();
  if(!rows.length)el("p","No simple version for this document.",list);
  rows.forEach(([u,text])=>{const p=el("p",u.en,list);el("br","",p);el("strong","Simply: "+text,p);el("span",u.ref,p,"cite");});
  easy.onclick=()=>{list.hidden=!list.hidden;easy.textContent=list.hidden?"Explain in simple words":"Hide simple words";};
  const share=el("button","Share on WhatsApp",box);
  share.onclick=()=>{
    const lines=[find("title")[0]||units[0],...find("rules"),...find("date")].filter(Boolean).map(u=>u.en);
    window.open("https://wa.me/?text="+encodeURIComponent(lines.join("\n")+"\n"+location.href),"_blank");
  };
}
const before=summary;
summary=()=>{before();draw();};
})();(()=>{
  const css=document.createElement("style");
  css.textContent=`
  #splash{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;text-align:center;padding:20px;color:#fff;cursor:pointer;background:linear-gradient(135deg,#0f0c29,#4a35d1,#d6337c);transition:opacity .6s,transform .6s}
  #splash>*{animation:up .7s ease both}
  #splash .icon{font-size:5rem;animation:spinin 1s ease both}
  #splash .name{font-size:clamp(2.2rem,9vw,4.5rem);font-weight:800;animation-delay:.3s}
  #splash .tag{font-size:1.2rem;animation-delay:.6s}
  #splash .badges{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;animation-delay:.9s}
  #splash .badges span{border:1px solid #fff8;border-radius:30px;padding:6px 16px}
  #splash .by{font-size:1.1rem;color:#ffd166;font-weight:700;animation-delay:1.2s}
  #splash .bar{width:220px;height:6px;border-radius:6px;background:#fff3;overflow:hidden}
  #splash .bar i{display:block;height:100%;background:#ffd166;animation:fill 3.5s linear both}
  @keyframes up{from{opacity:0;transform:translateY(30px)}}
  @keyframes spinin{from{opacity:0;transform:scale(0) rotate(-360deg)}}
  @keyframes fill{from{width:0}to{width:100%}}`;
  document.head.appendChild(css);
  const splash=document.createElement("div");
  splash.id="splash";
  splash.innerHTML='<div class="icon">📜</div><div class="name">NoticeMate AI</div><div class="tag">Long notice. Simple answer.</div><div class="badges"><span>✅ Eligibility</span><span>📄 Documents</span><span>⏳ Deadline</span></div><div class="by">Made by Komal Kadam</div><div class="bar"><i></i></div>';
  document.body.appendChild(splash);
  const close=()=>{splash.style.opacity=0;splash.style.transform="scale(1.1)";setTimeout(()=>splash.remove(),600);};
  splash.onclick=close;
  setTimeout(close,3500);
})();
