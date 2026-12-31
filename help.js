;(()=>{
  const box=document.createElement("section");
  document.querySelector("main").append(box);
  el("h2","मदत कुठे मिळेल? / Where to get help",box);
  el("p","ऑनलाइन अर्ज जमत नसेल तर जवळच्या आपले सरकार सेवा केंद्रात (CSC) जा.",box);
  el("p","सोबत घ्या: आधार कार्ड, 7/12 उतारा, बँक पासबुक आणि मोबाईल. योजनेनुसार इतर कागदपत्रे लागू शकतात.",box);
  el("p","किसान कॉल सेंटर (मोफत): 1800-180-1551",box).style.cssText="font-size:1.3rem;font-weight:700;color:#0b7a5c";
  const btn=el("button","🔊 मराठीत ऐका",box), note=el("p","",box);
  btn.onclick=()=>{
    if(speechSynthesis.speaking){speechSynthesis.cancel();return;}
    const lines=[...document.querySelectorAll("#summaryBox strong")].map(e=>e.textContent);
    const voice=speechSynthesis.getVoices().find(v=>/^(mr|hi)/i.test(v.lang));
    if(!lines.length){note.textContent="आधी शेतकरी योजनेचा card दाबा.";return;}
    if(!voice){note.textContent="या device वर मराठी किंवा हिंदी आवाज उपलब्ध नाही.";return;}
    note.textContent="";
    const s=new SpeechSynthesisUtterance(lines.join(" "));
    s.voice=voice;s.lang=voice.lang;
    speechSynthesis.speak(s);
  };
})();
