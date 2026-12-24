/* Orchidarc: stiffness of the stigmatic matrix, five genera on one logarithmic scale.
   Left, measured plateau moduli (Table 2, G'p at 10 rad/s). Right, the fitted power laws
   G' = G'(1) x w^n' over the window in which they were fitted, 1 to 100 rad/s. */
(function(){
'use strict';
var box=document.querySelector('.stigma-range-chart');if(!box)return;
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg';
var D=[
 {g:'Cattleya',c:'#35A9E0',p:[{id:'S1',a:342,b:706,g1:505,n:.14},{id:'S2',a:593,b:679,g1:479,n:.12}]},
 {g:'Laelia',c:'#9BD5F5',p:[{id:'S1',a:25.2,b:33,g1:16.7,n:.25}]},
 {g:'Phalaenopsis',c:'#25C79C',p:[{id:'S1',a:23.4,b:23.4,g1:8.38,n:.34},{id:'S2',a:31.3,b:36.7,g1:14.2,n:.33}]},
 {g:'Cymbidium',c:'#F5B32B',p:[{id:'S1',a:21.4,b:21.4,g1:4.93,n:.49,d:1},{id:'S2',a:33.4,b:33.4,g1:6.94,n:.37}]},
 {g:'Dendrobium',c:'#F5823A',p:[{id:'S1',a:3.71,b:3.98,g1:.622,n:.71},{id:'S2',a:6.51,b:6.51}]}];
var LO=Math.log10(.45),HI=Math.log10(1100),w10=0,sel='Cattleya',W=0;
function f(p,w){return p.g1*Math.pow(10,p.n*w)}
function num(v){return v>=100?String(Math.round(v)):v>=10?v.toFixed(0):v>=1?v.toFixed(1):v.toFixed(2)}
function e(t,a,p,x){var n=document.createElementNS(NS,t);for(var k in a)n.setAttribute(k,a[k]);if(x!==undefined)n.textContent=x;if(p)p.appendChild(n);return n}
box.classList.add('is-plate');
var old=box.querySelector('.stigma-ranges');if(old)old.hidden=true;
box.querySelector('h3').textContent='The softer the matrix, the more it stiffens when it is deformed quickly';
var note=box.querySelector('h3+p');note.textContent='Stiffness of the stigmatic matrix at 20 °C in five orchid genera, as storage modulus G′. These are not adhesion forces.';
var live=document.createElement('div');live.className='sp';live.innerHTML='<svg class="sp__svg" role="img" aria-label="Plateau stiffness by genus and pool, and stiffness against speed of deformation, on one logarithmic scale from about 0.5 to 1,000 kilopascals"></svg>'+
 '<div class="sp__speed"><label for="sp-w">How fast it is deformed</label><input id="sp-w" type="range" min="0" max="2" step="0.02" value="0"><span class="a">slow, 1 rad/s</span><output for="sp-w"></output><span class="b">fast, 100 rad/s</span></div>'+
 '<div class="sp__cells" role="group" aria-label="Choose a genus"></div>'+
 '<p class="sp__foot">Left: plateau modulus measured at 10 rad/s; each piece of glass is one independent pool. Its straight sides span the measured range; a plain diamond marks a single or nearly single value. Right: the power-law fits of the submitted manuscript’s Table 2, drawn from G′ at 1 rad/s and the exponent n′ across the window where they were fitted; they are not raw data. The two come from separate sweeps, so they need not meet exactly. Dashed: <i>Cymbidium</i> S1, measured slightly above its linear limit. <i>Dendrobium</i> S2 has no frequency spectrum.</p>';
box.appendChild(live);
var svg=live.querySelector('svg'),range=live.querySelector('input'),out=live.querySelector('output'),cells=live.querySelector('.sp__cells'),beads=[],needle,needleT,panel={};
D.forEach(function(d){var b=document.createElement('button');b.type='button';b.dataset.g=d.g;b.style.setProperty('--c',d.c);b.innerHTML='<i>'+d.g+'</i><strong></strong><span></span>';b.addEventListener('click',function(){pick(d.g,true)});cells.appendChild(b)});

function build(){
  W=svg.clientWidth;if(!W)return;var small=W<720,H=small?1010:560;svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.style.height=H+'px';while(svg.firstChild)svg.firstChild.remove();beads=[];
  var L=small?{x:58,y:66,w:W-70,h:340}:{x:74,y:66,w:Math.round((W-74)*.42),h:420},Rr=small?{x:58,y:540,w:W-76,h:380}:{x:L.x+L.w+56,y:66,w:W-(L.x+L.w+56)-122,h:420};panel=Rr;Rr.small=small;
  var df=e('defs',{},svg);df.innerHTML='<linearGradient id="spg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity=".1"/><stop offset=".72" stop-color="#1C0619" stop-opacity=".08"/><stop offset="1" stop-color="#1C0619" stop-opacity=".5"/></linearGradient><filter id="spb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>';
  function Y(P,v){return P.y+P.h-(Math.log10(v)-LO)/(HI-LO)*P.h}
  [L,Rr].forEach(function(P,i){[1,10,100,1000].forEach(function(t){var y=Y(P,t);e('line',{x1:P.x,x2:P.x+P.w,y1:y,y2:y,stroke:'#E2B54A','stroke-opacity':.34},svg);if(i===0||small)e('text',{x:P.x-12,y:y+5,'text-anchor':'end','class':'sp__t'},svg,t===1000?'1,000':t)});
    [2,3,5,20,30,50,200,300,500].forEach(function(t){e('line',{x1:P.x-(i&&!small?0:5),x2:P.x+(i&&!small?5:0),y1:Y(P,t),y2:Y(P,t),stroke:'#E2B54A','stroke-opacity':.55},svg)});
    e('path',{d:'M'+P.x+','+P.y+'V'+(P.y+P.h)+'H'+(P.x+P.w),fill:'none',stroke:'#E2B54A','stroke-width':1.4},svg);
    if(i===0||small)e('text',{x:P.x-46+(small?0:0),y:P.y-12,'class':'sp__t'},svg,'kPa')});
  e('text',{x:L.x+(small?0:0),y:26,'class':'sp__h'},svg,'Measured plateau');e('text',{x:Rr.x,y:Rr.y-40,'class':'sp__h'},svg,'Stiffness against speed');
  /* glass */
  var pad=small?10:6,step=(L.w-pad)/5;D.forEach(function(d,i){var cx=L.x+pad+step*(i+.5),g=e('g',{'data-g':d.g,'class':'sp__g'},svg),bw=Math.min(small?17:30,step*.36),k=d.p.length;
    e('rect',{x:cx-step/2,y:L.y,width:step,height:L.h+34,fill:'transparent'},g);
    d.p.forEach(function(p,j){var x=cx+(j-(k-1)/2)*(bw+7),y1=Y(L,p.b),y2=Y(L,p.a),m=(y1+y2)/2,hh=Math.max((y2-y1)/2,1),t=bw*.42,path='M'+x+','+(m-hh-t)+'L'+(x+bw/2)+','+(m-hh)+'V'+(m+hh)+'L'+x+','+(m+hh+t)+'L'+(x-bw/2)+','+(m+hh)+'V'+(m-hh)+'Z';
      e('path',{d:path,fill:d.c,opacity:.55,filter:'url(#spb)'},g);e('path',{d:path,fill:d.c},g);e('path',{d:path,fill:'url(#spg)'},g);
      e('path',{d:'M'+x+','+(m-hh-t)+'V'+(m+hh+t)+'M'+(x-bw/2)+','+(m-hh)+'L'+x+','+(m-hh+t)+'L'+(x+bw/2)+','+(m-hh)+'M'+(x-bw/2)+','+(m+hh)+'L'+x+','+(m+hh-t)+'L'+(x+bw/2)+','+(m+hh),stroke:'#1C0619','stroke-opacity':.45,fill:'none','stroke-width':.9},g);
      e('path',{d:path,fill:'none',stroke:'#FBE3A6','stroke-width':1.4,'stroke-linejoin':'round'},g);
      if(!small)e('text',{x:x,y:m+hh+t+18,'text-anchor':'middle','class':'sp__s'},g,p.id)});
    e('text',{x:cx,y:L.y+L.h+(i%2?46:25),'text-anchor':'middle','class':'sp__n'},g,d.g)});
  /* fans */
  function X(w){return Rr.x+w/2*Rr.w}Rr.X=X;Rr.Y=function(v){return Y(Rr,v)};
  [0,1,2].forEach(function(t){e('line',{x1:X(t),x2:X(t),y1:Rr.y+Rr.h,y2:Rr.y+Rr.h+6,stroke:'#E2B54A'},svg);e('text',{x:X(t),y:Rr.y+Rr.h+25,'text-anchor':t===0?'start':t===2?'end':'middle','class':'sp__t'},svg,Math.pow(10,t))});
  e('text',{x:X(1),y:Rr.y+Rr.h+(small?48:48),'text-anchor':'middle','class':'sp__t'},svg,'angular frequency, rad/s');
  needle=e('line',{y1:Rr.y,y2:Rr.y+Rr.h,stroke:'#fff','stroke-opacity':.85,'stroke-width':1.4,'stroke-dasharray':'2 5'},svg);
  var ends=[];
  D.forEach(function(d){var g=e('g',{'data-g':d.g,'class':'sp__g'},svg);d.p.forEach(function(p){if(!p.n)return;var a=[X(0),Rr.Y(f(p,0)),X(2),Rr.Y(f(p,2))],q='M'+a[0]+','+a[1]+'L'+a[2]+','+a[3];
      e('path',{d:q,stroke:d.c,'stroke-width':9,opacity:.22,filter:'url(#spb)'},g);e('path',{d:q,stroke:d.c,'stroke-width':3.2,'stroke-linecap':'round','stroke-dasharray':p.d?'3 8':'none'},g);e('path',{d:q,stroke:'transparent','stroke-width':18},g);
      var b=e('g',{},g);e('circle',{r:7.5,fill:d.c,stroke:'#FBE3A6','stroke-width':1.8},b);e('circle',{r:2.4,cx:-2,cy:-2.2,fill:'#fff','fill-opacity':.75},b);beads.push({b:b,p:p})});
    var ys=d.p.filter(function(p){return p.n}).map(function(p){return Rr.Y(f(p,2))});ends.push({d:d,g:g,y:ys.reduce(function(a,b){return a+b})/ys.length})});
  if(!small){ends.sort(function(a,b){return a.y-b.y});for(var i=1;i<ends.length;i++)ends[i].y=Math.max(ends[i].y,ends[i-1].y+21);ends.forEach(function(q){e('text',{x:X(2)+14,y:q.y+5,'class':'sp__n',style:'fill:'+q.d.c},q.g,q.d.g)})}
  svg.querySelectorAll('.sp__g').forEach(function(g){g.addEventListener('click',function(){pick(g.dataset.g,true)});g.addEventListener('pointerenter',function(){focus(g.dataset.g)});g.addEventListener('pointerleave',function(){focus(null)})});
  speed();
}
function focus(n){svg.querySelectorAll('.sp__g').forEach(function(g){g.style.opacity=!n||g.dataset.g===n?1:.22})}
function speed(){if(!panel.X)return;var x=panel.X(w10);needle.setAttribute('x1',x);needle.setAttribute('x2',x);
  beads.forEach(function(o){o.b.setAttribute('transform','translate('+x.toFixed(1)+' '+panel.Y(f(o.p,w10)).toFixed(1)+')')});
  var w=Math.pow(10,w10);out.textContent=(w<10?w.toFixed(1).replace('.0',''):Math.round(w))+' rad/s';range.setAttribute('aria-valuetext',out.textContent);range.style.setProperty('--p',(w10/2*100)+'%');
  D.forEach(function(d){var c=cells.querySelector('[data-g="'+d.g+'"]'),v=d.p.filter(function(p){return p.n}).map(function(p){return f(p,w10)}),r=d.p.filter(function(p){return p.n}).map(function(p){return Math.pow(10,2*p.n)}),a=Math.min.apply(null,v),b=Math.max.apply(null,v),m=Math.min.apply(null,r),M=Math.max.apply(null,r);
    c.querySelector('strong').textContent=(num(a)===num(b)?num(a):num(a)+'–'+num(b))+' kPa';
    var k=function(q){return q<10?q.toFixed(1):Math.round(q)};c.querySelector('span').textContent=(k(m)===k(M)?k(m):k(m)+' to '+k(M))+' times stiffer from slow to fast'})}
function pick(n,user){sel=n;cells.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.g===n))});
  if(user){var t=document.querySelector('[data-stigma-explorer] [data-genus="'+n+'"]');if(t)t.click()}}
range.addEventListener('input',function(){stop=true;w10=+range.value;speed()});
document.querySelectorAll('[data-stigma-explorer] [data-genus]').forEach(function(b){b.addEventListener('click',function(){pick(b.dataset.genus)})});
/* drag directly on the chart */
var drag=false;svg.addEventListener('pointerdown',function(ev){var b=svg.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*svg.viewBox.baseVal.height;if(x>=panel.x-10&&x<=panel.x+panel.w+10&&y>=panel.y&&y<=panel.y+panel.h&&ev.pointerType==='mouse'){drag=true;move(ev)}});
function move(ev){var b=svg.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width*W;stop=true;w10=Math.max(0,Math.min(2,(x-panel.x)/panel.w*2));range.value=w10;speed()}
window.addEventListener('pointermove',function(ev){if(drag)move(ev)});window.addEventListener('pointerup',function(){drag=false});
/* one slow sweep the first time the plate is seen, so the idea shows itself */
var stop=false;function sweep(){if(calm)return;var t0=null;requestAnimationFrame(function s(t){if(stop)return;if(t0===null)t0=t;var p=Math.min(1,Math.max(0,(t-t0)/3200));w10=2*(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2);range.value=w10;speed();if(p<1)requestAnimationFrame(s)})}
pick(sel);build();
if(window.ResizeObserver){new ResizeObserver(function(){if(svg.clientWidth&&Math.abs(svg.clientWidth-W)>1)build()}).observe(live)}
if('IntersectionObserver'in window&&!calm){var io=new IntersectionObserver(function(a){if(a[0].isIntersecting){io.disconnect();setTimeout(sweep,500)}},{threshold:.45});io.observe(svg)}
})();
