const lg=Math.log10,f=(x,n=2)=>x.toFixed(n)
const fspl=(km)=>32.44+20*lg(km)+20*lg(915)
const two=(L,a,b)=>10**((L+20*lg(a*b))/40)/1000
console.log('RANGE, same model as radio-sums (25 dB margin), setting A / B, field km')
for(const [n,p] of [['22 dBm (assumed)',22],['12.6 dBm = 18.2 mW',12.6],['-1.2 dBm whisper',-1.2]]) for(const [m,s] of [['A',128.5],['B',118.5]]){
 const L=p+s-25; console.log(n,m,'field 1.5/1.5',f(two(L,1.5,1.5)),'| planted 1.05/1.05',f(two(L,1.05,1.05)),'| child 0.75/0.75',f(two(L,.75,.75)),'| town n3..n4 m',[3,3.5,4].map(k=>f(10**((L-fspl(.001))/(10*k)),0)).join('/'))}
console.log('mast 1.05 vs held 1.5, both ends, dB',f(40*lg(1.05/1.5)),'times',f(1.05/1.5))
console.log('Fresnel 60% clear distance at 1.05 m', f((1.05/.6/.5)**2/(299.792/915),0))
console.log('margin: two bodies at 11 dB mean =22, leaves',25-22,'dB')
// stick
const IN=.0254,rod=(rho,E,Lin)=>{const L=Lin*IN,d=IN,A=Math.PI*d*d/4;return{L,m:rho*A*L,I:Math.PI*d**4/64,Z:Math.PI*d**3/32,E:E*1e9,rho,A}}
const BL=[4.730041,7.853205,10.995608,14.137165,17.278760,20.420352]
const phi=(b,x,L)=>{const z=b*x/L,s=(Math.cosh(b)-Math.cos(b))/(Math.sinh(b)-Math.sin(b));return Math.cosh(z)+Math.cos(z)-s*(Math.sinh(z)+Math.sin(z))}
const phi2=(b,x,L)=>{const z=b*x/L,s=(Math.cosh(b)-Math.cos(b))/(Math.sinh(b)-Math.sin(b));return(b/L)**2*(Math.cosh(z)-Math.cos(z)-s*(Math.sinh(z)-Math.sin(z)))}
function hit(r,J,tc,x0){const F0=J*Math.PI/2/tc,w=BL.map(b=>(b/r.L)**2*Math.sqrt(r.E*r.I/(r.rho*r.A))),q=[0,0,0,0,0,0],qd=[0,0,0,0,0,0];let M=0;const P=BL.map(b=>phi(b,x0,r.L)),xs=[.15,.25,.35,.5,.65,.75],S=xs.map(x=>BL.map(b=>phi2(b,x*r.L,r.L)))
 for(let t=0;t<.03;t+=2e-6){const F=t<tc?F0*Math.sin(Math.PI*t/tc):0;for(let n=0;n<6;n++){const a=F*P[n]/r.m-.02*w[n]*qd[n]-w[n]**2*q[n];qd[n]+=a*2e-6;q[n]+=qd[n]*2e-6}
 for(const s of S){let m=0;for(let n=0;n<6;n++)m+=r.E*r.I*q[n]*s[n];M=Math.max(M,Math.abs(m))}}return M}
const eff=(r,x)=>1/(1/r.m+(x-r.L/2)**2/(r.m*r.L**2/12))
for(const [n,rho,E,mor,Lin] of [['ash 42',600,12,103,42],['poplar 36',420,10.9,70,36],['poplar 42',420,10.9,70,42]]) for(const v of [12,18,25]){const r=rod(rho,E,Lin),x0=r.L-6*IN,R=r.L+.15,vb=v*(x0+.15)/R,me=eff(r,x0);
 const Jb=1.5*(vb+12)*me*.029/(me+.029);
 console.log(n,'tip',v,'ball MPa',f(hit(r,Jb,.005,x0)/r.Z/1e6,1),'| tip stopped 2ms',f(hit(r,eff(r,r.L-.02)*v,.002,r.L-.02)/r.Z/1e6,0),'| 5ms',f(hit(r,eff(r,r.L-.02)*v,.005,r.L-.02)/r.Z/1e6,0),'of',mor)}
console.log('LEASH ARREST: stick let go, middle speed and energy; force = m v^2 / stopping distance (average)... ')
for(const [n,rho,Lin,v] of [['poplar 36 child hard',420,36,18],['ash 42 adult ordinary',600,42,25],['ash 42 adult hard',600,42,35]]){const r=rod(rho,12,Lin),vc=v*(.15+r.L/2)/(r.L+.15);const E=.5*r.m*vc*vc;console.log(n,'v',f(vc,1),'E',f(E,0),'J; mean force if stopped in 5/10/20 cm N:',[.05,.1,.2].map(d=>f(E/d,0)).join('/'),' test 40 kg =',f(392,0))}
// head fit
for(const t of [.4,.5,.6]) for(const lay of [1,2]) console.log('grip',t,'mm x',lay,'layers: diameter in',f(1+2*t*lay/25.4,3),'pipe bore ~1.049')
// exposure
const pth=(cm)=>{const g=.915,e=2040*g,x=-lg(60/(e*Math.sqrt(g)));return e*(cm/20)**x}
console.log('Pth 5mm',f(pth(.5),1),' 2% of 60 min spent inside 30 min = 4%:',f(158.5*.04,1),'mW')
// air
const toa=(B,sf,bw,cr,pre=18)=>{const T=2**sf/bw,DE=T>=16?1:0;return(pre+4.25+8+Math.max(0,Math.ceil((8*B-4*sf+44)/(4*(sf-2*DE)))*(cr+4)))*T}
const enc=n=>(Math.floor(n/16)+1)*16+16+32+32+19
console.log('announce bytes: base',19+64+10+10+64,'with ratchet',19+64+10+10+64+32,'+ name ~15 =',19+64+10+10+64+32+15)
const rt=(b,...s)=>b<=254?toa(b+1,...s):toa(255,...s)+toa(b-254+1,...s)
for(const [n,...s] of [['A',11,500,4],['B',7,500,1]]){const m=rt(419,...s),ack=rt(83,...s),ack2=rt(115,...s),an=rt(214,...s);const per=6*(m+ack2);console.log(n,'msg',f(m,0),'ack 83..115 B',f(ack,0),f(ack2,0),'announce',f(an,0),'| staves at 10%, sent 3x: without ack',f(360000/(18*m),1),'with ack',f(360000/(18*(m+ack2)),1),'with ack + announce each 30 min',f(360000/(3*(per+2*an)),1),'each 3h',f(360000/(3*(per+an/3)),1))}
for(const h of [1,1.5]) console.log('drop',h,'m, stop in 3 mm rubber:',f(h/.003,0),'g')
console.log('two T1000-E V1 pair:',2*76,'to',2*95)
