
(function(){
"use strict";
var url="https://open.kakao.com/o/sGmBCpUi";
function isOpen(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Seoul",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());var h=Number(p.find(function(x){return x.type==="hour";}).value),m=Number(p.find(function(x){return x.type==="minute";}).value);return h*60+m>=1050&&h*60+m<1170;}
function refresh(){var open=isOpen();document.querySelectorAll("a[data-jieum-chat]").forEach(function(a){if(open){a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.removeAttribute("aria-disabled");a.style.removeProperty("opacity");}else{a.removeAttribute("href");a.setAttribute("aria-disabled","true");a.setAttribute("tabindex","0");a.style.opacity=".65";}a.title=open?"카카오톡 상담 가능 · 17:30~19:30":"상담시간 외 · 17:30~19:30";});document.querySelectorAll("[data-jieum-hours-status]").forEach(function(e){e.textContent=open?"현재 카카오톡 상담 가능":"현재 상담시간이 아닙니다";});}
function init(){refresh();setInterval(refresh,1000*15);window.addEventListener("focus",refresh);document.addEventListener("visibilitychange",refresh);function guard(e){var a=e.target.closest("a[data-jieum-chat]");if(!a)return;if(!isOpen()){e.preventDefault();e.stopImmediatePropagation();refresh();alert("지음 상담시간은 17:30~19:30 (한국시간)입니다. 제작 문의서는 언제든 작성하실 수 있습니다.");}else{refresh();}}document.addEventListener("click",guard,true);document.addEventListener("auxclick",guard,true);document.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){var a=e.target.closest("a[data-jieum-chat]");if(a&&!isOpen())guard(e);}},true);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
