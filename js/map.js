(function(){
var d=document,tools=d.querySelector(".stage > .tools"),views=d.getElementById("views"),area=d.querySelector(".control-area");
var notes=d.getElementById("notesBtn");if(notes&&!notes.getAttribute("aria-label"))notes.setAttribute("aria-label","Field notes");
function icon(p){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>'}
var BIG="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",SMALL="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5",SHARE="M12 15V3m0 0L8 7m4-4l4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7";
function button(label,path){var b=d.createElement("button");b.type="button";b.className="tool mu-btn";b.setAttribute("aria-label",label);b.title=label;b.innerHTML=icon(path);tools.appendChild(b);return b}
function toast(t){var e=d.createElement("div");e.className="mu-toast";e.setAttribute("role","status");e.textContent=t;d.body.appendChild(e);setTimeout(function(){e.remove()},1800)}
if(tools){
  var full=button("Full map",BIG);full.setAttribute("aria-pressed","false");
  var setFull=function(on){d.body.classList.toggle("mu-full",on);full.setAttribute("aria-pressed",on?"true":"false");full.setAttribute("aria-label",on?"Exit full map":"Full map");full.title=full.getAttribute("aria-label");full.innerHTML=icon(on?SMALL:BIG);dispatchEvent(new Event("resize"))};
  full.addEventListener("click",function(){setFull(!d.body.classList.contains("mu-full"))});
  d.addEventListener("keydown",function(e){if(e.key==="Escape"&&d.body.classList.contains("mu-full"))setFull(false)});
  button("Share this map",SHARE).addEventListener("click",function(){
    var data={title:d.title,url:location.origin+location.pathname};
    if(navigator.share){navigator.share(data).catch(function(){})}
    else if(navigator.clipboard){navigator.clipboard.writeText(data.url).then(function(){toast("Link copied")},function(){toast("Could not copy the link")})}
    else toast("Could not copy the link")});
}
if(views&&area){
  var mk=function(dir){var b=d.createElement("button");b.type="button";b.className="mu-arrow";b.hidden=true;b.innerHTML=dir<0?"&#8249;":"&#8250;";b.setAttribute("aria-label",dir<0?"Earlier views":"More views");
    b.addEventListener("click",function(){views.scrollBy({left:dir*views.clientWidth*.7,behavior:"smooth"})});area.appendChild(b);return b};
  var l=mk(-1),r=mk(1);
  var place=function(){if(d.getElementById("loading")&&getComputedStyle(d.getElementById("loading")).display!=="none"){l.hidden=r.hidden=true;setTimeout(place,500);return}var max=views.scrollWidth-views.clientWidth,y=views.offsetTop+views.offsetHeight/2-15;
    l.hidden=!(views.scrollLeft>4);r.hidden=!(views.scrollLeft<max-4);
    l.style.top=r.style.top=y+"px";l.style.left=(views.offsetLeft-6)+"px";r.style.left=(views.offsetLeft+views.offsetWidth-24)+"px"};
  views.addEventListener("scroll",place,{passive:true});addEventListener("resize",place);
  if(window.ResizeObserver)new ResizeObserver(place).observe(views);
  new MutationObserver(place).observe(views,{childList:true});setTimeout(place,600);place();
}
// a highlight that glides to the chosen camera view
if(views){
  var pill=d.createElement("span");pill.className="mu-pill";pill.setAttribute("aria-hidden","true");
  var glide=function(){var on=views.querySelector('.vbtn[aria-pressed="true"]');
    if(!on||!on.offsetWidth){views.classList.remove("mu-glide");pill.hidden=true;return}
    if(pill.parentNode!==views)views.appendChild(pill);pill.hidden=false;
    pill.style.width=on.offsetWidth+"px";pill.style.height=on.offsetHeight+"px";pill.style.translate=on.offsetLeft+"px "+on.offsetTop+"px";views.classList.add("mu-glide")};
  new MutationObserver(glide).observe(views,{subtree:true,childList:true,attributes:true,attributeFilter:["aria-pressed"]});
  if(window.ResizeObserver)new ResizeObserver(glide).observe(views);
  glide();
}
// cross-fade the drawing when the season or festival changes: keep a picture of the old scene on top and let it go
var fig=d.getElementById("fig");
if(fig&&fig.getContext){
  d.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest(".chip");
    if(!c||c.getAttribute("aria-pressed")==="true"&&c.id!=="festChip"||!fig.width)return;
    var old=d.querySelector(".mu-fade");if(old)old.remove();
    var o=d.createElement("canvas");o.className="mu-fade";o.setAttribute("aria-hidden","true");o.width=fig.width;o.height=fig.height;
    try{o.getContext("2d").drawImage(fig,0,0)}catch(err){return}
    o.style.left=fig.offsetLeft+"px";o.style.top=fig.offsetTop+"px";o.style.width=fig.offsetWidth+"px";o.style.height=fig.offsetHeight+"px";
    fig.parentNode.insertBefore(o,fig.nextSibling);
    setTimeout(function(){o.style.opacity="0"},60);setTimeout(function(){o.remove()},1100);
  },true);
}
})();
