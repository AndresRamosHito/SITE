/* Orchidarc: when does one father per fruit matter? Forty recruits, sorted by fruit and coloured by father,
   beside the 34 strict-versus-granular comparisons of the seed-number spectrum (manuscript Table S5a, engine v3.4.0).
   Columns: seeds per fruit, fruits per adult, shared fate, sibling index, extra male skew + interval, loss of NeH % + interval. */
(function(){
'use strict';
var box=document.getElementById('sibling-plate');if(!box)return;
var NS='http://www.w3.org/2000/svg',DATA=[[100,0.105,0,9.606,5.973,5.9,6.051,21.2,9.1,30.9],[100,0.105,1,19.601,12.141,11.991,12.293,26.2,11.4,37.6],[1000,0.105,0,9.678,5.979,5.899,6.054,29.6,19.6,39.2],[1000,0.105,1,19.777,12.372,12.214,12.55,25.0,10.7,36.9],[100000,0.105,0,9.716,5.978,5.91,6.05,24.7,14.1,34.1],[100000,0.105,1,19.866,12.24,12.09,12.39,16.5,2.4,27.7],[1000000,0.105,0,9.691,5.999,5.929,6.075,23.8,12.6,33.7],[1000000,0.105,1,19.862,12.185,12.035,12.318,27.2,13.9,38.2],[16,1.05,0,0.894,0.559,0.538,0.58,10.2,0.5,19.0],[16,1.05,1,1.794,1.097,1.073,1.121,8.5,-1.3,18.1],[100,1.05,0,0.943,0.591,0.57,0.611,4.9,-3.6,12.5],[100,1.05,1,1.89,1.147,1.121,1.173,7.3,-2.3,16.7],[1000,1.05,0,0.951,0.592,0.568,0.615,1.0,-7.3,9.4],[1000,1.05,1,1.909,1.177,1.151,1.202,13.9,5.7,21.4],[100000,1.05,0,0.953,0.587,0.566,0.607,12.3,3.1,20.4],[100000,1.05,1,1.907,1.176,1.149,1.204,8.8,-0.4,17.4],[1000000,1.05,0,0.952,0.605,0.584,0.628,15.4,6.3,23.7],[1000000,1.05,1,1.908,1.191,1.164,1.218,3.5,-6.4,12.5],[1,10.5,0,0.0,0.01,-0.008,0.029,-6.6,-15.3,1.7],[1,10.5,1,0.0,-0.012,-0.029,0.006,3.5,-6.2,11.9],[2,10.5,0,0.047,0.034,0.018,0.052,-3.1,-12.5,5.4],[2,10.5,1,0.095,0.056,0.039,0.075,0.4,-9.5,9.4],[5,10.5,0,0.076,0.037,0.017,0.056,-2.3,-10.9,5.8],[5,10.5,1,0.152,0.08,0.062,0.099,3.4,-7.3,13.5],[16,10.5,0,0.089,0.061,0.04,0.08,7.7,-2.4,16.3],[16,10.5,1,0.178,0.112,0.095,0.13,-8.6,-17.9,0.3],[100,10.5,0,0.094,0.038,0.02,0.057,0.4,-7.3,7.8],[100,10.5,1,0.188,0.116,0.096,0.138,-0.2,-8.8,7.4],[1000,10.5,0,0.096,0.066,0.048,0.086,2.7,-5.2,10.5],[1000,10.5,1,0.19,0.118,0.1,0.138,9.6,1.6,16.9],[100000,10.5,0,0.096,0.057,0.037,0.076,-8.1,-20.1,2.8],[100000,10.5,1,0.19,0.13,0.112,0.15,6.0,-3.1,14.2],[1000000,10.5,0,0.095,0.042,0.023,0.06,4.4,-4.4,13.1],[1000000,10.5,1,0.19,0.11,0.09,0.129,6.3,-2.2,14.1]];
var SEEDS=[1,2,5,16,100,1000,100000,1000000],FRUITS=[0.105,1.05,10.5],FLAB={0.105:'0.1',1.05:'1',10.5:'10'};
var GLASS=['#FF5FAE','#5FE0D2','#FFC72C','#6E93FF','#B7E063','#C9A2FF','#FF8A4C','#FFF1D8','#F2A7D0','#E0B25A','#2FB7A8','#9DB8FF','#D9632A','#9A63E6','#86B738','#D6334A','#FFD9EA','#FFE79A','#B4F2EA','#D3DEFF'];
var PRE=[{n:'Orchid, few fruits',s:7,f:0},{n:'Orchid, more fruits',s:7,f:1},{n:'One-seeded fruits',s:0,f:2}];
var st={s:7,f:0,r:1},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function e(t,a,p,x){var n=document.createElementNS(NS,t);for(var k in a)n.setAttribute(k,a[k]);if(x!==undefined)n.textContent=x;if(p)p.appendChild(n);return n}
function num(n){return n.toLocaleString('en-GB')}
function sg(v,d){return (v<0?'−':'')+Math.abs(v).toFixed(d)}
function row(s,f,r){for(var i=0;i<DATA.length;i++)if(DATA[i][0]===s&&DATA[i][1]===f&&DATA[i][2]===r)return DATA[i];return null}
box.innerHTML='<div class="sb__pre" role="group" aria-label="Start from an example">'+PRE.map(function(p,i){return '<button type="button" data-pre="'+i+'">'+p.n+'</button>'}).join('')+'</div>'+
'<div class="sb__fields"><figure><figcaption>One father in each fruit</figcaption><svg viewBox="0 0 420 330" role="img" data-k="0"></svg></figure><figure><figcaption>Several fathers in each fruit</figcaption><svg viewBox="0 0 420 330" role="img" data-k="1"></svg></figure></div>'+
'<p class="sb__key">Forty seedlings that reach adulthood. A gold ring holds siblings from one fruit; colour is the father. One father can sire several fruits, and colours repeat.</p>'+
'<p class="sb__say" aria-live="polite"></p>'+
'<div class="sb__low"><div class="sb__ctl"><div class="sb__row"><span id="sb-fl">Fruits per adult plant</span><div role="group" aria-labelledby="sb-fl">'+FRUITS.map(function(f,i){return '<button type="button" data-f="'+i+'">'+FLAB[f]+'</button>'}).join('')+'</div></div>'+
'<div class="sb__row"><label for="sb-s">Seeds in each fruit <output for="sb-s"></output></label><input id="sb-s" type="range" min="0" max="7" step="1"><span class="sb__ends"><i>1</i><i>1,000,000</i></span></div>'+
'<div class="sb__row"><span id="sb-rl">Seeds of one fruit</span><div role="group" aria-labelledby="sb-rl"><button type="button" data-r="1">share one fate</button><button type="button" data-r="0">fare independently</button></div></div>'+
'<dl class="sb__out"><div><dt>Siblings recruited alongside each seedling</dt><dd data-o="k"></dd></div><div><dt>Extra male skew with one father per fruit</dt><dd data-o="d"></dd></div><div><dt>Loss of inbreeding effective size</dt><dd data-o="n"></dd></div></dl></div>'+
'<figure class="sb__chart"><figcaption>Thirty-four model comparisons, one line</figcaption><svg role="img" aria-label="Extra male skew under single paternity rises in proportion to the number of siblings recruited together, from zero for one-seeded fruits to about twelve when each seedling has about twenty fruit-mates"></svg></figure></div>';
var fields=box.querySelectorAll('.sb__fields svg'),ch=box.querySelector('.sb__chart svg'),slider=box.querySelector('#sb-s'),out=box.querySelector('output'),say=box.querySelector('.sb__say');

/* fruit sizes among forty recruits, chosen so that the mean number of fruit-mates matches the model's index */
function sizes(k){if(k>15)return[24,16];if(k>5)return[13,11,9,7];if(k>1.4)return[5,4,4,3,3,3,2,2,2,2,2,2,2,1,1,1,1];if(k>.5)return[3,3,3,2,2,2,2,2,2,2,2,2,2].concat(ones(11));var p=Math.round(k*20),a=[];for(var i=0;i<p;i++)a.push(2);return a.concat(ones(40-2*p))}
function ones(n){var a=[];while(n--)a.push(1);return a}
function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
var memo={};
function pack(sz){var key=sz.join();if(memo[key])return memo[key];var R=rnd(911+sz.length*37),C=sz.map(function(n,i){return{n:n,r:n===1?17:15.5*Math.sqrt(n)+10,x:60+R()*300,y:50+R()*230}});
  for(var it=0;it<1500;it++){for(var i=0;i<C.length;i++){for(var j=i+1;j<C.length;j++){var a=C[i],b=C[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.1,o=a.r+b.r+3-d;if(o>0){dx/=d;dy/=d;var w=b.r/(a.r+b.r);a.x-=dx*o*w*.5;a.y-=dy*o*w*.5;b.x+=dx*o*(1-w)*.5;b.y+=dy*o*(1-w)*.5}}var c=C[i];c.x+=(210-c.x)*.006;c.y+=(165-c.y)*.011;c.x=Math.max(c.r+3,Math.min(417-c.r,c.x));c.y=Math.max(c.r+3,Math.min(327-c.r,c.y))}}
  return memo[key]=C}
function sprout(p,x,y,c,s){var g=e('g',{transform:'translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+s+')'},p);e('path',{d:'M0,9 C-3,3 -12,2 -12,-7 C-5,-7 -1,0 0,9Z M0,9 C3,3 12,2 12,-7 C5,-7 1,0 0,9Z M0,9 C-4.5,0 -3.5,-10 0,-15 C3.5,-10 4.5,0 0,9Z',fill:c},g);e('path',{d:'M0,8 L0,-11 M-1,7 Q-5,1 -10,-5.4 M1,7 Q5,1 10,-5.4',fill:'none',stroke:'#1C0619','stroke-opacity':.5,'stroke-width':.8},g)}
function field(svg,mixed,R){while(svg.firstChild)svg.firstChild.remove();
  if(!R){svg.setAttribute('viewBox','0 0 420 330');var t=e('text',{x:210,y:158,'text-anchor':'middle','class':'sb__none'},svg,'Too few seeds.');e('text',{x:210,y:186,'text-anchor':'middle','class':'sb__none'},svg,'The population dies out.');svg.setAttribute('aria-label','Not run: with so few seeds the population cannot replace itself');return}
  var C=pack(sizes(R[3])),SH=[.55,.25,.15,.05];
  C.forEach(function(c,i){var g=e('g',{},svg),few=C.length<6;e('circle',{cx:c.x,cy:c.y,r:c.r,fill:'#FBE3A6','fill-opacity':.05,stroke:'#E2B54A','stroke-width':c.n>1?1.6:.9,'stroke-opacity':c.n>1?1:.55},g);
    var own=[];if(mixed&&c.n>1){SH.forEach(function(q,h){var m=h===0?Math.max(1,Math.round(c.n*q)):Math.round(c.n*q);while(m--&&own.length<c.n)own.push(h)});var h2=1;while(own.length<c.n)own.push(h2++%4)}
    var ord=own.map(function(v,q){return[(q*5+3)%Math.max(1,own.length),q,v]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]});
    for(var k=0;k<c.n;k++){var th=k*2.39996,rr=c.n===1?0:c.n===2?12.5:c.n===3?15:15.6*Math.sqrt(k+.35)*(c.n<6?.88:.96);if(c.n===2)th=k*Math.PI;if(c.n===3)th=k*2.0944-1.57;
      sprout(g,c.x+rr*Math.cos(th),c.y+rr*Math.sin(th)+2,GLASS[few?(i+(mixed?ord[k][2]*2:0))%8:(i+(mixed&&c.n>1?ord[k][2]*7:0))%20],c.n===1?.88:.8)}
    if(!calm){g.style.opacity=0;g.getBoundingClientRect();g.style.transition='opacity .35s ease '+Math.min(i*14,420)+'ms';g.style.opacity=1}});
  var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;C.forEach(function(c){x0=Math.min(x0,c.x-c.r);x1=Math.max(x1,c.x+c.r);y0=Math.min(y0,c.y-c.r);y1=Math.max(y1,c.y+c.r)});var bw=x1-x0+8,bh=y1-y0+8,hh=Math.max(bh,bw*.8),ww=Math.max(bw,hh*1.12);svg.setAttribute('viewBox',((x0+x1-ww)/2).toFixed(1)+' '+((y0+y1-hh)/2).toFixed(1)+' '+ww.toFixed(1)+' '+hh.toFixed(1));
  svg.setAttribute('aria-label',(mixed?'Several fathers in each fruit: ':'One father in each fruit: ')+C.length+' fruits supply the forty seedlings'+(C[0].n>1?', the largest group '+C[0].n+' siblings':''))}

function chart(){var W=ch.clientWidth;if(!W)return;var H=W<440?330:372,L=58,B=H-58,T=16,Rr=W-16,z=34;ch.setAttribute('viewBox','0 0 '+W+' '+H);ch.style.height=H+'px';while(ch.firstChild)ch.firstChild.remove();
  var lx0=Math.log10(.035),lx1=Math.log10(26),ly0=Math.log10(.022),ly1=Math.log10(17);
  function X(k){return k<=0?L+z/2:L+z+(Math.log10(k)-lx0)/(lx1-lx0)*(Rr-L-z)}function Y(v){return v<=.022?B-z/2:B-z-(Math.log10(v)-ly0)/(ly1-ly0)*(B-z-T)}
  [.1,1,10].forEach(function(v){e('line',{x1:L,x2:Rr,y1:Y(v),y2:Y(v),stroke:'#E2B54A','stroke-opacity':.28},ch);e('text',{x:L-10,y:Y(v)+5,'text-anchor':'end','class':'sb__t'},ch,v);e('line',{x1:X(v),x2:X(v),y1:T,y2:B,stroke:'#E2B54A','stroke-opacity':.28},ch);e('text',{x:X(v),y:B+22,'text-anchor':'middle','class':'sb__t'},ch,v)});
  e('text',{x:L-10,y:B-z/2+5,'text-anchor':'end','class':'sb__t'},ch,'0');e('text',{x:L+z/2,y:B+22,'text-anchor':'middle','class':'sb__t'},ch,'0');
  e('path',{d:'M'+L+','+T+'V'+B+'H'+Rr,fill:'none',stroke:'#E2B54A','stroke-width':1.4},ch);
  e('path',{d:'M'+(L+z)+','+T+'V'+B+'M'+L+','+(B-z)+'H'+Rr,stroke:'#E2B54A','stroke-opacity':.5,'stroke-dasharray':'2 4',fill:'none'},ch);
  e('text',{x:(L+Rr)/2,y:H-8,'text-anchor':'middle','class':'sb__t'},ch,'siblings recruited together');e('text',{x:L+10,y:T+14,'class':'sb__t'},ch,'extra male skew');
  e('line',{x1:X(.045),y1:Y(.045*.619),x2:X(24),y2:Y(24*.619),stroke:'#fff','stroke-opacity':.6,'stroke-width':1.3},ch);
  var now=row(SEEDS[st.s],FRUITS[st.f],st.r);
  DATA.forEach(function(d){var c=['#9DB8FF','#5FE0D2','#FF5FAE'][2-FRUITS.indexOf(d[1])],on=d===now,g=e('g',{'class':'sb__pt'},ch);
    if(on){e('line',{x1:X(d[3]),x2:X(d[3]),y1:Y(Math.max(d[5],0)),y2:Y(d[6]),stroke:'#fff','stroke-width':2},g);e('circle',{cx:X(d[3]),cy:Y(d[4]),r:14,fill:'none',stroke:'#fff','stroke-width':2},g)}
    e('circle',{cx:X(d[3]),cy:Y(d[4]),r:on?7:5.4,fill:d[2]?c:'#2A0C26',stroke:c,'stroke-width':2.2},g);e('circle',{cx:X(d[3]),cy:Y(d[4]),r:14,fill:'transparent'},g);
    g.addEventListener('click',function(){st={s:SEEDS.indexOf(d[0]),f:FRUITS.indexOf(d[1]),r:d[2]};draw()})});
  var lg=[['#FF5FAE','0.1 fruits'],['#5FE0D2','1 fruit'],['#9DB8FF','10 fruits']];lg.forEach(function(q,i){var y=B-z-62+i*22,x=Rr-92;e('circle',{cx:x,cy:y,r:5.4,fill:q[0]},ch);e('text',{x:x+12,y:y+5,'class':'sb__t'},ch,q[1])})}

function draw(){var s=SEEDS[st.s],f=FRUITS[st.f],R=row(s,f,st.r);slider.value=st.s;out.textContent=num(s);slider.setAttribute('aria-valuetext',num(s)+(s===1?' seed':' seeds'));slider.style.setProperty('--p',(st.s/7*100)+'%');
  box.querySelectorAll('[data-f]').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.f===st.f))});box.querySelectorAll('[data-r]').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.r===st.r))});box.querySelectorAll('[data-pre]').forEach(function(b){var p=PRE[+b.dataset.pre];b.setAttribute('aria-pressed',String(p.s===st.s&&p.f===st.f))});
  field(fields[0],false,R);field(fields[1],true,R);
  var o={};box.querySelectorAll('[data-o]').forEach(function(d){o[d.dataset.o]=d});
  if(!R){o.k.innerHTML=o.d.innerHTML=o.n.innerHTML='<b>–</b><small>not run</small>';say.textContent='With '+num(s)+(s===1?' seed':' seeds')+' in each fruit and only '+FLAB[f]+(f>1.5?' fruits':' fruit')+' per plant, each adult leaves fewer than one recruit. Too little seed is a problem of numbers before it is one of genetics.'}
  else{o.k.innerHTML='<b>'+(R[3]===0?'0':R[3]<1?R[3].toFixed(2):R[3].toFixed(1))+'</b>';o.d.innerHTML='<b>'+(R[5]<0?'none detected':'+'+R[4].toFixed(R[4]<10?2:1))+'</b><small>95% interval '+sg(R[5],R[4]<10?2:1)+' to '+sg(R[6],R[4]<10?2:1)+'</small>';
    o.n.innerHTML='<b>'+(R[8]<0?'not detected':R[7].toFixed(0)+'%')+'</b><small>95% interval '+sg(R[8],0)+' to '+sg(R[9],0)+'%</small>';
    say.textContent=R[3]===0?'Every fruit has one father, yet the two sides match. A fruit with one seed cannot send two siblings into the next generation.':R[3]<.5?'With ten fruits on each plant, siblings rarely recruit together, and the number of fathers per fruit hardly matters.':R[3]<5?'A few siblings recruit together from each fruit. Sharing them among several fathers starts to make a difference.':'A few fruits supply the whole generation. With one father in each, a few fathers do too.'}
  chart()}
box.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;if(b.dataset.pre){var p=PRE[+b.dataset.pre];st.s=p.s;st.f=p.f}else if(b.dataset.f)st.f=+b.dataset.f;else if(b.dataset.r)st.r=+b.dataset.r;draw()});
slider.addEventListener('input',function(){st.s=+slider.value;draw()});
if(window.ResizeObserver){var lw=0;new ResizeObserver(function(){if(ch.clientWidth!==lw){lw=ch.clientWidth;chart()}}).observe(ch)}
draw();
/* a direct link to a section lands before fonts and figures settle: aim again once they have */
if(location.hash.length>1)addEventListener('load',function(){var y=scrollY;setTimeout(function(){var t=document.getElementById(location.hash.slice(1));if(t&&Math.abs(scrollY-y)<5)t.scrollIntoView({behavior:'instant'})},350)});
})();
