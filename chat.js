/* Spazio Zeno · barra «Chiedici qualcosa».
   Pillola di vetro in basso al centro; al clic si allarga, sopra compare la conversazione e sotto le scelte.
   Risposte scritte dallo studio: la domanda viene normalizzata, i refusi corretti sulle parole conosciute,
   vince l'argomento con più punti (frase intera = 3, parola = 1).
   «Inizia un progetto»: cosa serve → quando → due righe → nome → email → riepilogo → email già scritta.
   Durante le domande del progetto, una domanda del visitatore riceve risposta e poi si torna al punto.
   Tema: data-tema="scuro" sullo script per la home nera, chiaro di default. */
(function(){
var d=document,EMAIL='hello@spaziozeno.com',ANTEPRIMA=false;

/* ------------------------------------------------------------------ risposte */
var A=[
 {k:'servizi',ff:['cosa fate','di cosa vi occupate','che servizi','quali servizi','cosa offrite','cosa sapete fare','di cosa si occupa'],w:['servizi','servizio','occupate','offrite'],
  a:'Strategia di brand, web design, branding, product design e performance marketing. Partiamo dal brand e progettiamo il resto perché parli con una sola voce; poi lo facciamo crescere con il marketing. Quando serve, ci occupiamo anche delle foto.',
  s:['Come lavorate?','Inizia un progetto']},
 {k:'sito',ff:['sito web','sito internet','landing page','nuovo sito','rifare il sito','e commerce'],w:['sito','siti','website','web','landing','ecommerce','shop','wordpress','webflow','framer','restyling'],
  a:'Progettiamo siti su misura: struttura, testi insieme a te, design e sviluppo, pensati prima per il telefono e per farsi trovare su Google. Partiamo dal brand, così il sito racconta chi sei e non solo cosa vendi.',
  s:['Quanto costa un sito?','Quanto tempo serve?','Inizia un progetto']},
 {k:'brand',ff:['brand identity','identita visiva','immagine coordinata','nuovo logo','rifare il logo'],w:['logo','brand','branding','marchio','identita','palette','font','linee','guida','guidelines','packaging','biglietti'],
  a:'Per il branding disegniamo logo, colori, caratteri, stile delle immagini e tutte le applicazioni che ti servono, dal biglietto da visita all’insegna. Alla fine ricevi le linee guida per usarlo bene anche senza di noi.',
  s:['Fate anche la strategia?','Inizia un progetto']},
 {k:'strategia',ff:['strategia di brand','brand strategy','posizionamento','tone of voice','fate anche la strategia'],w:['strategia','posizionamento','naming','nome','valori','pubblico','target','concorrenti'],
  a:'La strategia viene prima di tutto: chi sei, a chi parli, cosa ti rende diverso dai concorrenti e con che tono parlarne. Ne esce un documento breve che guida tutto il resto, dal nome al sito.',
  s:['Come lavorate?','Inizia un progetto']},
 {k:'prodotto',ff:['product design','prodotto digitale','web app','app mobile','user experience','design system'],w:['app','applicazione','prodotto','software','gestionale','dashboard','piattaforma','ux','ui','saas','prototipo'],
  a:'Per i prodotti digitali (app, gestionali, piattaforme) progettiamo flussi, schermate e design system, con prototipi da provare prima di scrivere il codice. Lavoriamo anche a fianco del tuo team di sviluppo.',
  s:['Come lavorate?','Inizia un progetto']},
 {k:'foto',ff:['servizio fotografico','foto prodotto','foto dello studio'],w:['foto','fotografia','fotografie','shooting','fotografo','immagini','video','ritratti'],
  a:'Sì, quando un progetto ne ha bisogno: foto di prodotti, spazi e persone per il sito e i social, fatte insieme al resto così hanno lo stesso stile. È un servizio in più, non lo proponiamo da solo.',
  s:['Inizia un progetto']},
 {k:'marketing',ff:['performance marketing','google ads','meta ads','campagne pubblicitarie','sponsorizzate','social media'],w:['marketing','ads','campagne','campagna','pubblicita','sponsorizzate','social','instagram','facebook','linkedin','seo','vendite','visibilita'],
  a:'Con il performance marketing portiamo persone sul sito con campagne su Google e Meta, misurando cosa funziona e spostando il budget lì. Ha senso quando sito e brand sono pronti a convertire.',
  s:['Inizia un progetto']},
 {k:'prezzo',ff:['quanto costa','quanto costate','quanto viene','quanto chiedete','fare un preventivo'],w:['prezzo','prezzi','costo','costi','costa','preventivo','budget','tariffe','listino','euro','economico'],
  a:'Non abbiamo un listino: ogni progetto è diverso. Raccontaci cosa ti serve e ti mandiamo una proposta su misura, con fasi, tempi e costi chiari. Parliamone.',
  s:['Inizia un progetto','Quanto tempo serve?']},
 {k:'tempi',ff:['quanto tempo','quanto ci vuole','entro quando','in quanto tempo','quando potete iniziare'],w:['tempi','tempo','settimane','mesi','scadenza','urgente','presto','consegna','durata','subito'],
  a:'Dipende da cosa serve e da quanto materiale è già pronto. Dopo la prima chiacchierata ti diamo un calendario con le date di ogni fase. Se hai una scadenza, dillo subito: ci organizziamo su quella.',
  s:['Come lavorate?','Inizia un progetto']},
 {k:'metodo',ff:['come lavorate','come funziona','come si lavora','come procedete','da dove partite'],w:['metodo','processo','fasi','procedura','funziona','step','revisioni'],
  a:'In tre passi. Ascolto e strategia: capiamo chi sei e cosa ti serve. Design: progettiamo e ti mostriamo il lavoro passo per passo. Lancio e crescita: mettiamo tutto online e restiamo con te anche dopo.',
  s:['Quanto tempo serve?','Inizia un progetto']},
 {k:'dove',ff:['dove siete','dove si trova','dove vi trovo','venire in studio','passare in studio','un caffe'],w:['dove','indirizzo','sede','studio','zeno','brescia','naviglio','venire','passare','caffe','parcheggio','mappa'],
  a:'Siamo in Via Leonardo da Vinci 2, a San Zeno Naviglio, appena fuori Brescia. Passa a trovarci per un caffè: scrivici prima a '+EMAIL+' così ci troviamo in studio.',
  s:['Come vi contatto?']},
 {k:'contatti',ff:['come vi contatto','come contattarvi','numero di telefono','parlare con qualcuno','fissare una call','fissare un appuntamento'],w:['contatto','contatti','contattare','email','mail','telefono','numero','chiamare','scrivere','whatsapp','call','appuntamento','incontro','videochiamata'],
  a:'Il modo più veloce è l’email: '+EMAIL+'. Scrivi due righe su cosa ti serve e, se c’è, la scadenza: ti rispondiamo noi.',
  s:['Inizia un progetto','Dove siete?']},
 {k:'mbaronio',ff:['matteo baronio'],w:[],
  a:'Matteo Baronio è uno dei tre di Spazio Zeno: si occupa di brand design, siti web e direzione creativa.',
  s:['Chi è Paolo Baronio?','Chi è Matteo Landi?']},
 {k:'paolo',ff:['paolo baronio','paolo'],w:['paolo'],
  a:'Paolo Baronio è uno dei tre di Spazio Zeno: lavora su brand e siti web insieme a Matteo Baronio.',
  s:['Chi è Matteo Landi?','Cosa fate?']},
 {k:'landi',ff:['matteo landi','landi'],w:['landi'],
  a:'Matteo Landi è uno dei tre di Spazio Zeno: segue il performance marketing, cioè le campagne su Google e Meta che portano persone sul sito.',
  s:['Chi è Paolo Baronio?','Fate anche marketing?']},
 {k:'matteo',ff:['matteo'],w:[],
  a:'In studio i Matteo sono due: Matteo Baronio, brand design, siti web e direzione creativa, e Matteo Landi, performance marketing.',
  s:['Chi è Paolo Baronio?','Cosa fate?']},
 {k:'chi',ff:['chi siete','chi c e','chi ci lavora','parlatemi di voi','chi e spazio zeno'],w:['chi','team','squadra','fondatore','fondatori','soci','baronio','designer','persone','storia','spazio'],
  a:'Spazio Zeno è uno studio di design multidisciplinare a San Zeno, Brescia. Siamo in tre: Matteo Baronio e Paolo Baronio su brand e siti web, Matteo Landi sul performance marketing. Startup o aziende grandi, ogni progetto riceve la stessa cura.',
  s:['Cosa fate?','Dove siete?']},
 {k:'progetti',ff:['lavori fatti','progetti fatti','case study','vedere dei lavori','con chi lavorate','per chi lavorate','che clienti','quali clienti'],w:['progetti','portfolio','lavori','esempi','clienti','referenze','casi'],
  a:'I progetti arriveranno presto su questo sito. Intanto scrivici a '+EMAIL+' e ti mandiamo i lavori più vicini a quello che ti serve.',
  s:['Inizia un progetto']},
 {k:'dopo',ff:['dopo il lancio','dopo la consegna','aggiornare il sito','modificare da solo'],w:['manutenzione','assistenza','aggiornamenti','aggiornare','supporto','hosting','dominio','modifiche','autonomia'],
  a:'Non scompariamo dopo il lancio: possiamo seguire aggiornamenti, hosting e crescita del sito, oppure insegnarti a modificarlo da solo. Lo decidiamo insieme.',
  s:['Inizia un progetto']},
 {k:'lingue',ff:['in inglese','all estero','sito multilingua','in piu lingue'],w:['inglese','english','estero','multilingua','lingue','tedesco','francese','internazionale'],
  a:'Sì, lavoriamo anche in inglese e con clienti fuori dall’Italia, e progettiamo siti in più lingue.',
  s:['Inizia un progetto']},
 {k:'lavoro',ff:['lavorare con voi','lavorare per voi','mandare il curriculum','fare uno stage','siete aperti a collaborazioni'],w:['stage','tirocinio','curriculum','cv','candidatura','assumete','freelance','collaborazione'],
  a:'Ci fa piacere: scrivi a '+EMAIL+' con portfolio e due righe su di te. Rispondiamo a tutti, anche se non sempre subito.',
  s:[]},
 {k:'grazie',ff:['grazie mille','molto gentile'],w:['grazie','perfetto','ottimo','gentile','chiaro','capito'],a:'Figurati. Se ti viene in mente altro, chiedi pure.',s:['Inizia un progetto']},
 {k:'saluto',ff:['buongiorno','buonasera'],w:['ciao','salve','hey','ehi','buongiorno','buonasera','hello','hi'],a:'Ciao! Chiedi pure: servizi, metodo, tempi, dove siamo. Oppure raccontaci il tuo progetto.',s:['Cosa fate?','Inizia un progetto']},
 {k:'progetto',ff:['inizia un progetto','vorrei fare','mi serve','ho bisogno','nuovo progetto','lavorare insieme'],w:['progetto','iniziare','partire','realizzare','collaborare'],a:null}
];
var FUORI='Su questo non sappiamo aiutarti: qui parliamo di brand, siti, prodotti digitali, foto e marketing. Per altro scrivi a '+EMAIL+'.';
var STOP='a ad al alla alle ai agli allo anche c ce ci che chi con da dal dalla dai de del della delle dei degli di e ed il in io la le li lo ma mi ne nel nella nei non o per piu se si su sul sulla tra fra un una uno vi voi voglio vorrei posso potete puoi sono siete e il lo gli i'.split(' ');
STOP=STOP.filter(function(x){return ['vorrei','chi'].indexOf(x)<0});

function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
var DIZ={};A.forEach(function(t){t.w.forEach(function(w){DIZ[w]=1})});
function lev(a,b){if(Math.abs(a.length-b.length)>1)return 9;var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){var q=[i];for(j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
function correggi(w){if(DIZ[w]||w.length<5)return w;for(var k in DIZ){if(k.length>=5&&lev(w,k)===1)return k}return w}
function capisci(q){
  var n=norm(q),parole=n.split(' ').filter(function(w){return w&&STOP.indexOf(w)<0}).map(correggi),testo=' '+n+' ',best=null,bp=0,pp=0;
  A.forEach(function(t,i){var p=0;t.ff.forEach(function(f){if(testo.indexOf(' '+f+' ')>-1)p+=3});
    parole.forEach(function(w){if(t.w.indexOf(w)>-1)p+=1});
    if(t.k==='progetto'){pp=p;return}
    if(p>bp){bp=p;best=t}});
  if(!best&&pp>0)return A[A.length-1];
  return best}

/* ------------------------------------------------------------------ percorso «Inizia un progetto» */
var P=[
 {k:'tipo',et:'Cosa serve',t:'Su cosa lavoriamo insieme?',sug:['Sito web','Brand e identità','Sito e brand','App o prodotto digitale','Fotografia','Marketing','Non lo so ancora']},
 {k:'tempi',et:'Quando',t:'Entro quando vorresti partire?',sug:['Subito','Entro 3 mesi','Più avanti','Non lo so ancora']},
 {k:'racconto',et:'Il progetto',t:'Raccontaci in due righe di cosa si tratta.',ph:'Chi sei, cosa fai, cosa ti serve…',sug:['Lo racconto a voce']},
 {k:'nome',et:'Nome',t:'Come ti chiami?',ph:'Nome e cognome',auto:'name'},
 {k:'email',et:'Email',t:'A che email possiamo risponderti?',ph:'nome@azienda.it',tipo:'email',auto:'email'}
];

/* ------------------------------------------------------------------ barra */
var TEMA=(d.currentScript&&d.currentScript.getAttribute('data-tema'))==='scuro'?'scuro':'chiaro';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var INTRO_FINO='2027-03-01T00:00:00+01:00',NOVITA='Novità · Chiedici qualcosa sul nostro lavoro';
var SUG=['Cosa fate?','Quanto tempo serve per un sito?','Vorrei rifare il logo','Come lavorate?','Dove siete?','Fate anche app?'];
var QUI=/chi-siamo/.test(location.pathname);
var SC=[['Inizia un progetto','b'],['Cosa facciamo','q:Cosa fate?'],['Come lavoriamo','q:Come lavorate?']].concat([['Dove siamo','q:Dove siete?'],['Contatti','q:Come vi contatto?']]);

var CSS='\
.szb{--e:cubic-bezier(.625,.05,0,1);--ink:#1a1a1a;--chip:rgba(26,26,26,.06);--chip2:rgba(26,26,26,.14);--riga:rgba(26,26,26,.08);--fondo:#f4f4f4;position:fixed;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + var(--kb,0px));z-index:80;transform:translateX(-50%);width:min(360px,calc(100vw - 32px));font-family:"Neue Montreal",system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;color:var(--ink);transition:width .55s var(--e),transform .8s var(--e),opacity .5s var(--e)}\
.szb--scuro{--ink:#f4f4f4;--chip:rgba(255,255,255,.08);--chip2:rgba(255,255,255,.16);--riga:rgba(255,255,255,.1);--fondo:#1a1a1a}\
.szb *{box-sizing:border-box}\
.szb.is-entra{transform:translate(-50%,calc(100% + 48px))}\
.szb.is-intro{width:min(440px,calc(100vw - 32px))}\
.szb.is-via{opacity:0;pointer-events:none;transform:translate(-50%,24px)}\
.szb[data-open="1"]{width:min(640px,calc(100vw - 32px))}\
.szb__panel{position:relative;display:flex;flex-direction:column;background:rgba(244,244,244,.72);-webkit-backdrop-filter:blur(28px) saturate(1.4);backdrop-filter:blur(28px) saturate(1.4);border:1px solid rgba(26,26,26,.08);border-radius:999px;box-shadow:0 10px 40px rgba(0,0,0,.12);overflow:hidden;transition:border-radius .45s var(--e)}\
.szb--scuro .szb__panel{background:rgba(38,38,38,.72);border-color:rgba(255,255,255,.18);box-shadow:0 10px 40px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.06)}\
.szb[data-open="1"] .szb__panel{border-radius:18px}\
.szb__panel::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(100deg,transparent 25%,rgba(255,255,255,.6) 48%,transparent 72%);transform:translateX(-130%)}\
.szb--scuro .szb__panel::after{background:linear-gradient(100deg,transparent 25%,rgba(255,255,255,.22) 48%,transparent 72%)}\
.szb.is-intro .szb__panel::after{animation:szbluce 1.5s .35s var(--e) 2}\
@keyframes szbluce{to{transform:translateX(130%)}}\
.szb__res{max-height:0;overflow:auto;overscroll-behavior:contain;transition:max-height .5s var(--e);scrollbar-width:thin}\
.szb[data-open="1"] .szb__res.on{max-height:min(58vh,480px,calc(var(--vh,100vh) - 230px))}\
.szb__thread{padding:6px 0 2px}.szb__turn{padding:6px 0 10px;scroll-margin-top:4px}\
.szb__tu{margin:6px 14px 8px auto;width:fit-content;max-width:80%;overflow-wrap:anywhere;padding:8px 14px;border-radius:14px;background:#1a1a1a;color:#f4f4f4;font-size:14px;line-height:1.35}\
.szb--scuro .szb__tu{background:rgba(255,255,255,.14)}\
.szb__ta,.szb__ans{overflow-wrap:anywhere;padding:2px 18px 6px;font-size:15px;line-height:1.45}\
.szb__ans{padding:16px 18px 10px}\
.szb__ta p,.szb__ans p{margin:0}\
.szb a{color:inherit;text-decoration:underline;text-underline-offset:3px}\
.szb__et{display:block;font-size:12px;opacity:.55;margin-bottom:2px}\
.szb__vuoto{margin:0;padding:14px 18px;font-size:14px;opacity:.7}\
.szb__live:empty{display:none}.szb__live{border-top:1px solid var(--riga)}\
.szb__riep{margin:10px 0 0;display:grid;grid-template-columns:auto 1fr;gap:6px 16px;font-size:14px}\
.szb__riep dt{font-size:12px;opacity:.55;padding-top:1px;white-space:nowrap}.szb__riep dd{margin:0;overflow-wrap:anywhere}\
.szb__bar{display:flex;align-items:center;gap:10px;min-height:48px;padding:0 8px 0 18px;cursor:text}\
.szb__ico{flex:none;opacity:.6}\
.szb__nov{display:none;flex:none}.szb.is-intro .szb__nov{display:block}.szb.is-intro .szb__ico{display:none}\
.szb__campo{position:relative;flex:1;min-width:0}\
.szb__in{display:block;width:100%;border:0;background:transparent;outline:none;font:inherit;font-size:16px;color:var(--ink);padding:12px 0}\
.szb__in::placeholder{color:var(--ink);opacity:.45}\
.szb__ph{position:absolute;inset:0;display:flex;align-items:center;font-size:16px;opacity:.55;pointer-events:none;white-space:nowrap;overflow:hidden}\
.szb__ph::after{content:"";width:1px;height:1.1em;margin-left:1px;background:currentColor;animation:szbcur 1s steps(1) infinite}\
.szb.is-intro .szb__ph{opacity:.95}.szb.is-intro .szb__ph::after{display:none}\
@keyframes szbcur{50%{opacity:0}}\
.szb__x{flex:none;display:none;width:36px;height:36px;border:0;background:transparent;color:inherit;cursor:pointer;border-radius:50%;align-items:center;justify-content:center;padding:0}\
.szb[data-open="1"] .szb__x{display:flex}.szb__x:hover{background:var(--chip)}\
.szb__chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px;max-height:0;opacity:0;overflow:hidden;transition:max-height .45s var(--e),opacity .3s,padding .45s var(--e)}\
.szb[data-open="1"] .szb__chips{max-height:200px;opacity:1;padding:4px 12px 12px}\
.szb__chips a,.szb__chips button{font:inherit;font-size:13px;line-height:1.2;padding:8px 14px;border:0;border-radius:999px;background:var(--chip);color:var(--ink);text-decoration:none;cursor:pointer;transition:background .2s}\
.szb__chips a:hover,.szb__chips button:hover,.szb__chips a:focus-visible,.szb__chips button:focus-visible{background:var(--chip2);outline:none}\
.szb__chips .is-main{background:var(--ink);color:var(--fondo)}.szb__chips .is-main:hover,.szb__chips .is-main:focus-visible{background:var(--ink);opacity:.85}\
.szb__ok{overflow-wrap:anywhere;display:flex;gap:12px;align-items:flex-start;margin:4px 0 2px;padding:14px 16px;border-radius:12px;background:var(--chip)}\
.szb__ok svg{flex:none;margin-top:1px}\
.szb__ok>div{min-width:0}.szb__ok b{display:block;font-weight:400;font-size:16px;margin-bottom:2px}\
.szb__ok p{margin:0;font-size:15px;line-height:1.45}\
.szb__ok small{display:block;margin-top:8px;font-size:12px;opacity:.55}\
.szb__chips .szb__rst{background:transparent;text-decoration:underline;text-underline-offset:3px}\
.szb[data-open="1"] .szb-velo{position:fixed;inset:0;z-index:79;background:rgba(0,0,0,.12);opacity:0;pointer-events:none;transition:opacity .4s}\
.szb-velo.on{opacity:1;pointer-events:auto}\
@media (prefers-reduced-motion:reduce){.szb,.szb__panel,.szb__res,.szb__chips{transition:none}.szb__ph::after{animation:none}}';

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function linkify(t){return esc(t).replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}/gi,function(m){return'<a href="mailto:'+m+'">'+m+'</a>'})}

var B,V,inp,res,thr,live,chips,ph,turni=0,brief=null;
function monta(){
  var st=d.createElement('style');st.textContent=CSS;d.head.appendChild(st);
  var intro=!RM&&Date.now()<Date.parse(INTRO_FINO);
  B=d.createElement('div');B.className='szb szb--'+TEMA+(intro?' is-entra':'');B.setAttribute('data-open','0');B.setAttribute('data-lenis-prevent','');
  B.innerHTML='<div class="szb__panel" role="search" aria-label="Chiedici qualcosa">'+
   '<div class="szb__res" id="szb-res"><div class="szb__thread" aria-live="polite"></div><div class="szb__live"></div></div>'+
   '<div class="szb__bar"><svg class="szb__ico" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="5.25" stroke="currentColor" stroke-width="1.25"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.25"/></svg>'+
   '<svg class="szb__nov" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5c.5 3.4 1.6 5 6.5 6.5-4.9 1.5-6 3.1-6.5 6.5-.5-3.4-1.6-5-6.5-6.5 4.9-1.5 6-3.1 6.5-6.5z" fill="currentColor"/></svg>'+
   '<div class="szb__campo"><input class="szb__in" type="text" aria-label="Chiedici qualcosa" aria-controls="szb-res" autocomplete="off" enterkeyhint="send" maxlength="600"><span class="szb__ph" aria-hidden="true"></span></div>'+
   '<button class="szb__x" type="button" aria-label="Chiudi"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.25"/></svg></button></div>'+
   '<nav class="szb__chips" aria-label="Scelte"></nav></div>';
  V=d.createElement('div');V.className='szb-velo';
  d.body.appendChild(V);d.body.appendChild(B);
  inp=B.querySelector('.szb__in');res=B.querySelector('.szb__res');thr=B.querySelector('.szb__thread');live=B.querySelector('.szb__live');chips=B.querySelector('.szb__chips');ph=B.querySelector('.szb__ph');
  scelte(SC);

  /* la griglia infinita della home ascolta rotella e trascinamento: dentro la barra non devono arrivarle */
  ['wheel','touchstart','touchmove','pointerdown','mousedown'].forEach(function(t){B.addEventListener(t,function(e){e.stopPropagation()},{passive:true})});
  V.addEventListener('wheel',function(e){e.preventDefault();e.stopPropagation()},{passive:false});
  inp.addEventListener('focus',apri);
  B.querySelector('.szb__bar').addEventListener('click',function(e){if(!e.target.closest('.szb__x'))apri()});
  B.querySelector('.szb__x').addEventListener('click',function(e){e.stopPropagation();inp.value='';mostra();chiudi()});
  V.addEventListener('click',chiudi);
  var tmr;inp.addEventListener('input',function(){clearTimeout(tmr);tmr=setTimeout(mostra,90)});
  inp.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();chiudi()}else if(e.key==='Enter'&&!e.isComposing){var q=inp.value.trim();e.preventDefault();if(!q)return;inp.value='';live.innerHTML='';invia(q)}});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&B.getAttribute('data-open')==='1')chiudi()});
  chips.addEventListener('click',function(e){var b=e.target.closest('[data-g]');if(!b)return;e.preventDefault();apri();azione(b.getAttribute('data-g'),b.textContent);try{inp.focus({preventScroll:true})}catch(x){}});
  /* sulla home la barra si nasconde quando è aperto il pannello Studio */
  new MutationObserver(function(){B.classList.toggle('is-via',d.body.classList.contains('about-open'))}).observe(d.body,{attributes:true,attributeFilter:['class']});
  /* tastiera del telefono: la barra resta sopra e il pannello usa solo lo spazio visibile */
  var vv=window.visualViewport;function tastiera(){if(!vv)return;B.style.setProperty('--kb',Math.max(0,Math.round(innerHeight-(vv.height+vv.offsetTop)))+'px');B.style.setProperty('--vh',Math.round(vv.height)+'px')}
  if(vv){vv.addEventListener('resize',tastiera);vv.addEventListener('scroll',tastiera);tastiera()}
  if(intro)setTimeout(entrata,700);else setTimeout(scrivi,600);
}

function apri(){if(B.getAttribute('data-open')==='1')return;B.setAttribute('data-open','1');V.classList.add('on');ph.style.display='none';if(d.activeElement!==inp)try{inp.focus({preventScroll:true})}catch(e){}if(turni||live.innerHTML)res.classList.add('on')}
function chiudi(){B.setAttribute('data-open','0');V.classList.remove('on');res.classList.remove('on');inp.blur();if(!inp.value)ph.style.display=''}

function chip(c){var g=c[1];if(/^[bqr]/.test(g)&&(g.length===1||g.charAt(1)===':'))return'<button type="button"'+(c[2]?' class="is-main"':'')+' data-g="'+esc(g)+'">'+esc(c[0])+'</button>';return'<a href="'+esc(g)+'">'+esc(c[0])+'</a>'}
function scelte(l){chips.innerHTML=l.map(chip).join('')+(turni?'<button type="button" class="szb__rst" data-g="r">Ricomincia</button>':'')}
function dopoDa(s){return (s&&s.length?s:['Inizia un progetto','Cosa fate?']).map(function(x){return x==='Inizia un progetto'?[x,'b']:[x,'q:'+x]})}

function turno(dom,testo,dopo,extra,et){turni++;
  var s=(dom?'<p class="szb__tu">'+esc(dom)+'</p>':'')+'<div class="szb__ta">'+(et?'<span class="szb__et">'+esc(et)+'</span>':'')+(testo?'<p>'+linkify(testo)+'</p>':'')+(extra||'')+'</div>';
  var t=d.createElement('div');t.className='szb__turn';t.innerHTML=s;thr.appendChild(t);
  live.innerHTML='';res.classList.add('on');scelte(dopo||SC);
  requestAnimationFrame(function(){var y=t.offsetTop-res.offsetTop-4;if(res.scrollTo)res.scrollTo({top:y,behavior:RM?'auto':'smooth'});else res.scrollTop=y})}

/* mentre scrivi: la risposta compare già sotto la conversazione */
function mostra(){var q=inp.value.trim();
  if(!q||brief){live.innerHTML='';if(!turni)res.classList.remove('on');return}
  var t=capisci(q),h;
  if(t&&t.k==='progetto')h='<div class="szb__ans"><p>Premi Invio e ti facciamo cinque domande sul progetto.</p></div>';
  else if(t)h='<div class="szb__ans"><p>'+linkify(t.a)+'</p></div>';
  else h='<p class="szb__vuoto">Premi Invio per chiedercelo, oppure scrivi a <a href="mailto:'+EMAIL+'">'+EMAIL+'</a>.</p>';
  live.innerHTML=h;res.classList.add('on');res.scrollTop=res.scrollHeight}

function azione(g,testo){
  if(g==='r'){thr.innerHTML='';turni=0;brief=null;inp.placeholder='';res.classList.remove('on');scelte(SC);return}
  if(g==='b'){iniziaBrief(testo);return}
  if(g.indexOf('q:')===0){invia(g.slice(2),testo);return}
}
function invia(q,etichetta){
  if(brief){rispondi(q,etichetta);return}
  var dom=etichetta||q,t=capisci(q);
  if(norm(q)==='inizia un progetto'||(t&&t.k==='progetto')){iniziaBrief(dom);return}
  turno(dom,t?t.a:FUORI,dopoDa(t&&t.s));
}

/* ------------------------------------------------------------------ brief */
function iniziaBrief(dom){brief={i:0,v:{}};domanda(dom,'Perfetto, ti facciamo cinque domande veloci e poi giriamo tutto allo studio. ')}
function domanda(dom,prima){var s=P[brief.i];inp.placeholder=s.ph||'Scrivi qui…';
  turno(dom,(prima||'')+s.t,(s.sug||[]).map(function(x){return[x,'q:'+x]}).concat([['Annulla','q:annulla']]),null,(brief.i+1)+' di '+P.length)}
function eDomanda(v,libero){var n=norm(v);if(/@/.test(v))return false;
  return /^(chi|cosa|come|dove|quanto|quanti|quanta|perche|che|quale|quali|fate|siete|avete|potete|posso|lavorate|seguite|vi occupate)( |$)/.test(n)||(!libero&&/\?\s*$/.test(v))}
function aParte(dom,v,dopo,poi,et){var t=capisci(v);
  if(t&&t.k==='progetto')t=null;
  turno(dom,(t?t.a:FUORI)+' '+poi,dopo,null,et)}
var EM=/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
function rispondi(v,lab){var dom=lab||v;
  if(/^(annulla|stop|basta|esci)$/.test(norm(v))){brief=null;inp.placeholder='';turno(dom,'Va bene, lasciamo stare. Se vuoi chiedere altro, scrivi pure.');return}
  if(!brief.riep){var s=P[brief.i];
    if((s.sug||[]).indexOf(v)<0&&eDomanda(v,s.k==='racconto')){aParte(dom,v,(s.sug||[]).map(function(x){return[x,'q:'+x]}).concat([['Annulla','q:annulla']]),'Intanto torniamo al progetto: '+s.t.charAt(0).toLowerCase()+s.t.slice(1),(brief.i+1)+' di '+P.length);return}
    if(s.k==='email'&&!EM.test(v)){turno(dom,'Mi sembra che manchi qualcosa nell’email. Puoi ricontrollarla?',[['Annulla','q:annulla']]);return}
    if(s.k==='nome'&&v.length<2){turno(dom,'Ci dici il tuo nome?',[['Annulla','q:annulla']]);return}
    brief.v[s.k]=v;brief.i++;
    if(brief.i<P.length){domanda(dom);return}
    brief.riep=true;inp.placeholder='';
    var dl='<dl class="szb__riep">'+P.map(function(x){return'<dt>'+esc(x.et)+'</dt><dd>'+esc(brief.v[x.k]||'—')+'</dd>'}).join('')+'</dl>';
    turno(dom,'Grazie '+(brief.v.nome||'').split(' ')[0]+', ti risponderemo a '+brief.v.email+'. Controlla il riepilogo e premi «Invia richiesta».',[['Invia richiesta','q:invia',1],['Modifica','q:modifica'],['Annulla','q:annulla']],dl);return}
  if(eDomanda(v)){aParte(dom,v,[['Invia richiesta','q:invia',1],['Modifica','q:modifica'],['Annulla','q:annulla']],'La tua richiesta è pronta: premi «Invia richiesta» quando vuoi.');return}
  if(/^(invia|si|ok|va bene|manda|conferma)/.test(norm(v))){manda(dom);return}
  if(/^(modifica|cambia|no)/.test(norm(v))){brief={i:0,v:{}};domanda(dom);return}
  turno(dom,'Premi «Invia richiesta» per mandarla oppure «Modifica» per ricominciare.',[['Invia richiesta','q:invia',1],['Modifica','q:modifica']]);
}
var OK='<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="9.25" stroke="currentColor" stroke-width="1.25"/><path d="M6 10.4l2.7 2.6L14.2 7.5" stroke="currentColor" stroke-width="1.5"/></svg>';
function manda(v){var x=brief.v,nome=(x.nome||'').split(' ')[0];brief=null;
  /* richiesta come email già scritta: il cliente preme Invia nel suo programma di posta */
  var corpo='Ciao Spazio Zeno,\n\n'+P.map(function(s){return s.et+': '+(x[s.k]||'—')}).join('\n')+'\n\nInviato dalla barra «Chiedici qualcosa» di spaziozeno.com';
  var url='mailto:'+EMAIL+'?subject='+encodeURIComponent('Nuovo progetto — '+(x.nome||''))+'&body='+encodeURIComponent(corpo);
  try{var a=d.createElement('a');a.href=url;a.style.display='none';d.body.appendChild(a);a.click();a.remove()}catch(e){}
  var h='<div class="szb__ok" role="status">'+OK+'<div><b>Email pronta</b><p>Grazie '+esc(nome)+'. Si è aperta la tua email con la richiesta già scritta: premi Invia per mandarla a '+esc(EMAIL)+'. Ti rispondiamo a '+esc(x.email)+'.</p>'+
    '<small>Non si è aperta? Usa il pulsante qui sotto, oppure scrivici a '+esc(EMAIL)+'.</small></div></div>';
  turno(v,'',[['Apri l’email',url],['Cosa facciamo','q:Cosa fate?']],h)}

/* ------------------------------------------------------------------ suggerimenti che si scrivono da soli, e intro «Novità» */
var si=0,ci=0,giu=false,inIntro=false;
function scrivi(){if(inIntro)return;if(RM){ph.textContent=SUG[0];return}
  if(B.getAttribute('data-open')==='1'||inp.value){setTimeout(scrivi,800);return}
  var t=SUG[si];
  if(!giu){ci++;ph.textContent=t.slice(0,ci);if(ci>=t.length){giu=true;setTimeout(scrivi,2200);return}setTimeout(scrivi,55)}
  else{ci--;ph.textContent=t.slice(0,ci);if(ci<=0){giu=false;si=(si+1)%SUG.length;setTimeout(scrivi,350);return}setTimeout(scrivi,22)}}
function entrata(){if(B.getAttribute('data-open')==='1'||inp.value){B.classList.remove('is-entra');scrivi();return}
  inIntro=true;B.classList.remove('is-entra');ph.textContent=NOVITA;setTimeout(function(){B.classList.add('is-intro')},450);
  setTimeout(function(){B.classList.remove('is-intro');setTimeout(function(){inIntro=false;ph.textContent='';scrivi()},500)},4600)}

if(d.body)monta();else d.addEventListener('DOMContentLoaded',monta);
window.__szChat={capisci:capisci,norm:norm,A:A};
})();
