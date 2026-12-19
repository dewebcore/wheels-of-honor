(function(){
const C=window.WOH_CONFIG,$=(s,r=document)=>[...r.querySelectorAll(s)];
const intl="234"+C.PHONE.replace(/\D/g,"").replace(/^0/,"");
const ready=/^https:\/\//.test(C.GOOGLE_FORM_URL);
/* config driven text and links */
$("[data-c]").forEach(e=>{const v=C[e.dataset.c];if(v)e.textContent=v});
$("[data-mail]").forEach(a=>a.href="mailto:"+C.EMAIL+(a.dataset.mail?"?subject="+encodeURIComponent(a.dataset.mail):""));
$("[data-tel]").forEach(a=>a.href="tel:+"+intl);
$("[data-wa]").forEach(a=>a.href="https://wa.me/"+intl);
$("[data-form]").forEach(a=>{if(ready)a.href=C.GOOGLE_FORM_URL.split("?")[0];a.target="_blank";a.rel="noopener"});
/* Google Form embed: the one GOOGLE_FORM_URL from config.js */
const box=document.getElementById("embed");
if(box){
  if(ready&&C.GOOGLE_FORM_URL.includes("docs.google.com/forms")){
    const f=document.createElement("iframe");f.title="Wheels of Honour registration and voting form";f.loading="lazy";
    f.src=C.GOOGLE_FORM_URL.split("?")[0]+"?embedded=true";box.appendChild(f);
  }else box.innerHTML='<div class="note"><strong>The form is not available here yet.</strong><br>Use the button above to open it.</div>';
}
/* countdown */
const cd=document.getElementById("cd");
if(cd){const t=()=>{const d=new Date(C.EVENT_DATE)-Date.now();if(d<=0){cd.innerHTML="";return}
cd.innerHTML=[[d/864e5,"days"],[d%864e5/36e5,"hours"],[d%36e5/6e4,"mins"]].map(x=>`<div><b>${Math.floor(x[0])}</b><small>${x[1]}</small></div>`).join("")};t();setInterval(t,3e4)}
/* mobile menu */
const menu=document.getElementById("menu"),links=document.getElementById("links");
const setMenu=o=>{links.classList.toggle("open",o);menu.setAttribute("aria-expanded",o)};
menu.onclick=()=>setMenu(!links.classList.contains("open"));
links.onclick=e=>{if(e.target.closest("a"))setMenu(false)};
document.addEventListener("click",e=>{if(!e.target.closest("header"))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){setMenu(false)}});
/* reveal on scroll */
const rv=$(".rv");
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});rv.forEach(e=>io.observe(e))}
else rv.forEach(e=>e.classList.add("in"));
/* photo viewer: tap to open, tap again to zoom, arrows and Esc */
const imgs=$("main img:not(.logo)").filter(i=>!i.closest(".hero"));
if(imgs.length){
const lb=document.createElement("div");lb.id="lb";lb.hidden=true;lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.setAttribute("aria-label","Photo viewer");
lb.innerHTML='<button class="lb-x" aria-label="Close">&times;</button><button class="lb-p" aria-label="Previous photo">&#8249;</button><button class="lb-n" aria-label="Next photo">&#8250;</button><div class="lb-v"><img alt=""></div><p class="lb-c"></p>';
document.body.appendChild(lb);
const v=lb.querySelector(".lb-v"),im=v.querySelector("img"),cap=lb.querySelector(".lb-c"),bt=$("button",lb);let i=0,last;
const show=n=>{i=(n+imgs.length)%imgs.length;im.src=imgs[i].currentSrc||imgs[i].src;im.alt=imgs[i].alt;cap.textContent=imgs[i].alt+" (tap photo to zoom)";lb.classList.remove("z");v.scrollTo(0,0)};
const open=n=>{last=document.activeElement;show(n);lb.hidden=false;document.body.style.overflow="hidden";bt[0].focus()};
const close=()=>{lb.hidden=true;document.body.style.overflow="";if(last)last.focus()};
imgs.forEach((m,n)=>{m.tabIndex=0;m.setAttribute("role","button");m.classList.add("zoomable");m.onclick=()=>open(n);m.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open(n)}}});
im.onclick=e=>{const rx=e.offsetX/im.clientWidth,ry=e.offsetY/im.clientHeight;if(lb.classList.toggle("z")){v.scrollLeft=rx*im.clientWidth-v.clientWidth/2;v.scrollTop=ry*im.clientHeight-v.clientHeight/2}};
v.onclick=e=>{if(e.target===v)close()};
bt[0].onclick=close;bt[1].onclick=()=>show(i-1);bt[2].onclick=()=>show(i+1);
document.addEventListener("keydown",e=>{if(lb.hidden)return;
 if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1);
 if(e.key==="Tab"){const f=bt,a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[2].focus()}else if(!e.shiftKey&&a===f[2]){e.preventDefault();f[0].focus()}}});
}
})();
