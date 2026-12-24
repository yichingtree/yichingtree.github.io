// 森林更新的循環：研究總覽動畫
(function(){
var root=document.getElementById('cycle');if(!root)return;
var NS='http://www.w3.org/2000/svg',G=520;
var T=[
{n:'總覽',m:'Overview',z:'森林更新的循環',e:'The cycle of forest renewal',dz:'種子、小苗與大樹構成更新的循環，動物則貫穿其中。',de:'Seeds, seedlings and trees form a cycle of renewal, and animals take part throughout.',v:[0,-90,2040,891],s:7,k:0},
{n:'種子與獼猴',m:'Seeds and macaques',z:'種子：獼猴搬運種子',e:'Seeds: carried by macaques',dz:'臺灣獼猴採食果實，把種子帶離母樹，影響種子的分布與密度。',de:'Formosan macaques eat fruit and carry seeds away from the parent tree, shaping where seeds land and how densely.',c:250,s:10,k:.95},
{n:'小苗存活',m:'Seedling survival',z:'小苗：哪些能活下來？',e:'Seedlings: which persist?',dz:'同種鄰居越密，小苗活得越短；周圍同種鄰居少的，比較有機會長大。',de:'Seedlings crowded by their own species persist for less time. Those with fewer such neighbours have a better chance.',c:620,s:8,k:.8},
{n:'梅花鹿',m:'Sika deer',z:'小苗：梅花鹿的啃食',e:'Seedlings: browsing by sika deer',dz:'用圍籬隔開梅花鹿，比較圍籬內外的小苗，就能知道啃食如何影響森林更新。',de:'Fences keep sika deer out. Comparing seedlings inside and outside shows how browsing affects regeneration.',c:1010,s:9,k:.8},
{n:'成樹與空隙',m:'Trees and gaps',z:'成樹與空隙：森林隨時間改變',e:'Trees and gaps: forests change over time',dz:'老樹倒下，陽光照進林下，新的樹接著長起來。重複調查樣區，才看得見這些變化。',de:'An old tree falls, light reaches the floor and a new tree grows. Repeated plot censuses reveal these changes.',c:1420,s:9,k:.95},
{n:'哺乳動物',m:'Mammals',z:'哺乳動物棲地利用',e:'Mammal habitat use',dz:'自動相機日夜守候。白鼻心和臺灣野兔，較常出現在森林覆蓋較多、靠近溪溝的地點。',de:'Camera traps keep watch day and night. Masked palm civets and Formosan hares appear more often where forest cover is higher and streams are near.',c:1840,s:11,k:.74}];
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
root.innerHTML='<div class="ovs"></div><div class="ovb"><div class="ovt"></div><button type="button" class="ovp"></button></div><div class="ovn" role="group" aria-label="選擇段落 Choose a scene"></div>';
var ovs=root.querySelector('.ovs');
var svg=n('svg',{preserveAspectRatio:'xMidYMid slice',role:'img','aria-label':'森林更新循環動畫，有臺灣獼猴、梅花鹿、白鼻心與臺灣野兔。Animated forest cycle with macaques, sika deer, masked palm civet and hare.'},ovs);
el('<linearGradient id="cysky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0cd"/><stop offset="1" stop-color="#f4ecca"/></linearGradient><linearGradient id="cysun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c4" stop-opacity=".15"/><stop offset="1" stop-color="#fff0a0" stop-opacity=".8"/></linearGradient>',n('defs',{},svg));
n('rect',{x:-400,y:-200,width:3000,height:G+210,fill:'url(#cysky)'},svg);
n('path',{d:'M-400 380Q0 230 330 330T900 270T1440 320T2500 250V560H-400z',fill:'#b9d1b5'},svg);
n('path',{d:'M-400 430Q100 330 500 400T1200 360T2500 390V560H-400z',fill:'#a0c09f'},svg);
var i,g;
for(var x=-300;x<2400;x+=70)at(tree(svg,R(125,185),R(42,58),FAR,'#6b8c6c'),x+R(-16,16),G+4,1);
[[-60,300,90],[440,330,88],[800,350,96],[1215,360,98],[2010,340,96],[2160,320,90]].forEach(function(q){at(tree(svg,q[1],q[2],GR,'#43432f'),q[0],G+6,1)});
at(tree(svg,370,108,['#1f4a2b','#2a5c35','#38703f','#4f864a'],'#3a3324'),1950,G+6,1);
n('path',{d:'M-400 '+(G-4)+'Q400 '+(G-14)+' 950 '+(G-3)+'T2500 '+(G-6)+'V1000H-400z',fill:'#33291e'},svg);
n('path',{d:'M-400 '+(G-4)+'Q400 '+(G-14)+' 950 '+(G-3)+'T2500 '+(G-6)+'V'+(G+16)+'Q1500 '+(G+8)+' 950 '+(G+18)+'T-400 '+(G+14)+'z',fill:'#3f7244'},svg);
// 循環箭頭（只在總覽出現）
var cyc=el('<g fill="none" stroke="#e8bf62" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M345 630H480m-20-15l20 15-20 15M745 630H1155m-20-15l20 15-20 15M1660 630H1955q30 0 30 30V715q0 30-30 30H90q-30 0-30-30V650m-15 20l15-20 15 20"/></g><rect x="780" y="715" width="480" height="60" fill="#33291e"/>',svg);
[[245,645,'種子','Seeds','#fff'],[612,645,'小苗','Seedlings','#fff'],[1410,645,'成樹與空隙','Trees and gaps','#fff'],[1020,760,'更新再次開始','Renewal begins again','#f3d48c']].forEach(function(q){['zh','en'].forEach(function(l,j){var t=n('text',{x:q[0],y:q[1],'text-anchor':'middle','font-size':j?40:46,'font-weight':700,fill:q[4],'class':l,lang:j?'en':'zh-Hant'},cyc);t.textContent=q[2+j]})});
// 1 種子與獼猴
var MK='#8c8064',MD='#6d634c',FC='#d9a48c';
var mum=tree(svg,235,96,['#6b2a2a','#8a3a32','#a5513f','#b9654c'],'#4a3f2c');at(mum,110,G+2,1);
el('<path d="M112 392Q170 372 250 378" fill="none" stroke="#4a3f2c" stroke-width="10" stroke-linecap="round"/><path d="M225 377q22-14 34-34" fill="none" stroke="#4a3f2c" stroke-width="5" stroke-linecap="round"/><g fill="#8a3a32"><circle cx="262" cy="336" r="20"/><circle cx="284" cy="350" r="16"/></g><g fill="#a5513f"><circle cx="246" cy="326" r="15"/></g>',svg);
var fruit='';for(i=0;i<17;i++)fruit+='<circle cx="'+(110+R(-74,74)).toFixed(0)+'" cy="'+(280+R(-42,40)).toFixed(0)+'" r="5" fill="#f0b63c"/>';el(fruit+'<circle cx="262" cy="348" r="5" fill="#f0b63c"/><circle cx="280" cy="340" r="5" fill="#f0b63c"/>',svg);
var sit=el('<path d="M-12-6q-26 6-22 40t-8 34" fill="none" stroke="'+MD+'" stroke-width="7" stroke-linecap="round"/><path d="M-20 0q-4-44 14-54t24 10l6 44z" fill="'+MK+'"/><path d="M-2 0q-2-22 16-22t18 16l-4 8z" fill="'+MD+'"/><path d="M20 0h16" stroke="#4d4636" stroke-width="7" stroke-linecap="round"/><circle cx="8" cy="-64" r="18" fill="'+MK+'"/><circle cx="-6" cy="-66" r="5" fill="'+FC+'"/><ellipse cx="17" cy="-61" rx="10" ry="12" fill="'+FC+'"/><circle cx="16" cy="-65" r="2" fill="#20160c"/><circle cx="23" cy="-65" r="2" fill="#20160c"/><path d="M15-54q5 3 9 0" stroke="#7a4a3a" stroke-width="1.8" fill="none"/><g class="arm"><path d="M4-38L24-26" stroke="'+MD+'" stroke-width="9" stroke-linecap="round"/><path d="M24-26L34-42" stroke="'+MD+'" stroke-width="7" stroke-linecap="round"/><circle cx="35" cy="-46" r="5" fill="#f0b63c"/></g>',svg);
at(sit,188,378,.86);var arm=sit.querySelector('.arm');
var DROP=[300,372,446],drops=DROP.map(function(x){var o={x:x};o.sp=seedl(svg,'#6fae3f');o.s=n('ellipse',{rx:6,ry:4.4,fill:'#8a4b1c',stroke:'#f0d9a0','stroke-width':1},svg);return o});
var falls=[60,88,132,158].map(function(x){return{x:x,s:n('ellipse',{rx:6,ry:4.4,fill:'#8a4b1c',stroke:'#f0d9a0','stroke-width':1},svg)}});
var walk=el('<path d="M-36-46q-24-4-28-30t-16-18" fill="none" stroke="'+MD+'" stroke-width="7" stroke-linecap="round"/><g class="l1" stroke="'+MD+'" stroke-width="9" stroke-linecap="round"><path d="M-24-34L-26-3M26-34L28-3"/></g><g class="l2" stroke="'+MK+'" stroke-width="10" stroke-linecap="round"><path d="M-30-34L-34-3M20-34L18-3"/></g><path d="M-42-38q0-20 24-20h34q18 0 18 16 0 14-22 14h-34q-20 0-20-10z" fill="'+MK+'"/><circle cx="42" cy="-60" r="17" fill="'+MK+'"/><circle cx="29" cy="-64" r="5" fill="'+FC+'"/><ellipse cx="51" cy="-57" rx="10" ry="11" fill="'+FC+'"/><circle cx="50" cy="-61" r="2" fill="#20160c"/><circle cx="57" cy="-61" r="2" fill="#20160c"/><circle class="ck" cx="45" cy="-50" r="6" fill="#c98f76"/>',svg);
function legs(e){return[e.querySelector('.l1'),e.querySelector('.l2')]}
function step(L,k){L[0].setAttribute('transform','translate('+k.toFixed(1)+' 0)');L[1].setAttribute('transform','translate('+(-k).toFixed(1)+' 0)')}
var wl=legs(walk),ck=walk.querySelector('.ck');
// 2 小苗
at(tree(svg,225,82,['#2b5b33','#397244','#4e8a50'],'#4a3f2c'),620,G+2,1);
var sdl=[-98,-78,-58,-38,36,56,76,96,-150,148].map(function(d,i){var g=seedl(svg,'#7fb356');g.d=d;g.near=i<8;g.k=R(.8,1.05);return g});
// 3 梅花鹿
var A=n('g',{transform:'translate(20 0)'},svg),out=[],ins=[];
for(i=0;i<8;i++){g=seedl(A,'#6fa24c');g.x=855+i*24;g.k=R(.75,1.05);out.push(g)}
for(i=0;i<7;i++){g=seedl(A,'#4f8f49');g.x=1096+i*14;g.k=R(.75,1);ins.push(g)}
var f='';for(i=0;i<3;i++)f+='<path d="M'+(1078+i*60)+' '+(G+4)+'v-128" stroke="#5b4a35" stroke-width="6"/>';for(i=0;i<9;i++)f+='<path d="M1078 '+(G-118+i*13.5)+'h120" stroke="#e4dbc2" stroke-width="1.8"/>';el(f,A);
var deer=el('<g fill="#a5622f"><g class="l1"><path d="M-30-40h9l-2 40h-6zM26-40h9l-2 40h-6z" fill="#87491f"/></g><g class="l2"><path d="M-40-42h9l-2 42h-6zM36-42h9l-2 42h-6z"/></g><ellipse cx="0" cy="-54" rx="46" ry="21"/><path d="M-44-62l-8 14 11 1z" fill="#fff3dc"/></g><g fill="#f6e6c6"><circle cx="-26" cy="-62" r="3"/><circle cx="-10" cy="-67" r="3"/><circle cx="8" cy="-66" r="3"/><circle cx="24" cy="-61" r="3"/><circle cx="-18" cy="-53" r="3"/><circle cx="0" cy="-56" r="3"/><circle cx="17" cy="-52" r="3"/></g><g class="hd"><path d="M30-68l20-42 16 8-12 46z" fill="#a5622f"/><ellipse cx="68" cy="-108" rx="19" ry="10" fill="#a5622f"/><path d="M54-114l-15-9 6 14z" fill="#87491f"/><circle cx="68" cy="-111" r="2.3" fill="#20160c"/><circle cx="86" cy="-107" r="2.6" fill="#20160c"/><path d="M58-116q-6-22 4-38M57-132l-12-9M59-141l12-8" fill="none" stroke="#6b4a2a" stroke-width="3.4" stroke-linecap="round"/></g>',A);
var hd=deer.querySelector('.hd'),dl=legs(deer);
// 4 成樹與空隙
var B=n('g',{transform:'translate(775 0)'},svg);
var sunb=n('path',{d:'M590 -200H700L745 '+G+'H550z',fill:'url(#cysun)'},B);
var log=el('<path d="M0-24L170-15V3L0 3z" fill="#6b563b"/><ellipse cx="0" cy="-10" rx="8" ry="13" fill="#c9a876"/><ellipse cx="0" cy="-10" rx="4" ry="7" fill="none" stroke="#8a6b48" stroke-width="1.6"/><path d="M130-14l26-28M146-14l32-16" stroke="#6b563b" stroke-width="6"/><path d="M30-23q30-9 60 3z" fill="#5f8f4a"/>',B);at(log,672,G+2,1);
var stump=el('<path d="M-14 4L-11-26-4-18 3-30 11-20 14 4z" fill="#5b4932"/>',B);at(stump,630,G+2,1);
var dyn=[[505,150,48,.75],[770,165,50,.7],[560,95,32,.6]].map(function(q,i){var g=tree(B,q[1],q[2],[['#8a6a14','#a5852a','#c0a045'],['#5b7f2c','#76993b','#93b350'],['#2f6539','#4a8450','#6b9f5e']][i],'#4a3f2c');g.q=q;return g});
var old=tree(B,250,80,['#355c38','#44704a','#58865a'],'#4a4030'),young=tree(B,200,60,['#7a9c34','#93b64a','#b0cc68'],'#5a4a30');
// 5 哺乳動物
el('<path d="M1650 '+(G-8)+'h84q-8 30-30 34h-22q-24-6-32-34z" fill="#2b4a35"/><path d="M1658 '+(G+2)+'h68q-8 20-26 22h-16q-18-3-26-22z" fill="#7fb4bd"/><path class="wv" d="M1670 '+(G+9)+'h18M1696 '+(G+13)+'h16" stroke="#d6ecec" stroke-width="2.4" stroke-linecap="round"/>',svg);
var night=n('rect',{x:-400,y:-200,width:3000,height:1300,fill:'#0b1f2a',opacity:0},svg);
var stars=n('g',{opacity:0},svg);for(i=0;i<70;i++)n('circle',{cx:R(1300,2300),cy:R(-60,330),r:R(.8,2),fill:'#f6efcf'},stars);
n('path',{d:'M1722 232a24 24 0 1 0 22 32 20 20 0 0 1 -22 -32',fill:'#f4e9b9'},stars);
var beam=n('path',{d:'M1938 '+(G-74)+'L1700 '+(G+2)+'H1890z',fill:'#f7e7a4',opacity:0},svg);
el('<rect x="1928" y="'+(G-104)+'" width="44" height="58" rx="7" fill="#6b7558"/><path d="M1926 '+(G-90)+'h48" stroke="#2f3626" stroke-width="5"/><circle cx="1944" cy="'+(G-74)+'" r="10" fill="#10160f"/><circle cx="1944" cy="'+(G-74)+'" r="4" fill="#d9a93a"/>',svg);
var hareH='<path d="M-34 0q-2-32 26-34 26 0 32 20l2 14z" fill="#b08f64"/><ellipse cx="26" cy="-34" rx="16" ry="13" fill="#b98f66"/><path d="M18-42q-14-30-5-36 10 8 14 34zM28-44q-3-32 6-35 7 14 0 37z" fill="#a37c54"/><circle cx="31" cy="-37" r="2.6" fill="#1c140c"/><circle cx="-35" cy="-10" r="7" fill="#f3ead6"/><path d="M-26 0h26v-6h-26zM12 0h16v-5h-16z" fill="#8f6c47"/>';
var civH='<path d="M-34-30q-34-2-46 20" fill="none" stroke="#3b3027" stroke-width="10" stroke-linecap="round"/><g class="l1" fill="#2f261f"><path d="M-12-22h9V2h-8zM32-24h9V2h-8z"/></g><g class="l2" fill="#3b3027"><path d="M-28-24h10V2h-9zM18-24h10V2h-9z"/></g><ellipse cx="3" cy="-30" rx="42" ry="16" fill="#8b7355"/><ellipse cx="50" cy="-38" rx="19" ry="12" fill="#3b3027"/><path d="M38-47l-3-10 10 5zM52-49l3-9 6 8z" fill="#3b3027"/><path d="M44-49q14 2 25 10" stroke="#f6efdf" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="58" cy="-37" r="2.4" fill="#f6d27a"/><circle cx="69" cy="-36" r="2.8" fill="#17110b"/>';
var hare=el(hareH,svg),civ=el(civH,svg),cl=legs(civ);
var flash=n('rect',{x:-400,y:-200,width:3000,height:1300,fill:'#fff',opacity:0},svg);
var pic=el('<rect x="-92" y="-66" width="184" height="136" rx="6" fill="#fffdf6"/><rect x="-82" y="-56" width="164" height="100" fill="#41604a"/><path d="M-82 30q80-10 164 0v14h-164z" fill="#2b4231"/><g transform="translate(0 36) scale(.95)">'+civH+'</g><circle cx="68" cy="57" r="4" fill="#b23a2e"/>',svg);
// 各段畫面，p 為 0–1，t 為秒
function nightSet(d){op(night,d*.62);op(stars,d)}
function munch(t){arm.setAttribute('transform','rotate('+(-9+9*Math.sin(t*3.2)).toFixed(1)+' 4 -38)')}
var D=[function(t){munch(t);hd.setAttribute('transform','rotate('+(30+Math.sin(t*2.6)*8)+' 34 -62)');var h=Math.abs(Math.sin(t*2.4));at(hare,1590+Math.min(t,6)*7,G+2-h*13,.68);step(cl,Math.sin(t*6)*4);at(civ,1775+t*9,G+4,.9)},
function(p,t){munch(t);var w=lin(p,.1,.62),x=175+w*330;at(walk,x,G+4,.86);step(wl,w>0&&w<1?Math.sin(w*42)*7:0);op(ck,1-seg(p,.5,.62));
 falls.forEach(function(q,i){var k=lin(p,.04+i*.08,.12+i*.08);q.s.setAttribute('cx',q.x);q.s.setAttribute('cy',330+k*k*(G-3-330));op(q.s,k>0?1:0)});
 drops.forEach(function(q){var a=.1+.52*(q.x-10-175)/330,k=lin(p,a,a+.05);q.s.setAttribute('cx',q.x+14);q.s.setAttribute('cy',G-42+k*k*39);var u=seg(p,a+.18,a+.5);op(q.s,k>0?1-u:0);at(q.sp,q.x+14,G+2,u*.72);op(q.sp,u>0?1:0)})},
function(p){var a=seg(p,.02,.35),b=seg(p,.42,.78),c=seg(p,.45,1);sdl.forEach(function(g){var s=g.near?(.25+.45*a)*(1-.75*b):.25+.45*a+.5*c;at(g,620+g.d,G+2,s*g.k,g.near?b*58*(g.d<0?-1:1):0);var col=g.near&&b>.25?'#a8874e':'#7fb356';g.leaf.setAttribute('fill',col);g.leaf.setAttribute('stroke',col)})},
function(p){var w=Math.min(p/.75,1);at(deer,780+w*200,G+4,1);step(dl,w<1&&w>0?Math.sin(w*30)*6:0);hd.setAttribute('transform','rotate('+(34+Math.sin(p*46)*7)+' 34 -62)');out.forEach(function(g){at(g,g.x,G+2,g.k*(1-.76*S((780+w*200+88-g.x)/26)*Math.min(w*8,1)))});ins.forEach(function(g){at(g,g.x,G+2,g.k*(.95+.75*S(p)))})},
function(p){var fall=lin(p,.18,.4);fall*=fall;var gone=seg(p,.42,.56),y=seg(p,.46,1);dyn.forEach(function(g){at(g,g.q[0],G+2,g.q[3]+S(p)*.42)});at(old,630,G+2,1,fall*84);op(old,1-gone);op(log,gone);op(stump,seg(p,.36,.44));op(sunb,seg(p,.3,.5)*(1-.6*y));at(young,652,G+2,.05+.95*y);op(young,seg(p,.42,.5))},
function(p){var d=seg(p,0,.16)*(1-seg(p,.95,1)),m=lin(p,.12,.4),h=m>0&&m<1?Math.abs(Math.sin(m*19)):0;nightSet(d);at(hare,1590+m*205+lin(p,.52,.6)*190,G+2-(h+(p>.52&&p<.6?Math.abs(Math.sin((p-.52)*80)):0))*17,.68);op(hare,1-seg(p,.57,.6));
 var w=lin(p,.4,.62)*.62+lin(p,.86,.95)*.0;at(civ,1520+(p<.3?0:0)+w*430,G+4,.9);op(civ,p<.02?1-p/.02:seg(p,.36,.42));step(cl,p>.4&&p<.62?Math.sin(p*170)*6:0);
 op(beam,.34*seg(p,.56,.62)*(1-seg(p,.8,.86)));op(flash,p>.64&&p<.7?.4*(1-(p-.64)/.06):0);var q=seg(p,.68,.76);at(pic,1800,G-200+(1-q)*36,.4+.6*q,-4);op(pic,q*(1-seg(p,.95,1)))}];
function reset(){for(var i=1;i<6;i++)D[i](0,0);op(flash,0);op(pic,0);op(civ,1);op(hare,1);at(civ,1775,G+4,.9);D[0](0)}
var cur=0,clock=0,time=0,from,now,play=false,vis=true,last=0,cutting=0;
function narrow(){return ovs.clientWidth/Math.max(ovs.clientHeight,1)<1.7}
function view(i,c){if(narrow())return i?[T[i].c-280,150,560,448]:[lin(c,.8,T[0].s-.6)*1080,-30,860,688];return i?[T[i].c-380,232,760,332]:T[0].v}
function frame(){var t=T[cur],m=S(clock/1.4),v=view(cur,clock);now=v.map(function(b,i){return from[i]+(b-from[i])*m});
 svg.setAttribute('viewBox',now.map(function(x){return x.toFixed(1)}).join(' '));
 op(cyc,narrow()?0:cur===0?1:cur===1?1-m:0);
 if(cur)D[cur](lin(clock,1.1,t.s-.7),time);else D[0](clock)}
var tx=root.querySelector('.ovt'),nav=root.querySelector('.ovn'),pb=root.querySelector('.ovp');
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function still(i){return i?1.1+(T[i].s-1.8)*T[i].k:0}
T.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.innerHTML=sp(t.n,t.m);b.onclick=function(){go(i,true);if(calm){for(var j=1;j<i;j++)D[j](1,0);clock=still(i);frame()}else pl(true)};nav.appendChild(b)});
function go(i,cut){var t=T[i];tx.innerHTML='<h2>'+sp(t.z,t.e)+'</h2><p>'+sp(t.dz,t.de)+'</p>';
 [].forEach.call(nav.children,function(b,k){b.setAttribute('aria-pressed',k===i)});
 clearTimeout(cutting);cutting=0;
 function set(){cutting=0;cur=i;clock=0;if(cut){reset();for(var j=1;j<i;j++)D[j](1,0);if(i>4)nightSet(0);from=view(i,0)}else from=now.slice();frame();svg.style.opacity=1}
 if(cut&&!calm&&now){svg.style.transition='opacity .35s';svg.style.opacity=0;cutting=setTimeout(set,360)}else set()}
function pl(v){play=v;pb.innerHTML=v?sp('暫停','Pause'):sp('播放','Play');last=0}
pb.onclick=function(){pl(!play)};
go(0,true);pl(!calm);
addEventListener('resize',function(){if(!cutting){from=view(cur,clock);frame()}});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;last=0}).observe(svg);
(function loop(ts){if(play&&vis&&!cutting){if(last){var d=Math.min((ts-last)/1000,.05);clock+=d;time+=d}last=ts;if(clock>=T[cur].s){var k=(cur+1)%T.length;go(k,k===0)}else frame()}requestAnimationFrame(loop)})(0);
window.__cy=function(i,c){pl(false);clearTimeout(cutting);cutting=0;svg.style.transition='none';svg.style.opacity=1;reset();for(var j=1;j<i;j++)D[j](1,0);cur=i;from=view(i,c);clock=c;time=c;frame()};
})();
