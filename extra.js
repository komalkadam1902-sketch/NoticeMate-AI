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
})();