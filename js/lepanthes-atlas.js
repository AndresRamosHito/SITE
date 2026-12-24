/* Orchidarc atlas map: an engraved relief of southern Mexico with hand-tinted regions.
   Flat by default; the same plate can be raised into a 3D relief on request. */
(function(){
'use strict';
var DIR='/images/lepanthes-atlas/',NS='http://www.w3.org/2000/svg',SX=87.71173,SY=92.35938,KM=1.2057;
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var STAR='M0,-10L2.93,-7.07L7.07,-7.07L7.07,-2.93L10,0L7.07,2.93L7.07,7.07L2.93,7.07L0,10L-2.93,7.07L-7.07,7.07L-7.07,2.93L-10,0L-7.07,-2.93L-7.07,-7.07L-2.93,-7.07Z';
var CORNER='<path d="M3,70 L3,3 L70,3"/><path class="t" d="M8,60 L8,8 L60,8"/><path d="M24,8 C27,16 36,17 39,11 C41,7 37,4 34,7 C32,9 34,12 36,11"/><path d="M8,24 C16,27 17,36 11,39 C7,41 4,37 7,34 C9,32 12,34 11,36"/><path d="M44,8 Q54,15 64,8"/><path d="M8,44 Q15,54 8,64"/><path class="s" transform="translate(8 8)" d="'+STAR+'"/>';
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function lon(x){return (x-629.4)/SX-94.125076}
function lat(y){return 17.993682-(y-412)/SY}
function X(l){return (l+94.125076)*SX+629.4}
function Y(l){return 412-(l-17.993682)*SY}
var heights=null;
function loadHeights(){if(heights)return;heights={};var i=new Image();i.onload=function(){var c=document.createElement('canvas');c.width=i.width;c.height=i.height;var g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);heights.d=g.getImageData(0,0,i.width,i.height).data;heights.w=i.width;heights.h=i.height};i.src=DIR+'heights.png'}
function altitude(x,y){if(!heights||!heights.d)return null;var a=Math.floor(x/1000*heights.w),b=Math.floor(y/740*heights.h);if(a<0||b<0||a>=heights.w||b>=heights.h)return null;return heights.d[(b*heights.w+a)*4]*22}
function ring(d){var a=d.match(/-?[\d.]+,-?[\d.]+/g).map(function(p){return p.split(',').map(Number)}),b=[1e9,1e9,-1e9,-1e9];a.forEach(function(p){b[0]=Math.min(b[0],p[0]);b[1]=Math.min(b[1],p[1]);b[2]=Math.max(b[2],p[0]);b[3]=Math.max(b[3],p[1])});return b}
var uid=0;
/* where each numeral sits and on which side its name is lettered */
var AT={smo:[222,146,'r'],tmv:[122,268,'b'],cpo:[361,306,'r'],sno:[424,462,'r'],sms:[300,512,'b'],tux:[553,372,'r'],chi:[622,521,'b'],cha:[800,528,'t'],lac:[903,540,'b'],smc:[757,634,'l']};

window.LepAtlas=function(el,o){
  var M=o.map,R=o.names,keys=Object.keys(M.regions),W=M.W,H=M.H,id='lpa'+(++uid),full=[0,0,W,H],vb=full.slice(),state={c:{},mx:1,sel:''},raf=0;
  var s='<div class="lpa__plate"><div class="lpa__map"><div class="lgx__stage"><svg class="lpa__svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(o.aria)+'"><defs>';
  keys.forEach(function(k){s+='<clipPath id="'+id+k+'"><path d="'+M.regions[k].d+'"/></clipPath>'});
  s+='</defs><image class="lpa__img" href="'+DIR+'plate-1600.webp" width="'+W+'" height="'+H+'" preserveAspectRatio="none"/><path class="lpa__st" d="'+M.states+'"/><g class="lpa__wash">';
  keys.forEach(function(k){var d=M.regions[k].d;s+='<g data-w="'+k+'"><path class="lpa__f" d="'+d+'"/><g clip-path="url(#'+id+k+')"><path class="lpa__e" d="'+d+'"/></g></g>'});
  s+='</g>';
  keys.forEach(function(k){s+='<path class="lgx__r" data-r="'+k+'" d="'+M.regions[k].d+'"><title>'+esc(R[k])+'</title></path>'});
  s+='</svg><div class="lpa__sea" aria-hidden="true">'+M.sea.map(function(t){return '<span'+(/Guatemala/.test(t[0])?' class="st big"':/Pacific/.test(t[0])?' class="pac"':'')+' data-x="'+t[1]+'" data-y="'+t[2]+'">'+t[0]+'</span>'}).join('')+M.slabels.map(function(t){return '<span class="st" data-x="'+t[1]+'" data-y="'+t[2]+'">'+t[0]+'</span>'}).join('')+'</div><div class="lgx__labels">';
  keys.forEach(function(k){var r=M.regions[k];var a=AT[k]||[r.lx,r.ly,'r'];s+='<span class="lgx__lbl is-'+a[2]+'" data-r="'+k+'" data-x="'+a[0]+'" data-y="'+a[1]+'"><b></b><span class="n">'+esc(r.name)+'</span></span>'});
  s+='</div><div class="lpa__rose" aria-hidden="true"><svg viewBox="-34 -40 68 74"><circle r="24"/><circle r="21" class="t"/><path d="M0,-31L4.6,-4.6L31,0L4.6,4.6L0,31L-4.6,4.6L-31,0L-4.6,-4.6Z" class="p"/><path class="d" d="'+STAR+'"/><text y="-33">N</text></svg></div>'+
     '<div class="lpa__read" aria-hidden="true"><span class="lpa__bar"><i></i><span></span></span><span class="lpa__alt"></span></div>'+
     '<div class="lgx__tip" role="status"></div></div><svg class="lpa__frame" aria-hidden="true"></svg>';
  ['tl','tr','bl','br'].forEach(function(p){s+='<svg class="lpa__c lpa__c--'+p+'" viewBox="0 0 72 72" aria-hidden="true">'+CORNER+'</svg>'});
  s+='</div>';
  if(o.relief)s+='<div class="lpa__tools"><button type="button" class="lpa__btn" data-raise><span>Raise the relief</span></button><button type="button" class="lpa__btn" data-home hidden>Whole map</button></div>';
  s+='</div><aside class="lgx__side"><div class="lgx__sh"><small>'+o.kicker+'</small><strong>'+o.title+'</strong></div><ul class="lgx__list"></ul>'+(o.legend?'<div class="lpa__legend"><span>Species in each region</span><i></i><span class="a">fewer</span><span class="b">more</span></div>':'')+'</aside><div class="lpa__tray"></div><p class="lgx__foot">Regions are drawn broadly from the collection localities in Solano et al. (2025). Exact localities are not shown. Relief drawn from SRTM30+ elevations; coasts, rivers and borders after Natural Earth.</p>';
  el.classList.add('lpa');el.innerHTML=s;
  var stage=el.querySelector('.lgx__stage'),svg=el.querySelector('.lpa__svg'),img=el.querySelector('.lpa__img'),tip=el.querySelector('.lgx__tip'),frame=el.querySelector('.lpa__frame'),alt=el.querySelector('.lpa__alt'),home=el.querySelector('[data-home]'),raise=el.querySelector('[data-raise]');
  var api={el:el,stage:stage,tip:tip,list:el.querySelector('.lgx__list'),tray:el.querySelector('.lpa__tray')},relief=null;

  /* ---- the frame: a degree scale in alternating bars, redrawn as the view moves ---- */
  function drawFrame(){
    var w=frame.clientWidth,h=frame.clientHeight;if(!w)return;var small=w<560,b=small?5:7,g=small?15:24,iw=w-2*g,ih=h-2*g,span=vb[2]/SX,step=span>7?1:span>3?.5:.25,out='',i,a,z,x1,x2,on;
    frame.setAttribute('viewBox','0 0 '+w+' '+h);
    function px(l){return g+(X(l)-vb[0])/vb[2]*iw}function py(l){return g+(Y(l)-vb[1])/vb[3]*ih}
    for(i=Math.floor(lon(vb[0])/step);i*step<lon(vb[0]+vb[2]);i++){x1=Math.max(g,px(i*step));x2=Math.min(w-g,px((i+1)*step));if(x2>x1&&((i%2)+2)%2)out+='<rect x="'+x1.toFixed(1)+'" y="'+(g-b)+'" width="'+(x2-x1).toFixed(1)+'" height="'+b+'"/><rect x="'+x1.toFixed(1)+'" y="'+(h-g)+'" width="'+(x2-x1).toFixed(1)+'" height="'+b+'"/>';
      a=i*step;z=px(a);if(!small&&z>g+70&&z<w-g-70&&(step<1||i%2===0))out+='<text x="'+z.toFixed(1)+'" y="'+(g-b-5)+'" text-anchor="middle">'+deg(-a)+' W</text>'}
    for(i=Math.floor(lat(vb[1]+vb[3])/step);i*step<lat(vb[1]);i++){x1=Math.max(g,py((i+1)*step));x2=Math.min(h-g,py(i*step));if(x2>x1&&((i%2)+2)%2)out+='<rect x="'+(g-b)+'" y="'+x1.toFixed(1)+'" width="'+b+'" height="'+(x2-x1).toFixed(1)+'"/><rect x="'+(w-g)+'" y="'+x1.toFixed(1)+'" width="'+b+'" height="'+(x2-x1).toFixed(1)+'"/>';
      a=i*step;z=py(a);if(!small&&z>g+70&&z<h-g-70)out+='<text transform="translate('+(g-b-5)+' '+z.toFixed(1)+') rotate(-90)" text-anchor="middle">'+deg(a)+' N</text>'}
    out+='<path d="M'+(g-b)+','+(g-b)+'H'+(w-g+b)+'V'+(h-g+b)+'H'+(g-b)+'Z M'+g+','+g+'H'+(w-g)+'V'+(h-g)+'H'+g+'Z"/>';
    frame.innerHTML=out;
  }
  function deg(v){var d=Math.floor(v+1e-6),m=Math.round((v-d)*60);return d+'°'+(m?m+'′':'')}
  /* ---- lettering follows the view ---- */
  function place(){
    var w=stage.clientWidth,h=stage.clientHeight;if(!w)return;
    el.querySelectorAll('.lpa__sea span,.lgx__lbl').forEach(function(l){var x=(l.dataset.x-vb[0])/vb[2],y=(l.dataset.y-vb[1])/vb[3],off=x<-.02||x>1.02||y<-.02||y>1.02;l.style.visibility=off?'hidden':'';l.style.left=(x*100).toFixed(2)+'%';l.style.top=(y*100).toFixed(2)+'%';
      if(!off&&l.parentNode.className==='lpa__sea'){var q=l.offsetWidth/2;if(x*w-q<4||x*w+q>w-4)l.style.visibility='hidden'}else if(!off){var n=l.querySelector('.n'),c=x*w,z=n?n.offsetWidth+20:0;l.classList.toggle('flip',l.classList.contains('is-r')&&c+z>w-6);if(n)n.style.visibility=w<560?'':!l.classList.contains('is-r')&&!l.classList.contains('is-l')&&(c-z/2+8<0||c+z/2-8>w)||l.classList.contains('is-l')&&c-z<6?'hidden':''}});
    var km=vb[2]*KM,n=km>700?200:km>350?100:50,bar=el.querySelector('.lpa__bar');bar.querySelector('i').style.width=(n/km*w).toFixed(1)+'px';bar.querySelector('span').textContent=n+' km';
  }
  function view(v){vb=v;svg.setAttribute('viewBox',v.map(function(n){return n.toFixed(2)}).join(' '));place();drawFrame()}
  function go(t){cancelAnimationFrame(raf);var a=vb.slice(),t0=performance.now(),D=calm?1:750;if(t[2]<W*.8)img.setAttribute('href',DIR+'plate-3000.webp');
    (function f(now){var p=Math.max(0,Math.min(1,(now-t0)/D)),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;view(a.map(function(n,i){return n+(t[i]-n)*e}));if(p<1)raf=requestAnimationFrame(f)})(t0)}
  function target(k){if(!k)return full;var b=ring(M.regions[k].d),cw=Math.max((b[2]-b[0])*1.45,(b[3]-b[1])*1.45*W/H,330),ch=cw*H/W,x=Math.max(0,Math.min(W-cw,(b[0]+b[2]-cw)/2)),y=Math.max(0,Math.min(H-ch,(b[1]+b[3]-ch)/2));return cw>=W?full:[x,y,cw,ch]}
  /* ---- colour ---- */
  function alpha(k){var n=state.c[k]||0;return n?.10+.62*Math.pow(n/state.mx,.8):0}
  api.paint=function(c,mx,sel){
    var changed=sel!==state.sel;state={c:c,mx:mx,sel:sel};
    keys.forEach(function(k){var n=c[k]||0,a=alpha(k),dim=!!sel&&sel!==k,g=el.querySelector('[data-w="'+k+'"]'),r=el.querySelector('.lgx__r[data-r="'+k+'"]');
      g.querySelector('.lpa__f').style.opacity=(a*(dim?.35:sel===k?.75:1)).toFixed(3);g.querySelector('.lpa__e').style.opacity=n?(dim?.18:.62):.0;
      r.classList.toggle('is-sel',sel===k);r.classList.toggle('is-dim',dim);r.classList.toggle('is-none',!n);
      el.querySelectorAll('.lgx__lbl[data-r="'+k+'"]').forEach(function(l){var b=l.querySelector('b');if(b)b.textContent=n;l.classList.toggle('is-off',!n||dim);l.classList.toggle('is-sel',sel===k)})});
    if(o.zoom&&changed){go(target(sel));if(home)home.hidden=!sel}else place();
    if(relief)relief.paint();
  };
  api.hot=function(k,on){el.querySelectorAll('[data-r="'+k+'"]').forEach(function(n){n.classList.toggle('is-hot',on)})};
  /* ---- pointer ---- */
  function at(e){var b=stage.getBoundingClientRect();return [vb[0]+(e.clientX-b.left)/b.width*vb[2],vb[1]+(e.clientY-b.top)/b.height*vb[3]]}
  svg.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;loadHeights();var p=at(e),a=altitude(p[0],p[1]);alt.textContent=a===null?'':a===0?'Sea level':'about '+(Math.round(a/50)*50||'under 50').toLocaleString('en')+' m above the sea';
    var b=stage.getBoundingClientRect();tip.style.left=Math.max(6,Math.min(e.clientX-b.left+16,b.width-250))+'px';tip.style.top=(e.clientY-b.top+16)+'px'});
  svg.addEventListener('pointerleave',function(){alt.textContent=''});
  el.querySelectorAll('.lgx__r').forEach(function(p){var k=p.dataset.r;
    p.addEventListener('pointerenter',function(e){if(e.pointerType==='touch')return;api.hot(k,true);if(o.tip){tip.innerHTML=o.tip(k);tip.style.opacity=1}});
    p.addEventListener('pointerleave',function(){api.hot(k,false);tip.style.opacity=0});
    if(o.click)p.addEventListener('click',function(){tip.style.opacity=0;o.click(k)})});
  if(home)home.addEventListener('click',function(){if(state.sel&&o.click)o.click(state.sel)});
  if(raise)raise.addEventListener('click',function(){if(el.classList.contains('is-raised')){el.classList.remove('is-raised');raise.firstChild.textContent='Raise the relief';requestAnimationFrame(function(){place();drawFrame()});return}
    if(relief){el.classList.add('is-raised');raise.firstChild.textContent='Lay it flat';relief.paint();return}
    raise.disabled=true;raise.firstChild.textContent='Raising the relief…';
    Relief().then(function(r){relief=r;raise.disabled=false;raise.firstChild.textContent='Lay it flat';el.classList.add('is-raised');r.paint()}).catch(function(){raise.disabled=false;raise.firstChild.textContent='3D is not available here'})});

  /* ---- the raised relief ---- */
  function Relief(){
    var probe=document.createElement('canvas');if(!(probe.getContext('webgl2')||probe.getContext('webgl')))return Promise.reject(new Error('no WebGL'));
    self.ModelViewerElement=self.ModelViewerElement||{};self.ModelViewerElement.dracoDecoderLocation='/js/draco/';
    var big=new Image(),mv,cv=document.createElement('canvas'),g=cv.getContext('2d'),tex=null,N=Math.min(window.innerWidth<900?1600:2600,3000);cv.width=N;cv.height=Math.round(N*.74);
    var paths={};keys.forEach(function(k){paths[k]=new Path2D(M.regions[k].d)});var borders=new Path2D(M.states);
    function draw(){var f=N/W;g.setTransform(1,0,0,-1,0,cv.height);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(big,0,0,cv.width,cv.height);g.setTransform(f,0,0,-f,0,cv.height);g.lineJoin='round';
      g.globalAlpha=.55;g.strokeStyle='#1C0619';g.lineWidth=.7;g.setLineDash([4,2.4]);g.stroke(borders);g.setLineDash([]);
      keys.forEach(function(k){var n=state.c[k]||0,dim=!!state.sel&&state.sel!==k;if(!n)return;g.save();g.clip(paths[k]);g.globalCompositeOperation='multiply';g.fillStyle='#E4007C';g.globalAlpha=alpha(k)*(dim?.35:1);g.fill(paths[k]);g.strokeStyle='#E4007C';g.globalAlpha=dim?.18:.6;g.lineWidth=9;g.stroke(paths[k]);g.restore();g.globalAlpha=dim?.35:.95;g.strokeStyle=state.sel===k?'#1C0619':'#8E0049';g.lineWidth=state.sel===k?2.4:1.1;g.stroke(paths[k])});
      if(tex)tex.source.update()}
    return Promise.all([import('/js/model-viewer.min.js'),new Promise(function(ok,no){big.onload=ok;big.onerror=no;big.src=DIR+'plate-3000.webp'})]).then(function(){
      mv=document.createElement('model-viewer');mv.className='lpa__mv';mv.setAttribute('alt',o.aria+', raised as a three-dimensional relief');mv.setAttribute('camera-controls','');mv.setAttribute('touch-action','pan-y');mv.setAttribute('interaction-prompt','none');mv.setAttribute('camera-orbit','-10deg 44deg 2.95m');mv.setAttribute('min-camera-orbit','auto 4deg .7m');mv.setAttribute('max-camera-orbit','auto 82deg 4m');mv.setAttribute('field-of-view','38deg');mv.setAttribute('camera-target','0m 0m 0.04m');mv.setAttribute('shadow-intensity','0');mv.setAttribute('tone-mapping','none');mv.setAttribute('exposure','1');mv.setAttribute('loading','eager');
      var HT={smo:.029,cpo:.04,tux:.012,sno:.045,chi:.018,sms:.036,tmv:.055,cha:.05,smc:.03,lac:.018};
      keys.forEach(function(k){var r=M.regions[k],b=document.createElement('button');b.type='button';b.slot='hotspot-'+k;b.className='lgx__lbl lpa__hs is-'+AT[k][2];b.dataset.r=k;b.dataset.position=((AT[k][0]/W)*2-1).toFixed(4)+'m '+((HT[k]||.03)+.02)+'m '+(((AT[k][1]/H)*2-1)*.74).toFixed(4)+'m';b.dataset.normal='0m 1m 0m';b.innerHTML='<b>'+(state.c[k]||0)+'</b><span class="n">'+esc(r.name)+'</span>';b.addEventListener('click',function(e){e.stopPropagation();o.click&&o.click(k)});mv.appendChild(b)});
      mv.src=DIR+'relief.glb';var hold=document.createElement('div');hold.className='lpa__raised';hold.appendChild(mv);var hint=document.createElement('p');hint.className='lpa__hint';hint.textContent='Drag to turn, scroll or pinch to come closer. Heights are drawn 13 times taller than life.';hold.appendChild(hint);stage.parentNode.insertBefore(hold,stage.nextSibling);
      return new Promise(function(ok,no){mv.addEventListener('error',no,{once:true});mv.addEventListener('load',function(){
        var mat=mv.model.materials.filter(function(m){return m.name==='plate'})[0];tex=mv.createCanvasTexture();var ct=tex.source.element;ct.width=cv.width;ct.height=cv.height;cv=ct;g=cv.getContext('2d');draw();mat.pbrMetallicRoughness.baseColorTexture.setTexture(tex);
        var down=null;mv.addEventListener('pointerdown',function(e){down=[e.clientX,e.clientY]});mv.addEventListener('click',function(e){if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;var h=mv.positionAndNormalFromPoint(e.clientX,e.clientY);if(!h)return;var x=(h.position.x+1)/2*W,y=(h.position.z/.74+1)/2*H;g.setTransform(1,0,0,1,0,0);for(var i=0;i<keys.length;i++)if(state.c[keys[i]]&&g.isPointInPath(paths[keys[i]],x,y)){o.click&&o.click(keys[i]);return}});
        ok({paint:function(){draw();var r=state.sel&&M.regions[state.sel];mv.cameraTarget=r?((r.lx/W)*2-1).toFixed(3)+'m 0.02m '+(((r.ly/H)*2-1)*.74).toFixed(3)+'m':'0m 0m 0.04m';mv.cameraOrbit=r?'-10deg 50deg 1.35m':'-10deg 44deg '+(el.clientWidth<700?'3.5m':'2.95m')}})},{once:true})})})
  }
  if(window.ResizeObserver)new ResizeObserver(function(){place();drawFrame()}).observe(stage);
  view(full);return api;
};
})();
