const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let L="ar";const photos={2:ADIL},pdfs={};
function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
function setLang(l){
 L=l;const t=T[l];document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";
 $$("[data-t]").forEach(e=>{if(t[e.dataset.t]!=null)e.textContent=t[e.dataset.t]});
 $$("[data-p]").forEach(e=>e.placeholder=t[e.dataset.p]);
 $$("[data-l]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));
 $("#sv").innerHTML=t.sv.map(s=>`<div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
 $("#tg").innerHTML=t.tm.map((m,i)=>`<button class="card ${i==0?"lead":""}" data-m="${i}"><div class="ph">${photos[i]?`<img src="${photos[i]}" alt="">`:m[0].replace(/^(Mme|Mrs|M\.|Mr|السيدة|السيد|السي)\s*/,"").charAt(0)}</div><div class="bd"><h3>${m[0]}</h3><p>${m[1]}</p></div></button>`).join("");
 $("#lb").textContent={ar:"العربية",fr:"Français",en:"English"}[l]+" ▾";typeof renderP==="function"&&renderP();store("lang",l);
}
function open(html){$("#mc").innerHTML=html;$("#mo").classList.add("on");$(".x",$("#mo")).focus()}
function closeM(){$("#mo").classList.remove("on")}
function pdfBox(k){const t=T[L];return `<div class="pdf"><label>${t.pdf}: <input type="file" accept="application/pdf" data-pdf="${k}" style="width:auto;display:inline-block;margin:0"></label> ${pdfs[k]?`<a class="btn" href="${pdfs[k]}" target="_blank" rel="noopener">${t.open}</a>`:""}</div>`}
function memberModal(i){const t=T[L],m=t.tm[i],c=CV[L];
 const img=photos[i]?`<img src="${photos[i]}" alt="${m[0]}" style="width:100%;max-height:260px;object-fit:cover;margin-bottom:12px">`:"";
 let body;
 if(i===2)body=`<p><b>${m[1]}</b></p><div class="kv"><span>${c.age}</span><b>${c.a}</b><span>${c.city}</span><b>${c.c}</b></div><h4>${c.edu}</h4><ol class="tl">${c.e.map((r,k)=>`<li${k==0?' class="now"':""}><time>${r[0]}</time><b>${r[1]}</b>${r[2]?`<span>${r[2]}</span>`:""}</li>`).join("")}</ol>`;
 else body=`<p><b>${t.role}:</b> ${m[1]}</p><p>${m[2]}</p>`;
 open(`${img}<h3>${m[0]}</h3>${body}<p class="pdf"><label>${t.pic}: <input type="file" accept="image/*" data-ph="${i}" style="width:auto;display:inline-block;margin:0"></label></p>`)}
function docModal(k){const t=T[L];let h="";
 if(k==="class"){const tb=(n)=>`<table><tr><th>${t.sec}</th><th>${t.cls}</th></tr>${CLS[n].map(r=>`<tr><td dir="ltr">${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>`;
  h=`<h3>${t.d1}</h3><p>${t.cert}</p><b>${t.def}</b>${tb("def")}<b>${t.prov}</b>${tb("prov")}`}
 if(k==="stat")h=`<h3>${t.d2}</h3><ul>${t.st.map(s=>`<li>${s}</li>`).join("")}</ul>`;
 if(k==="rc")h=`<h3>${t.d3}</h3><ul>${t.rcl.map(s=>`<li>${s}</li>`).join("")}</ul>`;
 if(k==="tax")h=`<h3>${t.d4}</h3>`+TAX.map(r=>`<div class="cp"><span>${r[0]}<br><b>${r[1]}</b></span><button data-cp="${r[1]}">${t.copy}</button></div>`).join("");
 open(h+(k==="tax"?"":pdfBox(k)))}
document.addEventListener("click",e=>{
 const c=e.target.closest("button,a");if(!c)return;
 if(c.id==="lb")$(".lang").classList.toggle("on");
 if(c.dataset.l){setLang(c.dataset.l);$(".lang").classList.remove("on")}
 if(c.dataset.cf!=null){CF=c.dataset.cf;renderP()}
 if(c.dataset.pj)projModal(c.dataset.pj);
 if(c.id==="padd")addModal();
 if(c.dataset.del)delProject(c.dataset.del);
 if(c.id==="fab")$("#dr").classList.add("on");
 if(c.dataset.close==="dr"||c.hasAttribute("data-dr"))$("#dr").classList.remove("on");
 if(c.dataset.close==="mo")closeM();
 if(c.dataset.m!=null)memberModal(+c.dataset.m);
 if(c.dataset.doc){$("#dr").classList.remove("on");docModal(c.dataset.doc)}
 if(c.dataset.cp){navigator.clipboard&&navigator.clipboard.writeText(c.dataset.cp).catch(()=>{});c.textContent=T[L].copied}
 if(c.id==="th"){const r=document.documentElement;const n=r.dataset.theme==="dark"?"light":"dark";r.dataset.theme=n;store("theme",n)}
});
$("#mo").addEventListener("click",e=>{if(e.target.id==="mo")closeM()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeM();$("#dr").classList.remove("on")}});
document.addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(!f)return;
 if(e.target.dataset.ph!=null){const r=new FileReader();r.onload=()=>{photos[e.target.dataset.ph]=r.result;setLang(L);memberModal(+e.target.dataset.ph)};r.readAsDataURL(f)}
 if(e.target.dataset.pdf){pdfs[e.target.dataset.pdf]=URL.createObjectURL(f);docModal(e.target.dataset.pdf)}});
$("#cf").addEventListener("submit",e=>{e.preventDefault();
 location.href="mailto:s2hztravaux@gmail.com?subject="+encodeURIComponent($("#cs").value||"Demande de prix")+"&body="+encodeURIComponent($("#cn").value+" <"+$("#cm").value+">\n\n"+$("#cx").value)});
(function(){
 const th=load("theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");document.documentElement.dataset.theme=th;
 setLang(load("lang")||"ar");
 let seen=null;try{seen=sessionStorage.getItem("sp")}catch(e){}
 const sp=$("#splash");
 if(seen){sp.remove()}else{setTimeout(()=>{sp.classList.add("off");setTimeout(()=>sp.remove(),700)},2000);try{sessionStorage.setItem("sp","1")}catch(e){}}
})();
