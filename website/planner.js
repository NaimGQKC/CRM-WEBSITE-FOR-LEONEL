(()=>{
const assetBase=new URL('.',document.currentScript.src).href;
// Four quarters ended September 2026. [median CAD, closed sales, mean days on market]
const regions=[
 ['Montréal','',[477544,8729,60],[816250,4459,49],[906875,2918,52]],
 ['Le Plateau-Mont-Royal','le-plateau-mont-royal',[591875,697,41],[1383812,80,42],[1149375,175,57]],
 ['Le Sud-Ouest','le-sud-ouest',[500537,913,62],[1008875,72,33],[871500,190,50]],
 ['Rosemont–La Petite-Patrie','rosemont-la-petite-patrie',[560475,676,37],[1103250,102,39],[986625,339,45]],
 ['Ville-Marie','ville-marie',[458662,1468,90],[1265562,49,79],[979375,81,77]]
]
function source(i){
 return 'https://www.centris.ca/en/tools/real-estate-statistics/montreal-island'+(i?'/montreal-'+regions[i][1]:'')
}
function transfer(price,roll,deed,year){
 if(![2026,2027].includes(year))throw new RangeError('Unsupported year')
 const factor=year===2026?1:1.04
 const base=Math.max(price,roll*factor,deed)
 const ends=[...(year===2026?[62900,315000]:[64400,322600]),552300,1104700,2136500,3113000,Infinity]
 const rates=[.005,.01,.015,.02,.025,.035,.04]
 let tax=0,lower=0
 for(const [i,end] of ends.entries()){
   tax+=Math.max(0,Math.min(end,base)-lower)*rates[i]
   lower=end
 }
 return {tax:Math.round(tax*100)/100,base,factor}
}
function calc({selling,buying,price,balance,costs,target,down,extras,cash,year,roll,deed}){
 const proceeds=selling?price-balance-costs:0
 const {tax,base,factor}=transfer(target,roll,deed,year)
 const required=buying?down+tax+extras:0
 const gap=proceeds+cash-required
 const floor=Math.max(0,balance+costs+required-cash)
 return {proceeds,tax,base,factor,required,gap,floor}
}
function daysBetween(outDate,inDate){
 return Math.round((Date.parse(inDate)-Date.parse(outDate))/86400000)
}

const $=id=>document.getElementById(id)
const fr=document.documentElement.lang.startsWith('fr'),t=(f,e)=>fr?f:e
const locale=fr?'fr-CA':'en-CA'
const sale=document.body.dataset.page==='sell',root=$('plan')
const guides=JSON.parse($('areas').textContent)
const selected=guides.findIndex(g=>g.key===new URLSearchParams(location.search).get('area'))+1
const steps=['market','cash','dates'],titles=t(['Marché','Budget','Dates'],['Market','Budget','Dates'])
const types=t(['Condo','Maison','Plex'],['Condo','House','Plex'])
const area=i=>i===0?t('Île de Montréal','Montréal Island'):regions[i][0]
const taxPage=t('https://montreal.ca/articles/comment-sont-calcules-les-droits-sur-les-mutations-immobilieres-9279','https://montreal.ca/en/articles/how-property-transfer-duties-are-calculated-9279')
const num=n=>n.toLocaleString(locale)
const money=n=>n.toLocaleString(locale,{style:'currency',currency:'CAD',minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})
const say=(text)=>'<p class="note">'+text+'</p>'
const link=(url,label)=>'<a class="under" target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+'</a>'
const pair=(title,amount)=>'<div class="line"><span>'+title+'</span><b>'+amount+'</b></div>'
const button=(id,text,style='dark')=>'<button class="btn '+style+'" id="'+id+'">'+text+'</button>'
const pretty=date=>new Date(date+'T12:00:00Z').toLocaleDateString(locale,{timeZone:'UTC',dateStyle:'medium'})
const state={region:selected,kind:0,price:'',balance:'',costs:'',target:'',cash:'',down:'',extras:'',roll:'',deed:'',year:2027,buying:!sale,selling:sale,outDate:'',inDate:'',edited:false,request:''}
let step=Math.max(0,steps.indexOf(location.hash.slice(1)))
const statistic=()=>regions[state.region][state.kind+2]
function initPrice(){
 if(state.edited)return
 const key=sale?'price':'target'
 state[key]=statistic()[0]
}
initPrice()
function paint(focus=false){
 document.querySelector('.lang').href=document.querySelector('.lang').href.split(/[?#]/)[0]+(state.region?'?area='+guides[state.region-1].key:'')+'#'+steps[step]
 root.innerHTML='<div class="steps">'+titles.map((v,i)=>`<button data-step="${i}" ${step===i?'aria-current="step"':''}>${v}</button>`).join('')+'</div><div id="work"></div>'
 root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>go(+b.dataset.step))
 ;[market,budget,dates][step]()
 if(focus){
  root.querySelector('h2').focus({preventScroll:true})
  if(innerWidth<=850||root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start',behavior:'instant'})
 }
}
function go(i){
 if(i===step)return
 state.request=''
 step=i
 history.pushState({},'','#'+steps[step])
 paint(true)
}
window.addEventListener('popstate',()=>{step=Math.max(0,steps.indexOf(location.hash.slice(1)));paint(true)})
const heading=s=>'<h2 tabindex="-1">'+s+'</h2>'
function market(){
 state.seenMarket=true
 $('work').innerHTML=heading(sale?t('Prix de vente locaux','Local sale prices'):t('Comparer les prix','Compare sale prices'))+
 `<div class="kind">${types.map((v,i)=>`<button data-kind="${i}" aria-pressed="${state.kind===i}">${v}</button>`).join('')}</div>
 <label class="field">${t('Secteur','Area')}<span class="select"><select id="region">${regions.map((r,i)=>`<option value="${i}" ${i===state.region?'selected':''}>${area(i)}</option>`).join('')}</select></span></label>
 <div id="readout" aria-live="polite"></div>`+button('proceed',sale?t('Calculer le produit net','Calculate my proceeds'):t('Estimer mes frais','Estimate upfront costs'))+`<div id="origin"></div>`
 document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{
  state.kind=+b.dataset.kind
  root.querySelectorAll('[data-kind]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  update()
 })
 $('region').onchange=e=>{state.region=+e.target.value;update()}
 function update(){
  initPrice()
  const [median,sales,days]=statistic()
  const delta=median-regions[0][state.kind+2][0]
  const peak=Math.max(...regions.map(r=>r[state.kind+2][0]))
  document.querySelector('.lang').href=document.querySelector('.lang').href.split(/[?#]/)[0]+(state.region?'?area='+guides[state.region-1].key:'')+'#market'
  const context=state.region?money(Math.abs(delta))+(delta<0?t(' de moins que la médiane de l’île',' below the island median'):t(' de plus que la médiane de l’île',' above the island median')):''
  $('readout').innerHTML=`<div class="read"><span>${t('Prix de vente médian','Median sale price')}${state.kind===2?t(' · 2 à 5 logements',' · 2–5 units'):''}</span><strong>${money(median)}</strong>${context?'<span>'+context+'</span>':''}<div class="metrics"><div><b>${num(sales)}</b> ${t('ventes','sales')}</div><div><b>${days}</b> ${t('jours en moyenne','avg. days on market')}</div></div></div>
   <div class="source">${link(source(state.region),'Centris')}${t(' · Oct. 2025 – sept. 2026 · Repère local',' · Oct 2025 – Sep 2026 · Market benchmark')}</div>
   <details id="chart"><summary>${t('Comparer 4 arrondissements','Compare 4 boroughs')}</summary>${regions.slice(1).map((a,i)=>`<div class="bar" style="--w:${100*a[state.kind+2][0]/peak}%">${pair(area(i+1),money(a[state.kind+2][0]))}</div>`).join('')}${say(t('Sources','Sources')+' · '+regions.slice(1).map((r,i)=>link(source(i+1),r[0])).join(' · '))}</details>`
  $('origin').innerHTML='<button class="specific under" id="askMarket">'+(sale?t('Demander trois ventes comparables','Ask Leonel for three comparable sales'):t('Comparer deux propriétés avec Leonel','Compare two listings with Leonel'))+'</button>'
  $('askMarket').onclick=()=>contact('market')
 }
 update()
 $('proceed').onclick=()=>go(1)
}
const labels={
 price:t('Prix de vente','Sale price'),balance:t('Solde hypothécaire','Mortgage payoff'),costs:t('Frais, taxes incluses','Costs incl. taxes'),target:sale?t('Prochain achat','Next home price'):t('Prix d’achat','Purchase price'),down:t('Mise de fonds','Down payment'),extras:t('Autres frais d’achat','Other buying costs'),cash:t('Épargne à utiliser','Savings to use'),roll:t('Valeur au rôle','Assessment roll value'),deed:t('Montant à l’acte','Amount in deed')
}
function field(k){
 const value=state[k]
 return `<label class="field">${labels[k]}<span class="amount"><span>$</span><input type="text" name="${k}" id="val-${k}" inputmode="numeric" pattern="[0-9 ,  ]*" maxlength="13" autocomplete="off" value="${value===''?'':num(value)}" placeholder="${k==='target'?t('Prix','Enter price'):'0'}" aria-label="${labels[k]}"></span></label>`
}
function values(){
 let v={...state}
 Object.keys(labels).forEach(k=>v[k]=Number(state[k]))
 return v
}
function valid(){
 let v=values()
 if(sale&&!v.price)return t('Indiquez un prix de vente.','Enter a sale price.')
 if(v.buying&&!v.target)return t('Indiquez le prix d’achat pour calculer les droits.','Enter the purchase price to calculate the transfer duty.')
 if(v.buying&&v.down>v.target)return t('La mise de fonds dépasse le prix d’achat.','The down payment exceeds the purchase price.')
 return ''
}
function budget(){
 state.hasMoney=true
 const sellingFields=sale?field('price')+`<div class="duo">${field('balance')}${field('costs')}</div>`+
 say(t('Frais de courtage, notaire, quittance et pénalités éventuelles.','Include broker, notary and discharge fees, plus any mortgage penalty.'))+
 `<label class="check"><input id="also" type="checkbox" ${state.buying?'checked':''}>${t('Je rachète à Montréal','I’m buying another home in Montréal')}</label>`:''
 const purchaseFields=state.buying?`<div class="duo">${field('target')}<label class="field">${t('Année','Transfer year')}<span class="select"><select id="year"><option ${state.year===2026?'selected':''}>2026</option><option ${state.year===2027?'selected':''}>2027</option></select></span></label></div>
 <div class="duo">${field('down')}${field('extras')}</div>${field('cash')}
 <details><summary>${t('Préciser le calcul des droits','Adjust the tax base')}</summary><div class="duo">${field('roll')}${field('deed')}</div>${say(t('Le plus élevé du prix payé, du montant à l’acte ou de la valeur au rôle ajustée. Sans ces données, seul le prix saisi est utilisé.','Uses the highest of price paid, deed amount or adjusted assessment. If you leave these blank, only the price entered is used.'))}${link(taxPage,'Ville de Montréal')}</details>`:''
 $('work').innerHTML=heading(sale?t('Combien me restera-t-il ?','What would I keep?'):t('Combien prévoir ?','How much cash will I need?'))+
 `<div class="reference">${types[state.kind]} · ${area(state.region)} · <button class="under" id="use">${t('Prix médian','Median price')}</button></div>`+
 sellingFields+purchaseFields+
 '<div id="numbers" aria-live="polite"></div>'+button('calendar',t('Vérifier mes dates','Check my moving dates'))+
 '<div class="contact-budget"><button id="askBudget" class="specific under">'+t('En discuter avec Leonel','Review with Leonel')+'</button></div>'+say(t('CAD · Champs vides = 0 · Vos chiffres restent ici.','CAD · Blanks count as zero. Your figures stay on this device.'))
 $('askBudget').onclick=()=>contact('cash')
 function medianLink(){
  const b=$('use')
  b.disabled=!state.edited
  b.textContent=state.edited?t('Reprendre la médiane','Use median price'):t('Exemple au prix médian','Median price example')
  b.classList.toggle('under',state.edited)
 }
 $('use').onclick=()=>{state.edited=false;initPrice();budget()}
 if(sale)$('also').onchange=e=>{state.buying=e.target.checked;budget();$('also').focus({preventScroll:true})}
 if(state.buying)$('year').onchange=e=>{state.year=+e.target.value;refresh()}
 root.querySelectorAll('input[inputmode]').forEach(input=>{
  const k=input.name
  input.onfocus=()=>{input.value=state[k];input.select()}
  input.oninput=()=>{
   const raw=input.value.replace(/[ ,  ]/g,'')
   const validEntry=/^\d{0,9}$/.test(raw)
   input.setAttribute('aria-invalid',String(!validEntry))
   if(!validEntry){refresh();return}
   state[k]=raw===''?'':+raw
   if(k===(sale?'price':'target'))state.edited=true
   refresh()
  }
  input.onblur=()=>{if(input.getAttribute('aria-invalid')!=='true')input.value=state[k]===''?'':num(state[k])}
 })
 function refresh(){
  medianLink()
  const error=root.querySelector('[aria-invalid=true]')?t('Utilisez uniquement des dollars entiers positifs, jusqu’à 9 chiffres.','Use whole, non-negative dollars, up to nine digits.'):valid()
  $('calendar').disabled=!!error
  $('numbers').innerHTML=error?say(error):summary()
 }
 $('calendar').onclick=()=>go(2)
 refresh()
}
function summary(){
 const v=values(),c=calc(v)
 const headline=(text,n)=>`<div class="big"><span>${text}</span><strong>${money(n)}</strong></div>`
 let out=''
 if(sale&&state.balance===''&&state.costs==='')return '<div class="read result">'+t('Indiquez votre solde et vos frais, même approximatifs, pour estimer le montant net.','Enter your payoff and costs to see what you could keep. Estimates are fine.')+'</div>'
 if(sale){
  out+=headline(t('Produit net estimé avant impôt','Estimated proceeds before tax'),c.proceeds)
  out+=pair(t('Si le prix baisse de 5 %','If the sale price falls 5%'),money(c.proceeds-v.price*.05))
  if(state.balance===''||state.costs==='')out+=say(t('Vérifiez le solde et les frais avant de vous fier au résultat.','Check your payoff and selling costs before using this estimate.'))
  if(v.buying&&v.down&&v.costs){
   const worst=c.gap-v.price*.05
   out+=say(worst<0?t('À ce prix réduit, il manquerait ','At that lower price, you would be short by ')+money(-worst)+'.':t('À ce prix réduit, il resterait ','At that lower price, you would still have ')+money(worst)+t(' après le prochain achat.',' after your next purchase.'))
  }
 }
 if(v.buying){
  out+=pair(t('Taxe de bienvenue estimée','Estimated welcome tax'),money(c.tax))
  if(v.roll||v.deed)out+=pair(t('Base imposable','Tax base')+' · ×'+num(c.factor)+' '+t('au rôle','on roll value'),money(c.base))
  if(v.down||v.extras)out+=pair(v.down?t('Budget d’achat à prévoir','Upfront cash incl. duty'):t('Sous-total hors mise de fonds','Subtotal before down payment'),money(c.required))
  if((state.cash!==''||sale)&&state.down!=='')out+=headline(c.gap<0?t('Montant à combler','Cash shortfall'):t('Solde disponible','Cash left over'),Math.abs(c.gap))
  if(sale&&v.down)out+=pair(t('Prix de vente pour couvrir le projet','Sale price to cover this move'),money(c.floor))
  if(state.down==='')out+=say(t('Ajoutez votre mise de fonds pour calculer le total.','Enter a down payment to see the total.'))
  out+=say(t('Ville de Montréal · Sans exonération.','City of Montréal · No exemptions assumed.'))

 }
 return '<div class="read result">'+out+'</div>'
}
const outLabel=t('Départ','Move out'),inLabel=t('Remise des clés','Get the keys')
const dateInput=(id,label)=>`<label class="field">${label}<input type="date" min="2000-01-01" max="2099-12-31" id="${id}" value="${state[id]}"></label>`
function timeline(){
 const {inDate,outDate}=state
 if(!inDate||!outDate)return ''
 const gap=daysBetween(outDate,inDate)
 const days=num(Math.abs(gap))+' '+(Math.abs(gap)===1?t('jour','day'):t('jours','days'))
 const title=gap>0?days+t(' à couvrir',' between homes'):gap<0?days+t(' de chevauchement',' of overlap'):t('Le même jour','Same-day move')
 const hint=gap>0?t('Négociez une remise des clés plus tôt ou prévoyez un logement temporaire.','Ask for an earlier handover or plan for temporary housing.'):gap<0?t('Prévoyez les frais des deux logements et confirmez avec le prêteur la date de disponibilité des fonds.','Budget for both homes and check when your lender can release the funds.'):t('Confirmez les heures de remise des clés et gardez une solution de rechange en cas de retard.','Confirm both key handover times and have a backup if either is delayed.')
 return `<div class="read result"><div class="big"><strong>${title}</strong></div>${pair(outLabel,pretty(outDate))}${pair(inLabel,pretty(inDate))}${say(hint)}</div>`
}
function action(){
 const zone=area(state.region),type=types[state.kind]
 const when=state.outDate&&state.inDate
 const selectedRequest=state.request||(when?'dates':state.hasMoney?'cash':'market')
 const offers=sale?t(['Trois ventes comparables','Vérifier le produit net','Coordonner les dates'],['Three comparable sales','Review my net proceeds','Coordinate my move']):t(['Deux propriétés à comparer','Vérifier les frais d’achat','Coordonner les dates'],['Two listings to compare','Review purchase costs','Coordinate my move'])
 const selectOffer=`<label class="field">${t('À discuter avec Leonel','What would you like from Leonel?')}<span class="select"><select id="offer">${steps.map((k,i)=>`<option value="${k}" ${selectedRequest===k?'selected':''}>${offers[i]}</option>`).join('')}</select></span></label>`
 const budgetAsk=sale?t('Pouvez-vous vérifier ce qu’il me resterait après la vente ?','Can we check how much I would keep after selling?'):t('Quels frais prévoir en plus de la mise de fonds ?','What costs should I plan for beyond the down payment?')
 const ask=selectedRequest==='cash'?budgetAsk:selectedRequest==='dates'?t('Pouvez-vous m’aider à coordonner les dates de remise des clés ?','Can you help me line up the handover dates?'):sale?t('Quelles sont les trois ventes les plus comparables à ma propriété ? Quel prix suggérez-vous ?','Which three recent sales best match my home, and what price would you suggest?'):t('Peut-on comparer deux propriétés et leurs frais avant une visite ?','Can we compare two listings and their costs before a visit?')
 const context=state.seenMarket||state.region?' ('+(state.seenMarket?type+', ':'')+zone+')':''
 const msg=t('Bonjour Leonel, je souhaite '+(sale?'vendre':'acheter')+' un bien'+context+'. ','Hi Leonel, I’m looking to '+(sale?'sell':'buy')+context+'. ')+ask+t(' Quand pouvez-vous me rappeler ?',' When could you call me?')
 const sms='sms:+15149436263'+(/iPhone|iPad|iPod/.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(msg)
 return {sms,ask,selectOffer}
}
const dialog=document.createElement('dialog')
dialog.id='contact'
dialog.setAttribute('aria-labelledby','contactName')
document.body.appendChild(dialog)
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
})
function contact(mode){
 state.request=mode
 function draw(){
  const {ask,sms,selectOffer}=action()
  dialog.innerHTML=`<div class="row"><div class="contactline"><img src="${assetBase}assets/leonel-small.webp" width="50" height="50" alt=""><div><h2 id="contactName">Leonel Raphael</h2><a href="tel:+15149436263">514 943-6263</a></div></div><button class="circle close" id="dismiss" aria-label="${t('Fermer','Close')}">×</button></div>${selectOffer}<blockquote class="draft">“${ask}”</blockquote><div class="reach"><a class="btn dark" href="tel:+15149436263">${t('Appeler Leonel','Call Leonel')}</a><a class="btn" href="${sms}">${t('Envoyer un texto','Text Leonel')}</a></div>${say(t('Le texto s’ouvre pour relecture, sans vos montants ni vos dates.','Review the text before sending. It excludes your figures and dates.'))}`
  $('dismiss').onclick=()=>dialog.close()
  $('offer').onchange=e=>{state.request=e.target.value;draw();$('offer').focus({preventScroll:true})}
 }
 draw()
 dialog.showModal()
}
function dates(){
 $('work').innerHTML=heading(t('Mes dates concordent-elles ?','Do my dates line up?'))+
 `<div class="duo dates">${dateInput('outDate',outLabel)}${dateInput('inDate',inLabel)}</div><div id="match" aria-live="polite"></div>`+
 say(t('Les dates d’occupation peuvent différer des dates de signature et de paiement.','Key handover, signing and payment can happen on different days.'))+
 button('discuss',t('Planifier avec Leonel','Talk with Leonel'))+
 `<button id="print" class="specific under">${t('Imprimer ou enregistrer mon plan','Print or save my plan')}</button>`
 $('print').onclick=()=>{report();window.print()}
 $('discuss').onclick=()=>contact(state.outDate&&state.inDate?'dates':state.hasMoney?'cash':'dates')
 const update=()=>{$('match').innerHTML=timeline()||'<div class="timing">'+t('Entrez deux dates, même provisoires, pour calculer l’écart.','Enter two dates to check for a gap or overlap.')+'</div>'}
 for(const k of ['outDate','inDate'])$(k).oninput=()=>{
   state[k]=$(k).validity.valid?$(k).value:''
   update()
 }
 update()
}
function report(){
 const i=state.region
 const [median,count,days]=statistic()
 const tip=sale?t(['Réunir les procès-verbaux et le détail des frais de condo.','Rassembler les factures des travaux et le certificat de localisation.','Préparer les baux, revenus et dépenses de chaque logement.'],['Collect condo minutes and a breakdown of fees.','Gather renovation invoices and the certificate of location.','Prepare leases, income and expenses for each unit.']):t(['Demander les frais de copropriété et les travaux prévus.','Vérifier la toiture, le chauffage et les signes d’humidité.','Vérifier les baux, les disponibilités et les charges.'],['Check condo fees and upcoming work.','Ask about roofing, heating and signs of damp.','Review leases, vacancies and costs.'])
 const fields=[...(sale?['price','balance','costs']:[]),...(state.buying?['target','down','extras','cash','roll','deed']:[])]
 const ledger=fields.map(k=>pair(labels[k],state[k]===''?'—':money(state[k]))).join('')
 const reportMoney=state.hasMoney&&!valid()?'<h3>'+titles[1]+(state.buying?' · '+state.year:'')+'</h3>'+ledger+summary()+say(t('Scénario indicatif. Les champs vides valent zéro.','Illustrative scenario. Blank fields count as zero.')):''
 $('report').innerHTML=`<h2>${sale?t('Ma vente','My sale'):t('Mon achat','My purchase')} · ${area(i)}</h2><p>Leonel Raphael · 514 943-6263</p><h3>${state.seenMarket?'':t('Exemple · ','Example · ')}${types[state.kind]} · ${t('Prix médian','Median price')} ${money(median)}</h3><p>Centris · 10/2025 – 09/2026 · ${num(count)} ${t('ventes','sales')} · ${days} ${t('jours en moyenne','average days on market')}</p>${reportMoney}${timeline()}<h3>${t('Avant l’appel','Before the call')}</h3><p>${tip[state.kind]} ${i?guides[i-1][sale?'check':'walk']:''}</p><p>${action().ask}</p>`
}
paint()

})();