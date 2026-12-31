;(()=>{
  T.mr={pick:"Document निवडा, upload करा किंवा paste करा",process:"Document तपासा",loading:"तपासत आहे…",summary:"सारांश",elig:"मी पात्र आहे का?",check:"पात्रता तपासा",ask:"या document बद्दल विचारा",send:"विचारा",none:"या document मध्ये ही माहिती नाही.",title:"योजनेचे नाव",dept:"विभाग",rules:"पात्रता",docs:"कागदपत्रे",date:"शेवटची तारीख",portal:"अधिकृत पोर्टल",age:"वय",income:"वार्षिक उत्पन्न (₹)",cat:"प्रवर्ग",q:"उदा. कागदपत्रे कोणती लागतात? / last date?",other:"English",note:"ही फक्त प्राथमिक तपासणी आहे. विभागाकडून खात्री करा."};
  INTENTS.forEach(i=>{
    const add={"income":"उत्पन्न","category":"प्रवर्ग","document":"कागदपत्र","last date":"शेवटची","benefit":"फायदा","eligib":"पात्र"};
    for(const k in add) if(i[0].source.startsWith(k)||i[0].source.includes("|"+k)) i[0]=new RegExp(i[0].source+"|"+add[k],"i");
  });
  INTENTS[0][0]=new RegExp(INTENTS[0][0].source+"|वय","i");
  const btn=document.createElement("button");
  btn.textContent="मराठी";
  $("lang").before(btn);
  btn.onclick=()=>{
    lang="mr";translate();
    const hero=document.querySelector("#hero .stage > div");
    if(hero){
      hero.querySelector("h2").textContent="लांब सूचना. सोपे उत्तर.";
      hero.querySelector("p").textContent="तुम्ही पात्र आहात का, कोणती कागदपत्रे लागतात आणि किती दिवस बाकी आहेत ते जाणून घ्या.";
      hero.querySelector("button").textContent="सुरू करा ↓";
    }
    days();
  };
  function days(){
    const c=$("count");if(!c||lang!=="mr")return;
    const m=c.textContent.match(/(\d+) days/);
    if(m)c.textContent=`⏳ अर्जासाठी ${m[1]} दिवस बाकी`;
  }
  const before=summary;
  summary=()=>{before();days();};
  const answerUnder=()=>{
    if(lang!=="mr")return;
    const pairs=[...document.querySelectorAll("#summaryBox p")].filter(p=>p.querySelector("strong"));
    document.querySelectorAll("#chat .msg:not(.me)").forEach(d=>{
      if(d.querySelector("strong"))return;
      const p=pairs.find(p=>p.firstChild.textContent===d.firstChild.textContent);
      if(p)d.appendChild(p.querySelector("strong").cloneNode(true));
    });
  };
  new MutationObserver(answerUnder).observe($("chat"),{childList:true});
})();
