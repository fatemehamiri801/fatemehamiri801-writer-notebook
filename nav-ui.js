(function(){
"use strict";
var d=document;
function el(t,c,x){var e=d.createElement(t);e.className=c;if(x)e.textContent=x;return e;}
function init(){
  /* هدر آثار و کتابخانه: خانه + منو، مثل دو دفترچه */
  var head=d.querySelector('header.lib-head');
  if(head){
    var nav=head.querySelector('nav'),home=nav.querySelector('.back'),bar=el('div','ui-bar'),btn=el('button','ui-menu','☰');
    btn.type='button';btn.setAttribute('aria-label','منو');btn.setAttribute('aria-expanded','false');
    btn.onclick=function(){btn.setAttribute('aria-expanded',head.classList.toggle('ui-open'));};
    bar.appendChild(home);bar.appendChild(btn);head.insertBefore(bar,head.firstChild);
  }
  /* گروه‌بندی زبانه‌ها */
  var first=d.querySelector('[data-open-tab]');if(!first)return;
  var menu=first.closest('nav');
  var writer=/nevisandegi/.test(location.pathname);
  var G=writer?[['world','🌍 دنیای داستان',/شخصیت|جهان|ماجرا|مکان/],['build','🏗️ ساختار',/زمان|ساختار|ژانر|صحنه|نقشه/],['tools','🧰 ابزارها',/./]]
              :[['book','📕 کتاب',/شناسنامه|پیش|وضعیت|حین/],['study','🔍 تحلیل',/شخصیت|جهان|تحلیل|نگاه|اقتباس|ژانر/],['tools','🧰 ابزارها',/./]];
  var row=el('div','ui-groups'),current,activeBtn;
  function groupOf(b){var t=b.textContent;for(var i=0;i<G.length;i++)if(G[i][2].test(t))return G[i][0];}
  function show(k){
    current=k;
    menu.querySelectorAll('[data-open-tab]').forEach(function(b){var g=groupOf(b);b.dataset.group=g;b.classList.toggle('ui-off',g!==k);});
    row.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.group===k);});
  }
  G.forEach(function(g){var b=el('button','ui-group',g[1]);b.type='button';b.dataset.group=g[0];b.onclick=function(){
    show(g[0]);
    if(!menu.querySelector('[data-open-tab].active[data-group="'+g[0]+'"]')){
      var f=menu.querySelector('[data-open-tab][data-group="'+g[0]+'"]');if(f)f.click();
    }
  };row.appendChild(b);});
  menu.parentNode.insertBefore(row,menu);menu.classList.add('ui-tabs');
  function sync(){
    var a=menu.querySelector('[data-open-tab].active'),changed=a&&a!==activeBtn;
    activeBtn=a;show(changed?groupOf(a):current||G[0][0]);
  }
  sync();
  var busy=false;
  new MutationObserver(function(){
    if(busy)return;busy=true;
    setTimeout(function(){sync();setTimeout(function(){busy=false;});});
  }).observe(menu,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
}
if(d.readyState==='complete')init();else window.addEventListener('load',init);
})();
