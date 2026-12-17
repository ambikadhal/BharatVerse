(function(){
var d=document,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function $(s,r){return (r||d).querySelector(s)}function $$(s,r){return [].slice.call((r||d).querySelectorAll(s))}
function counts(){
  $$("[data-count]").forEach(function(el){
    var n=+el.getAttribute("data-count");if(rm||!window.gsap||!("IntersectionObserver" in window))return;
    var o={v:0},io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();
      gsap.to(o,{v:n,duration:1.4,ease:"power2.out",onUpdate:function(){el.textContent=Math.round(o.v)}})}},{threshold:.6});
    el.textContent="0";io.observe(el);
  });
}
if(rm||location.protocol==="file:"||!window.Lenis||!window.gsap){return}
var lenis=new Lenis({lerp:.11,wheelMultiplier:1,anchors:true});
gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
var panel=d.getElementById("panel");
if(panel)new MutationObserver(function(){panel.classList.contains("open")?lenis.stop():lenis.start()}).observe(panel,{attributes:true,attributeFilter:["class"]});
counts();
var isGuide=!!$(".crumbs"),nav=$(".nav");
var bar=null;
if(isGuide){bar=d.createElement("div");bar.setAttribute("aria-hidden","true");
  bar.style.cssText="position:fixed;left:0;top:0;height:4px;width:100%;background:linear-gradient(90deg,#9c3b2c,#d9a441);transform:scaleX(0);transform-origin:0 50%;z-index:60;pointer-events:none";d.body.appendChild(bar)}
var setX=bar?gsap.quickSetter(bar,"scaleX"):null;
var top=d.createElement("button");top.type="button";top.className="fx-top";top.setAttribute("aria-label","Back to top");top.innerHTML="&#8593;";
top.addEventListener("click",function(){lenis.scrollTo(0,{duration:1.2})});d.body.appendChild(top);
var chips=$$(".jump a"),spy=[];
chips.forEach(function(a){var t=$(a.getAttribute("href"));if(t)spy.push([a,t])});
function spyNow(){var cur=null;spy.forEach(function(p){if(p[1].getBoundingClientRect().top<innerHeight*.35)cur=p[0]});
  chips.forEach(function(a){var on=a===cur;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
  if(cur){var j=cur.parentNode;if(j.scrollTo)j.scrollTo({left:cur.offsetLeft-24,behavior:"smooth"})}}
var fr=$(".frame"),img=$(".frame img"),setY=img?gsap.quickSetter(img,"y","px"):null;
if(fr&&matchMedia("(hover:hover)").matches){
  var rx=gsap.quickTo(fr,"rotationX",{duration:.6,ease:"power3.out"}),ry=gsap.quickTo(fr,"rotationY",{duration:.6,ease:"power3.out"});
  gsap.set(fr,{transformPerspective:1100});
  fr.addEventListener("pointermove",function(e){var r=fr.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*6);rx(-((e.clientY-r.top)/r.height-.5)*5)});
  fr.addEventListener("pointerleave",function(){rx(0);ry(0)});
}

// hero entrance: the pre-hide class is set by a tiny inline script before first paint (see PRE)
var root=d.documentElement;
if(root.classList.contains("fxp")){
  var order=[".hero h1",".hero .lead",".hero .cta",".hero .proof",".hero .stat",".hero .frame"],tl=gsap.timeline({defaults:{ease:"power3.out"}});
  order.forEach(function(sel){var els=$$(sel);if(!els.length)return;gsap.set(els,{opacity:0,y:sel===".hero .frame"?60:28,scale:sel===".hero .frame"?.96:1})});
  root.classList.remove("fxp");
  tl.to(".hero h1",{opacity:1,y:0,duration:.9},0)
    .to(".hero .lead",{opacity:1,y:0,duration:.8},.45).to(".hero .cta",{opacity:1,y:0,duration:.7},.6)
    .to(".hero .proof",{opacity:1,y:0,duration:.7},.7).to(".hero .stat",{opacity:1,y:0,duration:.7,stagger:.12},.8)
    .to(".hero .frame",{opacity:1,y:0,scale:1,duration:1.1,ease:"power3.out",clearProps:"transform"},.9);
}
// the place ribbon speeds up while you scroll
var mq=$(".mq"),mqa=mq&&mq.getAnimations?mq.getAnimations()[0]:null,rate=1;
// glow that follows the pointer on cards
if(matchMedia("(hover:hover)").matches){
  $$(".card").forEach(function(c){c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")})});
  $$(".cta a").forEach(function(b){var bx=gsap.quickTo(b,"x",{duration:.5,ease:"power3.out"}),by=gsap.quickTo(b,"y",{duration:.5,ease:"power3.out"});
    b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();bx((e.clientX-r.left-r.width/2)*.25);by((e.clientY-r.top-r.height/2)*.35)});
    b.addEventListener("pointerleave",function(){bx(0);by(0)})});
}

if(isGuide&&"IntersectionObserver" in window){
  $$("main p").forEach(function(p){var b=p.firstElementChild;if(b&&b.tagName==="B"&&/^short answer/i.test(b.textContent))p.classList.add("fx-answer")});
  var items=$$("main h2,main h3,main .t,main .fx-answer,main > ul,main > p").filter(function(e){return e.getBoundingClientRect().top>innerHeight*.95&&!e.closest(".jump")});
  gsap.set(items,{opacity:0,y:26});
  $$("main h2").forEach(function(h){h.style.setProperty("--u",0)});
  var io2=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var e=en.target;io2.unobserve(e);
    gsap.to(e,{opacity:1,y:0,duration:.75,ease:"power3.out",clearProps:"transform"});
    if(e.tagName==="H2")gsap.to(e,{"--u":1,duration:.9,delay:.2,ease:"power2.out"});
    if(e.classList.contains("t")){gsap.from($$("tr",e),{opacity:0,x:-14,duration:.5,stagger:.06,delay:.15,ease:"power2.out"})}
  })},{rootMargin:"0px 0px -8% 0px"});
  items.forEach(function(e){io2.observe(e)});
  $$("main h2").forEach(function(h){if(items.indexOf(h)<0)h.style.setProperty("--u",1)});
  setTimeout(function(){items.forEach(function(e){if(!e.style.opacity||e.style.opacity==="0"){/* safety: anything that never intersected stays visible once the user stops scrolling */}})},0);
}
var cardImgs=$$(".card img");
function frame(sc){
  var max=d.documentElement.scrollHeight-innerHeight;
  if(setX&&max>0)setX(Math.min(1,Math.max(0,sc/max)));
  if(setY&&sc<innerHeight*1.2)setY(sc*.08);
  if(nav)nav.classList.toggle("fx-scrolled",sc>40);
  top.classList.toggle("on",sc>innerHeight*.9);
  cardImgs.forEach(function(im){var r=im.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    var k=(r.top+r.height/2-innerHeight/2)/innerHeight;im.style.transform="scale(1.12) translateY("+(k*-14).toFixed(1)+"px)"});
  if(spy.length)spyNow();
}
lenis.on("scroll",function(e){frame(e.scroll);if(mqa){rate+=((1+Math.min(6,Math.abs(e.velocity)*.6))-rate)*.15;mqa.playbackRate=rate}});frame(scrollY);
})();
