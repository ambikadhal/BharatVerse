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
lenis.on("scroll",function(e){frame(e.scroll)});frame(scrollY);
})();
