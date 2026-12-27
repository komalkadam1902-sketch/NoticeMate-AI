const $ = id => document.getElementById(id);
const T = {
 en:{pick:"Choose, upload or paste a document",process:"Process Document",loading:"Processing…",summary:"Summary",elig:"Am I eligible?",check:"Check eligibility",ask:"Ask about this document",send:"Ask",none:"The document does not contain this information.",title:"Scheme title",dept:"Department",rules:"Eligibility",docs:"Documents",date:"Deadline",portal:"Official portal",age:"Age",income:"Annual income (Rs)",cat:"Category",q:"e.g. What is the last date?",other:"हिन्दी",note:"This is a first check only. Confirm with the department."},
 hi:{pick:"दस्तावेज़ चुनें, अपलोड करें या पेस्ट करें",process:"दस्तावेज़ जाँचें",loading:"जाँच हो रही है…",summary:"सारांश",elig:"क्या मैं पात्र हूँ?",check:"पात्रता जाँचें",ask:"इस दस्तावेज़ के बारे में पूछें",send:"पूछें",none:"दस्तावेज़ में यह जानकारी नहीं है।",title:"योजना",dept:"विभाग",rules:"पात्रता",docs:"ज़रूरी कागज़",date:"अंतिम तारीख",portal:"आधिकारिक पोर्टल",age:"आयु",income:"सालाना आय (₹)",cat:"वर्ग",q:"जैसे: आखिरी तारीख क्या है?",other:"English",note:"यह सिर्फ़ शुरुआती जाँच है। विभाग से पुष्टि करें।"}
};
let lang="en", units=[], pdfUnits=null;
const t = k => T[lang][k];
const show = u => lang==="hi" && u.hi ? u.hi : u.en;

function el(tag,text,parent,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.appendChild(e);return e;}
function line(tag,u,parent,cls){const e=el(tag,show(u),parent,cls);el("span",u.ref,e,"cite");}

function parse(text,page){
  let head="", para=0, blank=true; const out=[];
  for(const raw of text.split("\n")){
    const s=raw.trim();
    if(!s){blank=true;continue;}
    if(/^\d+\.\s+\D/.test(s) && s.length<60){head=s;blank=true;continue;}
    if(blank){para++;blank=false;}
    const [en,hi]=s.split(" || ");
    const ref=(page?`Page ${page}, `:"")+(head?`Section ${head}`:`Paragraph ${para}`);
    out.push({en,hi,head,ref});
  }
  return out;
}

const RULES={
  title:/^scheme\b|scheme name|yojana/i, dept:/department|ministry|विभाग/i,
  rules:/eligib|\bage\b|income|category|पात्र/i, docs:/document|certificate|aadhaar|passbook/i,
  date:/last date|deadline|closing date|apply by|अंतिम तारीख/i, portal:/https?:\/\/|www\.|portal/i
};
const find = k => units.filter(u=>RULES[k].test(u.en) || (["rules","docs"].includes(k) && RULES[k].test(u.head))).filter(u=>k!=="rules" || !/document/i.test(u.head));

function summary(){
  const box=$("summaryBox");box.textContent="";
  for(const k in RULES){
    el("h3",t(k),box);
    let found=find(k); if(k==="title"&&!found.length) found=units.slice(0,1);
    if(!found.length) el("p",t("none"),box);
    found.forEach(u=>line("p",u,box));
  }
}

const INTENTS=[
  [/\bage\b|how old|umar|umra|आयु|उम्र/i, /\bage\b|आयु|उम्र/i],
  [/income|salary|kamai|आय(?!ु)|आमदनी/i, /income|आमदनी|सालाना आय/i],
  [/category|caste|jati|वर्ग|जाति/i, /category|वर्ग/i],
  [/document|kagaz|certificate|कागज़|दस्तावेज़/i, RULES.docs],
  [/last date|deadline|tarikh|तारीख/i, RULES.date],
  [/portal|website|link|where.*apply|पोर्टल/i, RULES.portal],
  [/benefit|amount|how much|subsidy|fayda|लाभ|कितना|फायदा/i, /benefit|subsidy|grant of|allowance/i],
  [/eligib|who can|patra|पात्र/i, RULES.rules]
];
const STOP=new Set("a an the is are was what when where who how of for to in on and or do does i my me can this that it be will".split(" "));
const words = s => (s.toLowerCase().match(/[a-z0-9\u0900-\u097F]+/g)||[]).filter(w=>!STOP.has(w));

function answer(q){
  const intent=INTENTS.find(i=>i[0].test(q));
  if(intent) return units.filter(u=>(intent[1].test(u.en)||intent[1].test(u.head)) && (intent[1]===RULES.docs || !/document/i.test(u.head))).slice(0,4);
  const qw=words(q); if(!qw.length) return [];
  const scored=units.map(u=>{const w=new Set(words(u.en+" "+(u.hi||"")));return [qw.filter(x=>w.has(x)).length,u];}).sort((a,b)=>b[0]-a[0]);
  return scored.filter(s=>s[0]>0 && s[0]>=Math.ceil(qw.length*0.6)).slice(0,2).map(s=>s[1]);
}

function ask(){
  const q=$("q").value.trim(); if(!q) return;
  el("div",q,$("chat"),"msg me");
  const found=answer(q);
  if(!found.length) el("div",t("none"),$("chat"),"msg");
  found.forEach(u=>line("div",u,$("chat"),"msg"));
  $("q").value="";
}

function check(){
  const out=$("eligOut");out.textContent="";
  const test=(label,value,re,ok)=>{
    let u,m; for(u of find("rules")){m=u.en.match(re);if(m)break;}
    if(!m) return el("li",`❔ ${label}: ${t("none")}`,out);
    const li=el("li",value===""?`❔ ${label}: ${show(u)}`:`${ok(m)?"✅":"❌"} ${label}: ${show(u)}`,out);
    el("span",u.ref,li,"cite");
  };
  const age=$("age").value, inc=$("income").value;
  test(t("age"),age,/(\d+)\s*(?:to|-)\s*(\d+)\s*years/i,m=>+age>=+m[1]&&+age<=+m[2]);
  test(t("income"),inc,/income.*?(?:not exceed|below|up ?to|less than)\s*(?:Rs\.?|₹)\s*([\d,]+)(?!\s*lakh)/i,m=>+inc<=+m[1].replace(/,/g,""));
  test(t("cat"),$("cat").value,/category\s*:\s*(.+)/i,m=>/\ball\b/i.test(m[1])||m[1].split(/[,\/]/).map(s=>s.trim().toUpperCase()).includes($("cat").value.toUpperCase()));
  el("li",t("note"),out);
}

function translate(){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  $("lang").textContent=t("other");
  ["age","income","q"].forEach(k=>$(k).placeholder=t(k));
  if(units.length) summary();
  $("eligOut").textContent="";
}

function reset(){units=[];$("results").hidden=true;$("chat").textContent="";$("eligOut").textContent="";}

Object.keys(SCHEMES).forEach(n=>el("option",n,$("scheme")));
const load=()=>{pdfUnits=null;$("file").value="";$("doc").value=SCHEMES[$("scheme").value];reset();};
$("scheme").onchange=load;
$("doc").oninput=()=>{pdfUnits=null;reset();};

$("file").onchange=async()=>{
  const f=$("file").files[0]; if(!f) return;
  reset();pdfUnits=null;$("process").disabled=true;
  try{
    if(!/\.pdf$/i.test(f.name)){$("doc").value=await f.text();return;}
    pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;
    const all=[];let full="";
    for(let p=1;p<=pdf.numPages;p++){
      const c=await (await pdf.getPage(p)).getTextContent();
      const text=c.items.map(i=>i.str+(i.hasEOL?"\n":"")).join("");
      full+=text+"\n";all.push(...parse(text,p));
    }
    $("doc").value=full;pdfUnits=all;
    if(!all.length) alert("No text found. Scanned PDFs are not supported.");
  }catch(e){alert("Could not read this file.");}
  finally{$("process").disabled=false;}
};

$("process").onclick=()=>{
  reset();$("process").disabled=true;$("process").textContent=t("loading");
  setTimeout(()=>{
    units=pdfUnits||parse($("doc").value);
    $("process").disabled=false;$("process").textContent=t("process");
    if(units.length){summary();$("results").hidden=false;}
  },600);
};
$("send").onclick=ask;
$("q").onkeydown=e=>{if(e.key==="Enter")ask();};
$("check").onclick=check;
$("lang").onclick=()=>{lang=lang==="en"?"hi":"en";translate();};
load();translate();
