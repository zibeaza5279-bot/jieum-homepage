(function(){
"use strict";
var url="https://open.kakao.com/o/sGmBCpUi";
var selector="a[data-jieum-chat]";
var hours="매일 17:30~19:30 (한국시간)";
var originals=new WeakMap();
var timer;
function isOpen(now){
 var kst=new Date(now+9*60*60*1000);
 var minute=kst.getUTCHours()*60+kst.getUTCMinutes();
 return minute>=17*60+30 && minute<19*60+30;
}
function refresh(){
 var open=isOpen(Date.now());
 document.querySelectorAll(selector).forEach(function(a){
  if(!originals.has(a)){
   var label=a.classList.contains("jieum-fixed-kakao")?a.querySelector("span:not([aria-hidden])"):a;
   originals.set(a,{label:label||a,text:(label||a).textContent,aria:a.getAttribute("aria-label")});
  }
  var original=originals.get(a);
  var label=open?original.text:"카카오톡 상담시간 외";
  if(original.label.textContent!==label)original.label.textContent=label;
  if(open){
   a.setAttribute("href",url);
   a.removeAttribute("aria-disabled");
   a.style.removeProperty("opacity");
   a.style.removeProperty("cursor");
   if(original.aria!==null)a.setAttribute("aria-label",original.aria);
   else a.removeAttribute("aria-label");
  }else{
   a.removeAttribute("href");
   a.setAttribute("aria-disabled","true");
   a.setAttribute("tabindex","0");
   a.setAttribute("aria-label","카카오톡 상담시간 외 · "+hours);
   a.style.opacity=".65";
   a.style.cursor="not-allowed";
  }
  a.setAttribute("role","link");
  a.title=(open?"카카오톡 상담 가능 · ":"상담시간 외 · ")+hours;
 });
 document.querySelectorAll("[data-jieum-hours-status]").forEach(function(e){
  var label=open?"현재 카카오톡 상담 가능":"현재 상담시간이 아닙니다";
  if(e.textContent!==label)e.textContent=label;
 });
}
function tick(){
 refresh();
 clearTimeout(timer);
 // Check at the next second, including exact minute boundaries.
 timer=setTimeout(tick,1000-Date.now()%1000);
}
function target(e){return e.target.closest && e.target.closest(selector);}
function guard(e){
 if(!target(e))return;
 refresh();
 if(!isOpen(Date.now())){
  e.preventDefault();
  e.stopImmediatePropagation();
  if(e.type==="click"||e.type==="auxclick"||e.type==="keydown"){
   alert("지음 카카오톡 상담시간은 "+hours+"입니다. 제작 문의서는 언제든 작성하실 수 있습니다.");
  }
 }
}
function init(){
 tick();
 window.addEventListener("focus",tick);
 window.addEventListener("pageshow",tick);
 document.addEventListener("visibilitychange",tick);
 ["click","auxclick","contextmenu","pointerdown","dragstart"].forEach(function(type){
  document.addEventListener(type,guard,true);
 });
 document.addEventListener("keydown",function(e){
  if(e.key==="Enter"||e.key===" ")guard(e);
 },true);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
})();
