const $ = (s, root=document) => root.querySelector(s);
const mascot = $("#masreeno"), bubble = $("#masreeno-bubble"), overlay = $("#masreeno-overlay");
const lines = ["أهلاً! أنا مصرينو 👋","إيه الأخبار؟ أنا مصرينو، مساعدك المشاغب.","لو محتاج حاجة في الموقع دوس عليّا.","خلي بالك… أنا شايف كل حاجة هنا!","طب ما نروح نشوف المشاريع؟"];
let greeted=false, clicks=0, dragging=false, moved=false, startX=0,startY=0,offX=0,offY=0,timer;
function speak(message){bubble.textContent=message;mascot.classList.add("talking");clearTimeout(timer);timer=setTimeout(()=>mascot.classList.remove("talking"),3600)}
function greet(){if(!greeted){speak(lines[0]);greeted=true}else speak(lines[Math.floor(Math.random()*(lines.length-1))+1])}
mascot.addEventListener("pointerdown",e=>{dragging=true;moved=false;startX=e.clientX;startY=e.clientY;const r=mascot.getBoundingClientRect();offX=e.clientX-r.left;offY=e.clientY-r.top;mascot.setPointerCapture(e.pointerId)});
mascot.addEventListener("pointermove",e=>{if(!dragging)return;if(Math.abs(e.clientX-startX)+Math.abs(e.clientY-startY)>7)moved=true;if(moved){mascot.style.left=(e.clientX-offX)+"px";mascot.style.top=(e.clientY-offY)+"px";mascot.style.right="auto";mascot.style.bottom="auto"}});
mascot.addEventListener("pointerup",()=>{dragging=false;if(!moved){clicks++;if(clicks===1)greet();else if(clicks===3){mascot.classList.add("angry");speak("يا عم بالراحة! هتبوّظلي شعري 😠");setTimeout(()=>mascot.classList.remove("angry"),1500)}else if(clicks===5){speak("خلاص… أنا هجيب صحابي!");mascot.classList.add("dancing");setTimeout(()=>mascot.classList.remove("dancing"),2600)}else speak(lines[(clicks-1)%lines.length])}});
mascot.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();clicks++;greet()}});
mascot.addEventListener("dblclick",()=>{ $("#overlay-title").textContent="إيه اللي حصل؟!";$("#overlay-copy").textContent="مصرينو قلب الموقع حفلة… دوس عشان نرجّع كل حاجة زي الأول.";overlay.classList.add("show","crack")});
$("#overlay-close").addEventListener("click",()=>{overlay.classList.remove("show","crack");mascot.classList.remove("angry","dancing");speak("رجعنا بالسلامة! 😎")});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",()=>{const target=$(a.getAttribute("href"));if(target){target.animate([{opacity:.72},{opacity:1}],{duration:450})}}));
