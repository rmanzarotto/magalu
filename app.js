const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],larga=()=>innerWidth>=1000,Q=new URLSearchParams(location.search);
const ZERO=()=>({vin:'',lig:false,tem:['fone','cafeteira'],fase:2,kit:{soundbar:0,suporte:0,cabo:0},sac:[],pt:3200,acum:4500,conv:1000,cred:0,usaPt:false,pag:'pix',ult:null,filtro:'tudo',av:'tudo',lidos:{},papo:[],busca:'',naLoja:false,cod:'',coderr:'',dados:{prod:1,end:true,sug:true},letra:false,calmo:false,gar:false,troca:false,mot:null,dia:null,inst:false,hor:0,liga:false});
let anda=null;
let S=ZERO(),rota='vinculo',arg=null,folha=null,volta=null;
const LIGA=()=>{if(!S.lig){S.lig=true;S.tem.includes('tv')||S.tem.splice(2,0,'tv')}};
const parado=()=>S.calmo||matchMedia('(prefers-reduced-motion:reduce)').matches||Q.has('calmo');
const diz=t=>{const f=$('#fala');f.textContent='';setTimeout(()=>f.textContent=t,40)};
const ABAS=[['casa','house','Início'],['compras','receipt','Compras'],['ler','qr-code','Ler nota'],['pontos','coins','Pontos'],['conta','user','Conta']];
const PAI={caminho:'casa',item:'compras',kit:'casa',vitrine:'casa',sacola:'casa',pagar:'casa',avisos:'casa',ajuda:'conta',dados:'conta',balcao:'conta'};
const guarda=()=>{try{sessionStorage.conecta=JSON.stringify(S)}catch(e){}};

function pinta(manter){
  clearTimeout(anda);
  const d=TELAS[rota](arg),rolo=$('#rolo'),y=manter?rolo.scrollTop:0,cx=manter&&$('.corpo')?$('.corpo').scrollTop:0,nv=ABAS.some(a=>a[0]===rota)?rota:PAI[rota],n=AVISOS.filter(a=>!S.lidos[a.id]).length;
  document.body.className=`r-${rota}${d.limpo?' limpo':''}${d.escuro?' escuro':''}${d.tinta?' tinta-'+d.tinta:''}${d.cena?' com-cena':''}${d.pe?' com-pe':''}${S.letra?' letra':''}${parado()?' calmo':''}`;
  const mais=`${rota!=='avisos'?`<button class="ico" data-vai="avisos" aria-label="Avisos, ${n} novos">${ic('bell')}${n?`<i>${n}</i>`:''}</button>`:''}<button class="ico" data-vai="sacola" aria-label="Sacola, ${S.sac.length} produtos">${ic('bag')}${S.sac.length?`<i>${S.sac.length}</i>`:''}</button>`;
  $('#topo').innerHTML=d.limpo?'':(larga()?`<button class="marca" data-vai="casa" aria-label="Início">${logo()}</button><nav aria-label="Principal">${ABAS.filter(a=>a[0]!=='ler').map(a=>`<button data-vai="${a[0]}" ${nv===a[0]?'aria-current="page"':''}>${a[2]}</button>`).join('')}</nav>${d.casa?'<h1 class="so-leitor">Início</h1>':''}<button class="proc" data-vai="vitrine">${ic('magnifying-glass')}Buscar produto</button><button class="ler-g" data-faz="outra">${ic('qr-code')}Ler nota</button>`:d.volta?`<button class="ico" data-faz="volta" aria-label="Voltar">${ic('arrow-left')}</button><h1 class="tt">${d.t}</h1>`:d.casa?`<h1 class="so-leitor">Início</h1><button class="onde" data-vai="dados">${ic('map-pin')}<span><small>Oi, Carla. Entregar em</small><b>Rua das Flores, 123</b></span></button>`:`<h1 class="tt">${d.t}</h1>`)+mais+(d.casa&&!larga()?`<button class="proc" data-vai="vitrine">${ic('magnifying-glass')}Buscar produto</button>`:'')+toldo('#FFC800','#FFB300',18);
  rolo.innerHTML=(d.cena?`<div class="cena">${d.cena}</div>`:'')+`<div class="corpo">${larga()&&!d.limpo&&!d.casa?`<div class="cab-d">${d.volta?`<button class="ico" data-faz="volta" aria-label="Voltar">${ic('arrow-left')}</button>`:''}<h1>${d.t}</h1></div>`:''}${d.corpo}</div>`+(d.pe?`<div class="pe">${d.pe}</div>`:'');
  $('#abas').innerHTML=d.limpo?'':ABAS.map(a=>a[0]==='ler'?`<button class="ler" data-faz="outra"><i>${ic(a[1])}</i><span>${a[2]}</span></button>`:`<button data-vai="${a[0]}" ${nv===a[0]?'aria-current="page"':''}>${ic(a[1])}<span>${a[2]}</span></button>`).join('');
  /* o rodape de compra mora fora da area que rola */
  $$('#app>.pe').forEach(e=>e.remove());const pe=$('.pe',rolo);if(pe&&!larga())$('#app').insertBefore(pe,$('#abas'));
  rolo.scrollTop=y;if(cx)$('.corpo').scrollTop=cx;
  if(rota==='vinculo')ligaVinc();if(rota==='caminho')ligaRota();if(rota==='pontos')ligaCartao();if(rota==='casa')ligaOf();document.title=(d.t||(d.casa?'Início':'Magalu Conecta'))+' · Estudo de caso';guarda();
}
/* pontinhos da vitrine de ofertas acompanham o dedo */
function ligaOf(){const o=$('#ofs'),p=$$('.pon i');if(!o)return;o.onscroll=()=>{const m=o.scrollWidth-o.clientWidth,k=m>0?Math.round(o.scrollLeft/m*(p.length-1)):0;p.forEach((e,i)=>e.classList.toggle('on',i===k))}}
const hashDe=(r,a,f)=>'#/'+r+(a?'/'+a:'')+(f?'/'+f:'');
function vai(h,troca){let [r,a,f]=h.replace(/^#?\/?/,'').split('/');if(!TELAS[r])r='casa';if(r!=='item'){f=a;a=null}if(!['vinculo','codigo'].includes(r)&&!(r==='dados'))LIGA();
  const muda=()=>{fecha(true);rota=r;arg=a;pinta();if(f&&FOLHAS[f])abre(f,a||'tv',true);else if(!troca)$('#rolo').focus({preventScroll:true})};
  const p=(history.state?.p||0)+(troca?0:1);history[troca?'replaceState':'pushState']({r,a,p},'',hashDe(r,a));
  if(!troca&&document.startViewTransition&&!parado()&&!document.hidden){document.startViewTransition(muda)}else muda();}
const volt=()=>{if((history.state?.p||0)>0)history.back();else vai(PAI[rota]||'casa',true)};
addEventListener('popstate',e=>{const [,r,a]=location.hash.split('/');if(folha){fecha(true);if((r||'vinculo')===rota)return}rota=TELAS[r]?r:'vinculo';arg=rota==='item'?a:null;pinta()});

let foco=null;
function abre(k,a,semHist){const f=FOLHAS[k](a);foco=foco||document.activeElement;const nova=!folha;folha={k,a};$('#folha').innerHTML=`<div class="fo-t"><span class="puxa" aria-hidden="true"></span><h2 id="folha-t" tabindex="-1">${f[0]}</h2><button class="ico" data-fecha aria-label="Fechar">${ic('x')}</button></div><div class="fo-c">${f[1]}</div>`;
  $('#folha').hidden=$('#veu').hidden=false;$('#folha').style.transform='';if(nova){$('#folha').classList.remove('entra');void $('#folha').offsetWidth;$('#folha').classList.add('entra');history.pushState({...history.state,p:(history.state?.p||0)+1,f:1},'',location.hash);$('#folha-t').focus({preventScroll:true})}['#topo','#rolo','#abas'].forEach(s=>$(s).inert=true)}
function fecha(jaVoltou){if(!folha)return;folha=null;$('#folha').hidden=$('#veu').hidden=true;['#topo','#rolo','#abas'].forEach(s=>$(s).inert=false);const q=foco;foco=null;if(q&&document.contains(q))q.focus({preventScroll:true});if(!jaVoltou)history.back()}
const reabre=()=>{const y=$('.fo-c').scrollTop,at=document.activeElement?.dataset,ks=at&&Object.keys(at)[0],kv=ks&&at[ks];abre(folha.k,folha.a);$('.fo-c').scrollTop=y;if(ks){const e=$$('#folha button,#folha input').find(b=>b.dataset[ks]===kv);(e||$('#folha-t')).focus({preventScroll:true})}};
const refaz=()=>{const a=document.activeElement,ds=a&&a.dataset?Object.entries(a.dataset)[0]:null;pinta(true);if(ds){const e=$$('#app button,#app input').find(b=>b.dataset[ds[0]]===ds[1]);if(e)e.focus({preventScroll:true})}};

/* Vinculo: a nota sobe para baixo do toldo */
function ligaVinc(){const c=$('#vnota');if(!c||S.vin==='ok')return;let y0,dy=0,on=false,mv=0;
  const poe=()=>c.style.transform=`translateY(${dy}px)`,meta=()=>c.offsetHeight*.42;
  const junta=()=>{if(c.dataset.foi)return;c.dataset.foi=1;c.classList.add('solta');dy=-c.offsetHeight-90;poe();$('.vk').classList.add('achou');navigator.vibrate?.(18);clearTimeout(anda);anda=setTimeout(()=>{S.vin='ok';if(rota==='vinculo'){pinta();diz('Compra encontrada: TV 55 polegadas, 30 de outubro.')}},parado()?60:620)};
  c.onpointerdown=e=>{if(e.button)return;on=true;mv=0;y0=e.clientY-dy;c.setPointerCapture(e.pointerId);c.classList.remove('solta')};
  c.onpointermove=e=>{if(!on)return;dy=e.clientY-y0;if(dy>0)dy*=.25;mv++;poe();if(-dy>meta()){on=false;junta()}};
  c.onpointerup=c.onpointercancel=()=>{if(!on)return;on=false;c.classList.add('solta');dy=0;poe()};
  c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();junta()}};ligaVinc.junta=junta;}

/* Entrega: o caminhao anda pelo caminho, com o dedo, o teclado ou as etapas */
let tR=null;
function ligaRota(){const c=$('#cam'),r=$('#feito-r'),sv=$('#mapa');if(!c)return;const L=r.getTotalLength(),pos=t=>{const p=r.getPointAtLength(t*L);c.setAttribute('transform',`translate(${p.x} ${p.y})`);r.setAttribute('stroke-dasharray',t+' 2');tR=t},perto=t=>PT_ROTA.reduce((a,v,i)=>Math.abs(v-t)<Math.abs(PT_ROTA[a]-t)?i:a,0),fim=PT_ROTA[S.fase];
  const leva=(de,ate,ms,ok)=>{if(parado()||Math.abs(de-ate)<.004){pos(ate);ok&&ok();return}const t0=performance.now();const q=n=>{if(!c.isConnected)return;const k=Math.min(1,(n-t0)/ms),e=1-Math.pow(1-k,3);pos(de+(ate-de)*e);k<1?requestAnimationFrame(q):ok&&ok()};requestAnimationFrame(q)};
  tR===null?leva(Math.max(0,fim-.3),fim,900):leva(tR,fim,500);
  const muda=i=>{if(i===S.fase)return leva(tR,PT_ROTA[i],250);S.fase=i;refaz();$('#cam').focus({preventScroll:true});diz(ETAPAS[i].t)};
  let on=false;c.onpointerdown=e=>{if(e.button)return;on=true;c.setPointerCapture(e.pointerId)};
  c.onpointermove=e=>{if(!on)return;const m=sv.getScreenCTM(),x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d;let b=0,bd=1e9;for(let k=0;k<=80;k++){const p=r.getPointAtLength(k/80*L),d=(p.x-x)**2+(p.y-y)**2;if(d<bd){bd=d;b=k/80}}if(Math.abs(b-tR)<.45)pos(b)};
  c.onpointerup=c.onpointercancel=()=>{if(!on)return;on=false;muda(perto(tR))};
  c.onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();muda(Math.max(0,Math.min(3,S.fase+d)))}}}
/* Cartao: inclina com o dedo ou o mouse */
function ligaCartao(){const a=$('#carteira'),c=$('.ct-c');if(!a||parado())return;a.onpointermove=e=>{const r=a.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*26}deg) rotateX(${-y*20}deg) translate(${x*14}px,${y*10}px)`};a.onpointerleave=a.onpointerup=()=>c.style.transform=''}

const FAZ={
 avaliar:()=>vai('item/tv'),
 volta:volt,aproxima:()=>ligaVinc.junta?.(),confirma:()=>vai('dados'),nao:()=>{S.vin='';pinta()},depois:()=>vai('casa'),
 codigo:()=>{const v=($('#cod').value||'').replace(/\D/g,'');S.cod=$('#cod').value;if(v==='551986'){S.coderr='';S.vin='ok';vai('vinculo')}else{S.coderr=v.length<6?'O código tem 6 números.':'Não achamos essa nota. Confira os números ou peça ajuda na loja.';pinta();$('#cod').focus()}},
 dados:()=>{if(S.lig)volt();else vai('casa')},desfaz:()=>{const b=$('[data-faz=desfaz]');if(!b.dataset.sim){b.dataset.sim=1;b.innerHTML=ic('warning')+'Toque de novo para tirar';diz('Toque de novo para tirar a compra do app');return}S=ZERO();vai('vinculo')},
 levar:()=>{KIT.forEach(i=>{if(S.kit[i]&&!S.sac.includes(i)&&!S.tem.includes(i))S.sac.push(i)});vai('sacola')},limpa:()=>{S.busca='';S.naLoja=false;pinta()},
 paga:()=>{const s=somaSac(),k=[...S.sac],antes=S.acum;S.ult={c:s.c,g:s.g,k,pag:S.pag};if(S.usaPt)S.pt-=Math.round(s.p*100);S.pt+=s.g;S.acum+=s.g;S.ult.ouro=antes<5000&&S.acum>=5000;k.forEach(i=>{P[i].o='app';P[i].novo=1;P[i].q='4 nov';P[i].loc='Pelo app'});if(S.pag!=='loja')S.tem.push(...k);S.sac=[];S.kit={soundbar:0,suporte:0,cabo:0};S.usaPt=false;S.conv=Math.min(1000,S.pt);vai('feito')},
 converte:()=>{S.cred+=S.conv/100;S.pt-=S.conv;S.conv=Math.min(1000,Math.floor(S.pt/100)*100);pinta(true);diz('Troca feita')},outra:()=>{S.vin='';vai('vinculo')},mudar:()=>abre('horario'),
 copia:()=>{navigator.clipboard?.writeText('551986').catch(()=>{});$('[data-faz=copia]').innerHTML=ic('check')+'<span>Número copiado</span>';diz('Número copiado')},troca:()=>{S.troca=true;reabre()},destroca:()=>{S.troca=false;S.mot=null;reabre()},instala:()=>{S.inst=!S.inst;reabre()},liga:()=>{S.liga=!S.liga;reabre()},zera:()=>{S=ZERO();for(const i of ['soundbar','suporte','cabo','luminaria','poltrona','mesinha']){delete P[i].o;delete P[i].novo}vai('vinculo')}};

document.addEventListener('click',e=>{const b=e.target.closest('button,[data-fecha]');if(e.target.id==='veu')return fecha();if(!b||b.disabled)return;const d=b.dataset,na=!!b.closest('#folha');
 if('fecha' in d)return fecha();
 if(d.vai){const [r,a,f]=d.vai.split('/');return f&&rota==='item'&&arg===a?abre(f,a):vai(d.vai)}
 if(d.faz)return FAZ[d.faz]();if(d.folha)return abre(d.folha,d.arg);
 if(d.fase!==undefined){S.fase=+d.fase;refaz();return diz(ETAPAS[S.fase].t)}
 if(d.peca){S.kit[d.peca]=!S.kit[d.peca];return refaz()}
 if(d.sac){const i=S.sac.indexOf(d.sac);i<0?S.sac.push(d.sac):S.sac.splice(i,1);diz(P[d.sac].n+(i<0?' na sacola':' fora da sacola'));if(na)reabre();return refaz2(na)}
 if(d.tira){S.sac=S.sac.filter(i=>i!==d.tira);return refaz()}
 if(d.corr!==undefined){S.naLoja=d.corr==='loja';S.busca=S.naLoja?'':d.corr;return vai('vitrine')}if(d.chip!==undefined){S.busca=d.chip;return refaz()}if(d.pag){S.pag=d.pag;return refaz()}if(d.filtro){S.filtro=d.filtro;return refaz()}if(d.av){S.av=d.av;return refaz()}
 if(d.aviso){S.lidos[d.aviso]=1;return vai(AVISOS.find(a=>a.id==d.aviso).v)}
 if(d.papo){S.papo.push(d.papo);refaz();const p=$('#papo').lastElementChild;p.scrollIntoView({block:'center',behavior:parado()?'auto':'smooth'});return}
 for(const [k,v] of [['mot','mot'],['dia','dia'],['hor','hor']])if(d[k]!==undefined){S[v]=+d[k];if(k==='dia')S.inst=false;return reabre()}});
const refaz2=na=>{if(na){const f=folha;['#rolo'].forEach(s=>$(s).inert=false);pinta(true);$('#rolo').inert=true;folha=f}else refaz()};
document.addEventListener('change',e=>{const k=e.target.dataset?.chave;if(!k)return;const v=e.target.checked;if(k in S.dados)S.dados[k]=v;else S[k]=v;guarda();if(k==='letra'||k==='calmo'||k==='usaPt'||k==='naLoja')refaz()});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='conv'){S.conv=+t.value;$('#cv-p').textContent=PT(S.conv);$('#cv-r').textContent=R$(S.conv/100);t.style.setProperty('--v',(S.conv-100)/((+t.max-100)||1)*100+'%')}
 if(t.id==='busca'){S.busca=t.value;const p=t.selectionStart;pinta(true);const n=$('#busca');n.focus();try{n.setSelectionRange(p,p)}catch(_){}}
 if(t.id==='cod'){const v=t.value.replace(/\D/g,'').slice(0,6);t.value=v.length>3?v.slice(0,3)+' '+v.slice(3):v;S.cod=t.value}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&folha)fecha();if(e.key==='Enter'&&e.target.id==='cod')FAZ.codigo();
 if(e.key==='Tab'&&folha){const f=$$('#folha button:not([disabled]),#folha input'),a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||document.activeElement.id==='folha-t')){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
/* puxar a folha para baixo; o X faz o mesmo */
{const f=$('#folha');let y0=null,d=0;f.addEventListener('pointerdown',e=>{if(larga()||e.target.closest('button')||!e.target.closest('.fo-t'))return;y0=e.clientY;d=0;f.setPointerCapture(e.pointerId)});f.addEventListener('pointermove',e=>{if(y0===null)return;d=Math.max(0,e.clientY-y0);f.style.transform=`translateY(${d}px)`});const s=()=>{if(y0===null)return;y0=null;d>90?fecha():f.style.transform=''};f.addEventListener('pointerup',s);f.addEventListener('pointercancel',s)}
/* menu preso: so rola o que pode rolar, sem elastico */
{let x0=0,y0=0;const rol=(e,ey)=>{for(let n=e;n&&n!==document.body;n=n.parentElement){const c=getComputedStyle(n);if(ey?/(auto|scroll)/.test(c.overflowY)&&n.scrollHeight>n.clientHeight+1:/(auto|scroll)/.test(c.overflowX)&&n.scrollWidth>n.clientWidth+1)return n}return null};
 addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 document.addEventListener('touchmove',e=>{if(e.touches.length>1||(visualViewport&&visualViewport.scale>1.01)||e.target.closest('input[type=range]'))return;if(e.target.closest('#vnota,.fo-t,#cam'))return e.preventDefault();const dx=e.touches[0].clientX-x0,dy=e.touches[0].clientY-y0,ey=Math.abs(dy)>=Math.abs(dx),r=rol(e.target,ey);if(!r)return e.preventDefault();if(ey&&((dy>0&&r.scrollTop<=0)||(dy<0&&r.scrollTop>=r.scrollHeight-r.clientHeight-1)))e.preventDefault()},{passive:false})}
/* teclado aberto: o app encolhe e o menu sai da frente */
const mede=()=>{const v=visualViewport,h=v&&v.scale<1.05?v.height:innerHeight,dig=/^(text|search|tel)$/.test(document.activeElement?.type||'');document.documentElement.style.setProperty('--h',h+'px');document.documentElement.classList.toggle('tecla',dig&&h<520&&!larga());if(dig)scrollTo(0,0)};
visualViewport?.addEventListener('resize',mede);addEventListener('focusin',()=>setTimeout(mede,60));addEventListener('focusout',()=>setTimeout(mede,60));
let lg=larga(),lw=innerWidth;addEventListener('resize',()=>{mede();if(lg!==larga()){lg=larga();pinta(true)}else if(rota!=='codigo'&&rota!=='vitrine'&&Math.abs(lw-innerWidth)>60){lw=innerWidth;pinta(true)}});
mede();try{if(!Q.has('novo')&&sessionStorage.conecta){S={...ZERO(),...JSON.parse(sessionStorage.conecta)};S.tem.forEach(i=>{if(!P[i].o){P[i].o='app';P[i].novo=1;P[i].q='4 nov';P[i].loc='Pelo app'}})}}catch(e){}
if(Q.has('s'))try{const j=JSON.parse(Q.get('s'));S={...S,...j};(j.novos||[]).forEach(i=>{S.tem.includes(i)||S.tem.push(i);P[i].o='app';P[i].q='4 nov';P[i].novo=1;P[i].loc='Pelo app'})}catch(e){console.error(e)}
vai(location.hash||'vinculo',true);
if(Q.has('rola'))$('#rolo').scrollTop=+Q.get('rola');
window.APP={get S(){return S},set S(v){S=v},vai,pinta,abre,fecha,ZERO,get folha(){return folha},get rota(){return rota}};window.GLOW=1;
