(function(){
var R=document.documentElement,L='zh';
try{L=localStorage.getItem('lang')||L}catch(e){}
function set(l){L=l;R.dataset.lang=l;R.lang=l==='zh'?'zh-Hant':'en';try{localStorage.setItem('lang',l)}catch(e){}}
set(L);
// 外部照片載入失敗時，改顯示底色
addEventListener('error',function(e){if(e.target.tagName==='IMG')e.target.classList.add('bad')},true);
addEventListener('DOMContentLoaded',function(){
 var $=function(s){return document.querySelector(s)};
 $('#lang').onclick=function(){set(L==='zh'?'en':'zh');render()};
 $('#menu').onclick=function(){var o=$('#nav').classList.toggle('open');this.setAttribute('aria-expanded',o)};
 var q=$('#q');if(q)q.oninput=render;
 function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n}
 function render(){document.querySelectorAll('[data-pubs]').forEach(function(box){
  if(!window.PUBLICATIONS)return;
  var all=box.dataset.pubs==='all',k=(q&&q.value||'').trim().toLowerCase();
  var list=PUBLICATIONS.filter(function(p){return !k||Object.values(p).join(' ').toLowerCase().includes(k)});
  if(!all)list=list.slice(0,+box.dataset.pubs);
  box.textContent='';var y;
  list.forEach(function(p){
   if(all&&p.year!==y){y=p.year;box.append(el('h2','yr',String(y)))}
   var a=el('article','pub'),h=el('h3'),t=p.url?el('a','',p.title):el('span','',p.title);
   if(p.url)t.href=p.url;h.append(t);a.append(h,el('p','au',p.authors));
   var j=el('p','jn');j.append(el('em','',p.journal),document.createTextNode(' '+p.year+', '+p.detail));a.append(j);box.append(a)});
  var c=$('#count');if(all&&c)c.textContent=list.length?(L==='zh'?'共 '+list.length+' 篇':list.length+' articles'):(L==='zh'?'找不到符合的著作，請換個關鍵字。':'No match. Try another keyword.');
 })}
 render();
});
})();
