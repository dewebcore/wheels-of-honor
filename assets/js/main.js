(function(){
const C=window.WOH_CONFIG, page=document.body.dataset.page;
const ready=/^https:\/\//.test(C.GOOGLE_FORM_URL);
const nav=[["index","Home"],["vote","Register and Vote"],["conference","Conference"],["contact","Contact"]];
const file=p=>p==="index"?"./":p+".html";
document.getElementById("site-header").innerHTML=
`<header><div class="wrap nav"><a class="brand" href="./">Wheels <span>of</span> Honour</a>
<button id="menu" aria-expanded="false" aria-controls="links">Menu</button>
<nav aria-label="Main"><ul id="links">${nav.map(n=>`<li><a href="${file(n[0])}"${n[0]===page?' aria-current="page"':''}>${n[1]}</a></li>`).join("")}
<li><a class="btn" href="vote.html">Register and Vote Now</a></li></ul></nav></div></header>`;
document.getElementById("site-footer").innerHTML=
`<footer><div class="wrap"><p>Wheels of Honour 2027. Celebrate excellence. Drive innovation. Shape the future.</p>
<p>Investing in Enterprise. Unlocking Opportunities. Honouring Excellence.</p>
<p>${nav.map(n=>`<a href="${file(n[0])}">${n[1]}</a>`).join(" &nbsp; ")}</p></div></footer>
<div class="sticky"><a class="btn" href="vote.html">Register and Vote Now</a></div>`;
const menu=document.getElementById("menu"),links=document.getElementById("links");
menu.onclick=()=>menu.setAttribute("aria-expanded",links.classList.toggle("open"));
document.querySelectorAll("[data-form]").forEach(a=>{if(ready)a.href=C.GOOGLE_FORM_URL;a.target="_blank";a.rel="noopener"});
document.querySelectorAll("[data-c]").forEach(e=>{const k=e.dataset.c,v=C[k];e.textContent=v;if(v.startsWith("["))return;e.classList.remove("ph-t");
  const intl="234"+v.replace(/\D/g,"").replace(/^0/,"");
  if(k==="EMAIL")e.innerHTML=`<a href="mailto:${v}">${v}</a>`;
  if(k==="PHONE")e.innerHTML=`<a href="tel:+${intl}">${v}</a> <a href="https://wa.me/${intl}" target="_blank" rel="noopener">WhatsApp</a>`;});
const box=document.getElementById("embed");
if(box){
  if(ready&&C.GOOGLE_FORM_URL.includes("docs.google.com/forms")){
    const f=document.createElement("iframe");f.title="Wheels of Honour registration and voting form";f.loading="lazy";
    f.src=C.GOOGLE_FORM_URL+(C.GOOGLE_FORM_URL.includes("?")?"&":"?")+"embedded=true";box.appendChild(f);
  }else box.innerHTML='<div class="note"><strong>'+(ready?'Use the full form link to show the form here.':'Form link not set yet.')+'</strong><br>Set GOOGLE_FORM_URL in assets/js/config.js. Use the long docs.google.com/forms link.</div>';
}
const cd=document.getElementById("cd");
if(cd){const t=()=>{const d=new Date(C.EVENT_DATE)-Date.now();if(d<=0){cd.innerHTML="";return}
cd.innerHTML=[[d/864e5,"days"],[d%864e5/36e5,"hours"],[d%36e5/6e4,"mins"]].map(x=>`<div><b>${Math.floor(x[0])}</b><small>${x[1]}</small></div>`).join("")};t();setInterval(t,3e4)}
})();
