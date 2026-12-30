(function(){
"use strict";
var d=document;
function el(t,c,h){var e=d.createElement(t);e.className=c;if(h)e.innerHTML=h;return e;}
/* تیک جوهری: فقط بعد از نوشتنِ واقعی در حافظه، و وقتی کاربر تازه چیزی وارد کرده */
var typed=0,timer,tick;
['input','change'].forEach(function(n){d.addEventListener(n,function(){typed=Date.now();},true);});
function saved(){
  if(Date.now()-typed>4000)return;clearTimeout(timer);
  timer=setTimeout(function(){
    if(!tick){tick=el('div','fx-tick','✓ ذخیره شد');tick.setAttribute('role','status');d.body.appendChild(tick);}
    tick.classList.remove('on');void tick.offsetWidth;tick.classList.add('on');
  },600);
}
var set=Storage.prototype.setItem;
Storage.prototype.setItem=function(){set.apply(this,arguments);saved();};
if(window.IDBObjectStore){var put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(){var r=put.apply(this,arguments);this.transaction.addEventListener('complete',saved);return r;};}

/* حالت خالی */
function empty(){
  var st=d.getElementById('lib-stats');if(!st)return;
  var nums=st.querySelectorAll('b');if(!nums.length)return;
  var none=[].every.call(nums,function(b){return /^[۰0—\-]*$/.test(b.textContent.trim());});
  var box=d.querySelector('.fx-empty');
  if(!box){
    var works=/works/.test(location.pathname);
    box=el('div','fx-empty','<svg viewBox="0 0 120 70" width="140" aria-hidden="true"><path d="M5 62h110" stroke="#8a6a55" stroke-width="5" stroke-linecap="round"/><rect x="22" y="18" width="13" height="41" rx="2" fill="#e58fa8"/><rect x="37" y="26" width="11" height="33" rx="2" fill="#a9c4ea"/><rect x="50" y="14" width="14" height="45" rx="2" fill="#9fd3b8"/><rect x="72" y="22" width="30" height="37" rx="3" fill="none" stroke="#b59aa8" stroke-width="2" stroke-dasharray="4 4"/><path d="M87 33v15M80 40h14" stroke="#b59aa8" stroke-width="3"/></svg><p>قفسه منتظر اولین '+(works?'اثرت':'کتابت')+' است.</p><button type="button">➕ اضافه کردن اولین '+(works?'اثر':'کتاب')+'</button>');
    box.querySelector('button').onclick=function(){
      var i=[].filter.call(d.querySelectorAll('input[type=text],input:not([type])'),function(x){return x.offsetParent&&!/جستجو/.test(x.placeholder);})[0];
      if(i){i.scrollIntoView({block:'center',behavior:'smooth'});i.focus({preventScroll:true});}
    };
    st.parentNode.insertBefore(box,st);
  }
  if(box.hidden!==!none)box.hidden=!none;
  st.classList.toggle('fx-off',none);
}
/* قفسه‌ی عطف‌ها */
var picked=null;
function shelf(){
  var host=d.getElementById('nbx-bl-list');if(!host)return;
  var books=[].slice.call(host.querySelectorAll('.nbx-book')),row=d.querySelector('.fx-shelf');
  if(!row){row=el('div','fx-shelf');host.parentNode.insertBefore(row,host);}
  var names=books.map(function(b){return b.querySelector('.nbx-book-name').textContent;});
  if(names.indexOf(picked)<0)picked=null;
  row.innerHTML='';row.hidden=!books.length;
  names.forEach(function(n,i){
    var h=0;for(var k=0;k<n.length;k++)h=(h*31+n.charCodeAt(k))%9973;
    var s=el('button','fx-spine');s.type='button';s.textContent=n;s.setAttribute('aria-pressed',n===picked);
    s.style.cssText='width:'+(34+h%22)+'px;height:'+(130+h%40)+'px;background:hsl('+(h*47%360)+' 55% 74%)';
    s.onclick=function(){picked=picked===n?null:n;shelf();};
    row.appendChild(s);
    books[i].classList.toggle('fx-hide',n!==picked);
  });
}
function run(){empty();shelf();}
function init(){
  run();
  var wait;
  new MutationObserver(function(m){
    if(m.every(function(x){return x.target.closest&&x.target.closest('.fx-shelf,.fx-empty,.fx-tick');}))return;
    clearTimeout(wait);wait=setTimeout(run,80);
  }).observe(d.body,{childList:true,subtree:true});
}
if(d.readyState==='complete')init();else window.addEventListener('load',init);
})();
