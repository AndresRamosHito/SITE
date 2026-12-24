/* Orchidarc: the genetic funnel. 40 pollinaria, the fruits that set, and the 40 seedlings they share.
   At the five modelled fruit sets, 40 flowers give exactly 1, 2, 4, 10 and 20 fruits, and 40 shared
   seedlings keep the proportions of the model's recruits per establishing fruit. */
(function(){
'use strict';
var svg=document.getElementById('hero-funnel');if(!svg)return;
var NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion:reduce)').matches,N=40;
var ROWS=[{f:2.5,n:1,s:21.3,g:42.4},{f:5,n:2,s:35.5,g:60.6},{f:10,n:4,s:53.1,g:76.8},{f:25,n:10,s:75.6,g:91.7},{f:50,n:20,s:88.1,g:97.9}];
var GLASS=['#FF5FAE','#FFC72C','#5FE0D2','#9DB8FF','#FF8A4C','#C9A2FF','#B7E063','#FF6B78','#F2A7D0','#E0B25A','#2FB7A8','#6E93FF','#D9632A','#9A63E6','#86B738','#D6334A','#FFD9EA','#FFE79A','#B4F2EA','#D3DEFF'];
/* the order in which flowers succeed; each larger set contains the smaller ones */
var ORDER=[23,9,33,16,4,37,28,13,20,1,35,7,26,18,31,11,39,2,22,15,5,30,10,24,36,0,19,27,12,34,8,21,38,3,29,14,32,6,25,17];
var colour=[];ORDER.forEach(function(p,i){colour[p]=GLASS[i%GLASS.length]});
function el(t,a,p){var n=document.createElementNS(NS,t);for(var k in a)n.setAttribute(k,a[k]);if(p)p.appendChild(n);return n}
svg.setAttribute('viewBox','0 0 560 742');
[].slice.call(svg.childNodes).forEach(function(n){if(!/^(title|desc)$/.test(n.nodeName))n.remove()});
var desc=svg.querySelector('desc');
var STAR='M0,-10L2.93,-7.07L7.07,-7.07L7.07,-2.93L10,0L7.07,2.93L7.07,7.07L2.93,7.07L0,10L-2.93,7.07L-7.07,7.07L-7.07,2.93L-10,0L-7.07,-2.93L-7.07,-7.07L-2.93,-7.07Z';
var CORNER='<path d="M3,70 L3,3 L70,3"/><path stroke-width="1" d="M8,60 L8,8 L60,8"/><path d="M24,8 C27,16 36,17 39,11 C41,7 37,4 34,7 C32,9 34,12 36,11"/><path d="M8,24 C16,27 17,36 11,39 C7,41 4,37 7,34 C9,32 12,34 11,36"/><path d="M44,8 Q54,15 64,8"/><path d="M8,44 Q15,54 8,64"/><path fill="#1C0619" transform="translate(8 8)" d="'+STAR+'"/>';
var defs=el('defs',{},svg);
defs.innerHTML='<radialGradient id="gfg" cx="50%" cy="46%" r="62%"><stop offset="0" stop-color="#45193F"/><stop offset=".62" stop-color="#260A22"/><stop offset="1" stop-color="#1C0619"/></radialGradient>'+
 '<linearGradient id="gff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".55" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="gfm" maskUnits="userSpaceOnUse" x="0" y="100" width="560" height="230"><rect x="0" y="130" width="560" height="185" fill="url(#gff)"/></mask>'+
 '<radialGradient id="gfl" cx="34%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#1C0619" stop-opacity=".62"/></radialGradient>';
el('rect',{width:560,height:742,fill:'url(#gfg)'},svg);
var fr=el('g',{fill:'none',stroke:'#E2B54A','stroke-width':1.6},svg);
el('rect',{x:13,y:13,width:534,height:716},fr);el('rect',{x:21,y:21,width:518,height:700,'stroke-width':.8},fr);
[['translate(10 10)'],['translate(550 10) scale(-1 1)'],['translate(10 732) scale(1 -1)'],['translate(550 732) scale(-1 -1)']].forEach(function(t){var g=el('g',{transform:t[0]+' scale(.62)',fill:'none',stroke:'#E2B54A','stroke-width':2},svg);g.innerHTML='<rect x="-2" y="-2" width="74" height="16" fill="#1C0619" stroke="none"/><rect x="-2" y="-2" width="16" height="74" fill="#1C0619" stroke="none"/>'+CORNER});
var lost=el('g',{mask:'url(#gfm)'},svg),up=el('g',{fill:'none','stroke-linecap':'round'},svg),down=el('g',{fill:'none','stroke-linecap':'round'},svg),top=el('g',{},svg),fruits=el('g',{},svg),kids=el('g',{},svg),words=el('g',{'text-anchor':'middle','class':'gf-words',fill:'#FFF6E4'},svg);
function word(x,y,size,a){var t=el('text',{x:x,y:y,'font-size':size},words);for(var k in a||{})t.setAttribute(k,a[k]);return t}
var w1=word(280,61,21),w2=word(60,398,40,{'font-weight':700}),w3=word(60,422,17),w4=word(499,390,15.5,{'font-style':'italic'}),w5=word(499,409,15.5,{'font-style':'italic'}),w6=word(280,701,21);
w1.textContent='40 flowers, 40 possible fathers';w4.textContent='one father';w5.textContent='in each';

/* pollinaria: two pollinia on their caudicles, joined at the sticky disc */
function P(i){var r=i%2,c=(i-r)/2,x=50+c*24.2+r*0+(r?0:0),u=(x-280)/230;return [x,(r?133:99)+18*(1-u*u)]}
var pol=[];
for(var i=0;i<N;i++){var p=P(i),g=el('g',{transform:'translate('+p[0].toFixed(1)+' '+p[1].toFixed(1)+')','data-p':i},top),c=colour[i];
  el('path',{d:'M-3.6,-3 Q-3,5 0,9.5 Q3,5 3.6,-3',fill:'none',stroke:'#F3DDA6','stroke-width':1.1},g);
  el('ellipse',{cx:-4.3,cy:-6,rx:3.7,ry:5.8,transform:'rotate(14 -4.3 -6)',fill:c},g);el('ellipse',{cx:4.3,cy:-6,rx:3.7,ry:5.8,transform:'rotate(-14 4.3 -6)',fill:c},g);
  el('ellipse',{cx:-4.3,cy:-6,rx:3.7,ry:5.8,transform:'rotate(14 -4.3 -6)',fill:'url(#gfl)'},g);el('ellipse',{cx:4.3,cy:-6,rx:3.7,ry:5.8,transform:'rotate(-14 4.3 -6)',fill:'url(#gfl)'},g);
  el('ellipse',{cx:0,cy:10,rx:3.4,ry:1.8,fill:'#F3DDA6'},g);el('rect',{x:-11,y:-15,width:22,height:29,fill:'transparent'},g);pol.push(g)}
/* the strand every unsuccessful pollinarium never completes */
for(i=0;i<N;i++){p=P(i);var tx=280+(p[0]-280)*.42;el('path',{d:'M'+p[0].toFixed(1)+','+(p[1]+11).toFixed(1)+' C'+p[0].toFixed(1)+',230 '+tx.toFixed(1)+',240 '+tx.toFixed(1)+',330',fill:'none',stroke:'#E9D3B0','stroke-width':.8,'data-l':i},lost)}

function capsule(g,s,c){ /* s = half height */
  var w=s*.62,b='M0,'+(-s)+' C'+w*.62+','+(-s*.92)+' '+w*1.12+','+(-s*.18)+' '+w*.92+','+s*.34+' C'+w*.72+','+s*.8+' '+w*.2+','+s*.94+' 0,'+s+' C'+(-w*.2)+','+s*.94+' '+(-w*.72)+','+s*.8+' '+(-w*.92)+','+s*.34+' C'+(-w*1.12)+','+(-s*.18)+' '+(-w*.62)+','+(-s*.92)+' 0,'+(-s)+'Z',h='';
  el('path',{d:'M0,'+s*.96+' Q'+s*.05+','+s*1.14+' 0,'+s*1.3,fill:'none',stroke:'#F3DDA6','stroke-width':Math.max(1.2,s*.07),'stroke-linecap':'round'},g);
  /* the withered flower still on its tip */
  el('path',{d:'M0,'+(-s)+' C'+(-s*.1)+','+(-s*1.16)+' '+(-s*.36)+','+(-s*1.14)+' '+(-s*.42)+','+(-s*1.34)+' M0,'+(-s)+' C0,'+(-s*1.2)+' '+(-s*.06)+','+(-s*1.3)+' 0,'+(-s*1.42)+' M0,'+(-s)+' C'+s*.1+','+(-s*1.16)+' '+s*.36+','+(-s*1.14)+' '+s*.42+','+(-s*1.34),fill:'none',stroke:'#C9A06A','stroke-width':Math.max(.9,s*.055),'stroke-linecap':'round'},g);
  el('path',{d:b,fill:c},g);el('path',{d:b,fill:'url(#gfl)'},g);
  [-.62,-.24,.24,.62].forEach(function(k){el('path',{d:'M0,'+(-s*.97)+' C'+k*w*1.3+','+(-s*.55)+' '+k*w*1.35+','+s*.45+' 0,'+s*.97,fill:'none',stroke:'#1C0619','stroke-opacity':.55,'stroke-width':Math.max(.7,s*.03)},g)});
  if(s>17)for(var y=-.55;y<.75;y+=.115){var q=w*.9*Math.sqrt(Math.max(0,1-Math.pow((y-.12)/.95,2)));h+='M'+(q*.52).toFixed(1)+','+(y*s).toFixed(1)+'Q'+(q*.78).toFixed(1)+','+(y*s+s*.045).toFixed(1)+' '+(q*.98).toFixed(1)+','+(y*s-s*.01).toFixed(1)}
  if(h)el('path',{d:h,fill:'none',stroke:'#1C0619','stroke-opacity':.5,'stroke-width':.8},g);
  el('path',{d:b,fill:'none',stroke:'#FFF1D2','stroke-opacity':.75,'stroke-width':1},g)}
function seedling(g,c){el('path',{d:'M0,7 Q-1,11 -4,13 M0,7 Q0,12 1,14 M0,7 Q2,11 5,12',fill:'none',stroke:'#F3DDA6','stroke-width':.9,'stroke-linecap':'round'},g);
  el('path',{d:'M0,7 C-3,2 -11,1 -11,-7 C-5,-7 -1,-1 0,7Z M0,7 C3,2 11,1 11,-7 C5,-7 1,-1 0,7Z M0,7 C-4,-1 -3,-10 0,-14 C3,-10 4,-1 0,7Z',fill:c},g);
  el('path',{d:'M0,6 L0,-11 M-1,5 Q-5,0 -9.5,-5.6 M1,5 Q5,0 9.5,-5.6',fill:'none',stroke:'#1C0619','stroke-opacity':.5,'stroke-width':.7},g)}
function K(i){var r=i%2,c=(i-r)/2,x=50+c*24.2,u=(x-280)/230;return [x,(r?659:627)-16*(1-u*u)]}
function seat(n){var a=[],i;if(n===20){for(i=0;i<20;i++){var r=i%2;a.push([112+((i-r)/2)*37.4,r?410:352])}return a}
  var gap={1:0,2:132,4:84,10:37.4}[n];for(i=0;i<n;i++)a.push([280+(i-(n-1)/2)*gap,378-(n<10?0:0)]);return a}
var SIZE={1:62,2:50,4:37,10:21,20:16.5};
function draw(path,delay,dur){if(calm)return;var L=path.getTotalLength();path.style.transition='none';path.style.strokeDasharray=L;path.style.strokeDashoffset=L;path.getBoundingClientRect();path.style.transition='stroke-dashoffset '+dur+'ms cubic-bezier(.45,.05,.3,1) '+delay+'ms';path.style.strokeDashoffset=0}
function show(g,delay){if(calm)return;g.style.opacity=0;g.getBoundingClientRect();g.style.transition='opacity 420ms ease '+delay+'ms';g.style.opacity=1}

var cur=-1;
function render(ix,quiet){if(ix===cur)return;cur=ix;var d=ROWS[ix],n=d.n,sires=ORDER.slice(0,n).sort(function(a,b){return P(a)[0]-P(b)[0]||a-b}),S=seat(n),z=SIZE[n],per=N/n;
  [up,down,fruits,kids].forEach(function(g){while(g.firstChild)g.firstChild.remove()});
  pol.forEach(function(g,i){var on=sires.indexOf(i)>-1;g.style.transition='opacity .5s';g.style.opacity=on?1:.42});
  lost.querySelectorAll('[data-l]').forEach(function(l){l.style.opacity=sires.indexOf(+l.dataset.l)>-1?0:1});
  sires.forEach(function(s,j){var a=P(s),b=S[j],c=colour[s],yt=b[1]-z*1.4;
    draw(el('path',{d:'M'+a[0].toFixed(1)+','+(a[1]+12).toFixed(1)+' C'+a[0].toFixed(1)+','+(a[1]+92).toFixed(1)+' '+b[0].toFixed(1)+','+(yt-78).toFixed(1)+' '+b[0].toFixed(1)+','+yt.toFixed(1),stroke:c,'stroke-width':n>9?1.9:2.6,'data-f':j},up),quiet?0:60,700);
    var g=el('g',{transform:'translate('+b[0].toFixed(1)+' '+b[1]+')','data-f':j},fruits);capsule(g,z,c);show(g,quiet?0:480);
    for(var m=0;m<per;m++){var k=j*per+m,e=K(k),y0=b[1]+z*1.28;
      draw(el('path',{d:'M'+b[0].toFixed(1)+','+y0.toFixed(1)+' C'+b[0].toFixed(1)+','+(y0+72).toFixed(1)+' '+e[0].toFixed(1)+','+(e[1]-92).toFixed(1)+' '+e[0].toFixed(1)+','+(e[1]-15).toFixed(1),stroke:c,'stroke-opacity':.72,'stroke-width':1.15,'data-f':j},down),quiet?0:760,650);
      var q=el('g',{transform:'translate('+e[0].toFixed(1)+' '+e[1].toFixed(1)+')','data-f':j},kids);seedling(q,c);show(q,quiet?0:1150+m%8*18)}
    pol[s].setAttribute('data-f',j)});
  pol.forEach(function(g,i){if(sires.indexOf(i)<0)g.removeAttribute('data-f')});
  w2.textContent=n;w3.textContent=n===1?'fruit sets':'fruits set';w6.textContent=n===1?'40 seedlings, all from one father':'40 seedlings, all from '+n+' fathers';
  var out=document.getElementById('gf-read');if(out)out.innerHTML='In the full model at '+d.f+'% fruit set, <b>'+d.s.toFixed(1)+'</b> effective fathers when each fruit has one sire, against <b>'+d.g.toFixed(1)+'</b> in the granular-pollen reference.';
  if(desc)desc.textContent='At '+d.f+' percent fruit set, '+n+' of 40 flowers set fruit. Each fruit has one father, and 40 seedlings are shared among '+n+(n===1?' father.':' fathers.')+' In the full model the effective number of fathers is '+d.s+' under strict single paternity and '+d.g+' in the granular reference.';
  document.querySelectorAll('[data-fs]').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.fs===ix))});
  var sl=document.getElementById('fruit-set');if(sl&&+sl.value!==ix){sl.value=ix;sl.dispatchEvent(new Event('input',{bubbles:true}))}
}
/* follow one lineage */
function lineage(j){[up,down,fruits,kids].forEach(function(g){[].forEach.call(g.children,function(n){n.style.transition='opacity .2s';n.style.opacity=j===null||+n.dataset.f===j?1:.14})});
  pol.forEach(function(g){var f=g.getAttribute('data-f');g.style.transition='opacity .2s';g.style.opacity=f===null?(j===null?.42:.14):(j===null||+f===j?1:.14)});
  var n=ROWS[cur].n;w6.textContent=j===null?(n===1?'40 seedlings, all from one father':'40 seedlings, all from '+n+' fathers'):'One father, one fruit, '+N/n+' siblings'}
svg.addEventListener('pointerover',function(e){var t=e.target.closest('[data-f]');lineage(t?+t.dataset.f:null)});
svg.addEventListener('pointerleave',function(){lineage(null)});
document.querySelectorAll('[data-fs]').forEach(function(b){b.addEventListener('click',function(){render(+b.dataset.fs)})});
var slider=document.getElementById('fruit-set');if(slider)slider.addEventListener('input',function(){render(+slider.value)});
render(2,true);
})();
