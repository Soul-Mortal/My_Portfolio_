
const q=a=>document.querySelectorAll(a),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('on');io.unobserve(e.target);
e.target.querySelectorAll('[data-n]').forEach(b=>{let t0;const f=t=>{t0??=t;const k=Math.min(1,(t-t0)/1500);b.textContent=(b.dataset.n*k).toFixed(b.dataset.d);if(k<1)requestAnimationFrame(f)};if(!still)requestAnimationFrame(f)})}),{threshold:.15});
q('h2,article,.card,form,.stats').forEach(e=>{e.classList.add('rv');io.observe(e)});
q('article').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${(e.clientX-r.left)/r.width*10-5}deg) rotateX(${5-(e.clientY-r.top)/r.height*10}deg)`};c.onmouseleave=()=>c.style.transform=''});
const send=document.getElementById('send'),cf=document.getElementById('cf');
cf.oninput=()=>send.href='mailto:ashwins.dev.01@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+n.value)+'&body='+encodeURIComponent(m.value);
cf.onsubmit=e=>e.preventDefault();
const c=document.getElementById('fx'),x=c.getContext('2d'),P=Array.from({length:70},()=>[Math.random(),Math.random(),Math.random()*2.5+.8]);
(function d(){c.width=innerWidth;c.height=innerHeight;x.fillStyle='#ff4a3a';x.shadowColor='#ff1a1a';x.shadowBlur=12;
for(const p of P){p[1]=(p[1]-p[2]/2500+1)%1;x.beginPath();x.arc(p[0]*c.width,p[1]*c.height,p[2],0,7);x.fill()}if(!still)requestAnimationFrame(d)})();
