/* BALKAN DEV DAYS v2 */
(()=>{
const {$,$$,reduce,fine}=Kit;Kit.hold=!reduce;
const toast=t=>{const el=$('#toast');el.textContent=t;el.classList.add('op');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('op'),2400)};

/* ── данные ── */
const TR={fe:['Frontend','#22D3EE'],be:['Backend','#A3E635'],ai:['AI / ML','#F472B6']};const TK=Object.keys(TR);
const SP=[['Ана Јовановић','Staff Engineer, NORDA','fe','Строит дизайн-систему на 40 продуктов. Автор библиотеки компонентов с 12k звёзд.'],['Дмитрий Орлов','Principal, cloudbit','be','10 лет в высоконагруженных системах. Мигрировал монолит на 300 сервисов — и частично обратно.'],['Selin Kaya','ML Lead, Lumen.ai','ai','Обучает LLM для юридических документов на 9 языках.'],['Марко Пејић','CTO, PAYDAN','be','Платёжная инфраструктура для Балкан: 2 млн транзакций в день.'],
 ['Ирина Белова','Frontend Lead, Kraken Labs','fe','Перформанс-инженер. Ускорила загрузку маркетплейса в 3 раза.'],['Luka Novak','Researcher','ai','Пишет про оценку качества AI-агентов и автоматические тесты для них.'],['Никола Стојановић','DevRel, cloudbit','be','Ведёт крупнейший балканский подкаст о разработке.'],['Олег Ким','Indie hacker','fe','Сделал 6 продуктов в одиночку, два из них приносят $40k MRR.']];
/* [день, начало, длительность (мин), название, спикер|null, дорожка|null] */
const PR=[[0,'09:30',30,'Открытие и кофе',null],[0,'10:00',50,'Как мы строили дизайн-систему для 40 продуктов',0],[0,'10:00',50,'Event sourcing без боли',1],[0,'10:00',50,'LLM для юридических текстов',2],
 [0,'11:00',50,'Платежи на Балканах: архитектура',3],[0,'11:00',50,'Core Web Vitals в реальном мире',4],[0,'11:00',50,'Как тестировать AI-агентов',5],[0,'12:00',60,'Обед',null],
 [0,'13:00',50,'Подкаст в прямом эфире: ваш стек в 2027',6],[0,'13:00',50,'Промпты как код: ревью и версии',2],[0,'14:00',50,'Соло-продукт до $40k MRR',7],[0,'14:00',50,'Postgres как очередь: когда можно',1],[0,'15:00',60,'Lightning talks · 8 докладов по 5 минут',null],
 [1,'10:00',80,'React Server Components: год в продакшене',4],[1,'10:00',80,'Наблюдаемость за 1 день',6],[1,'10:00',80,'RAG, который не врёт',5],[1,'11:30',80,'Микросервисы: путь обратно',1],[1,'11:30',80,'Анимации без jank',0],[1,'11:30',80,'Fine-tuning на маленьких данных',2],
 [1,'13:00',60,'Обед',null],[1,'14:00',80,'Панель: найм инженеров на Балканах',3],[1,'15:30',90,'Закрытие и afterparty',null]].map((r,i)=>{const [h,m]=r[1].split(':').map(Number);return {i,d:r[0],t:r[1],s:h*60+m,len:r[2],h:r[3],sp:r[4],k:r[4]===null?null:SP[r[4]][2]}});
const TX=[['Standard',89,129,['Доступ ко всем докладам','Кофе-брейки и обед','Мобильное приложение'],64],['Pro',149,199,['Всё из Standard','Записи всех докладов','Afterparty','Мерч-пак'],38,1],['Business',290,390,['Всё из Pro','Именной бейдж компании','Закрытый нетворкинг со спикерами','Счёт для компании'],21]];

/* ── QR-узор (декоративный) ── */
function qr(str){let h=2166136261;for(const c of str)h=Math.imul(h^c.charCodeAt(0),16777619);const rnd=()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return (h>>>0)/4294967296};
  let s='<rect width="21" height="21" fill="#F4F3FF"/>';const fin=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#09080F"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#F4F3FF"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#09080F"/>`;
  for(let y=0;y<21;y++)for(let x=0;x<21;x++){if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;if(rnd()<.5)s+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#09080F"/>`}
  return s+fin(0,0)+fin(14,0)+fin(0,14)}
const badge={name:'',tier:'Standard'};
function badgeDraw(){$('#bnm').textContent=badge.name||'Ваше имя';$('#btr').textContent=badge.tier;$('#bqr').innerHTML=qr((badge.name||'guest')+badge.tier)}
$('#nmI').addEventListener('input',e=>{badge.name=e.target.value.trim();badgeDraw();kick(.6)});badgeDraw();

/* ── обратный отсчёт ── */
const T0=Date.UTC(2027,4,15,7,0,0);
function cd(){let s=Math.max(0,Math.floor((T0-Date.now())/1000));const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];$$('#cd b').forEach((b,i)=>{const t=String(v[i]).padStart(i?2:1,'0');if(b.textContent!==t)b.textContent=t})}
cd();setInterval(cd,1000);

/* ── спикеры ── */
$('#spg').innerHTML=SP.map((s,i)=>`<button class="sp" type="button" data-i="${i}" style="--tc:${TR[s[2]][1]}" data-cur="Доклады"><div class="ph"><img src="img/sp${i+1}.webp" alt="${s[0]}" loading="lazy"><span class="trk">${TR[s[2]][0]}</span><i>↗</i></div><b>${s[0]}</b><span>${s[1]}</span></button>`).join('');
const ov=$('#ov'),md=$('#md'),ms=$('#ms'),ck=$('#ck');
function openL(el){el.classList.add('op');ov.classList.add('op');Kit.stop()}
function closeAll(){[md,ms,ck].forEach(x=>x.classList.remove('op'));ov.classList.remove('op');Kit.start()}
ov.addEventListener('click',closeAll);addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#spg').addEventListener('click',e=>{const b=e.target.closest('.sp');if(!b)return;const i=+b.dataset.i,s=SP[i],L=PR.filter(p=>p.sp===i);
  md.style.setProperty('--tc',TR[s[2]][1]);
  md.innerHTML=`<button class="x" type="button" aria-label="Закрыть">✕</button><div class="ph"><img src="img/sp${i+1}.webp" alt="${s[0]}"></div><div class="in"><span class="trk" style="background:${TR[s[2]][1]};align-self:flex-start">${TR[s[2]][0]}</span><h3>${s[0]}</h3><p style="color:var(--mut)">${s[1]}</p><p>${s[3]}</p><div class="tl2">${L.map(p=>`<div><small>${p.d?'16':'15'} мая · ${p.t} · Зал ${'ABC'[TK.indexOf(p.k)]}</small>${p.h}</div>`).join('')}</div><button class="btn" type="button" data-addall="${i}">★ Добавить в моё расписание</button></div>`;
  openL(md);if(!reduce)gsap.from('#md .in > *',{y:20,opacity:0,duration:.6,stagger:.05,ease:'expo.out',delay:.1})});
md.addEventListener('click',e=>{if(e.target.closest('.x'))closeAll();const a=e.target.closest('[data-addall]');if(a){PR.filter(p=>p.sp===+a.dataset.addall).forEach(p=>mine.add(p.i));myUpd();toast('Доклады добавлены в «Моё расписание»');closeAll()}});

/* ── программа ── */
const off=new Set(),mine=new Set();
$('#prf').innerHTML=Object.entries(TR).map(([k,[n,c]])=>`<button type="button" data-k="${k}"><i style="background:${c}"></i>${n}</button>`).join('');
const D0=[570,600],D1=[960,1020];/* начало/конец дней в минутах */
let PX=4.2,TLW=0;
const xOf=(d,m)=>d?((D1[0]-D0[0])+90+(m-D0[1]))*PX:(m-D0[0])*PX;
function tlBuild(){PX=innerWidth<=900?2.7:4.2;const tl=$('#tl'),W=(xOf(1,D1[1])+60);TLW=W;tl.style.width=W+'px';
  const tw=$('.tlw').clientHeight,lh=(tw-64)/3-10;
  let h='<div class="tax">';for(let d=0;d<2;d++)for(let m=d?600:570;m<=D1[d];m+=30)h+=`<span style="left:${xOf(d,m)}px">${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}</span>`;h+='</div>';
  h+=`<div class="dy" style="left:${xOf(0,D1[0])+10}px;width:${90*PX-20}px">16 мая</div>`;
  PR.forEach(p=>{const x=xOf(p.d,p.s),w=p.len*PX-10;if(p.k===null){h+=`<div class="ses all" data-i="${p.i}" style="left:${x}px;width:${w}px;top:44px;bottom:0"><span class="t">${p.t}</span><h3>${p.h}</h3></div>`;return}
    const li=TK.indexOf(p.k),sp=SP[p.sp];h+=`<div class="ses${off.has(p.k)?' off':''}" data-i="${p.i}" style="--tc:${TR[p.k][1]};left:${x}px;width:${w}px;top:${44+li*(lh+10)}px;bottom:auto;height:${lh}px"><span class="t">${p.t} · Зал ${'ABC'[li]}</span><h3>${p.h}</h3><p>${sp[0]}</p><button class="star${mine.has(p.i)?' on':''}" type="button" data-s="${p.i}" aria-label="В моё расписание">${mine.has(p.i)?'★':'☆'}</button></div>`});
  tl.innerHTML=h}
$('#prf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;off.has(k)?off.delete(k):off.add(k);b.classList.toggle('off',off.has(k));$$('#tl .ses[style*="--tc"]').forEach(s=>s.classList.toggle('off',off.has(PR[+s.dataset.i].k)))});
$('#tl').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const i=+b.dataset.s;mine.has(i)?mine.delete(i):mine.add(i);b.classList.toggle('on',mine.has(i));b.textContent=mine.has(i)?'★':'☆';myUpd();
  if(!reduce)gsap.fromTo(b,{scale:1.5},{scale:1,duration:.5,ease:'back.out(3)'});toast(mine.has(i)?'Добавлено в «Моё расписание»':'Убрано из расписания')});
function myUpd(){$('#myN').textContent=mine.size;$$('#tl [data-s]').forEach(b=>{const on=mine.has(+b.dataset.s);b.classList.toggle('on',on);b.textContent=on?'★':'☆'});if(ms.classList.contains('op'))myDraw()}
function myDraw(){const L=[...mine].map(i=>PR[i]).sort((a,b)=>a.d-b.d||a.s-b.s);
  ms.innerHTML=`<div class="ms-h"><h3>Моё расписание</h3><button type="button" data-x aria-label="Закрыть">✕</button></div><div class="ms-l">${L.length?L.map((p,j)=>{const cf=L.some((q,k)=>k!==j&&q.d===p.d&&q.s<p.s+p.len&&p.s<q.s+q.len);return `<div class="it" style="--tc:${TR[p.k][1]}"><span class="t">${p.d?'16':'15'} мая<br>${p.t}</span><div><b>${p.h}</b><span>${SP[p.sp][0]} · Зал ${'ABC'[TK.indexOf(p.k)]}</span></div>${cf?'<span class="warn">⚠ пересекается с другим докладом</span>':''}<button type="button" data-rm="${p.i}" style="position:absolute;right:10px;top:10px;color:var(--mut)" aria-label="Убрать">✕</button></div>`}).join(''):'<p class="ms-e">Пока пусто. Нажмите ☆ на докладе в программе.</p>'}</div>`}
$('#myB').addEventListener('click',()=>{myDraw();openL(ms)});
ms.addEventListener('click',e=>{if(e.target.closest('[data-x]'))closeAll();const r=e.target.closest('[data-rm]');if(r){mine.delete(+r.dataset.rm);myUpd();myDraw()}});
tlBuild();

/* ── билеты и покупка ── */
$('#tkg').innerHTML=TX.map(([n,p,o,l,left,h],i)=>`<div class="tk${h?' hot':''}">${h?'<span class="trk" style="background:var(--be);position:absolute;right:22px;top:22px">Популярный</span>':''}<h3>${n}</h3><div class="p">€${p}<s>€${o}</s></div><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="lf">Осталось по этой цене: <b data-left="${i}">${left}</b>%<div class="bar"><i style="width:${left}%"></i></div></div><button class="btn" type="button" data-buy="${i}">Купить ${n}</button></div>`).join('');
const C={t:1,q:1,step:0};
function ckDraw(){const t=TX[C.t],sum=t[1]*C.q;
  if(C.step===1){ck.innerHTML=`<div class="ms-h"><h3>Готово</h3><button type="button" data-x aria-label="Закрыть">✕</button></div><div class="ck-b"><p style="color:var(--mut)">Билет отправлен на ${C.em}. Бейдж наверху страницы уже с вашим именем.</p><div class="tic"><div class="a"><small>Balkan Dev Days 2027</small><b>${C.nm}</b><small>${t[0]} · ${C.q} шт · 15–16 мая</small><br><small>Заказ ${C.no}</small></div><div class="q"><svg viewBox="0 0 21 21" shape-rendering="crispEdges">${qr(C.nm+C.no)}</svg></div></div><button class="btn o" type="button" data-top>Посмотреть бейдж ↑</button></div>`;return}
  ck.innerHTML=`<div class="ms-h"><h3>Билет</h3><button type="button" data-x aria-label="Закрыть">✕</button></div><div class="ck-b">
   <div class="tp">${TX.map((x,i)=>`<button type="button" data-t="${i}"${i===C.t?' class="on"':''}><b>${x[0]}</b><small>€${x[1]}</small></button>`).join('')}</div>
   <div class="qn"><span>Количество</span><div><button type="button" data-q="-1" aria-label="Меньше">−</button><span>${C.q}</span><button type="button" data-q="1" aria-label="Больше">+</button></div></div>
   <input id="cN" placeholder="Имя и фамилия — для бейджа" value="${C.nm||badge.name||''}" autocomplete="name"><input id="cE" type="email" placeholder="E-mail для билета" value="${C.em||''}" autocomplete="email"><input id="cC" placeholder="Компания (необязательно)" value="${C.co||''}" autocomplete="organization">
   ${C.q>=5?'<p style="color:var(--be);font-size:14px">От 5 билетов — скидка 10% для команды</p>':''}</div>
   <div class="ck-f"><div class="tt"><small>Итого${C.q>=5?' · −10%':''}</small><span>€${Math.round(sum*(C.q>=5?.9:1))}</span></div><button class="btn" type="button" data-pay>Оплатить картой</button><p style="color:var(--mut);font-size:12px;text-align:center">Демо: оплата не проводится</p></div>`}
const keep=()=>{['cN','cE','cC'].forEach((k,j)=>{const el=$('#'+k);if(el)C[['nm','em','co'][j]]=el.value.trim()})};
$('#tkg').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b)return;C.t=+b.dataset.buy;C.step=0;ckDraw();openL(ck)});
ck.addEventListener('click',e=>{const t=e.target;if(t.closest('[data-x]')){closeAll();return}
  if(t.closest('[data-top]')){closeAll();Kit.scrollTo(0);setTimeout(()=>kick(1),900);return}
  const tb=t.closest('[data-t]');if(tb){keep();C.t=+tb.dataset.t;ckDraw();return}
  const q=t.closest('[data-q]');if(q){keep();C.q=Math.max(1,Math.min(20,C.q+ +q.dataset.q));ckDraw();return}
  if(t.closest('[data-pay]')){keep();const bn=C.nm.length<2,be=!/^\S+@\S+\.\S+$/.test(C.em);$('#cN').classList.toggle('err',bn);$('#cE').classList.toggle('err',be);if(bn||be){toast('Проверьте имя и e-mail');return}
    C.no='BDD-'+(1e4+Math.floor(Math.random()*9e4));badge.name=C.nm;badge.tier=TX[C.t][0];$('#nmI').value=C.nm;if(C.co)$('#bco').textContent=C.co;badgeDraw();
    const l=$(`[data-left="${C.t}"]`);l.textContent=Math.max(1,+l.textContent-1);C.step=1;ckDraw();toast('Билет куплен — до встречи в Белграде!')}});

/* ── бейдж: маятник ── */
const bw=$('#bw'),bdg=$('#bdg'),bin=$('.bdg-in',bdg),lny=$('.lny'),lp=$('#lny'),lp2=$('#lny2'),bgl=$('#bgl');
const B={a:0,w:0,drag:false,L:0,cx:0,py:-120};
function layout(){B.py=innerWidth<=900?-14:-120;const W=bw.clientWidth,H=bw.clientHeight;B.cx=W/2;const top=bdg.offsetTop;B.L=top-B.py;bdg.style.transformOrigin=`50% ${-B.L}px`;
  lny.setAttribute('viewBox',`0 ${B.py} ${W} ${H-B.py}`);lny.style.cssText=`left:0;top:${B.py}px;width:${W}px;height:${H-B.py}px;margin:0`}
function bdraw(){bdg.style.transform=`rotate(${B.a}rad)`;const ax=B.cx-Math.sin(B.a)*B.L,ay=B.py+Math.cos(B.a)*B.L;
  const d=`M${B.cx} ${B.py}Q${(B.cx+ax)/2+Math.sin(B.a)*20} ${(B.py+ay)/2} ${ax} ${ay+12}`;lp.setAttribute('d',d);lp2.setAttribute('d',d);
  bin.style.transform=`perspective(800px) rotateY(${B.a*-40}deg)`;bgl.style.transform=`translateX(${-60+B.a*-220}%)`}
function kick(v){B.w+=v*(Math.random()<.5?-1:1)}
layout();bdraw();addEventListener('resize',()=>{layout();bdraw()});
if(!reduce){
  let last=performance.now();
  gsap.ticker.add(()=>{const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;if(B.drag)return;B.w+=(-26*Math.sin(B.a)-1.6*B.w)*dt;B.a+=B.w*dt;bdraw()});
  let px=0,pt=0;
  bdg.addEventListener('pointerdown',e=>{B.drag=true;bdg.setPointerCapture(e.pointerId);px=e.clientX;pt=performance.now()});
  bdg.addEventListener('pointermove',e=>{if(!B.drag)return;const r=bw.getBoundingClientRect(),dx=e.clientX-r.left-B.cx,dy=e.clientY-r.top-B.py;const na=gsap.utils.clamp(-1.1,1.1,-Math.atan2(dx,Math.max(40,dy)));
    const now=performance.now();B.w=(na-B.a)/Math.max(.008,(now-pt)/1000)*.6;pt=now;B.a=na;bdraw()});
  const up=()=>{B.drag=false};bdg.addEventListener('pointerup',up);bdg.addEventListener('pointercancel',up);
  if(fine){let lx=null;$('.hero').addEventListener('mousemove',e=>{if(lx!==null&&!B.drag)B.w+=-(e.clientX-lx)*.0016;lx=e.clientX})}
}

/* ── галерея: тянется мышью ── */
const gal=$('#gal');let gx=0,gd=null;
const gmax=()=>Math.max(0,gal.scrollWidth-innerWidth);
const gset=reduce?(v=>gal.style.transform=`translateX(${v}px)`):gsap.quickTo(gal,'x',{duration:.8,ease:'power3'});
gal.addEventListener('pointerdown',e=>{gd={x:e.clientX,g:gx};gal.setPointerCapture(e.pointerId)});
gal.addEventListener('pointermove',e=>{if(!gd)return;gx=gsap.utils.clamp(-gmax(),0,gd.g+(e.clientX-gd.x));gset(gx)});
gal.addEventListener('pointerup',()=>gd=null);gal.addEventListener('pointercancel',()=>gd=null);

const pl=$('.pl');
if(reduce){pl.classList.add('off');return}

/* ── прелоадер ── */
Kit.stop();
$('#plt').innerHTML=['<b>$</b> npm run bdd27','› загружаем 40 докладов … <em>ok</em>','› собираем 3 трека … <em>ok</em>','› печатаем 1 200 бейджей … <em>ok</em>','<b>✓</b> ready in 1.2s — Белград, 15 мая'].map(x=>`<div>${x}</div>`).join('');
gsap.set('.hero h1 > span',{yPercent:110});
gsap.timeline({onComplete:()=>{pl.classList.add('off');Kit.start();Kit.release();intro()}})
 .to('#plt div',{opacity:1,duration:.05,stagger:.24})
 .to('#plt',{opacity:0,duration:.2},'+=.25')
 .fromTo('.pl-big',{opacity:0,scale:.8},{opacity:1,scale:1,duration:.5,ease:'expo.out'})
 .fromTo(pl,{clipPath:'inset(0% 0% 0% 0%)'},{clipPath:'inset(0% 0% 100% 0%)',duration:.9,ease:'expo.inOut'},'+=.2');
function intro(){gsap.set('.hero h1',{overflow:'hidden'});gsap.to('.hero h1 > span',{yPercent:0,duration:1.2,stagger:.08,ease:'expo.out',onComplete:()=>gsap.set('.hero h1',{overflow:'visible'})});
  gsap.from(['.hero .ey','.hero .ld','.h-b','.cd'],{y:30,opacity:0,duration:1,stagger:.08,ease:'expo.out',delay:.2});
  gsap.from(bdg,{y:-500,duration:1.4,ease:'bounce.out',delay:.3,onComplete:()=>kick(1.2)});gsap.from(lny,{opacity:0,duration:.6,delay:.3})}

Kit.ready(()=>{
  ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{const y=s.scroll();$('#hd').classList.toggle('sc',y>40);$('#hd').classList.toggle('hid',s.direction>0&&y>600)}});
  gsap.fromTo(gal,{x:0},{x:()=>-gmax()*.6,ease:'none',scrollTrigger:{trigger:'#was',start:'top bottom',end:'bottom top',scrub:true,invalidateOnRefresh:true,onUpdate:s=>{gx=-gmax()*.6*s.progress}}});
  gsap.from('.sp',{y:60,opacity:0,duration:1,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:'#spg',start:'top 85%'}});
  /* лента программы */
  const tl=$('#tl'),phl=$('#phl'),pht=$('#pht');let lastNow='';
  const st={x:0};
  gsap.to(st,{x:1,ease:'none',onUpdate:()=>{const vw=innerWidth,phX=phl.offsetLeft,start=phX-20,end=TLW-phX-60;const x=start-st.x*(start+end);tl.style.transform=`translateX(${x}px)`;
      const at=phX-x;let d=0,m;const d1=xOf(1,D0[1]);if(at>=d1){d=1;m=D0[1]+(at-d1)/PX}else{m=D0[0]+at/PX;if(m>D1[0])m=D1[0]}
      m=Math.round(m);pht.textContent=`${d?'16':'15'} мая · ${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
      const now=PR.filter(p=>p.d===d&&m>=p.s&&m<p.s+p.len).map(p=>p.i).join(',');if(now!==lastNow){lastNow=now;const set=new Set(now.split(',').map(Number));$$('#tl .ses').forEach(s=>s.classList.toggle('now',set.has(+s.dataset.i)&&now!==''))}},
    scrollTrigger:{trigger:'#prog',pin:true,start:'top top',end:()=>'+='+Math.max(innerHeight*2.5,TLW*.9),scrub:.5,invalidateOnRefresh:true,onRefresh:()=>{tlBuild();myUpd()}}});
  gsap.from('.tk',{y:60,opacity:0,duration:1.1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'#tkg',start:'top 85%'}});
  gsap.from('.pt-g div',{opacity:0,y:20,duration:.8,stagger:.06,scrollTrigger:{trigger:'.pt-g',start:'top 90%'}});
  ScrollTrigger.sort();ScrollTrigger.refresh();
});
})();
