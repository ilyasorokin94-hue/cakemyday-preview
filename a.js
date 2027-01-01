(()=>{const NB='\u00a0',WJ='\u2060',len=s=>s.replace(/\u2060/g,'').length,SHORT=/^[«(„"]*([а-яё]{1,2}|для|над|под|при|без|про|или|что|как|где|это|все|всё|изо|обо|ото|чем|нет|or)$/i,NUM=/^[«(≈+−-]*\d([\d\u2060,.–-]*\d)?$/,DASH=/^[—–]$/,HY=/[А-Яа-яЁёA-Za-z\d]+(?:\u2060?-\u2060?[А-Яа-яЁёA-Za-z\d]+)+/g,PH=/(\d)\u2060?(–)\u2060?(?=\d)/g,glue=(s,lim=24,tail=false,open=false)=>{
 const p=s.split(/([ \n\t\r]+|\u00a0)/);const w=[],j=[];for(let i=0;i<p.length;i+=2){w.push(p[i]);j.push(p[i+1])}
 const n=w.length;if(n<2)return s;
 const raw=x=>x.replace(/\u2060/g,''),UN=/^(г|кг|см|шт|мл|₽)$/i;let run=len(w[n-1]);const g=[];
 for(let i=n-2;i>=0;i--){const a=raw(w[i]),b=raw(w[i+1]);let k=j[i]===NB;
  if(!a||(!b&&!(i===n-2&&open))){g[i]=k;run=len(w[i]);continue}
  const sum=len(w[i])+1+run;
  if(UN.test(a)&&i&&NUM.test(raw(w[i-1])))k=DASH.test(b);
  else if(NUM.test(a)&&/^[а-яёa-z₽%×]/i.test(b)||DASH.test(b))k=true;
  else if(SHORT.test(a))k=sum<=lim;
  g[i]=k;run=k?sum:len(w[i])}
 // хвост абзаца: слово до пяти букв не остаётся одно
 if(tail){const a=raw(w[n-2]),b=raw(w[n-1]);let c=len(w[n-2])+1+len(w[n-1]);for(let i=n-3;i>=0&&g[i];i--)c+=len(w[i])+1;
  if(a&&b&&len(b.replace(/[.,!?…»)]+$/,''))<=5&&!/[.!?…:]$/.test(a)&&c<=20)g[n-2]=true}
 return w.map((x,i)=>i<n-1?x+(g[i]?NB:j[i]===NB?' ':j[i]):x).join('')},hyph=(s,all)=>s.replace(HY,m=>{const c=m.replace(/\u2060/g,''),q=c.split('-');if(!/[А-яЁёA-z]/.test(c))return m;if(all&&c.length<=17||c.length<=13)return q.join(WJ+'-'+WJ);
 return q.reduce((r,x,i)=>i?r+(q[i-1].length<=4||x.length<=4?WJ+'-'+WJ:'-')+x:x,'')}),fix=(s,nm,para,tail,open)=>glue(hyph(nm?s:s.replace(/Яндекс Карт/g,'Яндекс'+NB+'Карт'),para).replace(PH,(m,a,b)=>a+WJ+b+WJ),nm?15:24,tail,open);
const one=n=>{const p=n.parentElement;if(!p||!/[ -]/.test(n.data)||p.closest('script,style,textarea,select,svg,.sr,pre,[contenteditable]'))return;const s=fix(n.data,!!p.closest('.nm,.sz,label,button'),!!p.closest('p,dd,summary')&&!p.closest('h1,h2,h3'),false,false);if(s!==n.data)n.data=s};
const all=e=>{if(e.nodeType===3)return one(e);if(e.nodeType!==1)return;const w=document.createTreeWalker(e,4);let n;while(n=w.nextNode())one(n)};
new MutationObserver(a=>{for(const m of a)m.addedNodes.forEach(all)}).observe(document.body,{childList:true,subtree:true})})();
(()=>{
const D=document,H=D.documentElement,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const NB='\u00a0',num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,NB),rub=n=>num(n)+NB+'₽';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pl=(n,a)=>{const m=n%100,d=n%10;return a[m>10&&m<20?2:d===1?0:d>1&&d<5?1:2]};
const mob=matchMedia('(max-width:760px)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* заказ хранится только в этом браузере */
const K='cmd-order',F='cmd-form';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const badge=()=>{const n=load(K,[]).length;$$('[data-cart]').forEach(a=>{a.classList.toggle('has',!!n);const b=$('b',a);if(b)b.textContent=n||'';if(n)a.setAttribute('aria-label',`Мой заказ, ${n} ${pl(n,['позиция','позиции','позиций'])}`);else a.removeAttribute('aria-label')})};
/* разделы каталога на телефоне: лишние за кнопкой «Ещё» */
$$('[data-all]').forEach(b=>b.onclick=()=>{const r=b.parentNode;r.classList.add('all');const x=$('.x',r);b.remove();if(x)x.focus({preventScroll:true})});
let tt;const toast=(t,u,l)=>{let e=$('.toast');if(!e){e=D.createElement('div');e.className='toast';e.setAttribute('role','status');D.body.append(e)}e.innerHTML=`<span>${esc(t)}</span>${u?`<a href="${u}">${l}</a>`:''}`;requestAnimationFrame(()=>e.classList.add('on'));clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),6000)};
/* номер торта всегда впереди названия: по нему торт ищут и называют */
const NO=o=>o.n?`№${NB}${o.n}`:'',IM=o=>[NO(o),o.name].filter(Boolean).join(' · ');
const add=o=>{const a=load(K,[]);a.push({id:Date.now(),...o});save(K,a);badge();added(o)};
badge();addEventListener('storage',badge);addEventListener('pageshow',badge);
/* шапка и меню */
const top=$('.top'),on=()=>top.classList.toggle('on',scrollY>6);requestAnimationFrame(on);addEventListener('scroll',on,{passive:true});
/* главное загрузилось: теперь рукописный шрифт */
const rd=()=>(window.requestIdleCallback||setTimeout)(()=>{const ok=()=>H.classList.add('rd');if(!D.fonts||!$('.hand,.wr'))return ok();Promise.all(['Привет','1, a','₽'].map(t=>D.fonts.load('600 20px Sh',t))).then(ok,ok)});D.readyState==='complete'?rd():addEventListener('load',rd,{once:true});
const bg=$('.burger'),menu=v=>{H.classList.toggle('open',v);bg.setAttribute('aria-expanded',v);bg.setAttribute('aria-label',v?'Закрыть меню':'Меню')};
bg.onclick=()=>menu(!H.classList.contains('open'));addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$$('.nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
/* живое фото при наведении */
if(matchMedia('(hover:hover)').matches)D.addEventListener('pointerover',e=>{const c=e.target.closest&&e.target.closest('.cd');if(!c)return;const i=$('.lv[data-src]',c);if(i){i.onload=()=>i.classList.add('ok');i.src=i.dataset.src;i.removeAttribute('data-src')}});
/* парад тортов: на телефоне ценник сам переходит от торта к торту, лента едет за ним. Палец останавливает, через 6 секунд идёт дальше */
/* торты на первом экране. На телефоне лента идёт по кругу и только влево: слева и справа стоят копии ряда, после шага незаметно возвращаемся в средний */
const par=$('.par');if(par){const pw=$('.pw',par),li=$$('li',pw),n=li.length,mouse=matchMedia('(hover:hover) and (pointer:fine)');
 const kop=()=>{const c=pw.cloneNode(true);c.classList.add('kop');c.setAttribute('aria-hidden','true');$$('a',c).forEach(a=>a.tabIndex=-1);const m=$('img',c);m.alt='';m.removeAttribute('fetchpriority');return c};
 const k1=kop(),k2=kop(),all=[li,$$('li',k1),$$('li',k2)];pw.before(k1);pw.after(k2);
 let i=Math.max(0,li.findIndex(l=>l.matches('.show'))),tm,see=false,hand=false,ww=0,q,fin;
 const lenta=()=>par.scrollWidth>par.clientWidth+4,W=()=>pw.offsetWidth,mid=l=>l.offsetLeft+l.offsetWidth/2,at=k=>W()+mid(li[k])-par.clientWidth/2;
 const jump=x=>{par.style.scrollSnapType='none';par.scrollLeft=x;par.offsetWidth;par.style.scrollSnapType=''};
 const mid3=()=>{const w=W(),x=par.scrollLeft+par.clientWidth/2;if(x<w)jump(par.scrollLeft+w);else if(x>=2*w)jump(par.scrollLeft-w)};
 const put=k=>{i=k;all.forEach(g=>g.forEach((l,j)=>l.classList.toggle('show',j===k)))},can=()=>!calm&&(lenta()||!mouse.matches);
 const wait=t=>{clearTimeout(tm);if(see&&can())tm=setTimeout(step,t)};
 const step=()=>{if(D.hidden||mouse.matches&&par.matches(':hover'))return wait(1200);hand=false;const k=(i+1)%n;if(lenta()){mid3();let x=at(k);while(x<=par.scrollLeft+4)x+=W();put(k);par.scrollTo({left:x,behavior:'smooth'})}else put(k);wait(2700)};
 const near=()=>{const w=W(),m=(par.scrollLeft+par.clientWidth/2)%w;let b=i,s=1e9;li.forEach((l,k)=>{const v=Math.abs(mid(l)-m),z=Math.min(v,w-v);if(z<s){s=z;b=k}});if(b!==i)put(b)};
 const fit=()=>{if(innerWidth===ww)return;ww=innerWidth;if(lenta())jump(at(i))};fit();addEventListener('resize',()=>requestAnimationFrame(fit));
 const stop=()=>{hand=true;clearTimeout(tm);clearTimeout(fin)},on=(e,f)=>par.addEventListener(e,f,{passive:true});let tap=false;
 on('touchstart',()=>{tap=true;stop()});['touchend','touchcancel'].forEach(e=>on(e,()=>{tap=false;wait(6000)}));on('wheel',()=>{hand=true;wait(6000)});
 on('focusin',e=>{const k=li.indexOf(e.target.closest('li'));if(k>=0&&e.target.matches(':focus-visible')){stop();put(k)}});on('focusout',()=>wait(6000));
 on('scroll',()=>{if(!hand)return;if(!tap)wait(6000);cancelAnimationFrame(q);q=requestAnimationFrame(near);clearTimeout(fin);fin=setTimeout(()=>{if(hand&&!tap&&lenta())mid3()},260)});
 new IntersectionObserver(e=>{see=e[e.length-1].isIntersecting;see?wait(1800):clearTimeout(tm)},{threshold:.5}).observe(par)}
/* фото заранее: пока смотрят один экран, следующие три уже едут; торт из карточки начинает грузиться в момент касания */
if('IntersectionObserver'in window){const go=()=>{const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.loading='eager';io.unobserve(x.target)}}),{rootMargin:'2400px 0px'});$$('img[loading=lazy]').forEach(i=>io.observe(i))};D.readyState==='complete'?go():addEventListener('load',go,{once:true})}
{let t;const pre=c=>{if(!c||c._p)return;c._p=new Image;c._p.src=`/cakemyday-preview/img/x/${c.dataset.n}${mob.matches?'m':''}.webp`},of=e=>e.target.closest&&e.target.closest('.cd');D.addEventListener('touchstart',e=>{const c=of(e);clearTimeout(t);if(c)t=setTimeout(pre,60,c)},{passive:true});D.addEventListener('touchmove',()=>clearTimeout(t),{passive:true});D.addEventListener('mousedown',e=>pre(of(e)))}
/* вкладки */
$$('.tabs').forEach(t=>{const r=t.closest('section')||D,b=$$('[data-tab]',t);b.forEach(x=>x.addEventListener('click',()=>{b.forEach(y=>y.setAttribute('aria-selected',y===x));$$('[data-pane]',r).forEach(p=>p.hidden=p.dataset.pane!==x.dataset.tab)}))});
/* прикидка цены */
$$('[data-est]').forEach(e=>{const a=JSON.parse(e.dataset.est),r=$('.rng',e),p=$('[data-o=p]',e),w=$('[data-o=w]',e);const go=()=>{const x=a[r.value];p.textContent=`${num(x[1])}–\u2060${rub(x[2])}`;w.textContent=`торт ${x[3]}, ${x[4]}`;r.style.setProperty('--v',r.value/r.max*100+'%');r.setAttribute('aria-valuetext',`${x[4]}, ${x[3]}`);e.dataset.g=x[4];e.dataset.w=x[3]};r.addEventListener('input',go);go()});
/* надпись на бенто */
const wt=$('#wt');if(wt){const bt=$('#bt'),bc=$('#bc'),wr=$('#nadpis'),cx=487,cy=478,R=262,cv=D.createElement('canvas').getContext('2d');let col='#DB2A63',cake='#FFFFFF',cname='белый',lname='розовые';
 const W={};const wid=s=>{if(!(s in W)){cv.font='700 100px Sh, Cm, cursive';W[s]=cv.measureText(s).width/100}return W[s]};
 const fit=L=>{let a=20,b=190;const n=L.length;for(let k=0;k<18;k++){const s=(a+b)/2,h=s*1.06;let ok=1;for(let i=0;i<n;i++){const y=Math.abs((i-(n-1)/2)*h)+s*.36;if(y>=R||wid(L[i])*s/2>Math.sqrt(R*R-y*y)){ok=0;break}}ok?a=s:b=s}return a};
 const parts=(w,k)=>{if(k===1)return[[w.join(' ')]];const o=[];for(let i=1;i<=w.length-k+1;i++)for(const r of parts(w.slice(i),k-1))o.push([w.slice(0,i).join(' '),...r]);return o};
 const draw=()=>{const t=wt.value.trim().replace(/\s+/g,' ')||'Ваша надпись';let w=t.split(' ');if(w.length>11)w=w.reduce((a,x)=>{const l=a[a.length-1];if(l&&(l+' '+x).length<11)a[a.length-1]=l+' '+x;else a.push(x);return a},[]);let best=[0,[t]];for(let k=1;k<=Math.min(6,w.length);k++)for(const L of parts(w,k)){const s=fit(L);if(s>best[0]+.5)best=[s,L]}
  const s=Math.min(best[0],150),h=s*1.06,n=best[1].length;bt.innerHTML=best[1].map((l,i)=>`<text x="${cx}" y="${(cy+(i-(n-1)/2)*h+s*.33).toFixed(1)}" font-size="${s.toFixed(1)}">${esc(l)}</text>`).join('');bt.setAttribute('fill',col);if(col==='#FFFFFF'&&cake==='#FFFFFF')bt.setAttribute('fill','#FFF');};
 const pick=(box,f)=>{const b=$$('button',box),set=x=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));f(x.dataset);draw()};b.forEach(x=>x.onclick=()=>set(x));return i=>set(b[i])};
 const setC=pick($('#wc'),d=>{cake=d.c;cname=d.t;bc.style.setProperty('--cc',d.c);wr.style.setProperty('--wb',d.b)}),setL=pick($('#wl'),d=>{col=d.c;lname=d.t});
 /* на телефоне фразы листаются прямо на торте. Пока блок не трогали, торт сам показывает, что меняется: фраза, цвет торта, цвет букв */
 const PH=[wt.value,...$$('.idea button',wr).map(b=>b.textContent)],SHOW=[[0,0,0],[1,1,1],[3,3,3],[4,4,1],[2,2,0],[5,5,2]];let ph=0,live=mob.matches&&!calm,seen=false,tm;
 const grow=()=>{if(!mob.matches)return;wt.style.height='0';wt.style.height=wt.scrollHeight+4+'px'},say=t=>{wt.value=t;draw();grow()},turn=d=>{const k=PH.indexOf(wt.value);ph=((k<0?ph:k)+d+PH.length)%PH.length;say(PH[ph])};
 const halt=()=>{live=false;clearTimeout(tm)};let si=0;const demo=()=>{clearTimeout(tm);if(live&&seen)tm=setTimeout(()=>{if(!D.hidden&&mob.matches){si=(si+1)%SHOW.length;const[a,b,c]=SHOW[si];say(PH[a]);setC(b);setL(c)}demo()},3000)};
 if(live){['click','focusin','input'].forEach(t=>wr.addEventListener(t,halt,true));new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;demo()},{threshold:.6}).observe(bc)}
 wt.addEventListener('input',()=>{draw();grow()});$$('.idea button',wr).forEach(b=>b.onclick=()=>say(b.textContent));$$('[data-wi]',bc).forEach(b=>b.onclick=e=>{e.stopPropagation();turn(+b.dataset.wi)});
 /* готовую фразу первый же набор заменяет, свою не трогаем */
 wt.addEventListener('focus',()=>{if(mob.matches&&PH.includes(wt.value))setTimeout(()=>wt.setSelectionRange(0,wt.value.length),30)});
 bc.addEventListener('click',()=>{if(mob.matches)wt.focus()});let sx=0,sy=0;bc.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});bc.addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(x)>36&&Math.abs(x)>Math.abs(y)*1.4){halt();turn(x<0?1:-1)}},{passive:true});
 $('#wadd').onclick=()=>add({n:500,name:'Бенто-торт с вашей надписью',url:'/cakemyday-preview/#nadpis',img:'/cakemyday-preview/img/x/blanks.webp',w:'400–500 г',text:wt.value.trim()?`надпись «${wt.value.trim().replace(/\s+/g,' ')}»`:'',note:`торт ${cname}, буквы ${lname}`,price:2300,from:1});
 /* рисуем, когда подъезжаем к торту: шрифт и расчёт не мешают первому экрану */
 const go=()=>{draw();grow();if(D.fonts&&D.fonts.load)D.fonts.load('700 100px Sh','Привет').then(()=>{for(const k in W)delete W[k];draw();grow()})};
 if('IntersectionObserver'in window){const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();go()}},{rootMargin:'900px'});io.observe(bc)}else go()}
/* каталог: фильтры и порции */
$$('[data-cat]').forEach(g=>{const step=+g.dataset.cat||24,items=$$('.cd',g),fl=$(`[data-flt="${g.id}"]`),more=$(`[data-more="${g.id}"]`),none=$(`[data-none="${g.id}"]`);const sel=fl?$$('select',fl):[],cn=fl&&$('.cnt',fl),rst=fl&&$('.rst',fl);let lim=step;const V=new Map(items.map(i=>[i,{...i.dataset}])),base=items.slice();
 const hit=(d,v)=>{for(const k of['k','w','o','m','c'])if(v[k]&&!(' '+(d[k]||'')+' ').includes(' '+v[k]+' '))return false;if(v.p){const[x,y]=v.p.split('-').map(Number),p=+d.p;if(!p||p<x||p>=y)return false}return true};
 const go=()=>{const v=Object.fromEntries(sel.map(s=>[s.name,s.value]));let a=base.filter(i=>hit(V.get(i),v));
  if(v.s)a=a.slice().sort((x,y)=>{const p=+x.dataset.p||1e9,q=+y.dataset.p||1e9;return v.s==='up'?p-q:(y.dataset.p||0)-(x.dataset.p||0)});
  const S=new Set(a.slice(0,lim));items.forEach(i=>i.hidden=!S.has(i));if(v.s||g.dataset.s){a.concat(base.filter(i=>!a.includes(i))).forEach(i=>g.append(i));g.dataset.s=v.s||''}
  sel.forEach(s=>{s.classList.toggle('on',!!s.value);if(s.name!=='s')$$('option',s).forEach(o=>{if(o.value)o.disabled=!base.some(i=>hit(V.get(i),{...v,[s.name]:o.value}))})});if(cn)cn.textContent=num(a.length)+NB+pl(a.length,cn.dataset.u.split('|'));if(rst)rst.hidden=!sel.some(s=>s.value);if(none)none.hidden=!!a.length;if(more){more.hidden=a.length<=lim;$('button',more).textContent=`Показать ещё ${Math.min(step,a.length-lim)}`}
  if(sel.length){const q=new URLSearchParams();sel.forEach(s=>s.value&&q.set(s.name,s.value));history.replaceState(history.state,'',location.pathname+(q.size?'?'+q:'')+location.hash)}};
 const q=new URLSearchParams(location.search);sel.forEach(s=>{const x=q.get(s.name);if(x&&$$('option',s).some(o=>o.value===x))s.value=x;s.onchange=()=>{lim=step;go()}});if(rst)rst.onclick=()=>{sel.forEach(s=>s.value='');lim=step;go()};
 const key='cmd-lim:'+location.pathname;try{const l=+sessionStorage.getItem(key);if(l&&performance.getEntriesByType('navigation')[0]?.type==='back_forward')lim=l}catch(e){}
 if(more)$('button',more).onclick=()=>{const f=lim;lim+=step;go();try{sessionStorage.setItem(key,lim)}catch(e){}const n=items.filter(i=>!i.hidden)[f];n&&$('a',n).focus({preventScroll:true})};go()});
/* карточка торта */
const pd=$('#pd');if(pd){const J=JSON.parse($('#pdj').textContent),val=n=>{const e=$(`[name=${n}]:checked`,pd);return e?e.value:''};const S=$$('[data-sum]'),sm=$$('[data-sm]'),comp=$('[data-comp]');
 const cur=()=>{const o={n:J.n,name:J.name,url:J.url,img:J.img,c:J.c,l:J.lead||0};if(J.unit==='pc'){const s=J.set[+val('w')||0];o.w=s.q?`${s.q} шт.`:'';o.price=s.p}else if(J.w.length){const w=J.w[+val('w')||0];o.w=w.t;o.price=w.p;o.ap=w.ap;o.g=w.g}else{o.price=J.price;const q=$('[name=q]',pd);if(q&&q.value.trim())o.w=q.value.trim()}const f=$$('[data-part]:checked',pd).filter(e=>e.value).map(e=>`${e.dataset.part} ${'q'in e.dataset?`«${e.value}»`:e.value}`.trim()).join(', ');if(f)o.fill=f;else if($('[data-part]',pd)){const z=$('[data-none]',pd);o.fill=z?z.dataset.none:'начинку посоветуйте'}const t=$('[name=t]',pd);if(t&&t.value.trim())o.text=t.dataset.kid?`имя и возраст: ${t.value.trim()}`:`надпись «${t.value.trim()}»`;const m=$('[name=m]',pd);if(m&&m.value.trim())o.note=m.value.trim();const c=$('[name=pic]',pd);if(c&&c.checked)o.pic=1;return o};
 const go=()=>{const o=cur();S.forEach(s=>s.textContent=o.price?(o.ap?'≈'+NB:'')+rub(o.price):'Цена по запросу');sm.forEach(s=>s.textContent=[o.w,o.g].filter(Boolean).join(', '));if(comp){const f=$('[name=f]:checked',pd);comp.textContent=f?f.dataset.c||'':''}};
 pd.addEventListener('change',go);go();$$('[data-add]').forEach(b=>b.onclick=()=>add(cur()));
 $$('[data-ask]').forEach(a=>{a._t=()=>`Здравствуйте! Хочу спросить: ${line(cur())}\n${location.origin}${J.url}\n`})}
/* хватает ли времени до праздника: lead — за сколько дней готовят, 0 — срок не назван */
function hurry(v,lead){if(!v)return'';const n=Math.round((new Date(v)-new Date(today()))/864e5);if(n>=(lead||3))return'';return`${lead?`Обычно готовим за ${['','1 день','2 дня','3 дня','4 дня','5 дней'][lead]||lead+' дней'}`:'Времени мало'}. Напишите нам, сразу скажем, успеваем ли.`.replace(/(\d) /,'$1'+NB)}
/* текст заказа */
function line(o){return[IM(o),o.w,o.fill,o.text,o.note,PIC(o)].filter(Boolean).join(', ')}
function PIC(o){return o.pic?'картинку пришлю следом':''}
function day(v){const[,m,d]=v.split('-');return`${+d} ${months[m-1]}`}
function today(){const t=new Date();t.setMinutes(t.getMinutes()-t.getTimezoneOffset());return t.toISOString().slice(0,10)}
const months=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
/* карта и отзывы Яндекса только по нажатию */
$$('[data-frame] button').forEach(x=>x.onclick=()=>{const b=x.closest('[data-frame]');const f=D.createElement('iframe');f.src=b.dataset.frame;f.title=b.dataset.title||'';f.loading='lazy';f.className='yf';b.replaceWith(f)});
const C={"tg":"https://t.me/cakemydaymoscow","wa":"https://wa.me/79774601199","max":"https://max.ru/u/f9LHodD0cOKMSGKftafBsSqcj7bM1mhpnMJs_zmarv8fO29kUxplnEqmSG0","telh":"+79774601199","ym":"","sog":"2026-12-31"},IC={"tg":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20.500 4.200 3.300 11c-.7.300-.7 1.200.1 1.400l4.300 1.300 1.700 5.100c.2.600 1 .8 1.400.3l2.400-2.500 4.300 3.200c.5.400 1.200.1 1.300-.5l2.900-13.900c.1-.8-.5-1.400-1.200-1.200Z\"/><path d=\"m7.900 13.600 8.600-5.500-5.900 7.500\"/></svg>","wa":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3.700 20.300 5 16.400a8.600 8.600 0 1 1 3.200 2.900z\"/><path d=\"M9 8.300c-.5 1.300.1 3.100 1.900 4.900s3.600 2.500 4.900 1.900l.4-1.500-2-1.100-1 .8c-1-.5-1.700-1.200-2.200-2.200l.8-1-1.100-2z\"/></svg>","max":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3.400c5 0 8.700 3.500 8.700 8.500s-3.700 8.500-8.500 8.500c-1.500 0-2.600-.3-3.600-.9-.9.800-2.300 1.300-3.900 1.200.6-1.200.5-2.200.1-3.500-1-3.400-1.500-4.400-1.500-5.700 0-4.700 3.900-8.100 8.700-8.100Z\"/><path d=\"M12.200 8.300a3.700 3.700 0 1 1-1.500 7.100c-.5.400-1 .6-1.700.6.200-1.500-.4-2.700-.4-4a3.700 3.700 0 0 1 3.600-3.700Z\"/></svg>","call":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7.200 3.800 9.500 8 7.700 9.900c1.200 2.700 3.300 4.900 6.200 6.300l2-1.800 4.300 2.400c-.3 2-1.700 3.400-3.700 3.400C9.500 19.900 4 14.300 3.800 7.500c0-2 1.400-3.400 3.400-3.700Z\"/></svg>","msg":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5h16v11.500H10.500L6 20.500v-4H4z\"/></svg>","plus":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg>","ok":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m5 12.500 4.700 4.700L19.500 7\"/></svg>","x":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6 6 18\"/></svg>"};
/* ================= заявка, шторки, фото, начинки =================
   подключается сразу после app.js, внутри той же функции; C — контакты, IC — значки (их подставляет сборка) */
const SS={get:k=>{try{return JSON.parse(sessionStorage.getItem(k))}catch(e){return null}},set:(k,v)=>{try{v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const goal=(n,p)=>{try{if(C.ym&&window.ym)ym(C.ym,'reachGoal',n,p)}catch(e){}};
const plain=s=>s.replace(/[\u00a0\u202f]/g,' ').replace(/\u2060/g,'');
const smooth=calm?'auto':'smooth';
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){const a=D.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;left:-999px';($('dialog[open]')||D.body).append(a);a.select();let r=false;try{r=D.execCommand('copy')}catch(_){}a.remove();return r}};

/* откуда пришёл человек: первый заход помним 30 дней, новая реклама его заменяет */
const SR='cmd-src';(()=>{const q=new URLSearchParams(location.search),u={};['utm_source','utm_medium','utm_campaign','utm_content','utm_term','yclid'].forEach(k=>{const v=q.get(k);if(v)u[k]=v.slice(0,120)});const s=load(SR,null),r=D.referrer&&!D.referrer.startsWith(location.origin)?D.referrer.slice(0,150):'';if(Object.keys(u).length||!s||Date.now()-s.at>2592e6)save(SR,{...u,ref:r,first:location.pathname,at:Date.now()})})();

/* ---- шторка: на телефоне снизу, на компьютере по центру ---- */
let sh;const shut=()=>{if(sh&&sh.open)sh.close()};
const sheet=(h,cl='')=>{if(!sh){sh=D.createElement('dialog');sh.addEventListener('click',e=>{if(e.target===sh||e.target.closest('[data-x]'))shut()});sh.addEventListener('close',()=>H.classList.remove('sho'));D.body.append(sh)}
 sh.className='sht'+(cl?' '+cl:'');sh.innerHTML=`<div class="shb"><button class="shx" type="button" data-x aria-label="Закрыть">${IC.x}</button>${h}</div>`;if(!sh.open){sh.showModal();H.classList.add('sho')}return sh};
const MODAL=typeof HTMLDialogElement==='function'&&'showModal'in HTMLDialogElement.prototype;

/* ---- мессенджеры: Telegram и WhatsApp открываются с готовым текстом, в MAX его вставляют ---- */
const VT={tg:'Telegram',wa:'WhatsApp',max:'MAX',call:'Позвонить'},HI='Здравствуйте! Пишу с сайта Cake My Day. ';
/* часы по Москве: честно говорим, ответим сейчас или утром */
const chas=()=>{const d=new Date(Date.now()+108e5),h=d.getUTCHours()+d.getUTCMinutes()/60;return h<10?[0,`Ответим сегодня с${NB}10:00`]:h<18.5?[1,`Сейчас отвечаем, до${NB}18:30`]:[0,`Ответим завтра с${NB}10:00`]};
const chats=(t='',first='')=>{const T=plain(t),q='?text='+encodeURIComponent(T||HI),u={tg:C.tg+q,wa:C.wa+q,max:C.max,call:'tel:'+C.telh};const k=Object.keys(VT).sort((a,b)=>(b===first)-(a===first));return`<div class="chs">${k.map(x=>`<a href="${esc(u[x])}" data-ch="${x}"${x==='call'?'':' target="_blank" rel="noopener"'}${x==='max'&&T?` data-cp="${esc(T)}"`:''}>${IC[x]}<b>${VT[x]}</b></a>`).join('')}</div>`};
/* окно выбора мессенджера: одно для «торта-облачка», «Спросить» и «Написать нам» */
const vybor=t=>{const[on,h]=chas();return`<h2 class="h3" tabindex="-1">Есть вопрос? Напишите${NB}нам</h2><p class="shp chas${on?' on':''}"><i></i>${h}</p>${chats(t)}${t?`<p class="shp">${$('#ord:not([hidden])')?'Состав заказа':'Название торта'} уже в${NB}тексте сообщения.</p>`:''}${$('#af,#pf,#ord:not([hidden])')?'':`<p class="shp">Заявка для этого не${NB}нужна. Хотите, чтобы написали${NB}мы? <a class="more" href="/cakemyday-preview/kontakty/#vopros" data-tm>Оставьте телефон</a></p>`}`};
const tema=()=>{const a=$('[data-ask]');if(a&&a._t)return a._t();const o=$('#ord:not([hidden])');return o?samT(o):''};
const samT=f=>{const k=f.dataset.zk,c=(f.elements.com?.value||'').trim();if(k==='order')return txt({kind:k,items:load(K,[]),date:vals(f).date,how:vals(f).how,com:c}).replace('Хочу заказать:','Вопрос по заказу:');if(k==='ask'&&f._tm)return txt({kind:k,items:[f._tm],com:c});return k==='photo'?`Здравствуйте! Хочу торт по картинке${f.dataset.g?`, будет ${f.dataset.g}`:''}. ${c}`:c?`Здравствуйте! ${c}`:''};
/* на компьютере окно раскрывается из самого облачка, на телефоне снизу */
let ox;const obl=$('.obl'),obz=b=>{if(!ox||!ox.classList.contains('on'))return;ox.classList.remove('on');ox.inert=true;obl.setAttribute('aria-expanded','false');if(b)obl.focus({preventScroll:true})};
const obo=()=>{if(!ox){ox=D.createElement('div');ox.className='obx';ox.setAttribute('role','dialog');ox.setAttribute('aria-label','Написать нам');obl.before(ox);addEventListener('keydown',e=>{if(e.key==='Escape')obz(1)});D.addEventListener('pointerdown',e=>{if(!e.target.closest('.obx,.obl'))obz()})}
 if(ox.classList.contains('on'))return obz(1);ox.innerHTML=`<button class="shx" type="button" data-obz aria-label="Закрыть">${IC.x}</button>${vybor(tema())}`;ox.inert=false;void ox.offsetWidth;ox.classList.add('on');obl.setAttribute('aria-expanded','true');obl.classList.remove('hi');$('h2',ox).focus({preventScroll:true})};
if(obl&&!calm&&!mob.matches&&!SS.get('cmd-obl'))setTimeout(()=>{if(H.classList.contains('open')||H.classList.contains('sho'))return;SS.set('cmd-obl',1);obl.classList.add('hi');setTimeout(()=>obl.classList.remove('hi'),6e3)},4e3);
D.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a,button');if(!a)return;
 if('obz'in a.dataset)return obz(1);
 if('tm'in a.dataset){const j=$('#pdj')&&JSON.parse($('#pdj').textContent);SS.set('cmd-tema',j?{n:j.n,name:j.name,url:j.url,img:j.img,at:Date.now()}:null)}
 const sm=a.dataset.ch&&a.closest('[data-sam]');if(sm){const T=plain(samT(sm.closest('form')).trim()),x=a.dataset.ch;if(x==='max'){if(T)a.dataset.cp=T;else delete a.dataset.cp}else a.href=C[x]+'?text='+encodeURIComponent(T||HI)}
 if(a.dataset.ch)goal('chat',{kuda:a.dataset.ch});else if(a.href&&a.href.startsWith('tel:'))goal('zvonok');
 if(a.dataset.cp)copy(a.dataset.cp).then(r=>r&&toast('Текст скопирован, вставьте его в чат'));
 if('chat'in a.dataset&&MODAL){e.preventDefault();if(a===obl&&!mob.matches)return obo();sheet(vybor(a.dataset.text||tema()),'ob')}});

/* ---- телефон: +7 900 000-00-00, вставка «8…» и номера других стран ---- */
const dg=v=>String(v||'').replace(/\D/g,'');
const fmt=v=>{v=v.trim();let d=dg(v);if(!d)return v[0]==='+'?'+':'';if(v[0]==='+'&&d[0]!=='7')return'+'+d.slice(0,15);if(d[0]==='7'||d[0]==='8')d=d.slice(1);if(d.length>10&&(d[0]==='8'||d[0]==='7'))d=d.slice(1);d=d.slice(0,10);
 return'+7'+(d?' '+d.slice(0,3):'')+(d.length>3?' '+d.slice(3,6):'')+(d.length>6?'-'+d.slice(6,8):'')+(d.length>8?'-'+d.slice(8):'')};
const okTel=v=>{const d=dg(v);return/^\+7/.test(v)?d.length===11:d.length>=10&&d.length<=15};
D.addEventListener('input',e=>{const i=e.target;if(i.type!=='tel')return;const v=i.value,p=i.selectionStart??v.length,end=p>=v.length,k=dg(v.slice(0,p)).length,n=fmt(v);if(n===v)return;i.value=n;if(!end){let c=0,j=0;while(j<n.length&&c<k){if(/\d/.test(n[j]))c++;j++}try{i.setSelectionRange(j,j)}catch(_){}}});

/* ---- картинки: до трёх, уменьшаем прямо в телефоне, чтобы заявка ушла и на слабой связи ---- */
const shrink=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=D.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);c.toBlob(b=>b?ok({b,u}):no(),'image/jpeg',.86)};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u});
const PCS=new Map();
$$('[data-pcs]').forEach(z=>{const f=z.closest('form'),L=[],inp=$('input[type=file]',z),lab=inp.closest('label');
 const draw=()=>{$$('.pcp',z).forEach(x=>x.remove());L.forEach((p,i)=>{const s=D.createElement('span');s.className='pcp';s.innerHTML=`<img src="${p.u}" alt="Картинка ${i+1}"><button type="button" aria-label="Убрать картинку ${i+1}">${IC.x}</button>`;$('button',s).onclick=()=>{URL.revokeObjectURL(p.u);L.splice(i,1);draw();inp.focus({preventScroll:true})};z.insertBefore(s,lab)});z.classList.toggle('has',!!L.length);z.classList.toggle('full',L.length>2);if(L.length)bad(inp,'');f.dispatchEvent(new CustomEvent('pics'))};
 const take=async a=>{z.classList.add('wait');for(const x of a){if(L.length>2){toast('Можно прикрепить до трёх картинок');break}if(x.type&&!x.type.startsWith('image/')){toast('Этот файл не похож на картинку');continue}try{L.push(await shrink(x))}catch(e){toast('Этот файл не открылся. Подойдёт обычное фото или снимок экрана')}}z.classList.remove('wait');draw()};
 inp.onchange=()=>{const a=[...inp.files];inp.value='';take(a)};
 ['dragover','dragenter'].forEach(e=>z.addEventListener(e,x=>{x.preventDefault();z.classList.add('ov')}));['dragleave','drop'].forEach(e=>z.addEventListener(e,()=>z.classList.remove('ov')));z.addEventListener('drop',e=>{e.preventDefault();take([...e.dataTransfer.files])});
 addEventListener('paste',e=>{const a=[...(e.clipboardData?.files||[])].filter(x=>x.type.startsWith('image/'));if(a.length&&!f.hidden){e.preventDefault();take(a)}});
 PCS.set(f,{L,inp,clear(){L.forEach(p=>URL.revokeObjectURL(p.u));L.length=0;draw()}})});
const PL=f=>PCS.get(f)?.L||[];

/* ---- проверка полей: подсказка у самого поля ---- */
function bad(e,t){const b=e.closest('.fld,.chk,.drp,.pcs');if(!b)return;const f=e.form||e.closest('form'),id=`er-${f?f.id:''}-${e.name||'pic'}`;let m=D.getElementById(id);if(!t){if(m)m.remove();b.classList.remove('bad');e.removeAttribute('aria-invalid');e.removeAttribute('aria-describedby');return}
 if(!m){m=D.createElement('small');m.className='er';m.id=id;b.matches('.fld')?b.append(m):b.after(m)}m.textContent=t;b.classList.add('bad');e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby',id)}
const vals=f=>Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,typeof v==='string'?v.trim():v]));
const check=(f,show=true)=>{const v=vals(f),E=f.elements,k=f.dataset.zk,r=[];const t=(e,ok,m)=>{if(!e)return;if(ok){if(show)bad(e,'')}else{if(show)bad(e,m);r.push(e)}};
 if(k==='photo')t($('input[type=file]',f),PL(f).length||v.com,'Прикрепите картинку или напишите ниже, какой нужен торт');
 if(k==='ask')t(E.com,(v.com||'').length>2,'Напишите пару слов: кому торт и на какой день');
 t(E.name,v.name,'Напишите, как к вам обращаться');t(E.phone,okTel(v.phone),dg(v.phone).length<2?'Напишите телефон, по нему ответим':'Проверьте номер, в нём не хватает цифр');
 t(E.ok,E.ok.checked,'Отметьте согласие, без него заявку принять нельзя');return r};
const show=e=>{const b=e.closest('.fld,.chk,.drp')||e;b.scrollIntoView({block:'center',behavior:smooth});setTimeout(()=>e.focus({preventScroll:true}),calm?0:350)};

/* ---- текст заявки для мессенджера ---- */
const pr=o=>o.price?`${o.from?'от ':o.ap?'примерно ':''}${rub(o.price)}`:'цена по запросу';
const sumOf=a=>{const s=a.reduce((x,o)=>x+(o.price||0),0);return s?(a.some(o=>o.from||!o.price)?'от ':a.some(o=>o.ap)?'≈'+NB:'')+rub(s):'по запросу'};
const txt=(p,no,pics)=>{const a=p.items||[];let t='Здравствуйте! '+(no?`Моя заявка № ${no}.\n`:p.kind==='order'?'Хочу заказать:\n':'\n');
 if(p.kind==='order'){a.forEach((o,i)=>{t+=`${a.length>1?i+1+'. ':''}${[IM(o),o.w,o.fill,o.text,o.note].filter(Boolean).join(', ')}, ${pr(o)}\n${o.url?location.origin+o.url+'\n':''}`});if(a.length>1)t+=`Итого ${sumOf(a).replace('≈'+NB,'примерно ')} без доставки\n`}
 if(p.kind==='photo')t+=`Хочу торт по картинке${p.guests?`, будет ${p.guests}`:''}.\n`;
 if(p.kind==='ask'){a.forEach(o=>{t+=`Вопрос про ${IM(o)}\n${location.origin+o.url}\n`});if(p.com)t+=p.com+'\n'}
 if(p.date)t+=`Дата: ${day(p.date)}\n`;
 if(p.kind==='order')t+=p.how==='self'?`Самовывоз${p.time?', '+p.time:''}\n`:`Доставка${p.adr?': '+p.adr:''}${p.time?', '+p.time:''}\n`;
 if(p.kind!=='ask'&&p.com)t+=`Комментарий: ${p.com}\n`;
 if(p.name)t+=`Имя: ${p.name}\n`;if(p.phone)t+=`Телефон: ${p.phone}\n`;
 if(pics)t+='Картинку пришлю следующим сообщением.\n';return plain(t.trim())};

/* ---- отправка ---- */
const uid=()=>{try{return crypto.randomUUID()}catch(e){return Date.now().toString(36)+Math.random().toString(36).slice(2,12)}};
const payload=f=>{const v=vals(f),k=f.dataset.zk,s=load(SR,{}),self=v.how==='self';const p={v:1,kind:k,page:location.pathname,name:v.name,phone:v.phone,via:v.via||'call',com:v.com||'',date:v.date||'',ok:1,sv:C.sog,src:s};
 if(k==='order')Object.assign(p,{items:load(K,[]).map(({n,name,url,w,g,fill,text,note,price,from,ap,pic})=>({n,name,url,w,g,fill,text,note,price,from,ap,pic})),how:self?'self':'dost',time:(self?v.time2:v.time)||'',adr:self?'':v.adr||''});
 if(k==='ask'&&f._tm)p.items=[f._tm];
 if(k==='photo')Object.assign(p,{guests:plain(f.dataset.g||''),est:plain($('[data-o=p]',f)?.textContent||'')});return p};
const post=async(f,p)=>{const L=PL(f),key=JSON.stringify(p)+L.map(x=>x.b.size).join();if(!f._u||f._u.key!==key)f._u={key,id:uid()}; // повтор той же заявки второй раз не запишется
 const rano=1600-performance.now();if(rano>0)await new Promise(r=>setTimeout(r,rano)); // сервер не берёт заявки, отправленные мгновенно: так делают роботы. Быстрого человека придержим сами
 const fd=new FormData();fd.append('data',JSON.stringify({...p,uid:f._u.id,t:Math.round(performance.now())}));fd.append('hp',f.elements.hp?.value||'');L.forEach((x,i)=>fd.append('pic[]',x.b,`${i+1}.jpg`));
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),35e3+Math.min(6e4,L.reduce((s,x)=>s+x.b.size,0)/25)); // с картинками на слабой связи ждём дольше
 try{if(window.CMD_DEMO)return await window.CMD_DEMO(p,L);const r=await fetch('/zayavka.php',{method:'POST',body:fd,signal:ac.signal}),m=(await r.text()).match(/\{"ok".*\}\s*$/s);return m?JSON.parse(m[0]):{ok:false,error:r.status===413?'size':'server'}}
 catch(e){return{ok:false,error:e.name==='AbortError'?'time':'net'}}finally{clearTimeout(tm)}};
const WHY={net:['Нет связи с сайтом','Проверьте интернет и попробуйте ещё раз.'],time:['Долго нет ответа','Попробуйте ещё раз, вторая такая же заявка не появится.'],size:['Картинки слишком тяжёлые','Уберите одну и попробуйте ещё раз.'],limit:['Слишком много заявок подряд','Напишите нам в чат или позвоните.']};
const fail=(f,p,c)=>{const[h,t]=WHY[c]||['Заявка не отправилась','Что-то сломалось на нашей стороне.'];let e=$('.zfl',f);if(!e){e=D.createElement('div');e.className='zfl';e.tabIndex=-1;e.setAttribute('role','alert');$('.snd',f).after(e)}
 e.innerHTML=`<b>${h}</b><p>${t} Или отправьте готовый текст в${NB}чат:</p>${chats(txt(p,'',PL(f).length),p.via)}<button class="more" type="button" data-cp="${esc(txt(p,'',PL(f).length))}">Скопировать текст</button>`;$('.snd span',f).textContent='Попробовать ещё раз';e.scrollIntoView({block:'nearest',behavior:smooth});goal('zayavka_oshibka',{kod:c})};
const HOW={msg:'напишем вам на',call:'позвоним вам на'};
const okHtml=(p,r)=>{const T=txt(p,r.no,p.pn&&!r.pic),a=p.items||[],late=!r.sent.length;return`<div class="zok"><span class="zoi">${IC.ok}</span><h2 class="h2" tabindex="-1">Заявка <span class="nbr">№${NB}${esc(r.no)}</span> принята</h2>
<p class="zop">${esc(p.name)}, ${HOW[p.via]||HOW.call} <span class="nbr">${esc(p.phone)}</span>. Работаем каждый день с${NB}10:00 до${NB}18:30.</p>${r.picbad?`<p class="warn">${r.picbad>1?'Картинки не загрузились':'Картинка не загрузилась'}, пришлите ${r.picbad>1?'их':'её'}, пожалуйста, в${NB}чат.</p>`:''}
<ol class="zon"><li>Проверим дату и${NB}назовём точную цену</li><li>Согласуем детали и${NB}оплату</li><li>Испечём и${NB}привезём, по${NB}просьбе пришлём снимок до${NB}отправки</li></ol>
<div class="zoc"><b>${late?'Напишите нам, чтобы ускорить ответ':'Есть вопрос? Напишите сами'}</b><p>Откроется чат, номер заявки уже в${NB}тексте.</p>${chats(T,p.via)}</div>
${a.length?`<details class="zod"><summary>Что в${NB}заявке</summary><ul>${a.map(o=>`<li><b>${esc(IM(o))}</b> ${esc([o.w,o.fill,o.text,o.note].filter(Boolean).join(', '))}${p.kind==='order'?`<span>${pr(o)}</span>`:''}</li>`).join('')}</ul><p>${[p.date&&day(p.date),p.kind!=='order'?'':p.how==='self'?'самовывоз':'доставка'+(p.adr?': '+esc(p.adr):''),esc(p.time||'')].filter(Boolean).join(', ')}</p></details>`:''}${r.demo||''}</div>`};
const send=async f=>{if(f.dataset.busy)return;const b=check(f);if(b.length){show(b[0]);return}const p=payload(f),s=$('.snd',f),l=$('span',s);p.pn=PL(f).length;const was=l.dataset.t||(l.dataset.t=l.textContent);$('.zfl',f)?.remove();f.dataset.busy=1;s.classList.add('wait');s.setAttribute('aria-disabled','true');l.textContent=p.pn?'Отправляем картинки…':'Отправляем…';
 const{pn,...body}=p,r=await post(f,body);delete f.dataset.busy;s.classList.remove('wait');s.removeAttribute('aria-disabled');l.textContent=was;
 if(!r.ok){if(r.error==='fields'){(r.fields||[]).forEach(n=>f.elements[n]&&bad(f.elements[n],n==='phone'?'Проверьте номер':n==='name'?'Напишите имя':'Отметьте согласие'));const e=f.elements[(r.fields||[])[0]];if(e){show(e);return}}fail(f,p,r.error);return}
 r.sent=r.sent||[];f._u=null;save(F,{...load(F,{}),name:p.name,phone:p.phone,via:p.via});goal('zayavka',{vid:p.kind,summa:p.items?p.items.reduce((x,o)=>x+(o.price||0),0):0});
 if(p.kind==='order'){SS.set('cmd-done',{p,r});save(K,[]);const c=load(F,{});['date','com'].forEach(k=>delete c[k]);save(F,c);badge();PCS.get(f)?.clear();ordDone()}else{f.innerHTML=okHtml(p,r);f.classList.add('sent');f.scrollIntoView({block:'start',behavior:smooth});$('h2',f).focus({preventScroll:true})}};
/* раз за посещение напоминаем серверу проверить очередь: если какая-то заявка не ушла сразу, он отправит её ещё раз */
addEventListener('load',()=>setTimeout(()=>{if(window.CMD_DEMO||SS.get('cmd-och'))return;SS.set('cmd-och',1);try{navigator.sendBeacon('/zayavka.php?doslat')}catch(e){}},6e3));

$$('form[data-zk]').forEach(f=>{f.addEventListener('submit',e=>{e.preventDefault();send(f)});
 f.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid'))bad(e.target,'')});f.addEventListener('change',e=>{if(e.target.type==='tel'&&e.target.value&&!okTel(e.target.value))bad(e.target,'Проверьте номер, в нём не хватает цифр')});
 /* имя, телефон и любимый мессенджер вводят один раз */
 const v=load(F,{}),E=f.elements;['name','phone','via'].forEach(k=>{if(v[k]&&E[k])E[k].value=v[k]});$$('input[type=date]',f).forEach(d=>{d.min=today();if(!d.classList.contains('inp'))return;const t=()=>d.classList.toggle('mt',!d.value);d.addEventListener('input',t);d.addEventListener('change',t);t()});
 f.addEventListener('change',e=>{if(['name','phone','via'].includes(e.target.name))save(F,{...load(F,{}),[e.target.name]:e.target.value})})});

/* вопрос со страницы торта: видно, о каком торте речь, и его номер уйдёт вместе с вопросом */
$$('#af').forEach(f=>{const t=SS.get('cmd-tema');SS.set('cmd-tema',null);if(!t||!t.n||Date.now()-t.at>6e5)return;const e=D.createElement('div'),c=f.elements.com,ph=c.placeholder;f._tm={n:t.n,name:t.name,url:t.url};e.className='tmk';e.innerHTML=`<img src="${esc(t.img)}" alt="" width="64" height="64"><p>Ваш вопрос про<b>${esc(IM(t))}</b></p><button type="button" aria-label="Убрать торт из вопроса">${IC.x}</button>`;c.placeholder='Успеете к субботе? Можно без орехов?';c.closest('.fld').before(e);const h=$('h2',f),l=$('span',c.closest('.fld')),zp=$('.zp',f),h0=h.innerHTML,l0=l.innerHTML;h.textContent='Спросите про этот торт';l.textContent='Ваш вопрос';if(zp)zp.hidden=true;if(location.hash==='#vopros')addEventListener('load',()=>f.scrollIntoView({block:'start',behavior:'instant'}));$('button',e).onclick=()=>{f._tm=null;c.placeholder=ph;h.innerHTML=h0;l.innerHTML=l0;if(zp)zp.hidden=false;e.remove();c.focus({preventScroll:true})}});

/* торт по картинке: контакты появляются, когда выбрана картинка или нажато «Узнать точную цену» */
$$('#pf').forEach(f=>{const n=$('[data-next]',f),z=$('.zf2',f);const op=()=>{if(!z.hidden)return;z.hidden=false;n.hidden=true;f.classList.add('go')};f.addEventListener('pics',()=>{if(PL(f).length)op()});
 n.onclick=()=>{op();const e=PL(f).length?f.elements.name:f.elements.com;z.scrollIntoView({block:'nearest',behavior:smooth});if(!mob.matches)e.focus({preventScroll:true})}});

/* ---- страница заказа ---- */
const ord=$('#ord'),zd=$('#zdone');
function ordDone(){const d=SS.get('cmd-done');if(!d||!zd)return false;ord.hidden=true;$('[data-empty]').hidden=true;$('.obh')?.setAttribute('hidden','');zd.hidden=false;zd.innerHTML=okHtml(d.p,d.r)+`<p class="zoa"><button class="btn o" type="button" data-new>Собрать новый заказ</button><a class="more" href="/cakemyday-preview/torty/">Посмотреть ещё торты</a></p>`;$('[data-new]',zd).onclick=()=>{SS.set('cmd-done',null);location.href='/cakemyday-preview/torty/'};scrollTo({top:0,behavior:'auto'});$('h2',zd).focus({preventScroll:true});return true}
if(ord){const list=$('[data-list]',ord),empty=$('[data-empty]'),E=ord.elements,WD=['вс','пн','вт','ср','чт','пт','сб'],MO=months.map(m=>m==='мая'?'мая':m.slice(0,3));
 const iso=d=>d.toISOString().slice(0,10),lead=a=>a.some(o=>o.l===0)?0:Math.max(2,...a.map(o=>o.l||2));
 /* ближайшие две недели видны сразу, остальное в календаре */
 const dts=$('[data-dts]',ord),chip=(v,x)=>{const d=new Date(v);return`<label class="${[0,6].includes(d.getUTCDay())?'we':''}"><input type="radio" name="date" value="${v}"><span><i>${x||WD[d.getUTCDay()]}</i><b>${d.getUTCDate()}</b><i>${MO[d.getUTCMonth()]}</i></span></label>`};
 const t0=new Date(today()),ds=[...Array(14)].map((_,i)=>{const d=new Date(t0);d.setUTCDate(d.getUTCDate()+i+1);return iso(d)});
 dts.innerHTML=`<div class="dtr">${ds.map((v,i)=>chip(v,i?'':'завтра')).join('')}<span class="dtx"></span></div><div class="dtb"><label class="dto"><input type="date" aria-label="Другая дата" min="${ds[0]}"><span>Другая дата</span></label><label class="dtn"><input type="radio" name="date" value=""><span>Пока не знаю</span></label></div>`;
 const od=$('.dto input',dts),other=v=>{const x=$('.dtx',dts);if(!v||ds.includes(v)){x.innerHTML='';return}x.innerHTML=chip(v)};
 const setDate=v=>{other(v);const r=$$('[name=date]',ord).find(i=>i.value===v);if(r)r.checked=true};
 od.addEventListener('change',()=>{if(od.value&&od.value>=ds[0]){setDate(od.value);go()}});od.addEventListener('click',()=>{try{od.showPicker()}catch(e){}});
 const go=()=>{if(!zd.hidden)return;const a=load(K,[]);empty.hidden=!!a.length;ord.hidden=!a.length;$('.obh')?.removeAttribute('hidden');
  list.innerHTML=a.map(o=>`<li class="oi"><span class="th">${o.img?`<img src="${esc(o.img)}" alt=""${o.c?' class="c"':''}>`:''}</span><div>${o.n?`<span class="nmr">${NO(o)}</span>`:''}${o.url?`<a href="${esc(o.url)}">${esc(o.name)}</a>`:`<b>${esc(o.name)}</b>`}<p>${esc([o.w&&o.g?`${o.w} на ${o.g}`:o.w,o.fill,o.text,o.note,o.pic?'своя картинка':''].filter(Boolean).join(', '))}</p></div><div class="r">${pr(o)}<br><button type="button" data-del="${esc(o.id)}" aria-label="Убрать: ${esc(o.name)}">Убрать</button></div></li>`).join('');
  $$('[data-osum]',ord).forEach(e=>e.textContent=sumOf(a));$$('[data-ocnt]',ord).forEach(e=>e.textContent=a.length+NB+pl(a.length,['позиция','позиции','позиций']));
  const v=vals(ord),self=v.how==='self';$$('[data-dl]',ord).forEach(e=>e.hidden=self);$$('[data-sf]',ord).forEach(e=>e.hidden=!self);
  const hr=$('[data-dh]',ord),ht=hurry(v.date,lead(a));hr.hidden=!ht;hr.textContent=ht;$('[data-pcs]',ord).classList.toggle('ask',a.some(o=>o.pic)&&!PL(ord).length);
  const left=check(ord,false);const b=$('[data-go]',ord);b.textContent=left.length?'Дальше':'Отправить заявку';
  const{ok,hp,...keep}=v;save(F,{...load(F,{}),...keep})};
 const v=load(F,{});for(const k of['adr','time','time2','com'])if(v[k]&&E[k])E[k].value=v[k];if(v.how==='self')E.how.value='self';if(v.date&&v.date>=ds[0])setDate(v.date);
 ord.addEventListener('input',e=>{if(e.target.name==='date')other(ds.includes(e.target.value)?'':e.target.value);go()});ord.addEventListener('pics',go);
 list.addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;const a=load(K,[]),i=a.findIndex(o=>String(o.id)===b.dataset.del),[x]=a.splice(i,1);save(K,a);badge();go();undo(x,i)});
 const undo=(x,i)=>{toast('Убрали из заказа','#','Вернуть');const l=$('.toast a');if(l)l.onclick=e=>{e.preventDefault();const a=load(K,[]);a.splice(i,0,x);save(K,a);badge();go();$('.toast').classList.remove('on')}};
 const wp=$('[data-wipe]',ord);wp.onclick=()=>{if(!wp.dataset.y){wp.dataset.y=1;wp.textContent='Точно очистить?';setTimeout(()=>{delete wp.dataset.y;wp.textContent='Очистить всё'},5000);return}save(K,[]);save(F,{});ord.reset();badge();go();scrollTo(0,0)};
 /* нижняя кнопка на телефоне ведёт к первому незаполненному месту, а когда всё готово — отправляет */
 $('[data-go]',ord).onclick=()=>{const b=check(ord,false);if(!b.length){send(ord);return}const seen=ord.dataset.st;if(!seen){ord.dataset.st=1;$('.zs:not(.zi)',ord).scrollIntoView({block:'start',behavior:smooth});return}show(b[0])};
 if('IntersectionObserver'in window){new IntersectionObserver(e=>$('.zbar',ord).classList.toggle('off',e[0].isIntersecting)).observe($('.snd',ord))}
 addEventListener('storage',e=>{if(e.key===K)go()});addEventListener('pageshow',e=>{if(e.persisted)go()});
 if(load(K,[]).length){SS.set('cmd-done',null);go()}else if(!ordDone())go()}

/* ---- добавили торт: сразу видно, что в заказе и куда дальше ---- */
function added(o){goal('v_zakaz');const n=load(K,[]).length,h=`<div class="adh">${o.img?`<img src="${esc(o.img)}" alt="" width="88" height="88"${o.c?' class="c"':''}>`:''}<div><h2 class="h3">Добавлено в${NB}заказ</h2><p>${esc([IM(o),o.w].filter(Boolean).join(', '))}</p></div></div><a class="btn" href="/cakemyday-preview/zakaz/">Оформить${n>1?`, ${n}${NB}${pl(n,['позиция','позиции','позиций'])}`:' заказ'}</a><button class="btn o" type="button" data-x>Выбрать ещё</button>`;
 if(mob.matches&&MODAL){sheet(h,'ad');return}let e=$('.adc');if(!e){e=D.createElement('div');e.className='adc';e.setAttribute('role','status');D.body.append(e);e.addEventListener('click',x=>x.target.closest('[data-x]')&&e.classList.remove('on'))}e.innerHTML=h;requestAnimationFrame(()=>e.classList.add('on'));clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),9000)}

/* ---- фото торта: листаются пальцем, рядом маленькие ---- */
$$('[data-gl]').forEach(g=>{const s=$$('figure',g),b=$$('[data-gi]',g.parentNode);if(s.length<2)return;let q;const mark=()=>{const i=Math.max(0,Math.min(s.length-1,Math.round(g.scrollLeft/g.clientWidth)));b.forEach(x=>x.setAttribute('aria-current',+x.dataset.gi===i))};
 const im=$('img',g),rd=()=>g.classList.add('rd');if(!im||im.complete)rd();else['load','error'].forEach(t=>im.addEventListener(t,rd,{once:true}));g.addEventListener('pointerdown',rd,{once:true});
 g.addEventListener('scroll',()=>{cancelAnimationFrame(q);q=requestAnimationFrame(mark)},{passive:true});b.forEach(x=>x.onclick=()=>{rd();g.scrollTo({left:x.dataset.gi*g.clientWidth,behavior:smooth})});
 g.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();rd();g.scrollBy({left:d*g.clientWidth,behavior:smooth})}})});

/* ---- начинки: вкладки и листание связаны ---- */
$$('[data-nch]').forEach(z=>{const sg=$$('[data-set]',z),G=$$('[data-grp]',z);const tone=c=>{if(c){z.style.setProperty('--nb',c.dataset.b);z.style.setProperty('--nt',c.dataset.t||c.dataset.b)}};
 G.forEach(g=>{const t=$('.tabs',g),b=$$('button',t),r=$('.ncr',g),c=$$('.ncs',g);let own=0,q;
  const on=i=>{b.forEach((x,j)=>x.setAttribute('aria-selected',j===i));c.forEach((x,j)=>x.classList.toggle('on',j===i));tone(c[i]);g._i=i};
  const to=i=>{own=Date.now();on(i);if(r.scrollWidth>r.clientWidth+4)r.scrollTo({left:c[i].offsetLeft-(r.clientWidth-c[i].offsetWidth)/2,behavior:smooth})};b.forEach((x,i)=>x.onclick=()=>to(i));$$('[data-d]',g).forEach(x=>x.onclick=()=>to((g._i+ +x.dataset.d+c.length)%c.length));
  r.addEventListener('scroll',()=>{cancelAnimationFrame(q);q=requestAnimationFrame(()=>{if(Date.now()-own<700||r.scrollWidth<=r.clientWidth+4)return;const m=r.scrollLeft+r.clientWidth/2;let k=0,d=1e9;c.forEach((x,i)=>{const w=Math.abs(x.offsetLeft+x.offsetWidth/2-m);if(w<d){d=w;k=i}});if(k!==g._i)on(k)})},{passive:true});
  g._on=on;g._i=0});
 sg.forEach(x=>x.onclick=()=>{sg.forEach(y=>y.setAttribute('aria-pressed',y===x));G.forEach(g=>{g.hidden=g.dataset.grp!==x.dataset.set;if(!g.hidden){g._on(g._i)}})});
 const m=location.hash.match(/^#(?:nachinka-)?([tb])-(\w+)$/);if(m){const x=sg.find(y=>y.dataset.set===m[1]);if(x)x.click();const g=G.find(y=>y.dataset.grp===m[1]),i=$$('.ncs',g).findIndex(c=>c.dataset.f===m[2]);if(i>=0)$$('.tabs button',g)[i].click()}});

/* ---- подбор на телефоне: крупные кнопки вместо системных списков ---- */
$$('.flt').forEach(fl=>{const b=$('.fbt',fl);if(!b||!MODAL)return;fl.classList.add('shm');const S=$$('select',fl),cn=$('.cnt',fl);const nn=()=>{const n=S.filter(s=>s.value&&s.name!=='s').length;b.classList.toggle('on',!!n);$('b',b).textContent=n||''};
 const body=()=>S.map(s=>`<fieldset><legend>${esc(s.options[0].text)}</legend><div class="cps">${[...s.options].slice(1).map(o=>`<button type="button" data-n="${s.name}" data-v="${esc(o.value)}" aria-pressed="${s.value===o.value}"${o.disabled&&s.value!==o.value?' disabled':''}>${esc(o.text)}</button>`).join('')}</div></fieldset>`).join('');
 const foot=()=>`<button class="btn o" type="button" data-rs${S.some(s=>s.value)?'':' disabled'}>Сбросить</button><button class="btn" type="button" data-x>Показать ${cn.textContent}</button>`;
 b.onclick=()=>{const d=sheet(`<h2 class="h3">Подобрать</h2><div class="fsh">${body()}</div><div class="fsb">${foot()}</div>`,'fs2');$('.shb',d).onclick=e=>{const c=e.target.closest('[data-n],[data-rs]');if(!c)return;if('rs'in c.dataset)S.forEach(s=>s.value='');else{const s=S.find(x=>x.name===c.dataset.n);s.value=c.getAttribute('aria-pressed')==='true'?'':c.dataset.v}S[0].onchange();nn();const y=$('.fsh',d).scrollTop;$('.fsh',d).innerHTML=body();$('.fsh',d).scrollTop=y;$('.fsb',d).innerHTML=foot()}};
 S.forEach(s=>s.addEventListener('change',nn));$('.rst',fl).addEventListener('click',nn);nn()});

/* клавиатура открыта — нижние кнопки не мешают. Судим по видимой высоте, а не по курсору: на Android клавиатуру закрывают кнопкой «Назад», курсор остаётся в поле, а кнопка заказа должна вернуться */
if(window.visualViewport&&matchMedia('(pointer:coarse)').matches){const V=visualViewport,h=()=>V.height*V.scale,ed=()=>!!D.activeElement?.matches('input:not([type=radio],[type=checkbox],[type=range],[type=file],[type=date]),textarea');let M=0;const f=()=>H.classList.toggle('kb',ed()&&h()<M*.75);
 V.addEventListener('resize',()=>{M=ed()?Math.max(M,h()):h();f()});D.addEventListener('focusin',()=>{M=Math.max(M,h());f()});D.addEventListener('focusout',f)}

/* ---- Яндекс Метрика: грузится, только если в настройках есть номер счётчика и человек не против ---- */
if(C.ym){const CK='cmd-ck',run=()=>{window.ym=window.ym||function(){(ym.a=ym.a||[]).push(arguments)};ym.l=+new Date;const s=D.createElement('script');s.async=true;s.src='https://mc.yandex.ru/metrika/tag.js';D.head.append(s);ym(C.ym,'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false})},v=load(CK,null);
 if(v===1)run();else if(v===null){const e=D.createElement('div');e.className='ck';e.setAttribute('role','region');e.setAttribute('aria-label','Файлы cookie');e.innerHTML=`<p>Считаем посещения Яндекс${NB}Метрикой, для этого нужны файлы cookie. <a class="more" href="/cakemyday-preview/politika/">Подробнее</a></p><div><button class="btn" type="button" data-v="1">Хорошо</button><button class="btn o" type="button" data-v="0">Не нужно</button></div>`;D.body.append(e);e.addEventListener('click',x=>{const b=x.target.closest('[data-v]');if(!b)return;save(CK,+b.dataset.v);e.remove();if(b.dataset.v==='1')run()})}}

})();
