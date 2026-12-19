/* BALKAN DEV DAYS 2027 — «Три трека — три ветки».
   Программа нарисована как git-граф: ветки frontend / backend / ai, общие события — в main.
   Клик по докладу — cherry-pick в вашу ветку. Два доклада в одно время — конфликт, который нужно решить. */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=t=>{const el=$('#toast');el.textContent=t;el.classList.add('op');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('op'),2600)};

/* ── данные ── */
const TR={fe:['frontend','Зал A'],be:['backend','Зал B'],ai:['ai','Зал C']},TK=['fe','be','ai'];
const SP=[['Ана Јовановић','Staff Engineer, NORDA','fe','Строит дизайн-систему на 40 продуктов. Автор библиотеки компонентов с 12k звёзд.'],
 ['Дмитрий Орлов','Principal, cloudbit','be','10 лет в высоконагруженных системах. Мигрировал монолит на 300 сервисов — и частично обратно.'],
 ['Selin Kaya','ML Lead, Lumen.ai','ai','Обучает LLM для юридических документов на 9 языках.'],
 ['Марко Пејић','CTO, PAYDAN','be','Платёжная инфраструктура для Балкан: 2 млн транзакций в день.'],
 ['Ирина Белова','Frontend Lead, Kraken Labs','fe','Перформанс-инженер. Ускорила загрузку маркетплейса в 3 раза.'],
 ['Luka Novak','Researcher','ai','Пишет про оценку качества AI-агентов и автоматические тесты для них.'],
 ['Никола Стојановић','DevRel, cloudbit','be','Ведёт крупнейший балканский подкаст о разработке.'],
 ['Олег Ким','Indie hacker','fe','Сделал шесть продуктов в одиночку, два из них приносят $40k MRR.']];
/* [день, начало, длительность (мин), название, спикер|null] */
const PR=[[0,'09:30',30,'Открытие и кофе',null],[0,'10:00',50,'Как мы строили дизайн-систему для 40 продуктов',0],[0,'10:00',50,'Event sourcing без боли',1],[0,'10:00',50,'LLM для юридических текстов',2],
 [0,'11:00',50,'Платежи на Балканах: архитектура',3],[0,'11:00',50,'Core Web Vitals в реальном мире',4],[0,'11:00',50,'Как тестировать AI-агентов',5],[0,'12:00',60,'Обед',null],
 [0,'13:00',50,'Подкаст в прямом эфире: ваш стек в 2027',6],[0,'13:00',50,'Промпты как код: ревью и версии',2],[0,'14:00',50,'Соло-продукт до $40k MRR',7],[0,'14:00',50,'Postgres как очередь: когда можно',1],[0,'15:00',60,'Lightning talks: 8 докладов по 5 минут',null],
 [1,'09:30',30,'Кофе и регистрация',null],[1,'10:00',80,'React Server Components: год в продакшене',4],[1,'10:00',80,'Наблюдаемость за один день',6],[1,'10:00',80,'RAG, который не врёт',5],[1,'11:30',80,'Микросервисы: путь обратно',1],[1,'11:30',80,'Анимации без jank',0],[1,'11:30',80,'Fine-tuning на маленьких данных',2],
 [1,'13:00',60,'Обед',null],[1,'14:00',80,'Панель: найм инженеров на Балканах',3],[1,'15:30',90,'Закрытие и afterparty',null]]
 .map((r,i)=>{const[h,m]=r[1].split(':').map(Number),s=h*60+m;return{i,d:r[0],t:r[1],s,e:s+r[2],h:r[3],sp:r[4],k:r[4]===null?'main':SP[r[4]][2]}});
const hm=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return(h>>>0).toString(16).padStart(8,'0').slice(0,7)};
PR.forEach(p=>p.hs=hash(p.h+p.d));

/* билеты: цена по «релизам» */
const WAVES=[['v1','Early bird','до 31 декабря',Date.UTC(2026,11,31,23)],['v2','Волна 2','до 28 февраля',Date.UTC(2027,1,28,23)],['v3','Волна 3','до 30 апреля',Date.UTC(2027,3,30,23)],['door','На входе','+40%',Infinity]];
const TIX=[['Standard',[69,89,109,129],['Все доклады трёх треков','Кофе-брейки и обед','Субтитры в приложении'],64],
 ['Pro',[119,149,179,199],['Всё из Standard','Записи всех докладов','Afterparty','Мерч-пак'],38,1],
 ['Business',[240,290,340,390],['Всё из Pro','Бейдж с названием компании','Закрытый ужин со спикерами','Счёт для компании'],21]];
const now=Date.now(),W=WAVES.findIndex(w=>now<=w[3]);
$('#heroBuy').textContent=`Купить билет от €${TIX[0][1][W]}`;

/* ── моя ветка ── */
const KEY='bdd27-branch';
let mine=new Set();try{(JSON.parse(localStorage.getItem(KEY))||[]).forEach(i=>PR[i]&&PR[i].sp!==null&&mine.add(i))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify([...mine]))}catch(e){}};
const plural=(n,f)=>f[n%10===1&&n%100!==11?0:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?1:2];
const talksW=n=>`${n} ${plural(n,['доклад','доклада','докладов'])}`;
function conflicts(){const by={};mine.forEach(i=>{const p=PR[i];const k=p.d+'|'+p.s;(by[k]=by[k]||[]).push(i)});return Object.values(by).filter(a=>a.length>1)}
function toggle(i,from){
  const p=PR[i];if(p.sp===null)return;
  if(mine.has(i)){mine.delete(i);toast(`Убрали из ветки: «${p.h}»`)}
  else{mine.add(i);const c=conflicts().find(a=>a.includes(i));toast(c?`Конфликт в ${p.t}: два доклада сразу. Решите в программе.`:`В ветке: «${p.h}»`)}
  save();sync();
}
function sync(){
  const n=mine.size;$('#mineN').textContent=n;$('#pgN').textContent=`в ветке ${talksW(n)}`;
  $('#ics').disabled=n===0;$('#ics').title=n?'':'Сначала выберите доклады';
  $('#bMine').textContent=n?`в ветке ${talksW(n)}`:'ветка пока пустая';
  $$('#spG [data-i]').forEach(b=>b.setAttribute('aria-pressed',mine.has(+b.dataset.i)));
  renderProg();
}

/* ── программа: строки и граф ── */
let day=0;const L=$('#pgL'),S=$('#pgSvg');
function renderProg(){
  const only=$('#only').checked,rows=PR.filter(p=>p.d===day&&(!only||p.sp===null||mine.has(p.i)));
  const conf=conflicts().filter(a=>PR[a[0]].d===day);
  let h='';
  rows.forEach((p,k)=>{
    if(p.sp===null){h+=`<li class="row mrg k-main" data-r="${p.i}"><div><span class="hs"><b>${p.t}</b>${p.hs}</span><span class="tt">${esc(p.h)}<span class="who">все ветки в main, до ${hm(p.e)}</span></span></div></li>`}
    else{const s=SP[p.sp],on=mine.has(p.i);
      h+=`<li class="row k-${p.k}${on?' on':''}" data-r="${p.i}"><button type="button" data-i="${p.i}" aria-pressed="${on}"><span class="hs"><b>${p.t}–${hm(p.e)}</b>${p.hs}</span><span class="tt"><span class="tn">${esc(p.h)}</span><span class="who">${esc(s[0])}, ${esc(s[1])}</span></span><span class="st"><span>${TR[p.k][0]}, ${TR[p.k][1]}</span><span class="pk">${on?'в ветке ✓':'+ в ветку'}</span></span></button></li>`}
    const nx=rows[k+1];
    if(!nx||nx.s!==p.s){const c=conf.find(a=>PR[a[0]].s===p.s);
      if(c)h+=`<li class="conf"><div><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; конфликт: ${p.t}, ${talksW(c.length)} одновременно</code>Вы не сможете быть в двух залах сразу. Оставьте один:<div class="ch">${c.map(i=>`<button type="button" data-keep="${i}" data-grp="${c.join(',')}">${esc(PR[i].h)}</button>`).join('')}</div></div></li>`}
  });
  if(only&&!rows.some(p=>p.sp!==null))h+=`<li class="pg-empty">В этот день в вашей ветке пока пусто. Снимите галочку «Только моя ветка» и выберите доклады.</li>`;
  L.innerHTML=h;
  requestAnimationFrame(graph);
}
function graph(){
  const mob=innerWidth<900,gw=mob?96:168,X={main:mob?12:18,fe:mob?34:54,be:mob?56:90,ai:mob?78:126},XM=mob?90:158;
  const top=L.getBoundingClientRect().top;
  const items=[...L.querySelectorAll('.row')].map(li=>{const p=PR[+li.dataset.r],b=li.getBoundingClientRect();return{p,y:b.top-top+(li.classList.contains('mrg')?b.height/2:Math.min(34,b.height/2))}});
  const H=L.getBoundingClientRect().height;S.setAttribute('viewBox',`0 0 ${gw} ${H}`);S.style.height=H+'px';
  if(!items.length){S.innerHTML='';return}
  const merges=items.filter(o=>o.p.sp===null).map(o=>o.y);
  const y0=-10,y1=H+10,bounds=[y0,...merges,y1];
  const talksIn=(a,b)=>items.some(o=>o.p.sp!==null&&o.y>a&&o.y<b);
  let s=`<path class="rail" stroke="var(--ink)" d="M${X.main} ${talksIn(y0,merges[0]??y1)?y0:items[0].y} V${talksIn(merges[merges.length-1]??y0,y1)?y1:items[items.length-1].y}"/>`;
  TK.forEach(k=>{let d='';for(let j=0;j<bounds.length-1;j++){const a=bounds[j],b=bounds[j+1];if(b-a<40||!talksIn(a,b))continue;
      const isA=j>0,isB=j+1<bounds.length-1;const sa=isA?a:a,sb=b;
      d+=isA?`M${X.main} ${sa} C${X.main} ${sa+26} ${X[k]} ${sa+8} ${X[k]} ${sa+34} `:`M${X[k]} ${sa} `;
      d+=isB?`L${X[k]} ${sb-34} C${X[k]} ${sb-8} ${X.main} ${sb-26} ${X.main} ${sb} `:`L${X[k]} ${sb} `}
    s+=`<path class="rail" stroke="var(--${k})" d="${d}"/>`});
  const picked=items.filter(o=>o.p.sp!==null&&mine.has(o.p.i));
  if(picked.length){const ya=picked[0].y,yb=picked[picked.length-1].y;
    s+=`<path class="mine" d="M${XM} ${ya} V${yb}"/>`;
    picked.forEach(o=>{s+=`<path class="cp" d="M${XM} ${o.y} C${XM-14} ${o.y} ${X[o.p.k]+20} ${o.y} ${X[o.p.k]+9} ${o.y}"/><circle cx="${XM}" cy="${o.y}" r="5" fill="var(--ink)"/>`})}
  items.forEach(o=>{const p=o.p;
    if(p.sp===null)s+=`<circle cx="${X.main}" cy="${o.y}" r="${mob?9:11}" fill="var(--ink)"/><circle cx="${X.main}" cy="${o.y}" r="${mob?3.5:4}" fill="var(--bg)"/>`;
    else{const on=mine.has(p.i);s+=`<circle cx="${X[p.k]}" cy="${o.y}" r="${mob?7:9}" fill="${on?`var(--${p.k})`:'var(--bg)'}" stroke="var(--${p.k})" stroke-width="${mob?3.5:4.5}"/>`}});
  S.innerHTML=s;
}
L.addEventListener('click',e=>{
  const k=e.target.closest('[data-keep]');if(k){const keep=+k.dataset.keep;k.dataset.grp.split(',').map(Number).forEach(i=>{if(i!==keep)mine.delete(i)});save();toast(`Конфликт решён: «${PR[keep].h}»`);sync();
    const b=L.querySelector(`button[data-i="${keep}"]`);b&&b.focus({preventScroll:true});return}
  const b=e.target.closest('button[data-i]');if(!b)return;const i=+b.dataset.i;toggle(i);const nb=L.querySelector(`button[data-i="${i}"]`);nb&&nb.focus({preventScroll:true})});
$$('.days button').forEach((b,k)=>b.addEventListener('click',()=>{day=k;$$('.days button').forEach((x,j)=>x.setAttribute('aria-selected',j===k));L.setAttribute('aria-labelledby','d'+k);renderProg()}));
$('.days').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const n=day?0:1;$('#d'+n).click();$('#d'+n).focus()});
$('#only').addEventListener('change',renderProg);
$('#mineTop').addEventListener('click',()=>{if(mine.size){$('#only').checked=true;const d=PR[[...mine][0]].d;if(d!==day)$('#d'+d).click();else renderProg()}});

/* календарь .ics (время Белграда в мае: UTC+2) */
$('#ics').addEventListener('click',()=>{
  const z=(d,m)=>{const t=new Date(Date.UTC(2027,4,15+d,0,m-120));return t.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'')};
  const ev=[...mine].map(i=>PR[i]).sort((a,b)=>a.d-b.d||a.s-b.s).map(p=>['BEGIN:VEVENT',`UID:bdd27-${p.hs}@bdd.example`,`DTSTAMP:${z(0,0)}`,`DTSTART:${z(p.d,p.s)}`,`DTEND:${z(p.d,p.e)}`,
    `SUMMARY:${p.h.replace(/[,;]/g,'\\$&')}`,`LOCATION:Sava Centar\\, ${TR[p.k][1]}\\, Белград`,`DESCRIPTION:${SP[p.sp][0]}\\, ${TR[p.k][0]}`,'END:VEVENT'].join('\r\n'));
  const txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Balkan Dev Days//RU',...ev,'END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/calendar'}));a.download='bdd27-моя-ветка.ics';document.body.appendChild(a);a.click();a.remove();
  toast(`Скачали ${talksW(mine.size)} в календарь`);
});

/* ── спикеры ── */
$('#spG').innerHTML=SP.map((s,i)=>`<article class="spk k-${s[2]}"><img src="img/sp${i+1}.webp" alt="${esc(s[0])}" loading="lazy" width="1000" height="1000"><h3>${esc(s[0])}</h3><p class="rl">${esc(s[1])}</p><p class="bio">${esc(s[3])}</p>
 <ul>${PR.filter(p=>p.sp===i).map(p=>`<li><button type="button" data-i="${p.i}" aria-pressed="false" class="k-${p.k}"><i aria-hidden="true"></i><span>${esc(p.h)}<small>${p.d?'16':'15'} мая, ${p.t}, ${TR[p.k][1]}</small></span></button></li>`).join('')}</ul></article>`).join('');
$('#spG').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)toggle(+b.dataset.i)});

/* ── релизы и билеты ── */
$('#rel').innerHTML=WAVES.map((w,k)=>`<div class="${k<W?'past':k===W?'now':''}"><b>${w[0]} ${w[1]}${k===W?'<span class="head">HEAD</span>':''}</b><span>${k<W?'закрыт':w[2]}</span></div>`).join('');
let tier=0;
$('#txG').insertAdjacentHTML('afterbegin',TIX.map((t,k)=>{const p=t[1][W],nx=t[1][W+1];return`<article class="tk${t[4]?' hot':''}"><h3>${t[0]}</h3><p class="pr">€${p}</p><p class="nx">${nx?`в следующем релизе €${nx}`:'дороже уже не будет'}</p><ul>${t[2].map(x=>`<li>${x}</li>`).join('')}</ul><p class="left">осталось ${t[3]} ${plural(t[3],['место','места','мест'])}</p><button class="btn" type="button" data-t="${k}">Выбрать ${t[0]}</button></article>`}).join(''));
function qr(str){let h=2166136261;for(const c of str)h=Math.imul(h^c.charCodeAt(0),16777619);const rnd=()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return(h>>>0)/4294967296};
  let s='<rect width="21" height="21" fill="#fff"/>';const fin=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#121417"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#121417"/>`;
  for(let y=0;y<21;y++)for(let x=0;x<21;x++){if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;if(rnd()<.5)s+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#121417"/>`}
  return s+fin(0,0)+fin(14,0)+fin(0,14)}
function badge(){const nm=$('#nmI').value.trim();$('#bNm').textContent=nm||'Ваше имя';$('#bTr').textContent=TIX[tier][0];$('#bQr').innerHTML=qr((nm||'guest')+tier);
  $('#bdB').textContent=`Оформить ${TIX[tier][0]} за €${TIX[tier][1][W]}`}
$('#txG').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;tier=+b.dataset.t;badge();$('#bdOk').hidden=true;$('#nmI').focus({preventScroll:true});
  $('.bd-w').scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})});
$('#nmI').addEventListener('input',badge);
$('#bdF').addEventListener('submit',e=>{e.preventDefault();const nm=$('#nmI').value.trim(),em=$('#emI').value.trim(),E=$('#bdE');
  if(!nm){E.textContent='Напишите имя — его напечатаем на бейдже.';E.hidden=false;$('#nmI').focus();return}
  if(!/^\S+@\S+\.\S+$/.test(em)){E.textContent='Нужна почта: на неё придёт билет с QR-кодом.';E.hidden=false;$('#emI').focus();return}
  E.hidden=true;const ok=$('#bdOk');ok.hidden=false;
  ok.textContent=`${nm}, билет ${TIX[tier][0]} оформлен. Письмо с QR-кодом пришло бы на ${em}${mine.size?`, а в нём — ваша ветка из ${talksW(mine.size)}`:''}. Это демо: оплата не списывается.`;ok.focus?.()});
badge();

/* ── обратный отсчёт до релиза ── */
const T0=Date.UTC(2027,4,15,7,0,0),cd=$('#cd');
const tick=()=>{let s=Math.max(0,Math.floor((T0-Date.now())/1000));const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;
  cd.textContent=`${d} ${plural(d,['день','дня','дней'])} ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(x).padStart(2,'0')}`};
tick();setInterval(tick,1000);

/* длины линий для прорисовки графа на первом экране */
$$('#hgSvg .r').forEach(p=>p.style.setProperty('--l',Math.ceil(p.getTotalLength())));

let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(graph,120)});
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>graph());
sync();
})();
