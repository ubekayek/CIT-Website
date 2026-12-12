/* Shared behaviour: theme, scroll reveal, counters, canvas, gallery modal, WITS form */
const $=s=>document.querySelector(s);
const G=[['c','CIT welcomed new and returning Falcons through Welcome Smash 2026'],['d','Falcons First Flight at Freshmen Assembly 2026'],['e','CIT Freshmen Orientation 2026'],['f','UNO-Rians Unite in Honor of Saint Ezekiel Moreno'],['g','CIT Congregates for the MASS of the Holy Spirit'],['h','Gaviola Charts Course for New Student Government'],['i','CIT joins General Assembly 2026'],['j','Myths and Might at CIT Family Day 2026'],['k','CIT Welcomes New Falcons Through Initiation'],['l','Falcons Transcend the Algorithm'],['m','Craft, Intellect, and Talent at Play'],['n','CIT Multimedia and Arts Days Continues'],['o','House of Prairie Tops CIT Multimedia and Arts Days 2026'],['p','CIT Marks Cybersecurity Awareness Month 2026'],['q','First WITS Tutorial In Session']];
let raf;
function net(){const c=$('#cv');if(!c)return;const x=c.getContext('2d');let w,h;const f=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};f();
 const n=Array.from({length:42},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}));
 (function d(){x.clearRect(0,0,w,h);n.forEach(p=>{p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h;x.fillStyle='#c9ccd2';x.fillRect(p.x,p.y,3,3)});
 for(let i=0;i<n.length;i++)for(let j=i+1;j<n.length;j++){const d=Math.hypot(n[i].x-n[j].x,n[i].y-n[j].y);if(d<130){x.strokeStyle=`rgba(201,204,210,${.35*(1-d/130)})`;x.beginPath();x.moveTo(n[i].x,n[i].y);x.lineTo(n[j].x,n[j].y);x.stroke()}}
 raf=requestAnimationFrame(d)})()}

function after(){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
 document.querySelectorAll('.rv').forEach(e=>io.observe(e));
 document.querySelectorAll('[data-n]').forEach(e=>{const t=+e.dataset.n;let v=0;const s=setInterval(()=>{v+=Math.ceil(t/40);if(v>=t){v=t;clearInterval(s)}e.textContent=v.toLocaleString()+(t>100?'+':'')},30)});
 setTimeout(()=>document.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%'),200);
 document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('[data-role]').forEach(c=>c.classList.toggle('d-none',b.dataset.f!=='all'&&c.dataset.role!==b.dataset.f))});
 document.querySelectorAll('.gcar').forEach((el,i)=>{const cap=el.parentElement.querySelector('.gcap');const c=new bootstrap.Carousel(el,{interval:5000,ride:false,pause:false});el.addEventListener('slide.bs.carousel',e=>{cap.textContent=e.relatedTarget.dataset.title});setTimeout(()=>c.cycle(),i*1700)});
 document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const g=G[b.dataset.g];$('#gmb').innerHTML=`<img class="img-fluid img-thumbnail rounded-4 shadow w-100" src="images/events/${g[0]}.jpg" alt="${g[1]}"><p class="mt-3 mb-0 fw-semibold">${g[1]}</p>`;bootstrap.Modal.getOrCreateInstance('#gm').show()});
 const wb=$('#wb');if(wb)wb.onclick=()=>{const n=$('#wn').value.trim();if(!n){$('#wn').focus();return}$('#tb').textContent=`Seat reserved for ${n} – ${$('#ws').value}.`;bootstrap.Toast.getOrCreateInstance('#toast').show()};
 const vid=$('#citVideo');if(vid){const src=vid.querySelector('source:last-of-type');src.addEventListener('error',()=>vid.parentElement.classList.add('novideo'))}
 net()}
document.addEventListener('DOMContentLoaded',after);
