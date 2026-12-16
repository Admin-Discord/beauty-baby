const q=s=>document.querySelector(s),f=q('#filters'),d=q('dialog'),pic=d.querySelector('img'),groups={'Все':[9,5,6,2,1,3,4,7,8,11,14,12,13,16,19,17,18,15,10],'Новорождённые':[5,8,6,3,4,7],'Семья и ожидание':[9,10,2,1],'Малыши':[11,14,12,13],'Новый год':[19,16,17,18,15]}
function show(k){q('#photos').innerHTML=(f?groups[k]:[9,5,6,11,3,14]).map(n=>'<button class="'+([6,12,13,14].includes(n)?'wide':'')+'"><img loading="lazy" src="images/'+n+'.jpg" alt="Открыть фотографию '+n+'"></button>').join('');if(f)for(let b of f.children)b.className=b.textContent===k?'active':''}
if(f)for(let k in groups){let b=document.createElement('button');b.textContent=k;b.onclick=()=>show(k);f.append(b)}
show('Все')
let list,i,x
function step(n){i=(i+n+list.length)%list.length;pic.src=list[i].src}
document.addEventListener('click',e=>{if(e.target.matches('figure img,.grid img')){list=[...document.querySelectorAll(e.target.closest('figure')?'figure img':'.grid img')];i=list.indexOf(e.target);step(0);d.showModal()}})
d.children[0].onclick=()=>d.close();d.children[1].onclick=()=>step(-1);d.lastElementChild.onclick=()=>step(1)
d.onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
d.ontouchstart=e=>x=e.touches[0].clientX;d.ontouchend=e=>{let a=x-e.changedTouches[0].clientX;if(Math.abs(a)>50)step(Math.sign(a))}
