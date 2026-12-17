let cur=-1,filter=-1,order=[],idx=0,done=JSON.parse(localStorage.getItem('ka2')||'{}');
const $=i=>document.getElementById(i);
function canon(s){s=s.toLowerCase().replace(/\s/g,'').replace(/[·*]/g,'').replace(/²/g,'^2').replace(/[−–]/g,'-').replace(/,/g,'.').replace(/^[a-z]=/,'');
const t=s.match(/[+-]?[^+-]+/g)||[];
return t.map(x=>{const m=x.match(/^([+-]?)(\d*\.?\d*)(.*)$/);let c=m[2]===''&&m[3]?'1':m[2];const r=m[3].includes('^')?m[3]:m[3].split('').sort().join('');return(m[1]==='-'?'-':'')+c+r}).sort().join('|')}
function ok(a,b){const na=Number(a.replace(',','.').replace(/[−–]/g,'-').replace(/\s/g,''));if(a.trim()!==''&&!isNaN(na)&&!isNaN(Number(b)))return na===Number(b);return canon(a)===canon(b)}
function build(){order=Q.map((q,i)=>i).filter(i=>filter<0||Q[i][0]===filter);idx=0;show()}
function show(){stats();if(!order.length)return;if(idx>=order.length){$('card').innerHTML='<h2>🎉 Geschafft!</h2><p>Du bist durch alle Fragen dieser Auswahl.</p><button onclick="build()">Nochmal</button>';return}
const i=order[idx];cur=i;$('card').innerHTML=`<div class="tag">Frage ${i+1} / 100 · ${T[Q[i][0]]}</div><h2>${Q[i][1]}</h2><input id="ans" autocomplete="off" placeholder="Deine Antwort"><div class="row"><button onclick="check()">Prüfen</button><button class="ghost" onclick="reveal()">Lösung</button><button class="ghost" onclick="next()">Weiter ›</button></div><div id="fb"></div>`;$('ans').focus();$('ans').onkeydown=e=>{if(e.key==='Enter')check()};
$('bar').style.width=(idx/order.length*100)+'%'}
function check(){const v=$('ans').value;if(!v.trim())return;if(ok(v,Q[cur][2])){done[cur]=1;localStorage.setItem('ka2',JSON.stringify(done));$('fb').className='good';$('fb').textContent='✅ Richtig!';stats();setTimeout(next,700)}else{$('fb').className='bad';$('fb').textContent='❌ Noch nicht – versuch es nochmal.'}}
function reveal(){$('fb').className='info';$('fb').textContent='Lösung: '+Q[cur][2].replace('-','−')}
function next(){idx++;show()}
function stats(){const n=Object.keys(done).length;$('score').textContent=n+' / 100 richtig';$('total').style.width=n+'%'}
function reset(){if(confirm('Fortschritt löschen?')){done={};localStorage.removeItem('ka2');build()}}
T.forEach((t,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=t;b.onclick=()=>{filter=i;chips();build()};$('chips').appendChild(b)});
function chips(){[...$('chips').children].forEach((b,i)=>b.classList.toggle('on',i===filter+1))}
$('all').onclick=()=>{filter=-1;chips();build()};
$('chips').prepend($('all'));chips();build();
