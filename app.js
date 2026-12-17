(function(){
const $=s=>document.querySelector(s);
const rows=[...document.querySelectorAll('#rows .row')];
const byId={};LETTERS.forEach((l,i)=>{l.el=rows[i];byId[l.id]=l});
const q=$('#q'),th=$('#theme'),wr=$('#writer'),bt=$('#battle'),ky=$('#key'),count=$('#count');
// timeline
const t0=new Date('1861-07-01'),t1=new Date('1864-05-01'),W=1100,H=102,base=42,pad=14;
const x=d=>pad+(new Date(d)-t0)/(t1-t0)*(W-2*pad);
const ns='http://www.w3.org/2000/svg';
const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
const mk=(tag,attrs,parent)=>{const e=document.createElementNS(ns,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);(parent||svg).appendChild(e);return e};
mk('line',{x1:pad,x2:W-pad,y1:base,y2:base,stroke:'#9AA39A','stroke-width':1});
for(let y=1861;y<=1864;y++){for(let m=0;m<12;m++){const d=new Date(y,m,1);if(d<t0||d>t1)continue;const xx=x(d);
 mk('line',{x1:xx,x2:xx,y1:base,y2:base+(m==0?10:4),stroke:'#9AA39A'});
 if(m==0||(y==1861&&m==6)){const t=mk('text',{x:xx+3,y:base+22});t.textContent=m==0?y:'July 1861'}}}
EVENTS.forEach(([d,n],i)=>{const g=mk('g',{class:'ev'});const xx=x(d);mk('line',{x1:xx,x2:xx,y1:base+28,y2:base+34,stroke:'#8E2B33'},g);const t=mk('text',{x:xx,y:base+(i%2?54:44),'text-anchor':'middle'},g);t.textContent=n});
// stack ticks per issue date
const stacks={};const tip=document.createElement('div');tip.id='tip';document.body.appendChild(tip);
LETTERS.forEach(l=>{const k=l.d;stacks[k]=(stacks[k]||0);const h=l.s==3?30:l.s==2?20:13;const xx=x(l.d);
 const g=mk('a',{class:'tick',href:'letters/'+l.id+'.html',tabindex:0});
 const y=base-4-stacks[k]*0-h-(stacks[k]*0);
 mk('rect',{x:xx-1.6+stacks[k]*3.6,y:base-h-2,width:2.6,height:h,fill:l.b?'#8E2B33':'#1D2731'},g);
 const ttl=mk('title',{},g);ttl.textContent=l.d+' · '+l.who;
 stacks[k]++;l.tick=g;
 g.addEventListener('mousemove',e=>{tip.style.display='block';tip.textContent=new Date(l.d+'T12:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})+': '+l.who+(l.b?' (battle account)':'');tip.style.left=Math.min(e.clientX+12,innerWidth-300)+'px';tip.style.top=(e.clientY+14)+'px'});
 g.addEventListener('mouseleave',()=>tip.style.display='none');
});
$('#timeline').appendChild(svg);
function apply(push){
 const s=q.value.trim().toLowerCase(),t=th.value,w=wr.value,b=bt.checked,k=ky.checked;let n=0;
 const terms=s.split(/\s+/).filter(Boolean);
 LETTERS.forEach(l=>{const ok=(!t||l.t.includes(t))&&(!w||l.w==w)&&(!b||l.b)&&(!k||l.s==3)&&terms.every(x=>l.q.includes(x));
  l.el.hidden=!ok;l.tick.classList.toggle('dim',!ok);if(ok)n++});
 count.textContent=n==LETTERS.length?`Showing all ${n} items`:`Showing ${n} of ${LETTERS.length} items`;
 if(push){const p=new URLSearchParams();if(s)p.set('q',s);if(t)p.set('theme',t);if(w)p.set('writer',w);if(b)p.set('battle','1');if(k)p.set('key','1');history.replaceState(null,'',p.toString()?'#'+p.toString():location.pathname)}
}
function fromHash(){const p=new URLSearchParams(location.hash.slice(1));q.value=p.get('q')||'';th.value=p.get('theme')||'';wr.value=p.get('writer')||'';bt.checked=!!p.get('battle');ky.checked=!!p.get('key');apply(false)}
let to;q.addEventListener('input',()=>{clearTimeout(to);to=setTimeout(()=>apply(true),150)});
[th,wr,bt,ky].forEach(e=>e.addEventListener('change',()=>apply(true)));
$('#reset').addEventListener('click',()=>{q.value='';th.value='';wr.value='';bt.checked=ky.checked=false;apply(true)});
addEventListener('hashchange',fromHash);fromHash();
if(location.hash.length>1)document.getElementById('h-explore').scrollIntoView();
})();
