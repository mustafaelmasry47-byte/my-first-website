const $ = (s, root=document) => root.querySelector(s);
const mascot = $("#masreeno");
const bubble = $("#masreeno-bubble");
let greeted = false, dragging = false, moved = false, offsetX = 0, offsetY = 0;
function greet(){mascot.classList.add("talking");bubble.textContent = "أهلاً! أنا مصرينو 👋";greeted = true;clearTimeout(greet.timer);greet.timer=setTimeout(()=>mascot.classList.remove("talking"),3600)}
mascot.addEventListener("pointerdown",e=>{dragging=true;moved=false;const r=mascot.getBoundingClientRect();offsetX=e.clientX-r.left;offsetY=e.clientY-r.top;mascot.setPointerCapture(e.pointerId)});
mascot.addEventListener("pointermove",e=>{if(!dragging)return;if(Math.abs(e.movementX)+Math.abs(e.movementY)>2)moved=true;mascot.style.left=(e.clientX-offsetX)+"px";mascot.style.top=(e.clientY-offsetY)+"px";mascot.style.right="auto";mascot.style.bottom="auto"});
mascot.addEventListener("pointerup",()=>{dragging=false;if(!moved)greet()});
mascot.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();greet()}});
document.querySelectorAll("[data-open]").forEach(btn=>btn.addEventListener("click",()=>{const target=document.getElementById(btn.dataset.open);target?.scrollIntoView({behavior:"smooth",block:"center"});target?.classList.add("window-focus");setTimeout(()=>target?.classList.remove("window-focus"),900)}));
function updateClock(){const d=new Date();$("#clock").textContent=d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}
updateClock();setInterval(updateClock,30000);
