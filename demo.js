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
/* те же подписи, что в podrobno() на сервере */
const polya=(p,i,pics)=>{const o=[],q=(k,v)=>v&&o.push(k+': '+e(v)),t=(i.text||'').match(/^(надпись|имя и возраст):? (.+)$/s);
 q(/\d\s*к?г$/.test(i.w||'')?'Вес':'Количество',(i.w||'')+(i.w&&i.g?` на ${i.g}`:''));q('Начинка',(i.fill||'').replace(/^начинка /,'').replace(/^начинку посоветуйте$/,'просят посоветовать').replace(/^цвет начинки скажу в переписке$/,'цвет скажут в переписке'));
 if(t)q(t[1]==='надпись'?'Надпись':'Имя и возраст',t[2]);q(i.n===500?'Цвет':'Пожелания',i.note);if(i.pic)o.push(pics?'Картинка: своя, приложена'+(p.kind==='order'?' к заказу':''):'⚠️ Обещали свою картинку, но не приложили');if(p.kind==='order')q('Цена',i.price?cena(i):'по запросу');return o};
window.CMD_DEMO=async(p,L)=>{
 const t=await Promise.all([...L.map(small),new Promise(r=>setTimeout(r,900))]);t.pop();
 if(/[?&]sboy/.test(location.search))return{ok:false,error:'server'};
 const d=new Date(),dd=x=>String(x).padStart(2,'0');let n=7;try{n=+(sessionStorage.getItem('cmd-n')||6)+1;sessionStorage.setItem('cmd-n',n)}catch(x){}
 const no=dd(d.getDate())+dd(d.getMonth()+1)+'-'+dd(n),a=p.items||[],o=[];
 o.push({order:'🎂',photo:'📷',ask:'💬'}[p.kind]+` <b>${{order:'Заказ',photo:'Торт по фото',ask:'Вопрос'}[p.kind]} № ${no}</b>`,'👤 '+e(p.name),'📞 +'+p.phone.replace(/\D/g,''),`Ответить: <b>${p.via==='msg'?'сообщением':'звонком'}</b>`);
 if(a.length){o.push('');a.forEach((i,k)=>{if(k)o.push('');o.push((a.length>1?k+1+'. ':'')+(p.kind==='ask'?'Спрашивают про ':'')+`<a href="${e(i.url)}"><b>№ ${i.n} · ${e(i.name)}</b></a>`,...polya(p,i,L.length))});if(a.length>1)o.push('');if(a.length>1)o.push(`<b>Итого ${itogo(a)}</b> без доставки`)}
 if(p.kind==='photo'){o.push('','<b>Торт по картинке покупателя</b>, в каталоге такого нет');if(p.guests)o.push('Гости: '+e(p.guests));if(p.est)o.push('На сайте показали примерно: '+e(p.est).replace(/(\d) (?=\d{3})/g,'$1'+NB));if(!L.length)o.push('⚠️ Картинку не приложили, есть только описание')}
 o.push('');
 if(p.date){const[y,m,q]=p.date.split('-').map(Number),k=Math.round((Date.UTC(y,m-1,q)-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);o.push(`📅 <b>${q} ${MO[m-1]}</b>, ${k===0?'сегодня':k===1?'завтра':`через ${k} ${pl(k,['день','дня','дней'])}`}`)}else if(p.kind!=='ask')o.push('📅 дата не указана');
 if(p.kind==='order')o.push(p.how==='self'?'🏠 Самовывоз'+(p.time?', '+e(p.time):''):'🚚 Доставка'+(p.adr?': '+e(p.adr):', адрес не указан')+(p.time?', '+e(p.time):''));
 if(p.com)o.push('✏️ '+e(p.com));if(L.length)o.push('📎 '+(L.length>1?'Картинки покупателя: '+L.length:'Картинка покупателя')+', следующим сообщением');
 o.push('',`<i>Откуда: ${e(otkuda(p.src||{}))}</i>`);
 const pk=a.filter(i=>i.pic&&i.n),podp=`Картинка покупателя · ${{order:'Заказ',photo:'Торт по фото',ask:'Вопрос'}[p.kind]} № ${no}${pk.length===1?' · торт № '+pk[0].n:''}`;
 const k=['Telegram','WhatsApp'];if(p.via!=='msg')k.reverse();
 return{ok:true,no,sent:['tg'],pic:L.length,picbad:0,demo:`<div class="tgc"><header>Cake My Day · Заявки <i>${dd(d.getHours())}:${dd(d.getMinutes())}</i></header><div class="tgm">${o.join('<br>')}</div><div class="tgk"><span>${k[0]}</span><span>${k[1]}</span></div>${t.filter(Boolean).length?`<div class="tgm"><div class="tgp">${t.filter(Boolean).map(x=>`<img src="${x}" alt="">`).join('')}</div>${podp}</div>`:''}<p class="tgn">Проба: заявка никуда не ушла. Так её увидит менеджер в${NB}Telegram.</p></div>`}};
})();
