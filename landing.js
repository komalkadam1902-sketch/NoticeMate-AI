;(()=>{
  const css=document.createElement("style");
  css.textContent=`
  body{background:#fdf6e9}
  header{background:#0f3d2e;animation:none;padding-top:18px;padding-bottom:18px;border-radius:0}
  header::after{display:none}
  h1{font-size:1.8rem}
  header button:first-of-type{margin-left:auto}
  header button{background:#ffffff22;border:2px solid #fff8;box-shadow:none;color:#fff}
  #hero{display:none}
  #land{max-width:900px;margin:0 auto;padding:18px;color:#14281f}
  .sky{position:relative;overflow:hidden;text-align:center;border-radius:28px;padding:46px 20px 90px;background:linear-gradient(#ffd27a,#ffefd0)}
  .sky h2{border:0;padding:0;margin:0;color:#0f3d2e;font-size:clamp(1.9rem,6vw,3.2rem);line-height:1.25;position:relative}
  .sky p{font-size:1.15rem;margin:10px 0 0;position:relative}
  .sun{position:absolute;width:150px;height:150px;border-radius:50%;background:#ff9f1c;right:8%;bottom:10px;animation:sunup 2s ease both}
  .hill{position:absolute;left:-10%;width:75%;height:110px;bottom:-60px;border-radius:50%;background:#2f7d4f}
  .hill+.hill{left:40%;background:#0f3d2e}
  .who{text-align:center;font-size:1.4rem;font-weight:800;margin:24px 0 12px}
  .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}
  #land .tiles button{margin:0;padding:22px 14px;background:#fff;color:#14281f;border:3px solid #0f3d2e;border-radius:22px;box-shadow:6px 6px 0 #0f3d2e;text-align:center}
  #land .tiles button:hover{background:#fff4d6;transform:translate(-3px,-3px);box-shadow:10px 10px 0 #0f3d2e}
  .tiles .ic{display:block;font-size:3.6rem}
  .tiles .nm{display:block;font-size:1.15rem;margin:6px 0}
  .tiles .dy{display:inline-block;background:#c2410c;color:#fff;border-radius:20px;padding:2px 12px;font-size:.85rem}
  #land .own{display:block;margin:24px auto 0;background:#0f3d2e;color:#fff}
  @keyframes sunup{from{transform:translateY(160px)}}`;
  document.head.appendChild(css);
  const land=document.createElement("div");land.id="land";
  const main=document.querySelector("main");main.before(land);
  const upload=main.querySelector("section");upload.hidden=true;
  const L={
    en:["Government schemes, in simple words","Know your eligibility, papers and last date","Who are you?","Student","Farmer: solar pump","Family: housing","Farmer: PM-KISAN","days left","No date listed","📄 I have my own notice"],
    hi:["सरकारी योजना, आसान भाषा में","पात्रता, कागज़ और अंतिम तारीख जानें","आप कौन हैं?","विद्यार्थी","किसान: सोलर पंप","परिवार: घर","किसान: PM-KISAN","दिन बाकी","तारीख नहीं दी","📄 मेरे पास अपना नोटिस है"],
    mr:["सरकारी योजना, सोप्या भाषेत","पात्रता, कागदपत्रे आणि शेवटची तारीख जाणून घ्या","तुम्ही कोण आहात?","विद्यार्थी","शेतकरी: सौर पंप","कुटुंब: घरकुल","शेतकरी: PM-KISAN","दिवस बाकी","तारीख दिलेली नाही","📄 माझ्याकडे स्वतःची सूचना आहे"]
  };
  const icons=["🎓","👨‍🌾","🏠","🌾"];
  const M=["January","February","March","April","May","June","July","August","September","October","November","December"];
  function left(text){
    const m=text.match(/Last date[^\n]*?(\d{1,2}) ([A-Za-z]+) (\d{4})/i);
    if(!m)return null;
    const d=Math.round((new Date(+m[3],M.indexOf(m[2]),+m[1])-new Date().setHours(0,0,0,0))/86400000);
    return d>=0?d:null;
  }
  function draw(){
    const t=L[lang]||L.en;
    land.textContent="";
    const sky=el("div","",land,"sky");
    ["sun","hill","hill"].forEach(c=>el("div","",sky,c));
    el("h2",t[0],sky);el("p",t[1],sky);
    el("div",t[2],land,"who");
    const tiles=el("div","",land,"tiles");
    Object.keys(SCHEMES).forEach((name,i)=>{
      const b=el("button","",tiles), d=left(SCHEMES[name]);
      el("span",icons[i]||"📜",b,"ic");
      el("span",t[3+i]||name,b,"nm");
      el("span",d===null?t[8]:`⏳ ${d} ${t[7]}`,b,"dy");
      b.onclick=()=>{
        $("scheme").value=name;$("scheme").onchange();$("process").click();
        setTimeout(()=>$("results").scrollIntoView({behavior:"smooth"}),750);
      };
    });
    el("button",t[9],land,"own").onclick=()=>{upload.hidden=false;upload.scrollIntoView({behavior:"smooth"});};
  }
  document.querySelector("header").addEventListener("click",e=>{if(e.target.tagName==="BUTTON")draw();});
  draw();
})();
