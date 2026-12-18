// Chantiers : lecture publique, ajout/suppression réservés à l'administrateur (Supabase Auth + RLS).
const SB=(window.SUPABASE_URL&&window.SUPABASE_ANON_KEY&&window.supabase)?window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY):null;
let PJ=[],CF="",ADMIN=false;
const BK="chantiers";
const esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
Object.assign(T.ar,{adm:"دخول المسؤول",out:"خروج",pw:"كلمة السر",lin:"دخول",bad:"البريد أو كلمة السر غير صحيحة.",cfg:"Supabase غير مهيأ: عدّل js/config.js."});
Object.assign(T.fr,{adm:"Espace administrateur",out:"Se déconnecter",pw:"Mot de passe",lin:"Se connecter",bad:"E-mail ou mot de passe incorrect.",cfg:"Supabase n’est pas configuré : modifiez js/config.js."});
Object.assign(T.en,{adm:"Admin area",out:"Sign out",pw:"Password",lin:"Sign in",bad:"Wrong email or password.",cfg:"Supabase is not configured: edit js/config.js."});
async function loadProjects(){
 const {data,error}=await SB.from("projects").select("*").order("created_at",{ascending:false});
 if(error)console.error(error);
 PJ=(data||[]).map(r=>({id:r.id,n:r.name,c:r.city,d:r.start_date||"",a:r.amount||"",r:r.role||"",t:r.description||"",i:r.photos||[]}));
 renderP()}
function renderP(){const t=T[L],cs=[...new Set(PJ.map(p=>p.c))];
 $("#padd").hidden=!ADMIN;$("#adm").textContent=ADMIN?t.out:t.adm;$("#adm").hidden=!SB;
 $("#pf").innerHTML=PJ.length?[["",t.all],...cs.map(c=>[c,c])].map(([v,n])=>`<button class="chip" aria-pressed="${CF===v}" data-cf="${esc(v)}">${esc(n)}</button>`).join(""):"";
 const ls=PJ.filter(p=>!CF||p.c===CF);
 $("#pg").innerHTML=!SB?`<p class="sub">${t.cfg}</p>`:ls.length?ls.map(p=>`<button class="card" data-pj="${p.id}"><div class="ph">${p.i[0]?`<img src="${p.i[0]}" alt="">`:"S2HZ"}</div><div class="bd"><h3>${esc(p.n)}</h3><p>${esc(p.c)}${p.d?" · "+esc(p.d):""}</p></div></button>`).join(""):`<p class="sub">${t.pe}</p>`}
function projModal(id){const t=T[L],p=PJ.find(x=>x.id===id);if(!p)return;
 const row=(k,v)=>v?`<span>${t[k]}</span><b>${esc(v)}</b>`:"";
 open(`<h3>${esc(p.n)}</h3>${p.i.length?`<div class="gal">${p.i.map(x=>`<img src="${x}" alt="">`).join("")}</div>`:""}<div class="kv">${row("pc",p.c)}${row("ps",p.d)}${row("pr",p.r)}${row("pa",p.a)}</div>${p.t?`<p>${esc(p.t)}</p>`:""}${ADMIN?`<button class="btn" data-del="${p.id}">${t.dl}</button>`:""}`)}
function addModal(){const t=T[L];
 open(`<h3>${t.padd}</h3><form id="pf2"><input id="p1" required placeholder="${t.pn}"><input id="p2" required placeholder="${t.pc}"><label>${t.ps}<input id="p3" type="date"></label><input id="p4" placeholder="${t.pa}"><textarea id="p5" rows="2" placeholder="${t.pr}"></textarea><textarea id="p6" rows="3" placeholder="${t.pd}"></textarea><label>${t.pp}<input id="p7" type="file" accept="image/*" multiple></label><button class="btn pr" type="submit">${t.sv2}</button></form>`)}
function loginModal(){const t=T[L];
 open(`<h3>${t.adm}</h3><form id="lf"><input id="le" type="email" required placeholder="${t.em}" autocomplete="username"><input id="lp" type="password" required placeholder="${t.pw}" autocomplete="current-password"><p id="le2" style="color:var(--or)"></p><button class="btn pr" type="submit">${t.lin}</button></form>`)}
function shrink(f){return new Promise(r=>{const fr=new FileReader;fr.onload=()=>{const im=new Image;im.onload=()=>{const k=Math.min(1,1200/im.width),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);c.toBlob(r,"image/jpeg",.8)};im.src=fr.result};fr.readAsDataURL(f)})}
async function upload(f){const path=crypto.randomUUID()+".jpg";
 const {error}=await SB.storage.from(BK).upload(path,await shrink(f),{contentType:"image/jpeg"});
 if(error)throw error;return SB.storage.from(BK).getPublicUrl(path).data.publicUrl}
async function delProject(id){const p=PJ.find(x=>x.id===id);if(!p)return;
 const paths=p.i.map(u=>u.split("/"+BK+"/")[1]).filter(Boolean);
 if(paths.length)await SB.storage.from(BK).remove(paths);
 const {error}=await SB.from("projects").delete().eq("id",id);
 if(error)console.error(error);closeM();loadProjects()}
document.addEventListener("submit",async e=>{
 if(e.target.id==="lf"){e.preventDefault();
  const {error}=await SB.auth.signInWithPassword({email:$("#le").value,password:$("#lp").value});
  if(error)$("#le2").textContent=T[L].bad;else closeM();return}
 if(e.target.id!=="pf2")return;e.preventDefault();
 const v=i=>$("#p"+i).value.trim(),btn=$("button",e.target);btn.disabled=true;
 try{const im=[];for(const f of $("#p7").files)im.push(await upload(f));
  const {error}=await SB.from("projects").insert({name:v(1),city:v(2),start_date:v(3)||null,amount:v(4),role:v(5),description:v(6),photos:im});
  if(error)throw error;closeM();loadProjects()}catch(err){console.error(err);btn.disabled=false}});
document.addEventListener("click",e=>{if(!e.target.closest("#adm"))return;
 if(ADMIN)SB.auth.signOut();else loginModal()});
(async function(){
 if(!SB){renderP();return}
 const {data}=await SB.auth.getSession();ADMIN=!!data.session;
 SB.auth.onAuthStateChange((_,ses)=>{ADMIN=!!ses;renderP()});
 await loadProjects()})();
