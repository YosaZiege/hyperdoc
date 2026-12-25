(() => {
"use strict";
const data=window.PORTFOLIO_DATA;
if(!data)return;
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const append=(parent,...children)=>{parent.append(...children);return parent};
const link=(label,url,cls)=>{const a=el("a",cls,label);a.href=url;return a};
const colors={pink:"#ff79c6",purple:"#bd93f9",cyan:"#8be9fd",green:"#50fa7b",orange:"#ffb86c",yellow:"#f1fa8c"};
const motionQuery=matchMedia("(prefers-reduced-motion: reduce)");
let userReduced=false;
try{userReduced=localStorage.getItem("portfolio-motion")==="reduce"}catch{}
const reduced=()=>userReduced||motionQuery.matches;
let observer;
function watchReveals(){const nodes=$$(".reveal:not(.visible)");if(reduced()||!("IntersectionObserver" in window)){nodes.forEach(n=>n.classList.add("visible"));return}if(!observer)observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}})},{threshold:.1});nodes.forEach(n=>observer.observe(n))}
function updateMotion(){document.documentElement.classList.toggle("reduce-motion",reduced());$("#motion").setAttribute("aria-pressed",String(reduced()));$("#motion").setAttribute("aria-label",reduced()?"Animations reduced":"Reduce animations");$("#motion").title=reduced()?"Animations reduced (click to toggle preference)":"Reduce animations";if(reduced()){$$(".reveal").forEach(n=>n.classList.add("visible"));stopCanvas();}else{startCanvas();watchReveals();}}
$("#motion").addEventListener("click",()=>{userReduced=!userReduced;try{localStorage.setItem("portfolio-motion",userReduced?"reduce":"default")}catch{}updateMotion()});
motionQuery.addEventListener?.("change",updateMotion);
function flow(p){const d=el("div","flow-diagram");d.style.setProperty("--accent",colors[p.color]);d.setAttribute("role","img");d.setAttribute("aria-label","Conceptual flow: "+p.flow.join(" then "));const cells=[[p.flow[0],"flow-node","1","1"],["→","flow-arrow","2","1"],[p.flow[1],"flow-node","3","1"],["↓","flow-arrow","3","2"],[p.flow[2],"flow-node","3","3"],["←","flow-arrow","2","3"],[p.flow[3],"flow-node","1","3"]];cells.forEach(([label,cls,col,row])=>{const n=el(cls==="flow-node"?"div":"span",cls,label);n.style.gridColumn=col;n.style.gridRow=row;n.setAttribute("aria-hidden","true");d.append(n)});return d}
function tags(values){const d=el("div","tags");values.forEach(t=>{const n=el("span","",t);const img=window.techImage?.(t);if(img)n.prepend(img);d.append(n)});return d}
const dialog=$("#case-dialog");let previousFocus=null;
function openCase(p,button){previousFocus=button;const content=$("#case-content");content.replaceChildren();const title=el("h2","",p.title);title.id="case-title";append(content,title,el("p","",p.description),tags(p.tags),flow(p));for(const [heading,body] of Object.entries(p.details)){if(!body)continue;append(content,el("h3","",heading),el("p","",body.replace(/\*\*/g,"")))}const actions=el("div","actions");append(actions,link("View source ↗","https://github.com/YosaZiege/"+p.repo,"button primary"),link("Full documentation ↗","https://github.com/YosaZiege/hyperdoc/blob/main/CASE-STUDIES.md#"+p.title.toLowerCase().replace(/ /g,"-"),"button outline"));content.append(actions);dialog.showModal();document.body.classList.add("modal-open");$("#close-case").focus()}
$("#close-case").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener("close",()=>{document.body.classList.remove("modal-open");previousFocus?.focus()});
function renderProjects() {
  const container = $("#projects");
  const selected = new Map([
    ["GoReview AI", "Checks Go and Python code for maintainability issues and offers optional AI explanations."],
    ["Diamond", "A study workspace that connects Obsidian and Neovim with browser-based practice exercises."],
    ["Distributed Order System", "Tracks orders across services using events and separate models for reading and writing data."]
  ]);
  for (const p of data.projects) {
    if (!selected.has(p.title)) continue;
    const article = el("article","project reveal");
    article.style.setProperty("--accent",colors[p.color]);
    const info = el("div","project-info");
    const links = el("div","project-links");
    const btn = el("button","","Case study ↗");
    btn.type = "button";
    btn.addEventListener("click", () => openCase(p,btn));
    append(links,btn,link("GitHub ↗","https://github.com/YosaZiege/"+p.repo));
    append(info,el("span","kicker",p.tags[0]),el("h3","",p.title),el("p","",selected.get(p.title)),links);
    article.append(info);
    container.append(article);
  }
}
const nav=$("#nav-links"),menu=$("#menu");function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
$("#copy-email").addEventListener("click",async()=>{const status=$("#copy-status");try{await navigator.clipboard.writeText("rahioui.youssef04@gmail.com");status.textContent="Email copied."}catch{status.textContent="Email: rahioui.youssef04@gmail.com"}});
function scrollUpdate(){const total=document.documentElement.scrollHeight-innerHeight;$(".scroll-progress").style.transform="scaleX("+(total>0?scrollY/total:0)+")";let current="";for(const section of $$("main section[id]"))if(section.getBoundingClientRect().top<innerHeight*.35)current=section.id;$$("nav a").forEach(a=>{const active=a.hash==="#"+current;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}
let queued=false;addEventListener("scroll",()=>{if(!queued){queued=true;requestAnimationFrame(()=>{scrollUpdate();queued=false})}},{passive:true});addEventListener("resize",scrollUpdate);
const canvas=$("#constellation"),ctx=canvas.getContext("2d");let canvasFrame=0,points=[],w=0,h=0,last=0;
function sizeCanvas(){if(!ctx)return;const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);points=Array.from({length:Math.min(58,Math.max(18,Math.floor(w*h/18000)))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.23,vy:(Math.random()-.5)*.23}))}
function draw(now){canvasFrame=0;if(!ctx||reduced()||document.hidden)return;const dt=Math.min((now-last)/16.67||1,3);last=now;ctx.clearRect(0,0,w,h);for(let i=0;i<points.length;i++){const p=points[i];p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.fillStyle="#bd93f95c";ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,Math.PI*2);ctx.fill();for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<125){ctx.strokeStyle="rgba(189,147,249,"+(.12*(1-d/125))+")";ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}}canvasFrame=requestAnimationFrame(draw)}
function startCanvas(){if(!ctx||reduced()||canvasFrame||document.hidden)return;sizeCanvas();last=performance.now();canvasFrame=requestAnimationFrame(draw)}
function stopCanvas(){if(canvasFrame)cancelAnimationFrame(canvasFrame);canvasFrame=0;ctx?.clearRect(0,0,w,h)}
addEventListener("resize",()=>{if(!reduced())sizeCanvas()});document.addEventListener("visibilitychange",()=>document.hidden?stopCanvas():startCanvas());
document.querySelectorAll(".tags > span").forEach(n=>{const img=window.techImage?.(n.textContent.trim());if(img)n.prepend(img)});renderProjects();document.documentElement.classList.add("js");watchReveals();updateMotion();scrollUpdate();
})();