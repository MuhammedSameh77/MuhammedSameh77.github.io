const c=document.querySelector('canvas'),x=c.getContext('2d'),S=[...document.querySelectorAll('.s')],big=[...document.querySelectorAll('.big')],bar=document.getElementById('bar'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const N=150,P=[...Array(N)].map((_,i)=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,a:Math.random(),b:Math.random()}));

const io=new IntersectionObserver(a=>a.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{threshold:.25});S.forEach(s=>io.observe(s));
function target(k,i,t,w,h){const p=P[i],u=i/N,A=u*6.283;
if(k==1)return[w*.27+Math.cos(A+t*.2)*(w*.18+p.a*40),h*.5+Math.sin(A+t*.2)*(h*.38+p.b*30)];
if(k==2){const q=u*5,s=q%1,v=[[.55,.85],[.55,.45],[.73,.18],[.91,.45],[.91,.85],[.55,.85]],j=q|0;return[w*(v[j][0]+(v[j+1][0]-v[j][0])*s),h*(v[j][1]+(v[j+1][1]-v[j][1])*s)]}
if(k==3)return[w*(.04+(i%6)*.085),h*(.12+((i/6|0)/25)*.78)+Math.sin(t+i)*5];
if(k==4){const g=i%3;return[w*(.62+g*.14)+Math.cos(i*2.4+t*.3)*p.a*w*.07,h*(.3+(g%2)*.4)+Math.sin(i*2.4+t*.3)*p.a*h*.18]}
if(k==5)return[((u+t*.05)%1)*w,h*(.2+(i%4)*.2)+Math.sin(u*25+t*2)*18];
if(k==6){const r=p.a*h*.5;return[w*.74+Math.cos(A*9+t*.15)*r,h*.5+Math.sin(A*9+t*.15)*r]}
if(k==7)return[u*w,h*.5+Math.sin(u*14+t)*h*.3*(i%2?1:-1)];
return[w*(.4+p.a*.6)+Math.sin(t*.5+i)*20,h*(.05+p.b*.9)+Math.cos(t*.4+i)*20]}
function draw(ms){const t=still?0:ms/1000,w=c.width=innerWidth,h=c.height=innerHeight,mid=scrollY+h/2;let s=S[0];S.forEach(e=>{if(e.offsetTop<=mid)s=e});const k=+s.dataset.shape;
P.forEach((p,i)=>{const q=target(k,i,t,w,h);p.x+=(q[0]-p.x)*(still?1:.05);p.y+=(q[1]-p.y)*(still?1:.05)});
P.forEach((p,i)=>{const col=i%3?'#3d8bff':'#9b5cff';x.strokeStyle=col;x.globalAlpha=.28;for(let j=i+1;j<i+7&&j<N;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<150){x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke();if((i+j)%9==0){const f=(t*.6+i*.1)%1;x.globalAlpha=1;x.fillStyle='#e4efff';x.fillRect(p.x+(q.x-p.x)*f-2,p.y+(q.y-p.y)*f-2,4,4);x.globalAlpha=.28}}}
x.globalAlpha=.9;x.fillStyle=col;x.beginPath();x.arc(p.x,p.y,2+p.a*2.5,0,7);x.fill()});
S.forEach((e,i)=>{const d=e.getBoundingClientRect().top;big[i].style.transform=`translateX(${still?0:d*(i%2?.5:-.5)}px)`});
bar.style.width=100*scrollY/(document.body.scrollHeight-h)+'%';if(!still)requestAnimationFrame(draw)}
requestAnimationFrame(draw);if(still)addEventListener('scroll',()=>requestAnimationFrame(draw));
