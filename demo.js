/* Показ. Заявка никуда не уходит: вместо отправки рисуем, как её увидит менеджер в Telegram.
   В боевой сборке этого файла нет. Адрес с ?sboy показывает, что будет, если отправить не удалось. */
(()=>{
const NB='\u00a0',e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rub=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,NB)+NB+'₽';
const pl=(n,a)=>{const m=n%100,d=n%10;return a[m>10&&m<20?2:d===1?0:d>1&&d<5?1:2]};
const MO=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const small=p=>new Promise(ok=>{const i=new Image();i.onload=()=>{const k=Math.min(1,220/Math.min(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.7))};i.onerror=()=>ok('');i.src=p.u});
const cena=o=>o.price?(o.from?'от ':o.ap?'примерно ':'')+rub(o.price):'цена по запросу';
const itogo=a=>{const s=a.reduce((x,o)=>x+(o.price||0),0);return(a.some(o=>o.from||!o.price)?'от ':a.some(o=>o.ap)?'примерно ':'')+rub(s)};
const otkuda=s=>{const u=['utm_source','utm_medium','utm_campaign','utm_term'].map(k=>s[k]).filter(Boolean);if(u.length)return u.join(', ');if(s.yclid)return'Яндекс Директ';let h='';try{h=new URL(s.ref).hostname.replace(/^www\./,'')}catch(x){}if(!h)return'напрямую';for(const[k,v]of[['yandex','поиск Яндекса'],['ya.ru','поиск Яндекса'],['google','поиск Google'],['vk.com','ВКонтакте'],['t.me','Telegram'],['2gis','2ГИС']])if(h.includes(k))return v;return h};
window.CMD_DEMO=async(p,L)=>{
 const t=await Promise.all([...L.map(small),new Promise(r=>setTimeout(r,900))]);t.pop();
 if(/[?&]sboy/.test(location.search))return{ok:false,error:'server'};
 const d=new Date(),dd=x=>String(x).padStart(2,'0');let n=7;try{n=+(sessionStorage.getItem('cmd-n')||6)+1;sessionStorage.setItem('cmd-n',n)}catch(x){}
 const no=dd(d.getDate())+dd(d.getMonth()+1)+'-'+dd(n),a=p.items||[],o=[];
 o.push({order:'🎂',photo:'📷',ask:'💬'}[p.kind]+` <b>${{order:'Заказ',photo:'Торт по фото',ask:'Вопрос'}[p.kind]} № ${no}</b>`,'👤 '+e(p.name),'📞 +'+p.phone.replace(/\D/g,''),`Ответить: <b>${{tg:'Telegram',wa:'WhatsApp',max:'MAX',call:'звонок'}[p.via]}</b>`);
 if(a.length){o.push('');a.forEach((i,k)=>{o.push((a.length>1?k+1+'. ':'')+(i.url?`<a href="${e(i.url)}">${e(i.name)}</a>`:`<b>${e(i.name)}</b>`)+(i.n?` (№${i.n})`:''));const x=[(i.w||'')+(i.w&&i.g?` на ${i.g}`:''),i.fill,i.text,i.note].filter(Boolean);if(x.length)o.push(e(x.join(', ')));o.push(cena(i))});if(a.length>1)o.push(`<b>Итого ${itogo(a)}</b> без доставки`)}
 if(p.kind==='photo'){o.push('');if(p.guests)o.push('👥 '+e(p.guests));if(p.est)o.push('На сайте показали: '+e(p.est))}
 o.push('');
 if(p.date){const[y,m,q]=p.date.split('-').map(Number),k=Math.round((Date.UTC(y,m-1,q)-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);o.push(`📅 <b>${q} ${MO[m-1]}</b>, ${k===0?'сегодня':k===1?'завтра':`через ${k} ${pl(k,['день','дня','дней'])}`}`)}else if(p.kind!=='ask')o.push('📅 дата не указана');
 if(p.kind==='order')o.push(p.how==='self'?'🏠 Самовывоз'+(p.time?', '+e(p.time):''):'🚚 Доставка'+(p.adr?': '+e(p.adr):', адрес не указан')+(p.time?', '+e(p.time):''));
 if(p.com)o.push('✏️ '+e(p.com));if(L.length)o.push('📎 Картинок: '+L.length);
 o.push('',`<i>Откуда: ${e(otkuda(p.src||{}))}</i>`);
 const k=['Telegram','WhatsApp'];if(p.via!=='tg')k.reverse();
 return{ok:true,no,sent:['tg'],pic:L.length,picbad:0,demo:`<div class="tgc"><header>Cake My Day · Заявки <i>${dd(d.getHours())}:${dd(d.getMinutes())}</i></header><div class="tgm">${t.filter(Boolean).length?`<div class="tgp">${t.filter(Boolean).map(x=>`<img src="${x}" alt="">`).join('')}</div>`:''}${o.join('\n')}</div><div class="tgk"><span>${k[0]}</span><span>${k[1]}</span></div><p class="tgn">Проба: заявка никуда не ушла. Так её увидит менеджер в${NB}Telegram.</p></div>`}};
})();
