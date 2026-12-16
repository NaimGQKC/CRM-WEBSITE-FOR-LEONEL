const el=id=>document.getElementById(id), areas=JSON.parse(el('areas').textContent)
const fr=document.documentElement.lang.startsWith('fr'), t=(f,e)=>fr?f:e
const menu=el('menu')
function toggle(show){
 menu.setAttribute('aria-expanded',String(show))
 el('nav').classList.toggle('open',show)
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')==='false')
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}})
if(el('place')){
 let idx=0
 const slide=delta=>{
  idx=(idx+delta+areas.length)%areas.length
  const a=areas[idx],img=new Image(),wanted=idx
  img.className='scene'; img.alt=''
  img.onload=()=>{
   if(idx!==wanted)return
   const bg=document.querySelector('.background')
   bg.replaceChildren(img)
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.45},{opacity:1}],{duration:420})
   el('place').href=a.url;el('place').querySelector('span').textContent=a.name
  }
  img.src='assets/'+a.key+(innerWidth<=710?'-phone':'')+'.webp'
 }
 el('prev').onclick=()=>slide(-1)
 el('next').onclick=()=>slide(1)
 const dialog=el('comparison'),pairs=el('pairs')
 const selected=[0,1]
 function compare(){
  pairs.innerHTML=selected.map((idx,i)=>{
   const a=areas[idx]
   return `<div class="compareCol"><img src="assets/${a.key}-small.webp" alt=""><label><select aria-label="${t('Quartier','Neighbourhood')} ${i+1}">${areas.map((v,j)=>`<option value="${j}" ${idx===j?'selected':''}>${v.name}</option>`).join('')}</select></label><h3>${t('Cadre de vie','Setting')}</h3><p>${a.style}</p><h3>${t('À vérifier','Check on a visit')}</h3><p>${a.check}</p><h3>${t('À pied','Test walk')}</h3><p>${a.walk}</p><a class="under" href="${a.url}">${t('Lire le guide','Read guide')}</a></div>`
  }).join('')
  pairs.querySelectorAll('select').forEach((sel,i)=>sel.onchange=()=>{
   if(+sel.value===selected[1-i])selected[1-i]=selected[i]
   selected[i]=+sel.value; compare();pairs.querySelectorAll('select')[i].focus()
  })
 }
 el('compare').onclick=()=>{compare();dialog.showModal()}
 dialog.querySelector('.close').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})
}
