// 小遊戲：讓森林再生
(function(){
var root=document.getElementById('game');if(!root)return;
var NS='http://www.w3.org/2000/svg',G=500,W=1280;
function n(t,a,p){var x=document.createElementNS(NS,t);for(var k in a)x.setAttribute(k,a[k]);if(p)p.appendChild(x);return x}
function el(h,p){var g=n('g',{},p);g.innerHTML=h;return g}
function S(x){return x<0?0:x>1?1:x*x*(3-2*x)}
function seg(p,a,b){return S((p-a)/(b-a))}
function lin(p,a,b){return Math.min(Math.max((p-a)/(b-a),0),1)}
function op(e,v){e.setAttribute('opacity',v)}
function at(e,x,y,s,r){e.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')'+(r?' rotate('+r.toFixed(1)+')':'')+' scale('+Math.max(s,.001).toFixed(3)+')')}
var sd=7;function R(a,b){sd=(sd*16807)%2147483647;return a+(b-a)*sd/2147483647}
var GR=['#23512f','#2f6539','#3f7a45','#5a9152'],FAR=['#7aa07c','#86ab86','#94b792'];
function tree(p,h,r,c,tr){var g=n('g',{},p),w=h*.04;
 n('path',{d:'M'+-w+' 0Q'+-w*.4+' '+-h*.5+' '+-w*.35+' '+-h+'H'+w*.35+'Q'+w*.4+' '+-h*.5+' '+w+' 0z',fill:tr},g);
 n('path',{d:'M0 '+-h*.6+'L'+-r*.55+' '+-h+'M0 '+-h*.68+'L'+r*.55+' '+-h*1.02,stroke:tr,'stroke-width':w*.6},g);
 g.cr=n('g',{},g);var L=[];for(var i=0;i<9;i++){var a=i/9*6.28+R(-.3,.3),d=R(.3,.72)*r;L.push([Math.cos(a)*d,-h-r*.12+Math.sin(a)*d*.6,r*R(.42,.6)])}
 L.sort(function(a,b){return b[1]-a[1]}).forEach(function(q,i){n('circle',{cx:q[0],cy:q[1],r:q[2],fill:c[Math.min(c.length-1,i*c.length/9|0)]},g.cr)});return g}
function seedl(p,c){var g=n('g',{},p);g.leaf=n('path',{d:'M0 0V-40M0 -22q-20 -18 -30 -4 14 12 30 4M0 -40q16 -20 32 -8 -14 14 -32 8M0 -40q-6 -20 -22 -20 2 16 22 20',fill:c,stroke:c,'stroke-width':2.4},g);return g}
function sp(z,e){return '<span class="zh" lang="zh-Hant">'+z+'</span><span class="en" lang="en">'+e+'</span>'}

var MK='#8c8064',MD='#6d634c',FC='#d9a48c';
root.innerHTML='<div class="ovs gs" tabindex="-1"><div class="gh" hidden></div><div class="gm" role="status"></div><button type="button" class="gb"></button></div><div class="gc" hidden><button type="button" data-k="l" aria-label="向左 Left">◀</button><button type="button" data-k="r" aria-label="向右 Right">▶</button><button type="button" data-k="a" class="ga"></button></div><div class="ovb"><div class="ovt"></div></div>';
var gs=root.querySelector('.gs'),hud=root.querySelector('.gh'),msg=root.querySelector('.gm'),big=root.querySelector('.gb'),ctl=root.querySelector('.gc'),act=root.querySelector('.ga'),tx=root.querySelector('.ovt');
var svg=n('svg',{preserveAspectRatio:'xMidYMid slice',role:'img','aria-label':'遊戲畫面 Game view'});gs.insertBefore(svg,gs.firstChild);
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// 三種樹：顏色與果實形狀都不同
var SP=[{x:160,c:['#6b2a2a','#8a3a32','#a5513f','#b9654c'],f:'#e0563c',l:'#b5523f',z:'紅果樹',e:'red-fruited'},{x:640,c:['#8a6a14','#a5852a','#c0a045','#d0b45c'],f:'#f0b63c',l:'#b8952f',z:'黃果樹',e:'yellow-fruited'},{x:1120,c:['#1f5560','#2d6b75','#43858c','#5c9ba0'],f:'#3f7fd0',l:'#2f7d86',z:'藍果樹',e:'blue-fruited'}];
function fr(k,s){s=s||1;return k===0?'<circle r="'+6*s+'" fill="'+SP[0].f+'" stroke="#fff" stroke-width="1.5"/>':k===1?'<path d="M0 '+-8*s+'L'+8*s+' 0 0 '+8*s+' '+-8*s+' 0z" fill="'+SP[1].f+'" stroke="#fff" stroke-width="1.5"/>':'<path d="M0 '+-8*s+'L'+8*s+' '+6*s+'H'+-8*s+'z" fill="'+SP[2].f+'" stroke="#fff" stroke-width="1.5"/>'}
var MONK='<path d="M-36-46q-24-4-28-30t-16-18" fill="none" stroke="'+MD+'" stroke-width="7" stroke-linecap="round"/><g class="l1" stroke="'+MD+'" stroke-width="9" stroke-linecap="round"><path d="M-24-34L-26-3M26-34L28-3"/></g><g class="l2" stroke="'+MK+'" stroke-width="10" stroke-linecap="round"><path d="M-30-34L-34-3M20-34L18-3"/></g><path d="M-42-38q0-20 24-20h34q18 0 18 16 0 14-22 14h-34q-20 0-20-10z" fill="'+MK+'"/><circle cx="42" cy="-60" r="17" fill="'+MK+'"/><circle cx="29" cy="-64" r="5" fill="'+FC+'"/><ellipse cx="51" cy="-57" rx="10" ry="11" fill="'+FC+'"/><circle cx="50" cy="-61" r="2" fill="#20160c"/><circle cx="57" cy="-61" r="2" fill="#20160c"/><circle class="ck" cx="45" cy="-50" r="6" fill="#c98f76"/>',DEER='<g fill="#a5622f"><g class="l1"><path d="M-30-40h9l-2 40h-6zM26-40h9l-2 40h-6z" fill="#87491f"/></g><g class="l2"><path d="M-40-42h9l-2 42h-6zM36-42h9l-2 42h-6z"/></g><ellipse cx="0" cy="-54" rx="46" ry="21"/><path d="M-44-62l-8 14 11 1z" fill="#fff3dc"/></g><g fill="#f6e6c6"><circle cx="-26" cy="-62" r="3"/><circle cx="-10" cy="-67" r="3"/><circle cx="8" cy="-66" r="3"/><circle cx="24" cy="-61" r="3"/><circle cx="-18" cy="-53" r="3"/><circle cx="0" cy="-56" r="3"/><circle cx="17" cy="-52" r="3"/></g><g class="hd" transform="rotate(30 34 -62)"><path d="M30-68l20-42 16 8-12 46z" fill="#a5622f"/><ellipse cx="68" cy="-108" rx="19" ry="10" fill="#a5622f"/><path d="M54-114l-15-9 6 14z" fill="#87491f"/><circle cx="68" cy="-111" r="2.3" fill="#20160c"/><circle cx="86" cy="-107" r="2.6" fill="#20160c"/><path d="M58-116q-6-22 4-38M57-132l-12-9M59-141l12-8" fill="none" stroke="#6b4a2a" stroke-width="3.4" stroke-linecap="round"/></g>',HARE='<path d="M-34 0q-2-32 26-34 26 0 32 20l2 14z" fill="#b08f64"/><ellipse cx="26" cy="-34" rx="16" ry="13" fill="#b98f66"/><path d="M18-42q-14-30-5-36 10 8 14 34zM28-44q-3-32 6-35 7 14 0 37z" fill="#a37c54"/><circle cx="31" cy="-37" r="2.6" fill="#1c140c"/><circle cx="-35" cy="-10" r="7" fill="#f3ead6"/><path d="M-26 0h26v-6h-26zM12 0h16v-5h-16z" fill="#8f6c47"/>',CIV='<path d="M-34-30q-34-2-46 20" fill="none" stroke="#3b3027" stroke-width="10" stroke-linecap="round"/><g class="l1" fill="#2f261f"><path d="M-12-22h9V2h-8zM32-24h9V2h-8z"/></g><g class="l2" fill="#3b3027"><path d="M-28-24h10V2h-9zM18-24h10V2h-9z"/></g><ellipse cx="3" cy="-30" rx="42" ry="16" fill="#8b7355"/><ellipse cx="50" cy="-38" rx="19" ry="12" fill="#3b3027"/><path d="M38-47l-3-10 10 5zM52-49l3-9 6 8z" fill="#3b3027"/><path d="M44-49q14 2 25 10" stroke="#f6efdf" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="58" cy="-37" r="2.4" fill="#f6d27a"/><circle cx="69" cy="-36" r="2.8" fill="#17110b"/>';
var MAN='<g class="l1"><path d="M-3-34L-7-2" stroke="#3d4a3a" stroke-width="10" stroke-linecap="round"/></g><g class="l2"><path d="M4-34L8-2" stroke="#4c5b48" stroke-width="10" stroke-linecap="round"/></g><path d="M-15-72q15-9 30 0l2 40h-34z" fill="#b5622f"/><path d="M-24-70h12v28h-10q-6-14-2-28z" fill="#5b4a35"/><path d="M8-66L22-48" stroke="#9a5026" stroke-width="8" stroke-linecap="round"/><circle cx="23" cy="-46" r="5" fill="#e3b48f"/><circle cx="1" cy="-86" r="13" fill="#e3b48f"/><path d="M-22-91q23-8 46 0-10-19-23-19t-23 19z" fill="#d9c48a"/><circle cx="8" cy="-85" r="1.8" fill="#20160c"/>';
var L={},seeds,fences,deers,ani,P,st=0,run=false,clk=0,last=0,key={},stat,camX=0,cool=0,grab=0,spawn=0,side=1,shots=0,snap=[],busy=0;
function build(){sd=7;svg.innerHTML='';
 el('<linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0cd"/><stop offset="1" stop-color="#f4ecca"/></linearGradient>',n('defs',{},svg));
 n('rect',{x:-200,y:-100,width:W+400,height:G+110,fill:'url(#gsky)'},svg);
 n('path',{d:'M-200 350Q100 210 430 310T900 260T1500 300V540H-200z',fill:'#b9d1b5'},svg);n('path',{d:'M-200 400Q200 310 600 370T1500 350V540H-200z',fill:'#a0c09f'},svg);
 for(var x=-120;x<W+140;x+=66)at(tree(svg,R(115,165),R(40,54),FAR,'#6b8c6c'),x+R(-14,14),G+3,1);
 L.par=n('g',{},svg);SP.forEach(function(s,k){var t=tree(L.par,270,92,s.c,'#4a3f2c');at(t,s.x,G+4,1);for(var i=0;i<14;i++){var f=el(fr(k,.8),L.par);at(f,s.x+R(-70,70),G-280+R(-40,38),1)}});
 L.grow=n('g',{},svg);
 n('path',{d:'M-200 '+(G-3)+'H1500V800H-200z',fill:'#33291e'},svg);n('path',{d:'M-200 '+(G-3)+'H1500v20H-200z',fill:'#3f7244'},svg);
 L.ring=n('ellipse',{rx:34,ry:9,fill:'none','stroke-width':5,cy:G+8,opacity:0},svg);
 ['sd','deer','fence'].forEach(function(k){L[k]=n('g',{},svg)});
 L.night=n('rect',{x:-200,y:-100,width:W+400,height:900,fill:'#0b1f2a',opacity:0},svg);
 L.stars=n('g',{opacity:0},svg);for(var i=0;i<60;i++)n('circle',{cx:R(-150,1400),cy:R(0,280),r:R(.8,2),fill:'#f6efcf'},L.stars);n('path',{d:'M980 100a26 26 0 1 0 24 35 22 22 0 0 1 -24 -35',fill:'#f4e9b9'},L.stars);
 L.ani=n('g',{},svg);L.p=n('g',{},svg);L.top=n('g',{},svg);L.flash=n('rect',{x:-200,y:-100,width:W+400,height:900,fill:'#fff',opacity:0},svg)}
function legs(e){return[e.querySelector('.l1'),e.querySelector('.l2')]}
function step(e,k){var l=e.L||(e.L=legs(e));if(l[0]){l[0].setAttribute('transform','translate('+k.toFixed(1)+' 0)');l[1].setAttribute('transform','translate('+(-k).toFixed(1)+' 0)')}}
function pose(e,x,y,s,d){e.setAttribute('transform','translate('+x.toFixed(1)+' '+y+') scale('+(d<0?-s:s)+' '+s+')')}
function near(k,x){return Math.abs(x-SP[k].x)<150||seeds.some(function(q){return q.k===k&&Math.abs(q.x-x)<110})}
var mt;function say(z,e){msg.innerHTML=sp(z,e);msg.classList.add('on');clearTimeout(mt);mt=setTimeout(function(){msg.classList.remove('on')},1900)}
var TXT=[
['讓森林再生','Grow the forest back','三關玩完一次森林更新：先當獼猴送種子，再當研究員保護小苗，最後在夜裡拍下動物。用 ← → 移動，空白鍵動作；手機請按畫面下方的按鈕。','Three rounds, one cycle of renewal: carry seeds as a macaque, protect seedlings as a researcher, then photograph animals at night. Move with ← →, act with the space bar. On a phone, use the buttons below the picture.','開始遊戲','Start'],
['第 1 關：獼猴送種子','Round 1: Carry the seeds','走到結果的樹下會自動採果，走遠後按空白鍵放下種子。離同種的樹和種子越遠越好；不同種可以靠近。45 秒，最多 12 顆。','Stand under a fruiting tree to collect fruit, walk away, then press space to drop a seed. Keep away from the same species; different species can be close. 45 seconds, up to 12 seeds.','開始第 1 關','Start round 1'],
['第 2 關：守護小苗','Round 2: Protect the seedlings','梅花鹿會來吃小苗。您有 3 組圍籬，按空白鍵架設，站在圍籬上再按一次可以收回。太靠近同種的小苗，多半會自己枯死。40 秒。','Sika deer will browse the seedlings. You have 3 fences: press space to set one, or press again on it to take it back. Most seedlings crowded by their own species will wither. 40 seconds.','開始第 2 關','Start round 2'],
['第 3 關：夜間相機','Round 3: Night camera','移動相機框，看到白鼻心或臺灣野兔就按空白鍵拍照。小心，風吹草動也會騙人。留下的小苗越多，動物越常出現。30 秒，12 張底片。','Move the frame and press space to photograph masked palm civets and Formosan hares. Swaying grass can fool you. The more seedlings survived, the more often animals appear. 30 seconds, 12 shots.','開始第 3 關','Start round 3']];
function show(i){var t=TXT[i];tx.innerHTML='<h2>'+sp(t[0],t[1])+'</h2><p>'+sp(t[2],t[3])+'</p>';big.innerHTML=sp(t[4],t[5]);big.hidden=false;ctl.hidden=true;hud.hidden=i===0}
function player(h,x,s){L.p.innerHTML='';P={x:x,d:1,w:0,s:s,e:el(h,L.p)};pose(P.e,x,G+4,s,1)}
function intro(){build();seeds=[];fences=[];deers=[];ani=[];stat={crowd:0,eat:0,pic:0,hare:0,civ:0,miss:0};st=0;run=false;camX=0;player(MONK,390,.95);L.demo=el(DEER,L.deer);pose(L.demo,850,G+4,1.05,1);L.dh=el(HARE,L.deer);pose(L.dh,520,G+2,.75,1);L.dc=el(CIV,L.deer);pose(L.dc,1010,G+4,.95,-1);show(0);view()}
function ready(i){st=i;run=false;clk=0;key={};
 if(i===1){[L.demo,L.dh,L.dc].forEach(function(e){e.remove()});player(MONK,390,.95);P.bag=[];P.b=n('g',{},L.p)}
 if(i===2){op(L.ring,0);player(MAN,640,1.05);seeds.forEach(function(s){s.f.remove();s.e=seedl(L.sd,'#6fae3f');s.m=el(fr(s.k,1.3),s.e);at(s.m,0,-74,1);s.live=true;s.sz=.45;s.g=R(.9,1.1);s.crowd=near2(s);s.die=s.crowd&&Math.random()<.75?6+Math.random()*7:0;s.r=0;at(s.e,s.x,G+4,.3)});spawn=5;side=Math.random()<.5?1:-1}
 if(i===3){L.p.innerHTML='';deers.forEach(function(d){d.e.remove()});op(L.night,.62);op(L.stars,1);P={x:640,d:1,w:0};P.e=el('<path d="M-125-60V-90H-95M95-90H125V-60M125 60V90H95M-95 90H-125V60" fill="none" stroke="#fff" stroke-width="5"/><circle r="4" fill="#ff6a55"/>',L.p);at(P.e,640,G-55,1);shots=12;spawn=.6;ani=[];
  L.gr=[90,330,560,800,980,1210].map(function(x){var g=el('<path d="M0 0q-4-26-18-40M0 0q0-30 0-52M0 0q4-26 18-40M0 0q-8-14-26-20M0 0q8-14 26-20" fill="none" stroke="#6f9a5a" stroke-width="5" stroke-linecap="round"/>',L.ani);g.x=x;g.t=0;at(g,x,G+4,1);return g})}
 show(i);HUD();view()}
function near2(s){return Math.abs(s.x-SP[s.k].x)<150||seeds.some(function(q){return q!==s&&q.k===s.k&&Math.abs(q.x-s.x)<110})}
function begin(){run=true;last=0;big.hidden=true;ctl.hidden=false;hud.hidden=false;act.innerHTML=[0,sp('放種子','Drop seed'),sp('架圍籬','Set fence'),sp('拍照','Shoot')][st];gs.focus({preventScroll:true});HUD()}
var DUR=[0,45,40,30];
function HUD(){var t=Math.max(0,Math.ceil(DUR[st]-clk)),a='<b>'+sp(t+' 秒',t+' s')+'</b>';
 if(st===1)a+='<b>'+sp('種子 '+seeds.length+'/12','Seeds '+seeds.length+'/12')+'</b>';
 if(st===2){var v=seeds.filter(function(s){return s.live}).length;a+='<b>'+sp('小苗 '+v,'Seedlings '+v)+'</b><b>'+sp('圍籬 '+(3-fences.length),'Fences '+(3-fences.length))+'</b>'}
 if(st===3)a+='<b>'+sp('底片 '+shots,'Shots '+shots)+'</b><b>'+sp('動物 '+stat.pic,'Animals '+stat.pic)+'</b>';if(hud.v!==a){hud.v=a;hud.innerHTML=a}}
function action(){if(!run)return;
 if(st===1){var b=P.bag;if(!b.length)return say('先到樹下採果','Collect fruit under a tree first');if(seeds.some(function(s){return Math.abs(s.x-P.x)<26}))return say('這裡已經有種子了','A seed is already here');
  var k=b.shift(),bad=near(k,P.x),s={x:P.x,k:k};s.f=el(fr(k),L.sd);at(s.f,s.x,G+4,1);seeds.push(s);bag();say(bad?'同種太近，存活率較低':'好位置！',bad?'Too close to its own species':'Good spot!');if(seeds.length>=12)setTimeout(next,700),busy=1}
 if(st===2){var i=fences.findIndex(function(f){return Math.abs(f.x-P.x)<60});if(i>=0){fences[i].e.remove();fences.splice(i,1);return say('收回圍籬','Fence taken back')}
  if(fences.length>2)return say('圍籬用完了，可以收回再架','No fences left. Take one back first');if(fences.some(function(f){return Math.abs(f.x-P.x)<150}))return say('離另一組圍籬太近','Too close to another fence');
  var h='';for(i=0;i<3;i++)h+='<path d="M'+(-75+i*75)+' 6v-92" stroke="#5b4a35" stroke-width="6"/>';for(i=0;i<7;i++)h+='<path d="M-75 '+(-80+i*12.5)+'h150" stroke="#f2ead2" stroke-width="2"/>';var f={x:P.x,e:el(h,L.fence)};at(f.e,f.x,G+4,1);fences.push(f)}
 if(st===3){if(cool>0||shots<1)return;cool=.7;shots--;if(!calm)op(L.flash,.35);var hit=ani.filter(function(a){return!a.hit&&Math.abs(a.x-P.x)<115});
  if(hit.length){hit.forEach(function(a){a.hit=1;stat.pic++;stat[a.t]++});var c=hit[0].t==='civ';photo(c);say(hit.length>1?'一次拍到 '+hit.length+' 隻！':c?'拍到白鼻心！':'拍到臺灣野兔！',hit.length>1?hit.length+' animals in one shot!':c?'Masked palm civet!':'Formosan hare!')}
  else{stat.miss++;say(L.gr.some(function(g){return g.t>0&&Math.abs(g.x-P.x)<115})?'只是風吹草動':ani.some(function(a){return a.hit&&Math.abs(a.x-P.x)<115})?'這隻拍過了':'沒拍到動物',L.gr.some(function(g){return g.t>0&&Math.abs(g.x-P.x)<115})?'Only the wind in the grass':'No new animal in the frame')}
  if(shots<1){busy=1;setTimeout(next,1200)}}
 HUD()}
function photo(c){L.top.innerHTML='';var g=el('<rect x="-92" y="-66" width="184" height="136" rx="6" fill="#fffdf6"/><rect x="-82" y="-56" width="164" height="100" fill="#41604a"/><path d="M-82 30q80-10 164 0v14h-164z" fill="#2b4231"/><g transform="translate(0 36)">'+(c?CIV:HARE)+'</g>',L.top);at(g,P.x,G-260,1,-4);clearTimeout(L.pt);L.pt=setTimeout(function(){L.top.innerHTML=''},1100)}
function bag(){P.b.innerHTML='';P.bag.forEach(function(k,i){at(el(fr(k,1.25),P.b),(i-(P.bag.length-1)/2)*24,-100,1)})}
function next(){busy=0;run=false;if(st===1&&!seeds.length){say('還沒有種子落地，再試一次','No seeds were dropped. Try again');return ready1()}if(st<3)ready(st+1);else end()}
function ready1(){st=1;clk=0;key={};show(1);HUD()}
function end(){run=false;st=4;L.p.innerHTML='';L.ani.innerHTML='';L.top.innerHTML='';op(L.night,0);op(L.stars,0);op(L.flash,0);fences.forEach(function(f){f.e.remove()});
 var v=seeds.filter(function(s){return s.live}),k=[0,1,2].filter(function(k){return v.some(function(s){return s.k===k})}).length;
 v.forEach(function(s){s.e.remove();s.t=tree(L.grow,R(150,215),R(48,64),SP[s.k].c,'#4a3f2c');at(s.t,s.x,G+4,.2)});L.gr0=calm?1:0;
 pose(el(DEER,L.deer),560,G+4,.9,1);if(stat.civ)pose(el(CIV,L.deer),900,G+4,.95,-1);if(stat.hare)pose(el(HARE,L.deer),420,G+2,.75,1);pose(el(MONK,L.deer),260,G+4,.9,1);
 var r=v.length>=8&&k===3?['茂盛的混合林','A thriving mixed forest']:v.length>=4?['恢復中的森林','A forest on the mend']:['還需要時間的森林','A forest that needs more time'],N=seeds.length;
 var le=stat.crowd>=stat.eat&&stat.crowd?['這次有 '+stat.crowd+' 株因為離同種太近而枯死。下次把同種的種子分散一點。',stat.crowd+' withered because they were crowded by their own species. Spread each species out next time.']:stat.eat?['這次有 '+stat.eat+' 株被梅花鹿吃掉。下次試著把不同種的小苗種在一起，一組圍籬就能多保護幾株。',stat.eat+' were browsed by deer. Next time, plant different species together so one fence protects more.']:['沒有一株小苗損失，配置得很好。','You lost no seedlings. Well placed.'];
 tx.innerHTML='<h2>'+sp(r[0],r[1])+'</h2><p>'+sp('種下 '+N+' 顆，活下 '+v.length+' 株，共 '+k+' 種樹。拍到白鼻心 '+stat.civ+' 隻、臺灣野兔 '+stat.hare+' 隻。',v.length+' of '+N+' seeds survived, from '+k+' species. Photographed: '+stat.civ+' civets, '+stat.hare+' hares.')+'</p><p>'+sp(le[0],le[1])+'</p>';
 big.innerHTML=sp('更新再次開始','Play again');big.hidden=false;ctl.hidden=true;hud.hidden=true;clk=0;P={x:640}}
big.onclick=function(){root.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});if(st===0){ready(1)}else if(st===4){intro();ready(1)}else begin()};
function view(){var a=gs.clientWidth/Math.max(gs.clientHeight,1),h=570,w=Math.min(h*a,W),x=Math.min(Math.max((P?P.x:640)-w/2,0),W-w);if(w>=W)h=W/a;camX=x;svg.setAttribute('viewBox',x.toFixed(1)+' '+(570-h).toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1))}
function tick(d){clk+=d;
 var v=(key.r?1:0)-(key.l?1:0),spd=[0,250,260,380][st];P.x=Math.min(Math.max(P.x+v*spd*d,40),W-40);if(v){P.d=v;P.w+=d*13}
 if(st<3){pose(P.e,P.x,G+4,P.s,P.d);step(P.e,v?Math.sin(P.w)*6:0)}else at(P.e,P.x,G-55,1);
 if(st===1){at(P.b,P.x,G,1);grab-=d;SP.forEach(function(s,k){if(Math.abs(P.x-s.x)<62&&P.bag.length<3&&grab<=0){P.bag.push(k);grab=.4;bag()}});
  if(P.bag.length){L.ring.setAttribute('cx',P.x);L.ring.setAttribute('stroke',near(P.bag[0],P.x)?'#e0563c':'#d8f08a');L.ring.setAttribute('stroke-dasharray',near(P.bag[0],P.x)?'8 7':'none');op(L.ring,1)}else op(L.ring,0)}
 if(st===2){seeds.forEach(function(s){if(s.live){s.sz=Math.min(s.sz+d*.018,1.1);if(s.die&&clk>s.die){s.live=false;s.why='c';stat.crowd++;s.leaf='#a8874e';op(s.m,0);s.e.leaf.setAttribute('fill',s.leaf);s.e.leaf.setAttribute('stroke',s.leaf)}}else if(s.why==='c')s.r=Math.min(s.r+d*60,62);at(s.e,s.x,G+4,(s.live||s.why==='c'?s.sz:.14)*s.g,s.r)});
  spawn-=d;if(spawn<=0&&clk<35){spawn=5.2;side=-side;deers.push({x:side>0?-90:W+90,d:side,n:Math.random()<.5?1:2,t:0,e:el(DEER,L.deer)})}
  deers=deers.filter(function(q){if(q.t>0){q.t-=d;if(q.t<=0&&q.s.live&&!safe(q.s)){q.s.live=false;q.s.why='e';op(q.s.m,0);stat.eat++;q.n--}step(q.e,0);q.e.querySelector('.hd').setAttribute('transform','rotate('+(44+Math.sin(clk*14)*7)+' 34 -62)')}
   else{q.x+=q.d*78*d;step(q.e,Math.sin(q.x/7)*6);q.e.querySelector('.hd').setAttribute('transform','rotate(12 34 -62)');if(q.n>0){var m=q.x+q.d*88,s=seeds.filter(function(s){return s.live&&!safe(s)&&Math.abs(s.x-m)<9})[0];if(s){q.s=s;q.t=1.3}}}
   pose(q.e,q.x,G+4,.95,q.d);if(q.x<-130||q.x>W+130){q.e.remove();return false}return true})}
 if(st===3){cool-=d;op(L.flash,Math.max(0,(cool-.45)*1.4));spawn-=d;var sv=seeds.filter(function(s){return s.live}).length;
  if(spawn<=0){spawn=Math.max(4-.24*sv,1.4)*(.7+Math.random()*.6);var c=Math.random()<.5,q=Math.random()<.5?1:-1;ani.push({t:c?'civ':'hare',d:q,x:q>0?-80:W+80,v:c?120:165,e:el(c?CIV:HARE,L.ani)});if(Math.random()<.6)L.gr[Math.random()*6|0].t=1.6}
  L.gr.forEach(function(g){if(g.t>0)g.t-=d;at(g,g.x,G+4,1,g.t>0?Math.sin(clk*20)*9:0)});
  ani=ani.filter(function(a){a.x+=a.d*a.v*d;var h=a.t==='hare'?Math.abs(Math.sin(a.x/38))*18:0;pose(a.e,a.x,G+4-h,a.t==='hare'?.8:1,a.d);step(a.e,Math.sin(a.x/8)*6);if(a.x<-120||a.x>W+120){a.e.remove();return false}return true})}
 view();HUD();if(clk>=DUR[st]&&!busy)next()}
function safe(s){return fences.some(function(f){return Math.abs(f.x-s.x)<75})}
var KM={ArrowLeft:'l',ArrowRight:'r',a:'l',d:'r',A:'l',D:'r',' ':'a',Spacebar:'a'};
addEventListener('keydown',function(e){var k=KM[e.key];if(!run&&document.activeElement===gs){if(k)e.preventDefault();if(e.key==='Enter'&&!e.repeat){e.preventDefault();big.click()}return}if(!k||!run||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();if(k==='a'){if(!e.repeat&&!busy)action()}else key[k]=1});
addEventListener('keyup',function(e){var k=KM[e.key];if(!k)return;if(run)e.preventDefault();key[k]=0});
addEventListener('blur',function(){key={}});
[].forEach.call(ctl.children,function(b){var k=b.dataset.k;b.addEventListener('pointerdown',function(e){e.preventDefault();if(k==='a'){if(!busy)action()}else key[k]=1});['pointerup','pointerleave','pointercancel'].forEach(function(v){b.addEventListener(v,function(){if(k!=='a')key[k]=0})});b.addEventListener('contextmenu',function(e){e.preventDefault()});b.addEventListener('click',function(e){if(e.detail===0&&k==='a'&&!busy)action()})});
addEventListener('resize',view);
intro();
(function loop(ts){if(run&&!document.hidden){if(last)tick(Math.min((ts-last)/1000,.05));last=ts}else{last=0;if(st===4&&L.gr0<1){L.gr0=Math.min(L.gr0+.012,1);seeds.forEach(function(s){if(s.t)at(s.t,s.x,G+4,.2+.8*S(L.gr0))})}}requestAnimationFrame(loop)})(0);
window.__g={get s(){return{st:st,run:run,x:P&&P.x,bag:P&&P.bag,seeds:seeds.length,live:seeds.filter(function(s){return s.live}).length,stat:stat,clk:clk,ani:ani.map(function(a){return[a.t,a.x,!!a.hit]}),busy:busy}},tick:tick,near:near,xs:function(){return seeds.map(function(s){return s.x})}};
})();
