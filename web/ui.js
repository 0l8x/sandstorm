(()=>{
const q=id=>document.getElementById(id),mk=(h)=>{const d=document.createElement('div');d.innerHTML=h;document.body.appendChild(d.firstElementChild)};
const nb=q('nb');nb.innerHTML=[1,2,3,4,5].map(n=>`<option value="${2*n-1}">${n} ضد ${n}</option>`).join('');nb.value='9';
const ok=[];['SMG','AR','Sniper'].forEach(c=>ok.push(...W.map((w,i)=>[w,i]).filter(x=>x[0].c==c).slice(0,2).map(x=>x[1])));
const st=document.createElement('style');st.textContent=`#opk,#omi,#omail,#motd,#pstat,#rkc,.cd:has(#rkc),.cd:has(#lgn),.wc[data-a^="w|"]${ok.map(i=>`:not([data-a="w|${i}"])`).join('')}{display:none!important}
#chb{position:absolute;right:16px;bottom:16px;z-index:5;padding:14px 22px!important;font-size:18px}
.pop{position:fixed;inset:0;z-index:99999;background:#0c0905f2;color:#f3e4c4;display:none;overflow:auto;padding:20px;direction:rtl;font-family:system-ui}
.pop button{background:#2c2114;color:#f8ead0;border:1px solid #c9973f;border-radius:4px;padding:10px 18px;font-weight:800;margin:4px}.pop button.on{background:#e8901c;color:#1c1204}
.cards{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}.cards button{width:170px}.cards img{width:100%}
.row{display:flex;gap:12px;align-items:center;max-width:620px;margin:14px auto}.row span{width:170px}.row input{flex:1}
#ch{font-size:0!important;width:4px;height:4px;border-radius:50%;background:var(--xc,#5f5);box-shadow:0 -10px 0 -1px var(--xc,#5f5),0 10px 0 -1px var(--xc,#5f5),10px 0 0 -1px var(--xc,#5f5),-10px 0 0 -1px var(--xc,#5f5),0 0 2px 1px #000}`;document.head.appendChild(st);
const fix=()=>{const a=q('w1'),b=q('w2');if(!ok.includes(+a.value))a.value=ok[2];if(!ok.includes(+b.value))b.value=ok[0];SL=[+a.value,+b.value,5]};
q('go').addEventListener('click',fix,true);setTimeout(fix,500);
mk('<button id="chb">👤 الشخصيات</button>');q('menu').appendChild(q('chb'));
mk('<div class="pop" id="chp"></div>');
const show=()=>{q('chp').style.display='block';q('chp').innerHTML='<div class="cards">'+CHARS.map(([k,n])=>`<button data-k="${k}" class="${SEL()==k?'on':''}"><img src="assets/sk/${k}.png"><br>${n}<br>${SEL()==k?'✔ متجهزة':'تجهيز'}</button>`).join('')+'</div><button data-x="1">رجوع</button>';hero()};
const hero=()=>{const h=q('hero');if(h){const s='assets/sk/'+SEL()+'.png';if(!h.src.endsWith(s))h.src=s}};setInterval(hero,700);
q('chb').onclick=show;q('chp').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x){q('chp').style.display='none';return}localStorage.setItem('ssch',b.dataset.k);show()};
let c={ms:S.ms||1,ts:S.ts||1,ads:1,xc:'#55ff55'};try{Object.assign(c,JSON.parse(localStorage.getItem('sscfg')))}catch(e){}
const apply=()=>{Object.assign(S,{ms:+c.ms,ts:+c.ts,ads:+c.ads});document.documentElement.style.setProperty('--xc',c.xc)};apply();setTimeout(apply,1500);
mk('<div class="pop" id="stp"></div>');
const R=(k,n)=>`<label class="row"><span>${n}</span><input type="range" min="0.2" max="3" step="0.05" value="${c[k]}" data-k="${k}"><b>${(+c[k]).toFixed(2)}</b></label>`;
let tab=0;const draw=()=>{q('stp').innerHTML='<div style="text-align:center">'+['الحساسية','علامة التصويب'].map((t,i)=>`<button data-t="${i}" class="${tab==i?'on':''}">${t}</button>`).join('')+'<button data-x="1">✕</button></div>'+(tab?'<div class="row">'+['#55ff55','#ffffff','#ff4444','#ffd400','#00e5ff'].map(x=>`<button data-c="${x}" style="background:${x};width:48px;height:48px" class="${c.xc==x?'on':''}"></button>`).join('')+'</div>':R('ms','الماوس')+R('ts','اللمس')+R('ads','أثناء التصويب (ADS)'))};
q('os').addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();q('stp').style.display='block';draw()},true);
const save=()=>{localStorage.setItem('sscfg',JSON.stringify(c));apply()};
q('stp').oninput=e=>{c[e.target.dataset.k]=e.target.value;e.target.nextSibling.textContent=(+e.target.value).toFixed(2);save()};
q('stp').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x){q('stp').style.display='none';return}if(b.dataset.t)tab=+b.dataset.t;if(b.dataset.c){c.xc=b.dataset.c;save()}draw()};
})();
(()=>{const q=id=>document.getElementById(id),el=(css)=>{const d=document.createElement('div');d.style.cssText=css;document.body.appendChild(d);return d};
const sc=el('position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:50;font:800 18px system-ui;color:#fff;background:#000a;border:1px solid #c9973f;padding:4px 16px;display:none;pointer-events:none;direction:rtl');
const end=el('position:fixed;inset:0;z-index:99998;background:#0c0905ee;color:#ffd58a;font:900 34px system-ui;display:none;flex-direction:column;align-items:center;justify-content:center;gap:24px');
const LIMIT=30;let ref=null,alive=new Map(),a=0,b=0,pd=0,over=0;
setInterval(()=>{const on=!online&&bots.length&&q('menu').offsetParent===null;sc.style.display=on?'block':'none';
 const zm=zoom&&W[P.w]&&W[P.w].c!='Sniper',c=q('ch');if(c){c.style.background=zm?'#f22':'';c.style.boxShadow=zm?'0 0 6px 2px #f22':''}
 if(!on||over)return;
 if(ref!==bots[0]){ref=bots[0];alive=new Map();a=b=0;pd=P.d}
 for(const x of bots){const l=x.hp>0;if(alive.get(x)&&!l){x.team===0?b++:a++}alive.set(x,l)}
 if(P.d>pd){b+=P.d-pd;pd=P.d}
 sc.textContent=`فريقك ${a}  —  ${b} العدو  (الهدف ${LIMIT})`;
 if(a>=LIMIT||b>=LIMIT){over=1;end.style.display='flex';end.innerHTML=`<div>${a>b?'🏆 فريقك كسب':'خسرتوا الجولة'}</div><div>${a} - ${b}</div><button style="font:800 20px system-ui;padding:14px 30px;background:#e8901c;border:0">القائمة الرئيسية</button>`;end.querySelector('button').onclick=()=>location.reload();if(document.exitPointerLock)document.exitPointerLock()}
},150)})();
