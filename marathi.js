;(()=>{
  const MR={
    "Scheme: PM Kisan Samman Nidhi":"योजना: पीएम किसान सन्मान निधी",
    "Department: Department of Agriculture":"विभाग: कृषी व शेतकरी कल्याण विभाग, भारत सरकार",
    "Farmer families owning cultivable":"ज्या शेतकरी कुटुंबांच्या नावावर शेतजमीन नोंद आहे, ते पात्र आहेत.",
    "Income tax payers":"आयकर भरणारे, संस्थात्मक जमीनधारक, बहुतेक सरकारी कर्मचारी आणि महिन्याला ₹10000 किंवा जास्त पेन्शन घेणारे पात्र नाहीत.",
    "Aadhaar card, land record":"आधार कार्ड, 7/12 उतारा, आधारशी जोडलेले बँक खाते, मोबाईल नंबर.",
    "Official portal: https://pmkisan":"अधिकृत पोर्टल: https://pmkisan.gov.in",
    "Information checked":"ही माहिती डिसेंबर 2026 मध्ये तपासली. अधिकृत पोर्टलवर खात्री करा.",
    "Scheme: Farmer Solar Subsidy":"योजना: शेतकरी सौर अनुदान (डेमो)",
    "Department: Department of Renewable":"विभाग: नवीकरणीय ऊर्जा विभाग (डेमो)",
    "Farmer age must be":"शेतकऱ्याचे वय 18 ते 65 वर्षे असावे.",
    "Annual family income must not exceed Rs. 600000":"कुटुंबाचे वार्षिक उत्पन्न ₹600000 पेक्षा जास्त नसावे.",
    "Category: All":"प्रवर्ग: सर्व",
    "Aadhaar card, 7/12":"आधार कार्ड, 7/12 उतारा, बँक पासबुक, वीज बिल.",
    "Last date to apply is 15 March":"अर्जाची शेवटची तारीख 15 मार्च 2027 आहे.",
    "Official portal: https://solar":"अधिकृत पोर्टल: https://solar.example.in (डेमो)"
  };
  const HEAD={"Scheme title":"योजनेचे नाव","Department":"विभाग","Eligibility":"पात्रता","Documents":"कागदपत्रे","Deadline":"शेवटची तारीख","Official portal":"अधिकृत पोर्टल"};
  const before=summary;
  summary=()=>{
    before();
    const box=$("summaryBox");
    if(!units.some(u=>/PM Kisan|Farmer Solar/.test(u.en)))return;
    box.querySelectorAll("h3").forEach(h=>{if(HEAD[h.textContent])h.textContent+=" / "+HEAD[h.textContent];});
    box.querySelectorAll("p").forEach(p=>{
      const key=Object.keys(MR).find(k=>p.textContent.startsWith(k));
      const none=p.textContent==="The document does not contain this information.";
      if(!key&&!none)return;
      const line=el("strong",none?"या document मध्ये ही माहिती नाही.":MR[key],p);
      line.style.cssText="display:block;color:#0b7a5c;margin-top:6px";
    });
  };
})();
