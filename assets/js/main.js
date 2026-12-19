(function(){
const C=window.WOH_CONFIG, page=document.body.dataset.page;
const intl="234"+C.PHONE.replace(/\D/g,"").replace(/^0/,"");
const ready=/^https:\/\//.test(C.GOOGLE_FORM_URL);
const nav=[["index","Home"],["vote","Register and Vote"],["conference","Conference"],["contact","Contact"]];
const file=p=>p==="index"?"./":p+".html";
document.getElementById("site-header").innerHTML=
`<header><div class="wrap nav"><a class="brand" href="./"><img src="trpt-vehicles/emblem.webp" alt="" width="40" height="40">Wheels <span>of</span> Honour</a>
<button id="menu" aria-expanded="false" aria-controls="links">Menu</button>
<nav aria-label="Main"><ul id="links">${nav.map(n=>`<li><a href="${file(n[0])}"${n[0]===page?' aria-current="page"':''}>${n[1]}</a></li>`).join("")}
<li><a class="btn" href="vote.html">Register and Vote Now</a></li></ul></nav></div></header>`;
document.getElementById("site-footer").innerHTML=`<footer><div class="wrap"><img class="f-logo" src="trpt-vehicles/emblem.webp" alt="" width="48" height="48">
<p class="f-t">Wheels of Honour 2027</p><p>Investing in Enterprise. Unlocking Opportunities. Honouring Excellence.</p>
<p><a href="mailto:${C.EMAIL}">${C.EMAIL}</a> &nbsp;|&nbsp; <a href="tel:+${intl}">${C.PHONE}</a></p>
<p>${nav.map(n=>`<a href="${file(n[0])}">${n[1]}</a>`).join(" &nbsp; ")}</p>
<p class="f-c">&copy; 2027 Wheels of Honour. All rights reserved.</p></div></footer>`;
document.querySelectorAll("link[rel=icon]").forEach(l=>l.remove());const ic=document.createElement("link");ic.rel="icon";ic.type="image/webp";ic.href="trpt-vehicles/emblem.webp";document.head.appendChild(ic);
const menu=document.getElementById("menu"),links=document.getElementById("links");
menu.onclick=()=>menu.setAttribute("aria-expanded",links.classList.toggle("open"));
document.querySelectorAll("[data-form]").forEach(a=>{if(ready)a.href=C.GOOGLE_FORM_URL.split("?")[0];a.target="_blank";a.rel="noopener"});
document.querySelectorAll("[data-c]").forEach(e=>{const k=e.dataset.c,v=C[k];if(!v){e.remove();return}e.textContent=v;if(v.startsWith("["))return;e.classList.remove("ph-t");
  
  if(k==="EMAIL")e.innerHTML=`<a href="mailto:${v}">${v}</a>`;
  if(k==="PHONE")e.innerHTML=`<a href="tel:+${intl}">${v}</a> <a href="https://wa.me/${intl}" target="_blank" rel="noopener">WhatsApp</a>`;});
const box=document.getElementById("embed");
if(box){
  if(ready&&C.GOOGLE_FORM_URL.includes("docs.google.com/forms")){
    const f=document.createElement("iframe");f.title="Wheels of Honour registration and voting form";f.loading="lazy";
    f.src=C.GOOGLE_FORM_URL.split("?")[0]+"?embedded=true";box.appendChild(f);
  }else box.innerHTML='<div class="note"><strong>'+(ready?'Use the full form link to show the form here.':'Form link not set yet.')+'</strong><br>Set GOOGLE_FORM_URL in assets/js/config.js. Use the long docs.google.com/forms link.</div>';
}
const cd=document.getElementById("cd");
if(cd){const t=()=>{const d=new Date(C.EVENT_DATE)-Date.now();if(d<=0){cd.innerHTML="";return}
cd.innerHTML=[[d/864e5,"days"],[d%864e5/36e5,"hours"],[d%36e5/6e4,"mins"]].map(x=>`<div><b>${Math.floor(x[0])}</b><small>${x[1]}</small></div>`).join("")};t();setInterval(t,3e4)}

/* photo viewer: click to open, click again to zoom, arrows and Esc */
const imgs=[...document.querySelectorAll("main img:not(.logo)")];
if(imgs.length){
const lb=document.createElement("div");lb.id="lb";lb.hidden=true;lb.setAttribute("role","dialog");lb.setAttribute("aria-label","Photo viewer");
lb.innerHTML='<button class="lb-x" aria-label="Close">&times;</button><button class="lb-p" aria-label="Previous photo">&#8249;</button><button class="lb-n" aria-label="Next photo">&#8250;</button><div class="lb-v"><img alt=""></div><p class="lb-c"></p>';
document.body.appendChild(lb);
const v=lb.querySelector(".lb-v"),im=v.querySelector("img"),cap=lb.querySelector(".lb-c");let i=0,last;
const show=n=>{i=(n+imgs.length)%imgs.length;im.src=imgs[i].currentSrc||imgs[i].src;im.alt=imgs[i].alt;cap.textContent=imgs[i].alt+" (tap photo to zoom)";lb.classList.remove("z");v.scrollTo(0,0)};
const open=n=>{last=document.activeElement;show(n);lb.hidden=false;document.body.style.overflow="hidden";lb.querySelector(".lb-x").focus()};
const close=()=>{lb.hidden=true;document.body.style.overflow="";if(last)last.focus()};
imgs.forEach((m,n)=>{m.tabIndex=0;m.setAttribute("role","button");m.classList.add("zoomable");m.onclick=()=>open(n);m.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open(n)}}});
im.onclick=e=>{const rx=e.offsetX/im.clientWidth,ry=e.offsetY/im.clientHeight,z=lb.classList.toggle("z");
 if(z){v.scrollLeft=rx*im.clientWidth-v.clientWidth/2;v.scrollTop=ry*im.clientHeight-v.clientHeight/2}};
v.onclick=e=>{if(e.target===v)close()};
lb.querySelector(".lb-x").onclick=close;lb.querySelector(".lb-p").onclick=()=>show(i-1);lb.querySelector(".lb-n").onclick=()=>show(i+1);
addEventListener("keydown",e=>{if(lb.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1)});
}
})();
