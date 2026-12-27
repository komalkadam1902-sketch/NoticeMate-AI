// Welcome screen. Loads after app.js and features.js
(()=>{
const css=document.createElement("style");
css.textContent=`
header{padding-top:24px;padding-bottom:24px;border-radius:0}
#hero{max-width:876px;margin:24px auto 22px;padding:0 18px}
.stage{display:flex;flex-wrap:wrap;gap:26px;align-items:center;background:#120f33;color:#fff;border-radius:28px;padding:32px;box-shadow:0 24px 60px #120f3355}
.stage>div{flex:1 1 300px}
.stage h2{color:#fff;font-size:clamp(1.8rem,5vw,2.7rem);line-height:1.2;margin:0 0 12px}
.paper{position:relative;background:#fffdf5;color:#555;border-radius:8px;padding:22px;overflow:hidden;font-family:Georgia,serif;font-size:.9rem}
.paper::after{content:"";position:absolute;left:0;right:0;height:46px;background:linear-gradient(transparent,#ffd1668c,transparent);animation:scan 3.5s linear infinite}
.chip{display:block;width:fit-content;margin-top:10px;padding:7px 14px;border-radius:30px;background:#4a35d1;color:#fff;font:700 .95rem "Segoe UI",sans-serif;animation:pop .6s both}
.chip:nth-of-type(2){animation-delay:1s;background:#d6337c}
.chip:nth-of-type(3){animation-delay:1.8s;background:#0b7a5c}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:18px}
.cards button{margin:0;border-radius:18px;color:#fff;text-align:left;padding:20px;font-size:1.05rem}
.cards button span{display:block;font-size:2.4rem}
.cards button:nth-child(1){background:linear-gradient(135deg,#4a35d1,#d6337c)}
.cards button:nth-child(2){background:linear-gradient(135deg,#0b7a5c,#12a37a)}
.cards button:nth-child(3){background:linear-gradient(135deg,#c2410c,#f08c00)}
@keyframes scan{from{top:-46px}to{top:100%}}
@keyframes pop{from{opacity:0;transform:scale(.3)}70%{transform:scale(1.1)}}`;
document.head.appendChild(css);
const hero=document.createElement("div");hero.id="hero";
document.querySelector("main").before(hero);
const main=document.querySelector("main");main.style.marginTop="0";

function draw(){
  const hi=lang==="hi", say=(a,b)=>hi?b:a;
  hero.textContent="";
  const stage=el("div","",hero,"stage"), left=el("div","",stage);
  el("h2",say("Long notice. Simple answer.","लंबा नोटिस। आसान जवाब।"),left);
  el("p",say("Find out if you qualify, which papers you need and how many days are left.","जानिए आप पात्र हैं या नहीं, कौन से कागज़ चाहिए और कितने दिन बाकी हैं।"),left);
  const start=el("button",say("Start now ↓","शुरू करें ↓"),left);
  start.onclick=()=>main.scrollIntoView({behavior:"smooth"});
  const paper=el("div","",el("div","",stage),"paper");
  el("div","“Applicants shall have attained the requisite age and the annual family income shall not exceed the prescribed ceiling…”",paper);
  el("span",say("🎂 Age: 16 to 30","🎂 आयु: 16 से 30"),paper,"chip");
  el("span",say("💰 Income up to ₹2,50,000","💰 आय ₹2,50,000 तक"),paper,"chip");
  el("span",say("📅 Apply by 31 Jan 2027","📅 आखिरी तारीख 31 जनवरी 2027"),paper,"chip");
  const cards=el("div","",hero,"cards");
  const info=[["🎓",say("Student scholarship","छात्रवृत्ति")],["☀️",say("Farmer solar pump","किसान सोलर पंप")],["🏠",say("Housing grant","आवास अनुदान")]];
  Object.keys(SCHEMES).forEach((name,i)=>{
    const b=el("button","",cards);
    el("span",info[i][0],b);b.append(info[i][1]+" →");
    b.onclick=()=>{
      $("scheme").value=name;$("scheme").onchange();$("process").click();
      setTimeout(()=>$("results").scrollIntoView({behavior:"smooth"}),750);
    };
  });
}
$("lang").addEventListener("click",draw);
draw();
})();
