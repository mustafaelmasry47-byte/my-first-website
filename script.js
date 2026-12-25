const $ = (s, root=document) => root.querySelector(s);
const mascot=$("#masreeno"), bubble=$("#masreeno-bubble"), mood=$("#masreeno-mood");
const bag=$("#masreeno-bag"), bagFeedback=$("#bag-feedback"), overlay=$("#masreeno-overlay"), fx=$("#masreeno-screen-fx");
let greeted=false, clicks=0, lastTap=0, silentUntil=0, busy=false, sleeping=false, dragging=false, moved=false, startX=0,startY=0,offX=0,offY=0,actionTimer;
const jokes=["مرة واحد راح للدكتور قاله كل ما أشرب شاي عيني بتوجعني… قاله شيل المعلقة من الكوباية!","مرة كمبيوتر عطس… قالوله يرحمك الله، قالهم عندي فيروس!","واحد نام متأخر… صحي لقى نفسه بكرة.","مرة واحد اشترى سرير دورين… نام في الدور التاني عشان أحلامه تبقى عالية."];
const idleActions=[
 ()=>{setMood("walking","بيتمشى");walkTo(randomX(),randomY());},
 ()=>{setMood("cleaning","بينضف المكان");speak("استنى بس أنضف الحتة دي… 🧹");mascot.classList.add("cleaning");later(()=>{mascot.classList.remove("cleaning");setMood("idle","خلصت نضافة")},5200)},
 ()=>{setMood("idle","واقف يفكر");speak("هو أنا لو فضلت واقف كده هقبض مرتب؟") ;later(()=>speak("بهزر… أنا شغال 24 ساعة!"),3600)},
 ()=>{setMood("idle","عايز يحكيلك");speak(jokes[Math.floor(Math.random()*jokes.length)])},
 ()=>{setMood("walking","بيتمشى");walkTo(randomX(),randomY());}
];
function later(fn,ms){clearTimeout(actionTimer);actionTimer=setTimeout(fn,ms)}
function setMood(cls,label){mascot.classList.remove("walking","cleaning","sleeping","hulk","friends","angry","hit","dancing");if(cls)mascot.classList.add(cls);mood.textContent=label}
function speak(text,force=false){if(Date.now()<silentUntil&&!force)return;bubble.textContent=text;mascot.classList.add("talking");later(()=>mascot.classList.remove("talking"),3800)}
function randomX(){return Math.max(12,Math.min(innerWidth-100,Math.random()*(innerWidth-120)))}
function randomY(){return Math.max(90,Math.min(innerHeight-160,Math.random()*(innerHeight-260)+100))}
function walkTo(x,y){if(sleeping||busy)return;mascot.style.left=x+"px";mascot.style.top=y+"px";mascot.style.right="auto";mascot.style.bottom="auto";later(()=>{if(mascot.classList.contains("walking"))setMood("idle","واقف شوية")},2400)}
function idleLoop(){if(Date.now()<silentUntil||busy||sleeping||bag.classList.contains("open"))return;const action=idleActions[Math.floor(Math.random()*idleActions.length)];action();later(idleLoop,6500+Math.random()*4500)}
function hush(){silentUntil=Date.now()+18000;clearTimeout(actionTimer);setMood("idle","ساكت 🤐");mascot.classList.remove("talking");speak("حاضر… هسكت. بس متفتكرش إني نسيت! 🤐",true);later(()=>{silentUntil=0;speak("خلاص رجعت! كنت بتقول حاجة؟",true);idleLoop()},18000)}
function screenPunch(){fx.className="masreeno-screen-fx punch";later(()=>fx.className="masreeno-screen-fx",800)}
function hulkScene(){busy=true;setMood("hulk","اتحول لهالك");speak("خلاص بقى! مصرينو العملاق وصل! 😤",true);screenPunch();later(()=>{overlay.classList.add("show");$("#overlay-title").textContent="بووووم!";$("#overlay-copy").textContent="مصرينو ضرب الشاشة بالبوكس… كله هزار كرتوني!";busy=false},900)}
function friendsScene(){busy=true;setMood("friends","جاب صحابه");speak("يا جماعة تعالوا… في حد بيتنمر عليّا هنا!",true);later(()=>{speak("كلنا بنقولك: سيب مصرينو في حاله! 😠",true);screenPunch()},1300);later(()=>{mascot.classList.remove("friends");setMood("idle","رجع لوحده");busy=false},4800)}
function tapMasreeno(){const now=Date.now();if(now-lastTap<450){lastTap=0;hush();return}lastTap=now;if(Date.now()<silentUntil)return;clicks++;if(!greeted){greeted=true;speak("أهلاً! أنا مصرينو 👋",true);return}
 if(clicks===2){setMood("angry","متضايق");speak("إيه يا عم؟ بالراحة! أنا مش لعبة 😠");}
 else if(clicks===3){setMood("angry","اتنرفز");speak("إنت بتضربني؟ جرب دوس عليا تاني وهوريك هعمل إيه! 😡");}
 else if(clicks===4){setMood("hit","بيرد عليك");speak("آآخ! خلاص إنت اللي بدأت!",true);screenPunch();later(hulkScene,1200);}
 else if(clicks>=5){clicks=0;friendsScene();}
 else speak("أهلاً بيك تاني!",true);
}
mascot.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;dragging=true;moved=false;startX=e.clientX;startY=e.clientY;const r=mascot.getBoundingClientRect();offX=e.clientX-r.left;offY=e.clientY-r.top;mascot.setPointerCapture(e.pointerId)});
mascot.addEventListener("pointermove",e=>{if(!dragging)return;if(Math.abs(e.clientX-startX)+Math.abs(e.clientY-startY)>8)moved=true;if(moved){mascot.style.left=Math.max(0,Math.min(innerWidth-90,e.clientX-offX))+"px";mascot.style.top=Math.max(70,Math.min(innerHeight-130,e.clientY-offY))+"px";mascot.style.right="auto";mascot.style.bottom="auto"}});
mascot.addEventListener("pointerup",()=>{dragging=false;if(!moved)tapMasreeno()});
mascot.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tapMasreeno()}});
$("#bag-toggle").addEventListener("click",()=>bag.classList.toggle("open"));
$("#bag-close").addEventListener("click",()=>bag.classList.remove("open"));
document.querySelectorAll("[data-item]").forEach(btn=>btn.addEventListener("click",()=>useItem(btn.dataset.item)));
function useItem(item){bag.classList.remove("open");if(item==="food"){sleeping=false;setMood("dancing","مبسوط وبيأكل");speak("ياااه! الأكل ده عشقي ❤️ تسلم إيدك!",true);bagFeedback.textContent="مصرينو أكل وبقى مبسوط.";later(()=>setMood("idle","شبعان ورايق"),4000)}
if(item==="bed"){sleeping=true;busy=false;setMood("sleeping","نايم… ششش");speak("تصبح على خير… خمس دقايق بس 😴",true);bagFeedback.textContent="مصرينو نام. دوس عليه مرتين عشان تصحيه."; }
if(item==="shoe"){sleeping=false;setMood("hit","اتخض من الجزمة");speak("يا نهار أبيض! جزمة؟! طب استنى عليّا!",true);screenPunch();later(()=>{setMood("angry","متغاظ");speak("أنا هفتكرلك الجزمة دي!",true)},900);bagFeedback.textContent="مصرينو اتفاجئ بالجزمة ومش ناسيها!";}}
$("#overlay-close").addEventListener("click",()=>{overlay.classList.remove("show");setMood("idle","رجع لطبيعته");speak("رجعنا بالسلامة… بس الحساب لسه مفتوح 😏",true);clicks=0;});
overlay.addEventListener("click",e=>{if(e.target===overlay)$("#overlay-close").click()});
document.addEventListener("visibilitychange",()=>{if(document.hidden)clearTimeout(actionTimer);else idleLoop()});
window.addEventListener("resize",()=>{const r=mascot.getBoundingClientRect();if(r.left>innerWidth-70)mascot.style.left=(innerWidth-100)+"px"});
setMood("idle","بيتمشى");later(idleLoop,2200);
