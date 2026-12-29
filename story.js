{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const img=(f,alt)=>`<div class="slot"><img class="ph" loading="lazy" src="photos/${f}.jpg" alt="${alt}"></div>`;
const nf=n=>n.toLocaleString('en-GB');

/* ---------- Text and numbers used in the repeated parts ---------- */
const NAMED=[['Dolpa',208,'#4F7942'],['Jumla',157,'#D9A441'],['Humla',130,'#34688F'],['Kalikot',113,'#C4583C'],['Jajarkot',102,'#75507B'],['West Rukum',80,'#3C9C91'],['Mugu',74,'#5E5348']]; // name, pastures, colour
const SERVICES=[
['02-livelihood-milking','A woman milking a chauri','Food and livelihoods','Rangelands provide grazing grounds for sheep, goats, cattle, yaks, chauri and horses. These animals provide milk, meat, wool and manure, and help transport goods.'],
['03-medicinal-yarsagunbu','Yarsagunbu emerging from alpine turf','Medicinal plants and fungi','High pastures are home to Yarsagunbu (<i>Ophiocordyceps sinensis</i>), Jatamansi (<i>Nardostachys jatamansi</i>), Kutki (<i>Neopicrorhiza scrophulariiflora</i>), Ban Lasun (<i>Fritillaria cirrhosa</i>), Khiraula (<i>Polygonatum verticillatum</i>) and several other medicinal species. Their collection and trade provide income.'],
['39-habitat-blue-sheep','Blue sheep grazing among low shrubs and rocks','Habitat','Snow leopards, blue sheep, musk deer and Himalayan monals share these high mountain landscapes with many endemic plants.'],
['05-water-river','A river running through a high mountain pasture','Water and soil','Melting snow feeds springs and rivers, while grasses and their roots hold the soil in place on steep slopes.'],
['06-carbon-meadow','A stream winding through a wide, dry high valley','Carbon','Rangelands store carbon in plant roots and soil. How much carbon Nepal’s rangelands hold remains largely unknown.'],
['07-culture-flags','Prayer flags at a high pass','Culture and knowledge','Seasonal herding routes, sacred sites and traditional crafts connect mountain communities to these landscapes across generations.']];
const MARKET=[['08-market-churpi','Strings of churpi hanging to dry','Churpi','Hard cheese made from chauri milk'],['09-market-spinning','A herder spinning white wool by hand beside his resting sheep','Wool','Sheep’s wool spun by hand by a Himalayan herder'],['10-market-weaving','A woman weaving on a traditional loom','Radi pakhi','Traditional blankets handwoven from sheep’s wool'],['11-market-yarsagunbu','Dried Yarsagunbu in an open hand','Yarsagunbu','A prized medicinal fungus collected from alpine pastures in early summer']];
const NATION=[['Karnali',936769,37.3],['Gandaki',516719,20.6],['Sudurpashchim',323785,12.9],['Koshi',307052,12.2],['Bagmati',207576,8.3],['Lumbini',149044,5.9],['Madhesh',67150,2.7]];
const PROV=[['Gandaki',28.6,.2],['Lumbini',28.5,.1],['Sudurpashchim',18.3,.4],['Koshi',17.9,.3],['Bagmati',14.9,1.4],['Karnali',13.8,1.1]];
const DIST=[['Dolpa',354165,37.8],['Humla',214736,22.9],['Mugu',134738,14.4],['Jumla',108625,11.6],['Jajarkot',46158,4.9],['Kalikot',30275,3.2],['Rukum West',21592,2.3],['Surkhet',10316,1.1],['Salyan',9073,1],['Dailekh',7089,.8]];
const FAUNA=[['Birds',410,181],['Butterflies',144,94],['Mammals',89,41],['Amphibians',25,11],['Reptiles',14,8]];
const FAMILIES=[['Asteraceae',228],['Poaceae',121],['Fabaceae',91],['Ranunculaceae',91],['Rosaceae',86],['Lamiaceae',63],['Cyperaceae',63],['Brassicaceae',56],['Apiaceae',49],['Saxifragaceae',48]];
const CHALL=[['Lack of good fodder',75],['Veterinary services',63],['Shortage of labour',58],['Livestock disease',57],['Predation',54],['Insufficient water',53],['Market and prices',40],['Social attitudes',39],['Limited credit',33]];
const PRINCIPLES=[['Sustainability','Maintain the long-term health and resilience of rangelands so they keep providing ecosystem services for future generations','<path d="M15 31c0-11 6-17 17-17 0 11-5 17-17 17Zm0 0 9-9"/>'],
['Community empowerment','Involve local communities in decisions, recognizing their traditional knowledge, skills and practices','<circle cx="23" cy="18" r="4"/><circle cx="13.5" cy="21" r="2.8"/><circle cx="32.5" cy="21" r="2.8"/><path d="M15.5 32c0-5 3-7.5 7.5-7.5s7.5 2.5 7.5 7.5ZM9 30c0-3 1.5-4.5 4.5-4.5M37 30c0-3-1.5-4.5-4.5-4.5"/>'],
['Maximizing multiple benefits','Harness economic, ecological and socio-cultural benefits to enhance rangeland multifunctionality','<path d="m23 12 11 5.5-11 5.5-11-5.5ZM12 23l11 5.5L34 23M12 28.5 23 34l11-5.5"/>'],
['Inclusiveness and equity','Ensure benefits reach all stakeholders, including marginalized groups, women, <i>Dalits</i> and Indigenous communities','<path d="M23 12v21M17 33h12M13 16h20M13 16l-4 9h8ZM33 16l-4 9h8Z"/>'],
['Adaptive management','Keep management flexible and responsive to changing environmental and socioeconomic conditions','<path d="M32 20a10 10 0 0 0-18-2M14 13v5.5h5.5M14 26a10 10 0 0 0 18 2M32 33v-5.5h-5.5"/>'],
['Collaboration and synergy','Coordinate government agencies, NGOs, local communities and international agencies','<circle cx="18.5" cy="23" r="8"/><circle cx="27.5" cy="23" r="8"/>'],
['Integration','Base management on scientific evidence while respecting traditional knowledge and customary practices','<path d="M12 13h7v7h-7ZM27 13h7v7h-7ZM19.5 27h7v7h-7ZM19 16.5h8M17 20l4 7M30 20l-5 7"/>'],
['Ecosystem-based approach','Focus actions on nature-based solutions that sustain ecosystem services and reduce climate risks','<path d="M23 34V22M23 24c0-6-4-9-11-9 0 6 4 9 11 9ZM23 21c0-5 4-8 11-8 0 6-4 9-11 9"/>']];
const STRATS=[['11','Thematic strategies/activities','#2f6b4c',['Sustainable Management of Rangeland Ecosystems','Rangeland Restoration and Conservation','Biodiversity Conservation','Wetland and Water Source Conservation','Management of Rangelands within Protected Areas','Invasive Species and Shrub Management','Sustainable Commercialization of Livestock','Sustainable Management of Medicinal Species','Socio-economic Enhancement and Prosperity','Wildfire Management','Soil Degradation Control']],
['10','Cross-thematic strategies/activities','#a86e14',['Addressing Policy, Legislative and Institutional Gaps','Capacity Building and Institutional Strengthening','Conflict Management','Climate Change Adaptation and Mitigation','Integration of Gender Equality and Social Inclusion (GESI)','Knowledge Production and Management','Communication and Outreach','Inter-Sectoral Collaboration','Technology and Innovation','Transboundary Cooperation']]];
const JUMLA=[['Patarasi',211.93],['Tatopani',182.59],['Kanakasundari',161.87],['Guthichaur',140.32],['Tila',66.93],['Hima',41.61],['Chandannath',28.03],['Sinja',13.91]];
const DOLPA=[['Shey Phoksundo*',578.55],['Kaike',357.16],['Thuli Bheri',246.96],['Tripura Sundari',239.99]];
const VIEW=[['Fodder supply',68,21,6,5],['Number of grazing animals',33,8,52,7],['Effective grazing area',36,55,5,4]];
const SEQ=[['19-restoration-clearing','Residents in raincoats cutting plants in a green pasture','Clear','Residents cut and uproot plants that livestock avoid'],['20-restoration-shrubs','A man stacking thorny branches','Pile','They gather thorny shrubs into piles'],['21-restoration-burning','Residents tending small fires across a smoky pasture','Burn','Controlled burning of shrubs and unpalatable species'],['22-restoration-sowing','Residents digging and sowing seed on burned ground','Sow','Forage seed is sown 48 hours later']];

/* ---------- Charts ---------- */
const bars=(el,rows,hi=[],o={})=>{const m=o.max||Math.max(...rows.map(r=>r[1])),t=o.tag||'div';
$(el).innerHTML=rows.map(r=>`<${t} class="b${hi.includes(r[0])?' k':''}" data-n="${r[0]}" style="break-inside:avoid;${o.n?`--n:${o.n}`:''}"><span>${r[0]}</span><i style="width:${r[1]/m*100}%"></i><b>${o.f?o.f(r[1],r):nf(r[1])}</b></${t}>`).join('')};
const waffle=()=>{const R=innerWidth<620?24:12,cols=864/R,box=$('#dots');let i=0,s='',l='';
for(const[n,c,k]of NAMED){l+=`<button data-n="${n}" style="--c:${k};--x:${Math.ceil(i/R)/cols*100}%">${n}<b>${c}</b></button>`;for(let e=i+c;i<e;i++)s+=`<rect data-n="${n}" x="${Math.floor(i/R)*10+.7}" y="${i%R*10+.7}" width="8.6" height="8.6" fill="${k}"/>`}
box.querySelector('.wh').innerHTML=l;const v=box.querySelector('svg');v.setAttribute('viewBox',`0 0 ${cols*10} ${R*10}`);v.innerHTML=s;box.dataset.r=R;
const pick=n=>box.querySelectorAll('[data-n]').forEach(e=>e.classList.toggle('dim',!!n&&e.dataset.n!=n));
box.onmouseover=box.onclick=box.onfocusin=e=>pick(e.target.dataset?.n||e.target.closest('button')?.dataset.n);box.onmouseleave=box.onfocusout=()=>pick()};
waffle();addEventListener('resize',()=>{if((innerWidth<620?24:12)!=$('#dots').dataset.r)waffle()});
$('#mos').innerHTML=SERVICES.map(([f,a,h,t])=>`<article>${img(f,a)}<div class="t"><h3>${h}</h3><p>${t}</p></div></article>`).join('');
$('#mk').innerHTML=MARKET.map(([f,a,h,t])=>`<figure>${img(f,a)}<figcaption><b>${h}</b>${t}</figcaption></figure>`).join('');
$('#pv').innerHTML=`<div class="div" style="border:0;font-size:14px"><span></span><u style="color:var(--down)">Less green</u><s style="color:var(--up)">Greener</s></div>`+PROV.map(([n,u,d])=>`<div class="div${n=='Karnali'?' k':''}"><span>${n}</span><u>${d}%<i style="--v:${d}"></i></u><s><i style="--v:${u}"></i>${u}%</s></div>`).join('');
const pct=(v,r)=>`${nf(v)} <small>(${r[2]}%)</small>`;bars('#kd',DIST,['Dolpa','Humla','Mugu','Jumla'],{tag:'button',n:'84px',f:pct});bars('#np',NATION,['Karnali'],{tag:'button',n:'112px',f:pct});
$('#fa').innerHTML=FAUNA.map(([n,k,r])=>`<div class="lk"><span>${n}</span><div>${[k,r].map(v=>`<div class="r"><i style="width:${v/410*100}%"></i><b>${v}</b></div>`).join('')}</div></div>`).join('');
bars('#pf',FAMILIES,['Asteraceae']);bars('#ch',CHALL,['Lack of good fodder'],{n:'150px'});
$('#prin').innerHTML=PRINCIPLES.map(([h,t,s])=>`<div><svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="23" fill="#2f6b4c"/><g fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg><h4>${h}</h4><p>${t}</p></div>`).join('');
$('#strat').innerHTML=STRATS.map(([n,h,c,l])=>`<div style="--c:${c}"><h4><b>${n}</b>${h}</h4><ol>${l.map(x=>`<li>${x}</li>`).join('')}</ol></div>`).join('');
bars('#jm',JUMLA,['Patarasi','Guthichaur'],{f:v=>v.toFixed(0),n:'112px'});bars('#dm',DOLPA.map(r=>[r[0].replace('*',''),r[1]]),['Shey Phoksundo'],{f:v=>v.toFixed(0),n:'122px'});
$('#pc').innerHTML=VIEW.map(([n,...v])=>`<div class="row"><span>${n}</span><div class="h">${v.map((x,i)=>`<i style="width:${x}%;background:${['var(--down)','#6f736c','var(--up)','#d5d3c8'][i]};${i==3||x<9?'padding:0;':''}">${x>8&&i<3?x+'%':''}</i>`).join('')}</div></div>`).join('');
$('#cal').innerHTML=[...Array(12)].map((_,i)=>`<i style="--w:${Math.max(0,Math.min(1,2.63-i))*100}%"></i>`).join('');
$('#seq').innerHTML=SEQ.map(([f,a,h,t])=>`<figure>${img(f,a)}<figcaption><b>${h}</b>${t}</figcaption></figure>`).join('');
bars('#g1',[['None',13.8],['Light',11.8],['Moderate',12.4],['Heavy',7.1]],['Heavy'],{max:16,f:v=>v.toFixed(1)});bars('#g2',[['None',13.5],['Light',13.6],['Moderate',13.9],['Heavy',14.1]],['Heavy'],{max:16,f:v=>v.toFixed(1)});
const dumb=(el,rows,m)=>$(el).innerHTML=rows.map(([n,a,b])=>{const A=a/m*100,B=b/m*100,close=Math.abs(A-B)<9;return`<div class="db"><span>${n}</span><div><u style="left:${Math.min(A,B)}%;width:${Math.abs(A-B)}%"></u><i style="left:${A}%;background:var(--down)"></i><i style="left:${B}%;background:var(--green)"></i><em style="left:${A}%;color:var(--down);${close?'transform:translateX(-108%)':''}">${a}</em><em style="left:${B}%;color:var(--green);${close?'transform:translateX(8%)':''}">${b}</em></div></div>`}).join('');
dumb('#d1',[['Shoma',65,245],['Wang',27,84],['Rup',218,227]],290);dumb('#d2',[['Shoma',10,10.5],['Wang',10,11],['Rup',7,15]],18);

/* Bioengineering drawing */
{let g='';const cane='#e8cf8b',dk='#a98a45';
const willow=(x,y,s=1)=>{let o=`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-9 16-4 26-14 40M0 0C6 16 2 28 12 44M0 0C1 14-1 28 1 50" stroke="#e9d9b4" stroke-width="2" fill="none" opacity=".75"/>`;for(const[a,l]of[[-34,40],[-17,50],[0,56],[17,50],[34,40]]){const r=a*Math.PI/180,X=Math.sin(r)*l,Y=-Math.cos(r)*l;o+=`<path d="M0 0Q${X*.3} ${Y*.7} ${X} ${Y}" stroke="#5b6b32" stroke-width="2.4" fill="none"/>`;for(let t=.4;t<1.05;t+=.2)o+=`<ellipse cx="${X*t}" cy="${Y*t}" rx="3.2" ry="7" fill="#6f9a45" transform="rotate(${a+(t*10%2?35:-35)} ${X*t} ${Y*t})"/>`}return o+'</g>'};
for(const[x,y]of[[70,108],[138,138],[206,176]]){for(let i=0;i<6;i++)g+=`<rect x="${x+i*10}" y="${y-30+i*4.6}" width="4.5" height="46" rx="2" fill="${cane}" stroke="${dk}" stroke-width=".7"/>`;for(let k=0;k<4;k++)g+=`<path d="M${x-4} ${y-22+k*7}l64 29" stroke="${k%2?dk:cane}" stroke-width="3.6" stroke-linecap="round"/>`}
g+=willow(110,118,.8)+willow(182,156,.8);
for(let r=0;r<2;r++){const bx=306+r*84,by=222+r*34;g+=`<rect x="${bx}" y="${by}" width="78" height="54" fill="#80603a"/>`;for(let i=0;i<9;i++)g+=`<ellipse cx="${bx+11+i%5*15}" cy="${by+15+Math.floor(i/5)*22}" rx="8" ry="7" fill="${i%2?'#a9a69b':'#c3c0b5'}"/>`;for(let k=0;k<4;k++)g+=`<rect x="${bx-6}" y="${by-4+k*17}" width="90" height="6.5" rx="3" fill="${cane}" stroke="${dk}" stroke-width=".7"/>`;for(let k=0;k<4;k++)g+=`<circle cx="${bx+3+k*24}" cy="${by+7+k%2*17}" r="4.4" fill="${cane}" stroke="${dk}"/>`;g+=willow(bx+40,by-3,.78)}
{let s=0;for(let r=0;r<4;r++)for(let i=0;i<7-r;i++){s++;g+=`<rect x="${520+r*9+i*20}" y="${362-r*16}" width="19" height="15" rx="5" fill="${['#8f9089','#a7a79e','#7b7d77','#b6b5ab'][s%4]}" stroke="#5d605a" stroke-width=".8"/>`}}
for(const[x,y,n]of[[90,52,1],[392,166,2],[585,282,3]])g+=`<circle cx="${x}" cy="${y}" r="17" fill="#D9A441"/><text x="${x}" y="${y+6}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="17" fill="#1d2a20">${n}</text>`;
$('#bioart').innerHTML=g}

/* ---------- Maps ---------- */
const C=113.9,X=l=>(l-79.6)*200,Y=l=>(30.9-l)*2*C; // stage pixels
const EXT={nepal:[79.6,25.9,88.7,30.9],region:[81.3,28.5,84.1,29.95],'range-nepal':[79.6,25.9,88.7,30.9],greener:[79.6,25.9,88.7,30.9],browner:[79.6,25.9,88.7,30.9],'range-karnali':[80.75144,28.13450,83.85433,30.48959]};
const K=(t,c,n)=>`<div><i style="background:${c}"></i>${t}</div>`;
const OTHER=K('Other wards of Shey Phoksundo','#b9a56a'),GREEN=K('Rangeland','#4F7942'),PAST=K('Grazing area mapped with herders','#5c8e4a');
// box = west, south, east, north. on = layers shown. Add or change a step here.
const VIEWS={
nepal:{box:[80,26.3,88.25,30.5],on:['range-nepal'],lab:'prov',key:GREEN},
trend:{box:[80,26.3,88.25,30.5],on:['greener','browner'],lab:'prov',key:K('Increase in greenness','#018571')+K('Decrease in greenness (enlarged)','#A6611A')},
brown:{box:[80.7,28.5,83.9,30.5],on:['browner'],lab:'prov',key:K('Decrease in greenness (enlarged)','#A6611A')},
karnali:{box:[80.9,28.1,83.8,30.55],on:['range-karnali'],lab:'dist',key:GREEN},
karnali2:{box:[80.9,28.1,83.8,30.55],on:['range-karnali'],lab:'dist',hot:['Dolpa','Humla','Mugu','Jumla'],key:GREEN},
high:{box:[81.7,28.7,83.75,29.85],on:['range-karnali'],lab:'dist',key:GREEN},
jpast:{box:[81.75,28.9,82.7,29.55],on:[],past:'J',lab:'',main:'Jumla',key:PAST},
jpast2:{box:[81.75,28.9,82.7,29.55],on:[],past:'J',lab:'jm',main:'Jumla',key:PAST},
jsites:{box:[82.05,29.05,82.62,29.45],on:[],past:'J',lab:'js',main:'Jumla',key:PAST+K('Survey pasture','#D9A441')},
dolpa:{box:[82.35,28.7,83.75,29.75],on:['range-karnali'],lab:'dist',main:'Dolpa',key:GREEN},
dpast:{box:[82.5,28.7,83.4,29.75],on:[],past:'D',lab:'dm',main:'Dolpa',key:PAST+OTHER},
dsites:{box:innerWidth>820?[82.55,28.75,83.3,29.62]:[82.55,28.6,83.3,29.9],on:[],past:'D',lab:'ds',main:'Dolpa',key:PAST+OTHER+K('Survey pasture','#D9A441')}};
const S=(n,x,y)=>[n,x,y,1],LAB={
js:[S('Khiriya',82.40192,29.27015),S('Dargari',82.39209,29.36626),S('Khali',82.15932,29.3586),['Haka Patan',82.24912,29.18043,1,1],S('Ghata Patan',82.51973,29.16992),S('Thulo Guthichaur',82.3048,29.2041)],
ds:[S('Rup Patan',82.78759,28.88391),S('Shoma Patan',82.96097,29.4582),S('Wang Patan',83.0283,29.417)],
jm:[['Kanakasundari',82.05,29.435],['Sinja',81.99,29.354],['Hima',81.93,29.266],['Tila',81.985,29.185],['Tatopani',82.147,29.113],['Chandannath',82.2,29.29],['Patarasi',82.4,29.38],['Guthichaur',82.4,29.19]],
dm:[['Shey Phoksundo',82.98,29.36],['Tripura Sundari',82.74,29.02],['Thuli Bheri',82.88,28.9],['Kaike',83.06,28.88]],
prov:Object.entries(GEO.pc).map(([n,[x,y]])=>[n=='Madesh'?'Madhesh':n,x/100+79.6,30.9-y/C]),dist:Object.entries(GEO.c).map(([n,[x,y]])=>[n=='Rukum_W'?'Rukum West':n,x/100+79.6,30.9-y/C])};
const maps=all('.story').map(sec=>{
 const el=sec.querySelector('.map'),cards=[...sec.querySelectorAll('.card')],vs=cards.map(c=>c.dataset.v),need=[...new Set(vs.flatMap(v=>VIEWS[v].on))],zoomed=vs.some(v=>/^[jdh]/.test(v)),labs=[...new Set(vs.map(v=>VIEWS[v].lab).filter(Boolean))];
 const im=n=>{const e=EXT[n];return`<img data-l="${n}" src="maps/${n}.webp" alt="" loading="lazy" style="left:${X(e[0])}px;top:${Y(e[3])}px;width:${(e[2]-e[0])*200}px;height:${(e[3]-e[1])*2*C}px${['nepal','region'].includes(n)?'':';opacity:0'}">`};
 const ps=o=>Object.entries(o).map(([n,d])=>`<path data-n="${n=='Rukum_W'?'Rukum West':n}" d="${d}"/>`).join('');
 const past=(k,R)=>`<g class="past" data-p="${k}">${R.map((r,i)=>`<path data-i="${i}"${r[3]?' class="o"':''} d="${r[2]}"/>`).join('')}</g>`;
 el.innerHTML=`<div class="stage">${im('nepal')}${zoomed?im('region'):''}${need.map(im).join('')}<svg viewBox="0 0 910 569.5" preserveAspectRatio="none" aria-hidden="true"><path class="main" d="${GEO.nepal}"/>${sec.id=='change'?ps(GEO.prov):ps(GEO.dist)}${sec.querySelector('[data-v=dpast]')?ps(GEO.muni):''}${sec.querySelector('[data-v=jpast]')?past('J',PAST_JUMLA):''}${sec.querySelector('[data-v=dpast]')?past('D',PAST_DOLPA):''}</svg>${labs.map(l=>LAB[l].map(([n,x,y,s,f])=>`<span class="lab${s?' site':''}${f?' lft':''}" data-g="${l}" style="left:${X(x)}px;top:${Y(y)}px">${n}</span>`).join('')).join('')}</div><div class="tip" role="status"></div><div class="key"></div>`;
 el.setAttribute('role','img');
 const tip=el.querySelector('.tip'),show=e=>{const p=e.target.closest?.('.past path');el.querySelector('.sel')?.classList.remove('sel');if(!p){tip.style.opacity=0;return}
  const r=(p.parentNode.dataset.p=='J'?PAST_JUMLA:PAST_DOLPA)[p.dataset.i],b=el.getBoundingClientRect();p.classList.add('sel');tip.textContent=r[0];const s=document.createElement('small');s.textContent=r[1]<.1?'under 0.1 km²':r[1].toFixed(1)+' km²';tip.append(s);
  const x=Math.min(e.clientX-b.left+14,b.width-tip.offsetWidth-8),y=Math.max(e.clientY-b.top-tip.offsetHeight-10,8);tip.style.transform=`translate(${x}px,${y}px)`;tip.style.opacity=1};
 el.addEventListener('pointermove',show);el.addEventListener('pointerdown',show);el.addEventListener('pointerleave',()=>{tip.style.opacity=0});
 const m={el,sec,cards,cur:'',stage:el.querySelector('.stage'),off:new Set()};
 m.go=(v,force)=>{if(m.cur==v&&!force)return;m.cur=v;const V=VIEWS[v],W=el.clientWidth,H=el.clientHeight,wide=innerWidth>820,L=wide?Math.min(W*.48,72+430+30):14,T=wide?26:84,B=wide?26:H*.45,b=V.box,x0=X(b[0]),x1=X(b[2]),y0=Y(b[3]),y1=Y(b[1]);
  const z=Math.min((W-L-22)/(x1-x0),(H-T-B)/(y1-y0)),tx=L+(W-L-22)/2-(x0+x1)/2*z,ty=T+(H-T-B)/2-(y0+y1)/2*z;
  m.stage.style.setProperty('--z',z);m.stage.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;
  el.querySelectorAll('img').forEach(i=>{const n=i.dataset.l;if(n!='nepal'&&n!='region')i.style.opacity=V.on.includes(n)&&!m.off.has(n)?1:0});
  el.querySelectorAll('.lab').forEach(l=>l.style.opacity=l.dataset.g==V.lab?1:0);
  el.querySelectorAll('.past').forEach(g=>g.classList.toggle('on',g.dataset.p==V.past));
  el.querySelectorAll('svg>path').forEach(p=>{p.classList.toggle('hot',!!V.hot?.includes(p.dataset.n));if(p.dataset.n)p.classList.toggle('main',V.main==p.dataset.n)});
  const km=[200,100,50,20,10,5].find(k=>k/111.32*2*C*z<130)||5;
  el.querySelector('.key').innerHTML=V.key+`<div class="km" style="width:${km/111.32*2*C*z}px"></div>${km} km`;
  el.setAttribute('aria-label',(v=='trend'?'Map of vegetation trends in Nepal':'Map: '+(cards.find(c=>c.dataset.v==v)?.querySelector('h2,h3').textContent||'')))};
 return m});
const tick=()=>{const mid=innerHeight*(innerWidth>820?.62:.8);for(const m of maps){let v=m.cards[0].dataset.v;for(const c of m.cards)if(c.getBoundingClientRect().top<mid)v=c.dataset.v;m.go(v)}
 $('#prog').style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;
 let on='';for(const a of all('#bar nav a')){if($(a.hash).getBoundingClientRect().top<innerHeight*.4)on=a.hash}
 all('#bar nav a').forEach(a=>{const y=a.hash==on;if(y&&!a.classList.contains('on')){const n=a.parentNode;n.scrollLeft=a.offsetLeft-n.offsetLeft-60}a.classList.toggle('on',y)})};
addEventListener('scroll',tick,{passive:true});let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{maps.forEach(m=>m.cur&&m.go(m.cur,1));tick()},120)});tick();
$('#tog').onclick=e=>{const b=e.target.closest('button');if(!b)return;const on=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',on);const o=maps[0].off;on?o.delete(b.dataset.l):o.add(b.dataset.l);maps[0].go(maps[0].cur,1)};
const hot=(k,n)=>maps[k].el.querySelectorAll('path[data-n]').forEach(p=>p.classList.toggle('hot',n?(p.dataset.n=='Madesh'?'Madhesh':p.dataset.n)==n:!!VIEWS[maps[k].cur].hot?.includes(p.dataset.n)));
for(const[k,s]of[[0,'#np'],[1,'#kd']])for(const b of all(s+' button')){b.onmouseenter=b.onfocus=b.onclick=()=>hot(k,b.dataset.n);b.onmouseleave=b.onblur=()=>hot(k)}

/* ---------- Explorer ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);let lim=12;
$('#fp').innerHTML='<option value="">All provinces</option>'+[...new Set(MUNI.map(r=>r[2]))].sort().map(p=>`<option${p=='Karnali'?' selected':''}>${p}</option>`).join('');
const draw=()=>{const q=$('#q').value.trim().toLowerCase(),p=$('#fp').value,s=+$('#so').value,r=MUNI.filter(m=>(!p||m[2]==p)&&(!q||(m[0]+' '+m[1]).toLowerCase().includes(q))&&(s==3||m[3]>=500)).sort((a,b)=>b[s]-a[s]);
$('#cnt').textContent=r.length?`${r.length} local units, showing ${Math.min(lim,r.length)}`:'No local unit matches. Try another spelling or choose All provinces.';
$('#ex').innerHTML=(r.length?'<div class="er hd"><span>Local unit</span><span style="text-align:right">Rangeland</span><span>Share greener, and less green</span></div>':'')+r.slice(0,lim).map(m=>`<div class="er"><span>${esc(m[0])}<small>${esc(m[1])}, ${esc(m[2])}</small></span><b>${nf(m[3])} ha</b><div><p><i style="width:${m[4]}%;background:var(--up)"></i>${m[4]}%</p><p><i style="width:${m[5]}%;background:var(--down)"></i>${m[5]}%</p></div></div>`).join('');$('#more').hidden=r.length<=lim};
for(const i of['#q','#fp','#so'])$(i).oninput=()=>{lim=12;draw()};$('#more').onclick=()=>{lim+=24;draw()};draw();
}
