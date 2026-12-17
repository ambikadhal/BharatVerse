(function(){
var d=document,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(rm||location.protocol==="file:"||!window.Lenis||!window.gsap)return;
var lenis=new Lenis({lerp:.11,wheelMultiplier:1,anchors:true});
gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
var panel=d.getElementById("panel");
if(panel)new MutationObserver(function(){panel.classList.contains("open")?lenis.stop():lenis.start()}).observe(panel,{attributes:true,attributeFilter:["class"]});
var bar=null;
if(d.querySelector(".crumbs")){
  bar=d.createElement("div");bar.setAttribute("aria-hidden","true");
  bar.style.cssText="position:fixed;left:0;top:0;height:3px;width:100%;background:#9c3b2c;transform:scaleX(0);transform-origin:0 50%;z-index:50;pointer-events:none";
  d.body.appendChild(bar);
}
var setX=bar?gsap.quickSetter(bar,"scaleX"):null;
var img=d.querySelector(".frame img"),setY=img?gsap.quickSetter(img,"y","px"):null;
lenis.on("scroll",function(e){
  var max=d.documentElement.scrollHeight-innerHeight;
  if(setX&&max>0)setX(Math.min(1,Math.max(0,e.scroll/max)));
  if(setY&&e.scroll<innerHeight*1.2)setY(e.scroll*.08);
});
})();
