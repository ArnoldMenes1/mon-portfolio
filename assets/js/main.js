document.body.classList.add("page-enter");
const menuButton=document.querySelector(".menu-toggle");
const navLinks=document.querySelector(".nav-links");
if(menuButton&&navLinks){menuButton.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{navLinks.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));}
const current=location.pathname.split("/").pop()||"index.html";
document.querySelectorAll(".nav-links a").forEach(a=>{if(a.getAttribute("href")===current)a.classList.add("active");});
const progress=document.querySelector(".top-progress"),topButton=document.querySelector(".back-top");
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;const pct=max>0?(scrollY/max)*100:0;if(progress)progress.style.width=pct+"%";if(topButton)topButton.classList.toggle("visible",scrollY>450);}
addEventListener("scroll",onScroll,{passive:true});onScroll();
if(topButton)topButton.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
const reveals=document.querySelectorAll(".reveal");
if("IntersectionObserver"in window){const io=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");obs.unobserve(e.target);}}),{threshold:.12,rootMargin:"0px 0px -25px 0px"});reveals.forEach(el=>io.observe(el));}else reveals.forEach(el=>el.classList.add("visible"));
document.querySelectorAll('a[data-transition="true"]').forEach(link=>{link.addEventListener("click",event=>{const href=link.getAttribute("href");if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==="_blank"||!href||href.startsWith("#"))return;event.preventDefault();document.body.classList.add("page-leave");setTimeout(()=>location.href=href,170);});});
const year=document.querySelector("[data-year]");if(year)year.textContent=new Date().getFullYear();
