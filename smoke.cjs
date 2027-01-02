const {chromium}=require('playwright')
;(async()=>{
let b=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'})}),a=await b.newPage({viewport:{width:1060,height:700}})
a.on('pageerror',e=>{console.error(e);process.exit(1)});a.setDefaultTimeout(2500)
await a.goto(process.env.GAME_URL||require('url').pathToFileURL(process.cwd()+'/outputs/MoonLightMagician.html').href)
let ev=f=>a.evaluate(f),btn=s=>a.locator(s).first().click()
await ev(()=>{
 const check=(ok,msg)=>{if(!ok)throw Error(msg)}
 const step=n=>{for(let j=0;j<n;j++){t+=.01;magic(.01)}}
 for(const stone of [false,true]){
  enterLab();labGrant(5,7,2)
  if(stone)grantStone(5)
  const s=p.skills[5],e=Object.assign(enemy(1,40),{h:1e6,max:1e6})
  const count=stone?4:1
  step(1)
  check(s.ev==='armageddon'&&fields.length===count&&fields.every(f=>f.r===87*reachScale()),'Armageddon count and radius')
  const base=directPower({...s,ev:''},e,42*1.6)
  const expected=2*count*finalPower(e,base)
  step(54)
  check(Math.abs(e.max-e.h-expected)<.001,'double impact')
  check(fields.length===count&&fields.every(f=>f.kind==='scorch'),'scorched ground')
  draw();step(200)
  check(!fields.length&&Math.abs(e.max-e.h-expected*1.5)<.001,'five burn ticks')
 }
})
console.log('Armageddon radius, damage, bonus meteors and burn passed')
await a.reload()
await ev(()=>{
 const check=(v,msg)=>{if(!v)throw Error(msg)}
 const foe=(x,y)=>Object.assign(enemy(1,0),{x:p.x+x,y:p.y+y,h:1e7,max:1e7})
 const steps=n=>{for(let j=0;j<n;j++){t+=.01;magic(.01)}}
 enterLab();labAcquire(2,34,7)
 const s=p.skills[6],a=foe(0,0),b=foe(88,0)
 steps(24)
 const eye=fields.find(f=>f.eye)
 check(eye.r===72&&a.h===a.max&&dist(p,a)>=a.r+16&&dist(p,b)<88,'eye pulls safely')
 const half=finalPower(a,directPower(s,a,42*.46))*.5
 steps(1)
 check(Math.abs(a.max-a.h-half)<.0001,'quarter-second half damage')
 p.x+=12;steps(134)
 check(eye.x===p.x&&eye.y===p.y&&dist(p,a)>=a.r+16&&!fields.some(f=>f.kind==='surf'),'following and no early waves')
 check(Math.abs(a.max-a.h-6*half)<.0001,'six pulses')
 const old=dist(a,p);steps(1)
 const waves=fields.filter(f=>f.kind==='surf')
 check(waves.length===4&&waves.every(f=>f.v===29)&&s.cd>0&&dist(a,p)>old+20,'knockback and four half-power waves')
 enterLab();labAcquire(2,6,7)
 const first=foe(68,0),next=foe(0,119)
 steps(1)
 const w=fields.find(f=>f.kind==='wind')
 check(w.seek===first&&w.x>p.x,'nebula initial pursuit')
 steps(29)
 check(first.h>0&&w.held.has(first)&&w.seek===next&&w.y>p.y,'switch on capture')
 steps(36)
 check(dist(first,w)<w.r&&fields.some(f=>f.kind==='meteor'),'carry and meteors')
 draw()
})
console.log('Typhoon damage, safety and release, Nebula capture and retargeting passed')
await a.reload()
await ev(()=>{
 const check=(ok,msg)=>{if(!ok)throw Error(msg)}
 for(const portrait of [false,true]){
  enterLab()
  W=portrait?448:850;H=portrait?850:448;X=W/2;Y=H/2
  labGrant(18,portrait?7:1,0)
  const s=p.skills[18],e=Object.assign(enemy(1,0),{x:p.x-X*.91,y:p.y,h:1e6,max:1e6})
  magic(.01)
  const waves=fields.filter(f=>f.contacts)
  check(waves.length===(portrait?4:2)&&waves[0].x<p.x-X*.98&&waves[1].x>p.x+X*.98,'tide starts')
  for(let j=0;j<159;j++){p.x+=.25;t+=.01;magic(.01)}
  check(waves[0].x>=p.x+X-.01&&waves[1].x<=p.x-X+.01&&e.h<e.max,'crossing and edge damage')
  if(portrait)check(waves[2].y>=p.y+Y-.01&&waves[3].y<=p.y-Y+.01,'reverse tide')
  check(!s.casting&&s.cd>0,'tide cooldown')
 }
 resize();enterLab();labGrant(6,6);grantStone(6);p.mods[1]=.2
 const foe=Object.assign(enemy(1,0),{x:p.x+30,y:p.y,h:1e6,max:1e6})
 magic(.01)
 const wind=fields.find(f=>f.kind==='wind')
 check(Math.abs(wind.r-44*1.5*reachScale())<1e-6,'wind radius')
 draw()

})
console.log('Portrait and landscape tides, edge damage and wind radius passed')
await a.reload()
await ev(()=>{
 const check=(v,label)=>{if(!v)throw Error(label)}
 const step=n=>{for(let i=0;i<n;i++){t+=.01;magic(.01)}}
 check(routeData(10).join()==='10,11,3,3'&&routeData(11).join()==='11,10,2,2','solar lunar routes')
 enterLab();labAcquire(2,10,7)
 const e=Object.assign(enemy(1,50),{h:1e7,max:1e7})
 step(100);draw()
 const ruin=fields.find(f=>f.kind==='ruin')
 check(ruin?.beams.length&&e.h<e.max&&fields.some(f=>f.kind==='solarFire'),'vertical beams and flames')
 step(201)
 check(ruin.wave===15&&p.skills[10].cd===5&&!fields.includes(ruin),'ruin cooldown')
 step(499)
 check(!fields.some(f=>f.kind==='ruin'),'no early recast')
 step(2)
 check(fields.some(f=>f.kind==='ruin'),'ruin recasts after five seconds')
 for(const [id,seconds] of [[5,5],[7,2.75],[10,5],[31,.9],[32,2],[36,4.5]]){
  enterLab();labAcquire(2,id,7)
  const s=p.skills[primary(id)]
  check(skillInterval(s.i,s.ev)===seconds,'fusion cooldown '+id)
  p.mods[4]=.25
  check(Math.abs(skillInterval(s.i,s.ev)-seconds*.8)<1e-8,'fusion haste '+id)
 }
 enterLab();labGrant(10,7,2)
 check(skillInterval(10,p.skills[10].ev)===2.25,'base solar unchanged')
 enterLab();labAcquire(2,11,7);step(1)
 const m=p.skills[11]
 check(shots.length===20&&shots.every(o=>o.chaser&&o.remaining===5&&o.v===21),'twenty moons')
 const first=shots.slice(0,3)
 for(const o of first)Object.assign(o,{x:p.x+50,y:p.y,spreadTime:0})
 const blastTarget=Object.assign(enemy(1,0),{x:p.x+50,y:p.y,h:10000,max:10000})
 const expected=finalPower(blastTarget,directPower(m,blastTarget,84))*.5
 moonCollisions(m)
 check(Math.abs(10000-blastTarget.h-expected)<.001,'half lunar explosion')
 en=[]
 check(first.every(o=>o.l===0)&&shots.filter(o=>o.l>0).length===20&&fx.some(o=>o.lunarBurst),'triple collision and replacement')
 Object.assign(enemy(1,0),{x:p.x+115,y:p.y,h:1e6,max:1e6})
 step(28);draw()
 check(shots.length===20&&shots.some(o=>o.home),'moon homing')
 step(300);check(shots.length===20,'moon replenishment')
 enterLab();labAcquire(2,32,7)
 const target=Object.assign(enemy(1,0),{x:p.x+32,y:p.y,h:1e6,max:1e6})
 const skill=p.skills[16],counts=new Set()
 for(let i=0;i<20;i++){
  shots=[];target.incoming=0;cast(skill,[target]);counts.add(shots.length)
  check(shots.length>=11&&shots.length<=25&&shots.every(o=>o.pellet&&o.pierce&&o.size>=.6&&o.size<=1.55&&o.l*o.speed>=shardNear(7)&&o.l*o.speed<=reachOf(skill)),'random scatter bounds')
  check(new Set(shots.map(o=>o.size)).size>1&&new Set(shots.map(o=>o.l*o.speed)).size>1,'shard diversity')
 }
 check(counts.size>1,'volley variation')
 step(18);check(shots.some(o=>o.crystal),'pursuit after scatter')
 enterLab();play();speedRun=10
 const victim=enemy(1,60)
 damage(victim,1e6,true,16)
 for(let i=0;i<10;i++)tick(.016)
 check(!en.includes(victim)&&p.lastHits[0].flashPending,'lethal queued')
 draw()
 check(Number.isFinite(p.lastHits[0].flashAt),'lethal rendered')
 p.lastHits[0].flashAt-=100;draw()
 check(!p.lastHits.length,'lethal faded')
})
console.log('Both celestial fusions, scatter variation, lethal flashes at 10x passed')
await a.reload()
await ev(()=>{
 enterLab()
 const original=g
 for(const kind of ['normal','elite','boss','warden']){
  const e=enemy(kind==='boss'?4:1,0)
  e[kind]=true;e.h=e.max=10000;e.x=e.y=55
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=110
  g=canvas.getContext('2d')
  function brightness(){
   g.clearRect(0,0,110,110);monster(e)
   const pixels=g.getImageData(0,0,110,110).data
   let sum=0
   for(let j=0;j<pixels.length;j+=4)sum+=pixels[j]*pixels[j+3]
   return sum
  }
  const base=brightness()
  for(let j=0;j<2;j++){
   damage(e,1,true,11);e.h=e.max
   if(brightness()<=base)throw Error('missing flash '+kind)
   e.flashAt-=90
   if(brightness()!==base)throw Error('lingering flash '+kind)
  }
  g=original
 }
})
console.log('Repeated enemy hit flashes and fade passed')
await a.reload()
await ev(()=>{
 enterLab();en=[];p.skills={};labAcquire(2,32,7)
 const s=p.skills[16]
 if(!s?.link?.ok||s.link.b!==30)throw Error('pursuit setup')
 s.cd=100
 for(let i=0;i<4;i++){
  const e=Object.assign(enemy(1,0),{x:p.x+(i%2?32:-32),y:p.y+(i<2?32:-32),h:1e6,max:1e6})
  shoot(s,e,0,30,{pierce:true})
 }
 magic(.01)
 const children=()=>shots.filter(o=>o.crystal&&o.source===16)
 for(const e of en)if(children().filter(o=>dist(o.origin,e)<.01).length!==3)throw Error('missing simultaneous pursuit')
 for(const e of en)ascendHit(s,e,1)
 if(children().length!==12)throw Error('duplicate pursuit')
 t+=.15
 for(const e of en)ascendHit(s,e,1)
 if(children().length!==24)throw Error('pursuit reset')
 t+=.15
 for(const e of en)hit(s,e,1e8)
 if(children().length!==31)throw Error('lethal pursuit')
})
console.log('Four simultaneous pursuit impacts, per-enemy cooldown and lethal hits passed')
await a.reload()
await ev(()=>{
 const check=(ok,msg)=>{if(!ok)throw Error(msg)}
 function reset(n,j){
  enterLab();en=[];p.skills={};labGrant(11,n,j);return p.skills[11]
 }
 function steps(n){for(let k=0;k<n;k++){t+=.01;magic(.01)}}
 function foe(x,y){return Object.assign(enemy(1,0),{x:p.x+x,y:p.y+y,r:3,h:1e6,max:1e6})}
 for(const j of [-1,0,1,2]){
  const s=reset(j<0?1:7,j)
  steps(1)
  check(shots.length>=moonMin(s.l)&&shots.length<=moonMax(s.l),'moon count')
  if(j===2){
   check(shots.every(o=>o.fall&&o.vx<0&&o.vy>0)&&s.nightUntil>t,'eclipse')
   const o=shots[0],spot=o.landing
   shots=[o];s.cd=10
   const x=spot.x-p.x,y=spot.y-p.y,sign=x>0?-1:1
   const center=foe(x,y),near=foe(x+sign*spot.r*.8,y),far=foe(x+sign*(spot.r+10),y)
   steps(Math.max(0,Math.floor((o.wait+o.l)*100)-1));draw()
   check(center.h===center.max&&near.h===near.max,'no airborne eclipse damage')
   steps(3);draw()
   check(!shots.length&&dist(o,spot)<.001&&fx.some(f=>f.lunarBurst),'ground impact')
   check(center.h<center.max&&near.h<near.max&&far.h===far.max,'eclipse area')
   const hp=center.h;steps(10);check(center.h===hp,'single explosion')
   continue
  }
  if(j===1)check(shots.every(o=>o.v===42)&&shots.length===moonMin(7)&&shots.every(o=>o.size===1.55)&&s.cd===skillInterval(11)/2,'full moon')
  else check(new Set(shots.map(o=>o.size)).size>1,'moon size')
  const o=shots[0];shots=[o];s.cd=10
  o.vx=o.speed;o.vy=0;o.x=p.x;o.y=p.y
  for(let k=1;k<=6;k++)foe(18*k,0)
  steps(175)
  check(en.filter(e=>e.h<e.max).length===(j===1?5:j===0?6:2),'moon hits '+j)
  if(j===0)check(Math.abs(en[0].max-en[0].h-2*finalPower(en[0],directPower(s,en[0],42)))<.001,'moon return')
 }
 enterLab();p.skills={};en=[]
 const origin=foe(0,0),first=foe(44,0)
 crystalShot(origin,0,30,'#a1ffef')
 const o=shots[0]
 steps(25)
 check(o.seen.has(first)&&!o.home&&o.l>0,'search after piercing')
 const next=foe(136,25)
 steps(1)
 check(o.home===next,'reacquire outside original radius')
 steps(55)
 check(o.seen.has(next)&&!shots.length,'hit and expire')
})
console.log('Moon volleys, eclipse, pierce limits, return hits and continued fragment seeking passed')
await a.reload()
await ev(()=>{
 const check=(ok,msg)=>{if(!ok)throw Error('solar '+msg)}
 const foe=(x,y,h=1e5)=>Object.assign(enemy(1,0),{x:p.x+x,y:p.y+y,h,max:h,r:3})
 function reset(n,j){
  enterLab();en=[];p.skills={};labGrant(10,n,j);return p.skills[10]
 }
 function step(n){for(let i=0;i<n;i++){t+=.01;magic(.01)}}
 const s=reset(1),cross=foe(40,0),strong=foe(90,0,2e5),off=foe(40,7)
 step(24)
 check(strong.h===strong.max&&fields[0].beams[0].root===strong,'priority and interval')
 step(1)
 check(strong.h<strong.max&&cross.h<cross.max&&off.h===off.max,'segment')
 grantStone(10);step(25)
 check(off.h<off.max,'stone width')
 strong.h=0;step(1)
 check(!s.casting&&s.cd>0&&!fields.length,'no replacement')
 reset(7,0)
 const root=foe(80,0,2e5)
 for(let i=0;i<4;i++)foe(-80,35*i-55,2e5)
 const side=foe(80,40);foe(110,40);foe(100,-50);foe(100,60)
 step(25);draw()
 check(fields[0].beams.length===5&&fields[0].beams[0].branches.length===3,'split count')
 check(Math.abs(root.max-root.h-2*(side.max-side.h))<.001,'split damage')
 const hp=side.h;root.h=0;step(25)
 check(side.h===hp,'split disconnected')
 const seek=reset(7,1),first=foe(90,0)
 step(25);first.h=0;step(30)
 const next=foe(40,40)
 step(20)
 check(next.h<next.max,'replacement after gap')
 step(225)
 check(!seek.casting&&seek.cd>0,'original expiry')
 const blaze=reset(7,2)
 foe(60,0);step(99)
 check(fields.length===1,'no early fire')
 step(1);draw()
 check(fields.some(f=>f.kind==='solarFire'),'fire')
 step(200)
 check(!blaze.casting&&blaze.cd>0&&fields.some(f=>f.kind==='solarFire'),'independent cooldown')
})
console.log('Solar beam targeting, damage, branches, replacement and burns passed')
await a.reload()
await ev(()=>{
 for(const i of [30,16]){
  enterLab();p.skills={};shots=[]
  en=[[0,0],[85,0],[-60,32]].map(([x,y])=>Object.assign(enemy(1,0),{x:p.x+x,y:p.y+y,h:5000,max:5000,r:4}))
  ascendHit({i,link:{b:i===30?16:30}},en[0],1)
  if(shots.length!==(i===30?6:2))throw Error('crystal count '+i)
  const o=shots[0];shots=[o]
  for(let j=0;j<8;j++)magic(.01)
  const old=o.home,other=en.find(e=>e!==old&&e!==en[0])
  if(!old)throw Error('crystal lock '+i)
  old.h=0
  const vx=o.vx,vy=o.vy
  magic(.01)
  if(o.home!==other||Math.hypot(vx-o.vx,vy-o.vy)<1)throw Error('crystal turn '+i)
  for(let j=0;j<75;j++){other.y+=.1;magic(.01)}
  if(!o.seen.has(other)||other.h>=5000)throw Error('crystal pursuit '+i)
  en=[en[0]];shots=[]
  ascendHit({i,link:{b:i===30?16:30}},en[0],1)
  const solo=shots.slice()
  for(let j=0;j<75;j++)magic(.01)
  if(solo.length!==(i===30?6:1)||solo.some(q=>!q.seen.has(en[0])))throw Error('solo return '+i)
 }
})
console.log('Both crystal fusions turned, reacquired and hit moving targets')
await a.reload()
await ev(()=>{
 const check=(v,msg)=>{if(!v)throw Error(msg)}
 const snapshot=JSON.stringify(save),disk=localStorage.moonAtlasSave1
 enterLab()
 speedRun=10
 raceStart()
 for(let i=0;i<188;i++)tick(.016)
 check(speedRun===10&&lab.race.target,'race speed')
 for(let i=0;i<20;i++)tick(.016)
 damage(en[0],160,true,30)
 speedUp()
 for(let i=0;i<20;i++)tick(.016)
 check(speedRun===1&&gameDps(en[0].total,t-en[0].spawnTime)==='250','live game DPS')
 $('labBtn').click()
 check(ui.querySelector('tbody td:nth-child(3)').textContent==='250'&&ui.innerText.includes('DPS 250'),'game DPS after speed change')
 labPanel()
 labGrant(30,7,2)
 acquire({g:3,id:1})
 p.x=-73;p.y=34;labSpawn(0)
 p.x=-85;p.y=126;labSpawn(0)
 p.x=p.y=0;play()
 check(!isInRange(p.skills[30],en[1]),'second target outside initial range')
 for(let j=0;j<1000;j++)tick(.01)
 check(en[1].total>0&&en[0].total>0,'full volley tracks from last hit')
 pause.click()
 check(ui.querySelector('.pauseSheet')&&ui.innerText.includes('유리 송곳')&&ui.innerText.includes('유도 탄두'),'lab pause inventory')
 toggle()
 $('labBtn').click()
 check($('labLv'),'lab settings separate')
 enterLab()
 check(instantOdds({},true)===.05&&instantOdds({},false)===0,'innate judgment')
 check([{n:4},{group:{}},{warden:true},{dummy:true}].every(e=>!instantOdds(e,true)),'judgment immunity')
 grantRelic(17)
 check(Math.abs(instantOdds({},true)-.0975)<1e-9,'independent item roll')
 enterLab()
 for(const i of [8,29]){
  enterLab()
  labGrant(i,1,0)
  const victim=Object.assign(enemy(1,0),{x:35,y:0,h:1,dx:-15})
  cast(p.skills[i],[victim])
  const strike=fx.find(f=>f.dark===i)
  check(kills===1&&victim.h<=0&&(i===29?strike.sunk:strike.fallen&&strike.side===1),'lethal dark attack')
  en=[]
  for(let n=0;n<72;n++){
   tick(.016)
   if(n%5===0)draw()
  }
  check(!fx.includes(strike)&&kills===1,'dark attack expires without duplicate kill')
  labSpawn(0)
  cast(p.skills[i],en)
  check(en[0].total>0&&!fx.some(f=>f.sunk||f.fallen),'living target remains')
 }
 enterLab()
 check(routeData(8).join()==='8,29,3,1'&&routeData(29).join()==='29,8,3,2','shadow recipes')
 check(recipes[8][3]==='암살'&&recipes[29][3]==='심연의 왕','renamed recipes')
 labAcquire(2,29,7)
 labSpawn(0)
 play()
 tick(.01)
 const king=fields.find(f=>f.kind==='king'),royal=p.skills[29]
 check(king&&king.holdsCooldown&&royal.casting&&en[0].total===0,'summon before damage')
 check(king.r===117,'enlarged king')
 const pulled=Object.assign(enemy(1,0),{x:king.x+150,y:king.y,speed:0,h:1e6,max:1e6})
 const outside=Object.assign(enemy(1,0),{x:king.x+165,y:king.y,speed:0})
 kingTick(king,[pulled,outside],.1)
 check(Math.abs(dist(pulled,king)-134.4)<1e-6&&Math.abs(dist(outside,king)-165)<1e-6,'king pull boundary')
 en=en.filter(e=>e.dummy)
 p.x=king.x+king.r+11;p.y=king.y;labSpawn(0)
 p.x+=2;labSpawn(0);p.x=p.y=0
 for(let n=0;n<3;n++){
  for(let j=0;j<40;j++)tick(.01)
  draw()
  check(king.swings===n+1&&en[0].total>0&&en[1].total===en[0].total&&!en[2].total,'king radius '+n)
  check(fields.length===1&&royal.casting&&!royal.cd,'no old wells or early cooldown')
 }
 for(let j=0;j<36;j++)tick(.01)
 check(!fields.length&&!royal.casting&&royal.cd>0,'king despawn')
 enterLab()
 check(instantOdds({},'finisher')===.09&&instantOdds({n:4},'finisher')===0,'neck strike execution')
 for(const combo of [false,true]){
  enterLab()
  labGrant(8,7,2)
  if(combo)labAcquire(2,8,7)
  labSpawn(0)
  const dummy=en[0],skill=p.skills[8]
  play()
  tick(.01)
  const first=dummy.total,cd=skill.cd
  check(first>0&&delay.length===1&&cd>0,'first ambush')
  for(let n=0;n<25;n++)tick(.01)
  check(dummy.total===first*2&&skill.cd<cd,'second ambush')
  for(let n=0;n<25;n++)tick(.01)
  check(Math.abs(dummy.total-first*(combo?3:2))<1e-6&&!delay.length&&!fields.length&&!shots.length,'shadow sequence')
  check(fx.some(o=>o.step===3)===combo,'finisher visual')
  draw()
 }
 enterLab()
 for(const id of [1,25]){
  enterLab()
  labGrant(id,1,0);labSpawn(0);play()
  p.x=50;tick(.01)
  const bolt=fx.find(f=>f.lightning)
  check(bolt&&bolt.l>.39,'lightning lifespan')
  const total=en[0].total
  for(let j=0;j<25;j++)tick(.01)
  check(fx.includes(bolt)&&bolt.l<.2,'lingering lightning')
  draw()
  for(let j=0;j<18;j++)tick(.01)
  check(!fx.includes(bolt)&&total===en[0].total,'fade without extra hits')
 }
 enterLab()
 for(const branch of [-1,0,1,2,3]){
  enterLab()
  if(branch===3)labAcquire(2,0,7)
  else labGrant(0,branch<0?1:7,branch)
  play();tick(.016)
  const before=fam.length
  grantStone(0)
  for(let j=0;j<40;j++)tick(.016)
  check(fam.length===before+2,'resonant satellite count')
  draw()
  for(const o of fam){
   const x=Math.round((X+o.x-p.x)*c.width/W),y=Math.round((Y+o.y-p.y)*c.height/H)
   check(Math.min(...g.getImageData(x,y,1,1).data.slice(0,3))>230,'white satellite core '+branch)
  }
 }
 enterLab()
 const discovered=JSON.stringify(save.artifacts)
 for(let g=0;g<grades.length;g++){
  labArtifacts(g)
  const list=artifactList(g)
  check(ui.querySelectorAll('.tcg').length===list.length&&!ui.innerText.includes('???'),'lab artifact cards')
  const {id}=list[0]
  for(let n=0;n<2;n++){
   ui.querySelector('.tcg').click()
   check($('labTake').disabled===(g>=3&&n===1),'unique item')
   if(!$('labTake').disabled)$('labTake').click()
  }
  check(labArtifactCount(g,id)===(g>=3?1:2),'lab artifact grant')
 }
 check(JSON.stringify(save.artifacts)===discovered,'no artifact discovery in lab')
 enterLab()
 labBook()
 check(ui.querySelectorAll('.tcg').length===13,'lab spells')
 labBook(1)
 check(ui.querySelectorAll('.tcg').length===10,'lab training')
 labBook(2)
 check(ui.querySelectorAll('.tcg').length===16,'lab combinations')
 for(let id of activeRecipes){
  labDetail(2,id)
  $('labGrant').click()
  let [a,b]=routeData(id)
  check(p.skills[a].link.recipe===id&&p.skills[a].link.ok&&p.retired[b]&&p.tokens===3,'lab combo '+id)
 }
 enterLab()
 check(levelCardCount(0)===3,'no luck')
 p.mods[11]=.1
 check(levelCardCount(.099)===4&&levelCardCount(.1)===3,'10 percent luck')
 p.mods[11]=1
 labLevel(1)
 check(choice.length===4&&new Set(choice).size===4&&ui.querySelectorAll('.levelCards .card').length===4,'four options')
 pick(3)
 check(state==='paused','fourth pick')
 enterLab()
 labGrant(30,6,0)
 labLevel(10)
 check(state==='up'&&p.lv===2&&choice[0]===30,'lab level choices')
 pick(0)
 check(state==='evolve'&&p.lv===2,'wait for evolution')
 evolvePick(30,1)
 check(state==='up'&&p.lv===3&&p.skills[30].branch===2,'next level after evolution')
 for(let j=0;j<9;j++){
  check(state==='up'&&p.lv===j+3,'lab queued level '+j)
  pick(0)
  if(state==='evolve')evolvePick(Object.values(p.skills).find(s=>!s.ev&&s.l===7).i,0)
 }
 check(state==='paused'&&$('labLv').textContent==='11','lab return')
 enterLab()
 for(let i of [30,0,PASS]){
  labAcquire(i>=PASS?1:0,i,7)
 }
 check(p.u[0]===7&&p.skills[0].branch===1&&p.skills[30].l===7,'lab skills')
 $('labEnemy').value=4;labSpawn(1);play()
 const firstBoss=en[0]
 check(labBossBars().length===1&&labBossBars()[0].ratio===1,'lab full boss HP')
 damage(firstBoss,1000,true)
 check(labBossBars()[0].ratio===firstBoss.h/firstBoss.max&&firstBoss.h<firstBoss.max,'lab boss damage')
 const other=Object.assign(enemy(4,0),{x:firstBoss.x,y:firstBoss.y})
 const bars=labBossBars()
 check(bars.length===2&&(bars[0].x!==bars[1].x||bars[0].y!==bars[1].y),'separate HP bars')
 draw()
 damage(other,1e7,true)
 en=en.filter(e=>e.h>0)
 check(labBossBars().length===1&&state==='play','boss death keeps lab open')
 check(!$('labControls').hidden&&$('removeDummy').disabled,'lab target controls')
 p.x=12;p.y=-21
 $('addDummy').click()
 check(en[1].x===12&&en[1].y===-21,'target at player')
 p.x=90
 $('addDummy').click()
 p.x=20
 $('removeDummy').click()
 check(en.length===2&&en[0].n===4&&en[1].x===90,'remove nearest only')
 $('removeDummy').click()
 check(en.length===1&&$('removeDummy').disabled,'last dummy removed')
 $('addDummy').click()
 damage(en[1],999999,true)
 check(en.length===2&&en[1].h===2000,'dummy survives')
 raceStart()
 for(let i=0;i<180;i++)tick(.016)
 check(!en.length,'countdown')
 for(let i=0;i<100;i++)tick(.016)
 check(en.length===1&&en[0].dummy&&dist(en[0],p)>0&&$('addDummy').hidden&&$('removeDummy').hidden,'race puppet')
 const raceTime=t
 toggle()
 check(ui.querySelector('.pauseSheet')&&lab.race,'race pause')
 toggle()
 check(t===raceTime&&lab.race,'race resume')
 $('labBtn').click()
 check(ui.innerText.includes('중도 종료'),'race cancel')
 raceStart()
 for(let i=0;i<2100&&state==='play';i++)tick(.016)
 check(ui.innerText.includes('30.00초')&&ui.querySelectorAll('tbody tr').length===2,'race results '+ui.innerText)
 leaveLab()
 check(JSON.stringify(save)===snapshot&&localStorage.moonAtlasSave1===disk,'lab save isolation')
})
console.log('lab, countdown, interruption, skill damage and save isolation passed')
await ev(()=>{
 setup();start();p.auto=false
 const check=(v,k)=>{if(!v)throw Error(k)}
 const cells=new Set()
 for(let i=0;i<31;i++){
  evolve(i)
  const tiles=ui.querySelectorAll('.evo .painting')
  check(tiles.length===3&&recipes[i][5].length>40,'evolution '+i)
  for(const el of tiles){
   check(getComputedStyle(el,'::before').backgroundImage.startsWith('url("data:image/webp'),'image')
   cells.add(el.outerHTML)
  }
 }
 check(cells.size===93,'unique illustrations')
 check(passive.every(([name],k)=>name.endsWith('수련')&&passiveArt(k).includes('evoC')),'training')
 state='paused';t=10;en=[];fields=[];shots=[];p.skills={}
 const spell=i=>({i,l:7,link:{ok:true,b:recipes[i][0]}})
 const e=enemy(1,20);Object.assign(e,{x:p.x+20,y:p.y,h:1e6,max:1e6})
 const poison=spell(9)
 for(let j=0;j<7;j++){ascendHit(poison,e,1);t+=.35}
 check(e.thorns===30,'thorns cap')
 t++;ascendHit(poison,e,1);check(!e.thorns,'thorns expire')
 const mine=spell(23)
 zone32(mine,e,46,8,'mine',60)
 zone32(mine,offset(e,0,40),46,8,'mine',60)
 secondaryTick(fields[0],.016,[e])
 check(fields[1].l===.12,'adjacent mine')
 fields=[];e.incoming=0
 shoot(null,p,0,63,{source:10,back:true,pierce:true,tint:'#ffda88'})
 const before=e.h
 for(let j=0;j<90;j++){magic(.01);t+=.01}
 check(Math.abs(before-e.h-2*finalPower(e,63))<.001,'crescent return')
})
console.log('93 evolution cards, training, thorns, mines and return hit passed')
await ev(()=>{
setup();start();state='paused';spawn=999
function ok(v,k){if(!v)throw Error(k)}
ok($('liveAuto').hidden,'uncleared map')
p.inv=0
for(let i=23;i<27;i++){ok(relicPool().includes(i),'pool');grantRelic(i)}
ok(p.inv===1.5,"relic protection");p.inv=0
let e=enemy(1,60);e.h=e.max=10000;ok(finalPower(e,100)===100,'sun delay');p.still=3.7;ok(finalPower(e,100)===120,'sun rise');p.still=6.2;ok(finalPower(e,100)===140,'power');hurt(20);ok(p.hp===87,'shield')
let s=p.skills[30];s.cd=s.recharge=10;keys.KeyD=1;tick(.01);ok(Math.abs(p.motion-86)<.1&&s.cd<7.41,'motion');keys.KeyD=0;tick(.01);ok(s.cd>9.96,'restore')
for(let i=0;i<31;i++){hitsUntil=[];hitNext=[];impactSound(i);ok(hitNext[i]>0,'sound'+i)}
for(let i=1;i<=10;i++){mapStage=i;for(let era=0;era<3;era++)monster({...e,era})}
mapStage=1
let b={s:{i:2,l:7,ev:'circle',link:{ok:true,b:30}},r:80,w:Math.PI,cd:0,l:1}
shots=[]
for(let j=0;j<100;j++)breathe(b,.01,[])
ok(shots.length===6&&shots[0].vx===-shots[1].vx,'breath')
shots=[];fields=[];let w={s:{i:6,l:7,link:{ok:true,b:5}},kind:'wind',v:40,r:45,dir:0,x:p.x,y:p.y,l:2,cd:0}
en=[e];addZone(w);Object.assign(e,offset(p,0,38))
for(let j=0;j<20;j++){t+=.01;magic(.01)}
ok(fields.length>=3&&dist(e,w)<5,'storm '+fields.length+' '+dist(e,w))
p.mods[7]=1;hit(s,e,1);ok(fx.some(o=>o.reap)&&p.ledger['즉사'],'instant')
draw();p.traders=[{x:p.x,y:p.y}];openEncounter();if(state!=='market')throw Error(state)
revealStock(2,ui.querySelectorAll('.backcard')[2]);flipStock()
})
await a.waitForTimeout(1100)
console.log(await ev(()=>{
let n=stockTotal();p.wallet=n-1;buyStock();if(stockTotal()!=n)throw Error('low')
p.wallet=n;updateShop()
const item=ui.querySelectorAll('.stock .prize')[1]
item.click();if(p.wallet!==n||p.stock[1].sold)throw Error('early purchase')
item.click();if(!p.stock[1].sold)throw Error('purchase confirmation')
buyStock();if(p.wallet||stockTotal())throw Error('buy')
end(false);if(!ui.querySelector('progress'))throw Error('report')
return [ui.querySelectorAll('table').length,ui.querySelector('.results').scrollHeight]
}))


await a.reload()
console.log(await ev(()=>{
setup();start();state='paused';p.inv=300;spawn=9999
for(let k=1;k<=10;k++){
mapStage=k;t=1350;en=[];hazards=[];shots=[];p.nextRegion=t;p.nextGuard=9999;p.nextHunter=9999
population(.016)
if(hazards.length||en.some(e=>e.raider)!==[3,7,10].includes(k))throw Error('stage '+k)
let e=Object.assign(enemy(3,32),{elite:true,cd:0});specialMove(e,.016,32)
bossCast(e)
if(shots.some(o=>o.bad)||hazards.length)throw Error('non-boss attack')
bossCast(enemy(4,100))
if(!shots.some(o=>o.bad)||!!hazards.length!==[2,5,10].includes(k))throw Error('boss attack '+k)
draw()
}
mapStage=1;t=0;hazards=[];en=[];p.skills={}
for(const id of activeRecipes){
let i=primary(id)
let s=p.skills[i]={i,cd:0,l:7,ev:i===0?1:variants[i][recipes[id][1]-1],link:{recipe:id,a:i,b:recipes[id][0],ok:true,title:recipes[id][3]}}
en=[];fields=[];delay=[];shots=[];fx=[]
for(let j=0;j<10;j++)Object.assign(enemy(1,i===24?reachOf(s):j===0?12:45),{h:1e6,max:1e6})
if(i===0){
 for(const [w,h] of [[448,448],[448,800],[680,448]])for(const n of [7,9,11]){
  W=w;H=h;X=w/2;Y=h/2;deploySatellites(s,n)
  if(!s.units.some(o=>Math.hypot(o.dx,o.dy)<=100))throw Error("initial coverage")
  const minGap=n===11&&w===h?139:200
  for(let j=0;j<5;j++){
   const before=s.units.map(o=>({...o}))
   deploySatellites(s,n)
   if(!s.units.some(o=>Math.hypot(o.dx,o.dy)<=100))throw Error("relocation coverage")
   s.units.forEach((o,k)=>{
    if(Math.hypot(o.dx-before[k].dx,o.dy-before[k].dy)<100)throw Error('satellite displacement')
   })
  }
  for(const o of s.units){
   if(Math.abs(o.dx)>X||Math.abs(o.dy)>Y||s.units.some(q=>q!==o&&Math.hypot(q.dx-o.dx,q.dy-o.dy)<minGap-1e-6))throw Error('satellite spacing')
  }
 }
 resize();en=[];magic(.01)
 const clock=t,old=s.units.map(o=>({...o})),dest=s.flight.at(-1)
 s.units[0].cd=t+6
 for(let j=1;j<=51;j++){
  t=clock+j/10;fam=[];satelliteControl(s,[])
  if(!s.units.some(o=>Math.hypot(o.dx,o.dy)<=100.00001))throw Error('flight coverage')
  const gap=(a,b)=>Math.hypot(a.dx-b.dx,a.dy-b.dy)
  if(j===25&&s.units.some((o,i)=>gap(o,old[i])<1e-6))throw Error('stationary satellite')
  if(j===50&&s.units.some((o,i)=>gap(o,dest[i])>.001||gap(o,old[i])<100))throw Error('flight arrival')
  if(j===51&&s.units.some((o,i)=>gap(o,dest[i])<1e-6))throw Error('flight restart')
 }
 if(s.units[0].cd<=t)throw Error('satellite cooldown')
 draw();t=clock;s.flight=null;fam=[];satelliteControl(s,[]);s.units.forEach(o=>o.cd=0)
 const [u,v]=s.units
 const pos=offset(u,angle(u,p),101)
 satelliteControl(s,[{...pos,h:1e6}])
 if(u.cd>t)throw Error('satellite out of range')
 shots=[];s.units.forEach(o=>o.cd=0)
 const a=Object.assign(enemy(1,1),offset(u,angle(u,p),40),{h:1e6,max:1e6})
 const b=Object.assign(enemy(1,1),offset(v,angle(v,p),40),{h:1e6,max:1e6})
 magic(.01);magic(.01)
 if(shots.length!==2||shots.some(o=>!o.satellite)||u.cd<=t||v.cd<=t)throw Error('independent satellite fire')
}
const effectsSeen=new Set()
for(let j=0;j<(id===34?112:94);j++){
t+=.016;magic(.016)
if(j%22===0)draw()
for(const f of fields)if(f.secondary)effectsSeen.add(f.kind)
for(const o of shots)if(o.crystal)effectsSeen.add(o.home?'seeker':'shard')
}
const effect={5:'vortex',6:'meteor',31:'shard',32:'seeker',33:'vortex',34:'surf',35:'meteor',36:'surf'}[id]
if(effect&&!effectsSeen.has(effect))throw Error('missing '+effect+' for '+id)
delete p.skills[i]
}
const missing=activeRecipes.filter(id=>!p.ledger[recipes[id][3]])
if(missing.length)throw Error('Missing fusion damage '+missing)
return missing
}))

await a.reload()
console.log(await ev(()=>{
save.cleared=1;mapStage=2;setup();start();en=[];spawn=999;t=1196.9;nextElite=1200;p.hordeIndex=4;p.market=1;p.nextGuard=p.nextHunter=9999
let ok=(v,n)=>{if(!v)throw Error(n)}
for(let i=0;i<315;i++)tick(.01)
ok(!!p.siege&&en.length===43,'spawn '+en.length)
let ar=p.siege,e=ar.knight
p.inv=90
for(let j=0;j<194;j++)tick(.01)
state='paused';ui.style.display='none';pause.hidden=true;draw()
return [e.h,ar.r,en.length]
}))

console.log(await ev(()=>{
let ar=p.siege,e=ar.knight
function ok(v,n){if(!v)throw Error(n)}
p.x=600;t=1246;p.inv=0;siegeTick();ok(dist(p,ar.core)<=253.001&&p.hp===100&&en.length>43,'boundary')
for(let j=0;j<10;j++)wardenMove(e,.05,dist(p,e))
ok(!shots.some(o=>o.bad)&&!hazards.length,'warden attacks')
p.mods[7]=1;hit(p.skills[30],e,1);ok(e.h>0,'instant')
damage(e,1e7);ok(!p.siege&&p.rewards.length===1&&p.quest.waves===1,'reward')
offerRelic();ok(state==='relic'&&choice.length===3,'pool')
const relicCard=ui.querySelector('.treasure .card')
relicCard.click();ok(!p.relics.length&&state==='relic','first relic tap')
relicCard.click()
ok(p.relics.length+p.stones.size===1,'collection')
t=1500;raid=null;waves(.016);ok(!p.siege&&nextElite===1800&&en.filter(e=>e.group?.rank===5).length===7,'later')
return [p.relics.length,nextElite]
}))

await a.reload()
console.log(await ev(()=>{
setup();start();mapStage=4;let e=enemy(4,156);e.cd=0;shots=[]
function check(v){if(!v)throw Error('failed '+shots.length)}
e.x=p.x+X+10;e.y=p.y
bossAttackTick(e,5);check(!shots.length)
e.x=p.x+100;bossAttackTick(e,.79);check(!shots.length)
e.y=p.y+Y;bossAttackTick(e,1);e.y=p.y;bossAttackTick(e,.79);check(!shots.length)
bossAttackTick(e,.02);check(shots.length===6&&shots.every(s=>s.x===e.x&&s.y===e.y&&s.vx<0&&Math.abs(s.vy)>40))
shots=[];bossAttackTick(e,2);check(shots.length===7&&Math.abs(shots[3].vy)<.01)
draw();return 'ok'
}))

for(const stage of [1,2,4,7,9,10]){
 await a.evaluate(()=>localStorage.clear())
 await a.reload()
 console.log(await a.evaluate(stage=>{
   save.cleared=stage-1;mapStage=stage;setup();start()
   const until=stage===1?900:1800
   for(const type of [{hunter:true},{elite:true},{elite:true,group:{left:1}}]){
     for(let i=0;i<100;i++){
       drops=[]
       dropTreasure({x:0,y:0,n:3,...type})
       const gems=drops.filter(o=>o.v>0)
       if(![3,4].includes(gems.length)||gems.some(o=>o.v!==3))throw Error('gem reward')
     }
   }
   drops=[];p.chests=[];en=[];p.nextGuard=p.nextHunter=spawn=9999
   p.hordeIndex=stage===1?3:6;nextElite=until;p.inv=10
   t=until-.1;tick(.05)
   if(boss)throw Error('early boss')
   tick(.06)
   if(!boss||raid?.elite)throw Error('boss missing or wave overlap')
   boss.h=0;tick(.01)
   if(save.unlocked.includes(land()[2])!==activeSchool(land()[2]))throw Error('boss unlock')
   if(save.cleared!==stage||state!=='end')throw Error('completion '+state)
   if(!validSnapshot({save,best,format:1}))throw Error('save after clear')
   return [stage,until,'cleared']
 },stage))
}
await ev(()=>localStorage.clear())
await a.reload()
console.log(await ev(()=>{
 function check(ok,msg){if(!ok)throw Error(msg)}
 check(document.querySelector('.gameVersion').textContent==='v'+GAME_VERSION,'version')
 save.cleared=4
 atlas(5);check(!document.querySelector('.autoMode'),'locked')
 atlas(4);check(!document.querySelector('.autoMode'),'atlas has no auto option');visit(4)
 document.querySelector('.autoMode input').click()
 check(document.querySelector('.autoMode input').checked,'checked')
 const originalPanel=panel
 panel=(s,h)=>{check(s==='play','unexpected panel '+s);originalPanel(s,h)}
 start()
 check(p.auto&&state==='play'&&p.opening===0&&p.skills[30].branch===1,'opening & evolution')
 check(speedRun===10&&$('pace').textContent==='10×','auto speed')
 const control=$('liveAuto')
 check(!control.hidden&&control.getAttribute('aria-pressed')==='true','auto visible')
 control.click()
 check(!p.auto&&speedRun===10&&control.textContent==='자동 꺼짐','auto off')
 control.click()
 check(p.auto&&speedRun===10,'auto on')
 for(const v of [1,1.5,3,6,10]){speedUp();check(speedRun===v,'speed')}
 en=[];spawn=999;drops=[];p.inv=100
 spritesLoot=[{id:2,x:85,y:0,until:22,stun:15}]
 p.chests=[{x:160,y:0}]
 p.traders=[{x:230,y:0}]
 p.wallet=1250
 for(let i=0;i<230;i++)tick(.016)
 check(p.fairies===1&&!p.chests.length&&!p.traders.length&&state==='play','collection')
 let balance=1250
 for(const item of p.stock){
   check(!!item.sold===(item.price<=balance),'order')
   if(item.sold)balance-=item.price
 }
 check(balance===p.wallet&&p.arts.length+p.relics.length===1+p.stock.filter(i=>i.sold).length,'chest & budget')
 p.rewards.push(1);offerRelic();check((choice[0]>=relics.length?resonant(choice[0]-relics.length):p.relics.at(-1)===choice[0])&&!p.rewards.length,'relic')
 p.xp=p.need;level();check(state==='play'&&p.lv===11,'level')
 panel=originalPanel;state='paused'
 return 'automatic play passed'
}))
await a.evaluate(()=>localStorage.clear())
await a.reload()
console.log(await ev(()=>{
 mapStage=1;setup();start();en=[];spawn=999;drops=[]
 p.xp=p.need;level()
 const cards=ui.querySelectorAll('.cards .card')
 cards[0].click();cards[1].click()
 if(state!=='up'||!cards[1].classList.contains('chosenCard')||cards[0].classList.contains('chosenCard'))throw Error('choice switch')
 cards[0].click();cards[0].click()
 const hp=p.hp
 if(p.inv!==1.5)throw Error('choice invulnerability')
 for(const speed of [1,1.5,3,6,10]){
   if(speedRun!==speed)throw Error('pace '+[state,speedRun,speed,p.xp,p.need])
   protectChoice()
   last=performance.now()-1450/speed; backgroundStep()
   hurt(10)
   if(p.hp!==hp)throw Error('early damage')
   last=performance.now()-100/speed; backgroundStep()
   if(p.inv>0)throw Error('protection expired late')
   speedUp()
 }
 hurt(10)
 if(p.hp>=hp)throw Error('damage missing')
 p.inv=5;protectChoice()
 if(p.inv!==5)throw Error('longer protection shortened')
 state='paused'
 return 'choice protection passed'
}))
await a.reload()
console.log(await ev(()=>{
 const version=document.querySelector('.gameVersion')
 if(version.textContent!=='v'+GAME_VERSION||version.getBoundingClientRect().right<innerWidth-30)throw Error('version')
 mapStage=1;setup();start();p.skills[30].l=7
 for(let j=0;j<passive.length*7;j++){
   rollChoices()
   const card=document.querySelector('.card.pass')
   if(!card||card.textContent.includes('진화 가능')||!card.textContent.includes('/ 7'))throw Error('passive card')
   pick(0)
 }
 rollChoices()
 const expected=[72,28.8,120,172.8,57.6,57.6,9.6,72,48,14]
 if(expected.some((x,i)=>Math.abs(bonus(i)-x)>1e-6)||Math.abs(reachScale()-1.48)>1e-6)throw Error('passive scaling')
 if(choice.length||p.u.some(v=>v!==7)||p.max!==220||Math.abs(hasteFactor()-.712)>1e-6)throw Error('passive cap')
 pausePanel()
 if(!ui.innerText.includes('받는 피해 −57.6%')||ui.innerText.split('7 / 7').length<10)throw Error('passive totals')
 return [GAME_VERSION,p.u]
}))
await a.reload()
console.log(await ev(()=>{
 mapStage=1;setup();start();state='paused'
 function castOnce(i,ev='',fusion=false){
   en=[];delay=[];fields=[];shots=[];t=1;p.roster=[i]
   const s={i,l:1,cd:0,ev,heal:0}
   if(fusion)s.link={a:i,b:recipes[i][0],ok:true,title:recipes[i][3]}
   p.skills={[i]:s}
   const e=enemy(1,0);e.x=p.x+40;e.y=p.y;e.h=e.max=1e7
   magic(.01)
   return s
 }
 for(let i=0;i<31;i++){
   const s=castOnce(i)
   if(i===24){
     if(s.mirrors.length!==1||s.cd||shots.length||en[0].h===en[0].max)throw Error('mirror contact')
     continue
   }
   if(i===0){if(!s.units.length||s.cd)throw Error('orbit');continue}
   if(i===3){if(!shots.length||s.units[0].cd<=t)throw Error('fairy');continue}
   if([2,6,9,10,12,14,17,18,23].includes(i)){
     if(!s.casting||s.cd||!fields.length)throw Error('early cooldown '+i)
     en=[]
     for(let n=0;n<1300&&s.casting;n++){t+=.01;magic(.01)}
     if(fields.length||s.cd!==skillInterval(i))throw Error('duration '+i)
   }else if(s.casting||s.cd!==skillInterval(i))throw Error('late cooldown '+i)
 }
 const mirror=castOnce(24,variants[24][1],true)
 if(mirror.mirrors.length!==4||!shots.length||mirror.cd)throw Error('mirror fusion')
 mirrorArt(mirror)
 const foe=en[0]
 delete foe.reflection
 foe.dx=-30;foe.dy=10
 reflectEnemy(foe,0,.5)
 if(foe.reflection||reflectionChance({n:4})||reflectionChance({warden:true}))throw Error('mirror immunity')
 for(const kind of ['elite','hunter','raider','group','guard','horde','rush']){
  if(reflectionChance({[kind]:true})!==.1)throw Error('mirror class '+kind)
 }
 reflectEnemy(foe,0,.499)
 if(Math.abs(foe.reflection.dir-Math.atan2(10,30))>1e-6)throw Error('reflection angle')
 const obstacle=Object.assign(enemy(3,0),{x:foe.x+4,y:foe.y,h:100})
 const hp=foe.h
 specialMove(foe,.01,40)
 if(foe.x<=p.x+40||foe.y<=p.y)throw Error('reflection direction')
 mirrorCollisions();mirrorCollisions()
 if(foe.h!==hp-20||obstacle.h!==90)throw Error('mutual contact damage')
 t+=2
 if(specialMove(foe,.01,40)||foe.reflection)throw Error('reflection duration')
 const glass=castOnce(24)
 en=[];shots=[]
 const incoming={x:p.x+35,y:p.y,vx:-100,vy:30,bad:true,tint:'#ff3355',l:4,reverse:t+1}
 const miss={...incoming,y:p.y-30}
 const tracked={...incoming,track:t+1}
 shots=[incoming,miss,tracked]
 glass.phase=-.028
 magic(.01)
 if(incoming.bad||incoming.tint!=='#247bff'||incoming.vx!==100||incoming.vy!==30||incoming.reverse||!miss.bad)throw Error('mirror bullet angle or miss')
 if(tracked.bad||tracked.track||tracked.vx<=0)throw Error('tracking not cleared')
 shotArt(incoming)
 const target=Object.assign(enemy(1,0),{x:p.x+63,y:p.y+9,h:100,max:100})
 shots=[incoming]
 for(let j=0;j<25;j++){t+=.01;magic(.01)}
 if(target.h>=100||shots.length)throw Error('reflected bullet damage')
 const bolt=castOnce(1,'echo')
 if(!delay.length||!bolt.cd)throw Error('echo')
 const breath=castOnce(2,'inferno')
 for(let j=0;j<46;j++){t+=.01;magic(.01)}
 if(!breath.cd||!fields.some(f=>f.secondary))throw Error('lingering flames')
 const swords=castOnce(7,'',true)
 if(!swords.chorus.some(o=>o.active&&o.cd>0))throw Error('blade launch')
 const orbit=castOnce(0,1)
 if(orbit.units[0].cd<=t)throw Error('orbit dash')
 const ice=castOnce(4,'',true)
 if(!ice.cd||!shots.length)throw Error('fusion shots')
 return '31 cooldowns and special casts passed'
}))
for(const automatic of [false,true]){
 await ev(()=>localStorage.clear())
 await a.reload()
 const frozen=await a.evaluate(auto=>{
   save.unlocked=[MISSILE];save.cleared=1;mapStage=1;roster=[MISSILE];save.main=MISSILE
   if(auto)autoStages.add(1)
   setup();start()
   if(!auto){
     $('liveAuto').click()
     if(!p.auto||speedRun!==1)throw Error('live auto at normal speed')
     $('liveAuto').click()
   }
   if(speedRun!==(auto?10:1))throw Error('start speed')
   en=[];spawn=999;p.inv=100
   p.u[1]=4;p.bolts=450;p.elites=12;p.u[0]=4;kills=1500
   if(!auto)p.xp=p.need
   tick(.01)
   if(save.unlocked.includes(2)||!unlockNotice.open||p.newSchools.length!==2||!p.newSchools.every(i=>unlockNotice.textContent.includes(schools[i][0])))throw Error('unlock list')
   return t
 },automatic)
 await a.waitForTimeout(400)
 if(await ev(()=>t)!==frozen)throw Error('notice did not pause')
 if(automatic){
   await a.waitForFunction(()=>!unlockNotice.open&&t>0.02,null,{timeout:4200})
   if(await ev(()=>speedRun)!==10)throw Error('resume speed')
   await a.keyboard.press('f')
   if(await ev(()=>speedRun)!==1)throw Error('speed hotkey')
 }else{
   await btn('#unlockNotice button')
   if(await ev(()=>state)!=='up')throw Error('reward panel lost')
 }
}
await ev(()=>localStorage.clear())
await a.reload()
await a.setViewportSize({width:375,height:740})
await ev(()=>{save.warps=0;save.gold=510;save.cleared=0;save.unlocked=[MISSILE];save.main=MISSILE;save.roster=[MISSILE];shop()})
await btn('.timeOffer button')
await btn('.timeOffer button')
await ev(()=>{if(!document.querySelector('.timeOffer button').disabled)throw Error('price')})
await a.reload()
await ev(()=>{
 if(save.gold!==10||warpCount()!==2)throw Error('inventory')
 save.cleared=1;checkFeats(dayData());visit(1)
 if($('useWarp').checked)throw Error('default opt in')
})
await a.locator('.autoMode:not(.timeOption) input').check()
await a.locator('#useWarp').check()
await btn('[onclick="start()"]')
await a.waitForFunction(()=>state!=='warp',null,{timeout:6000})
console.log(await ev(()=>{
 if(t!==600||!p.auto||speedRun!==1||en.length||kills||p.elites||Object.keys(p.ledger).length||!p.wallet||!p.xp||p.rewards.length!==2||state!=='relic'||warpCount()!==1||nextElite!==900)throw Error(JSON.stringify([t,state,p.auto,kills,p.wallet,p.xp,p.rewards,nextElite]))
 const boxes=p.chests.length
 let selections=0
 while(state!=='play'&&selections++<160){
   if(unlockNotice.open)unlockNotice.close()
   if(state==='up')pick(0)
   else if(state==='relic')takeRelic(0)
   else if(state==='box'){takeBox(0,false);finishBox()}
   else if(state==='evolve')evolvePick(+Object.keys(p.skills).find(i=>p.skills[i].l===7&&!p.skills[i].ev),0)
   else throw Error(state)
 }
 if(state!=='play'||p.warpRewards||p.xp>=p.need||p.chests.length||p.relics.length+p.arts.length!==boxes+2||t!==600||speedRun!==1)throw Error('reward queue')
 if(rewardGold(false).total||p.quest.gold)throw Error('warp payout')
 const result=[kills,p.wallet,p.lv,boxes,selections]
 tick(.016)
 if(t<=600||state!=='play')throw Error('resume')
 end(false)
 if($('useWarp').checked)throw Error('retry opt in')
 retryRun()
 if(warpCount()!==1||state!=='play'||speedRun!==10)throw Error('ordinary retry')
 state='paused'
 return result
}))
await ev(()=>{
 function check(v,k){if(!v)throw Error(k)}
 p.auto=false
 p.u[9]=5
 check(Math.abs(lucky(.3)-.33)<1e-9&&itemGrade(.671)===1&&itemGrade(.669)===0&&lucky(1)===1,'relative luck')
 save.artifacts=[]
 acquire(makeItem(1,11))
 check(Math.abs(luck()-.14)<1e-8,'luck item')
 grantRelic(1)
 const s=p.skills[MISSILE]
 s.cd=100
 en=[12,28,44,60].map(x=>Object.assign(enemy(1,0),{x:p.x+x,y:p.y,h:500,max:500,r:4}))
 shots=[]
 missiles(s,en)
 const shot=shots[0]
 for(let i=0;i<26;i++)magic(.01)
 check(shot.seen.size===3&&en[3].h===500&&shots.length===0,'pierce +2')
 s.ev=variants[MISSILE][2];s.l=7
 // Isolate one missile and force two changes of direction.
 en=[[32,0],[32,55],[-45,55],[-90,-35]].map(([x,y])=>Object.assign(enemy(1,0),{x:p.x+x,y:p.y+y,h:500,max:500,r:4}))
 missiles(s,en)
 const guided=shots[0]
 shots=[guided]
 for(let i=0;i<15;i++)magic(.01)
 check(guided.seen.has(en[0])&&guided.home===en[1]&&guided.vy>0,'track second enemy')
 for(let i=0;i<90;i++){
   en[1].x+=.16
   magic(.01)
 }
 check(guided.seen.size===3&&guided.seen.has(en[1])&&guided.seen.has(en[2])&&en[3].h===500&&!shots.length,'track moving enemies, stop at three')
 p.u[8]=7
 check(intercept({x:0,y:0,vx:280,vy:0},{x:0,y:9,r:4})===0,'scaled hitbox')
 dex(3)
 const cards=[...ui.querySelectorAll('.collection .tcg')]
 check(cards.length===75&&cards.filter(c=>c.querySelector('h3').textContent==='???').length===73,'artifact album')
 check(JSON.parse(localStorage.moonAtlasSave1).artifacts.length===2,'artifact storage')
 check(ui.innerText.includes('유리 송곳')&&ui.innerText.includes('네잎 브로치'),'discovery')
 save.unlocked=schools.map((_,i)=>i);save.ranks.fill(1)
 prep(7)
 check(ui.querySelectorAll('.studyCard .painting').length===13&&ui.querySelector('.studyCard.sel').textContent.includes('비검학자'),'research art')
 ui.querySelectorAll('.studyCard')[0].click()
 check(focus===0&&ui.querySelector('.studyCard.sel').textContent.includes('위성학자'),'research switch')
 p.xp=0;p.u[7]=0;p.mods[3]=0
 const gems=p.gems
 for(let j=0;j<20;j++){
   const e=enemy(1,40)
   damage(e,1e5,true);damage(e,1e5,true)
 }
 check(p.xp===3&&p.gems===gems,'kill xp without collecting')
 p.mods[3]=.1
 damage(enemy(1,40),1e5,true)
 check(p.xp===3.165,'kill xp multiplier')
 takeDrop({xp:1,v:1})
 check(p.xp===4.265,'gem xp')
 check(itemGrade(.9999)===4&&itemGrade(.999)===3,'stone tier')
 p.roster=activeSchools.slice()
 const blade={i:7,l:7,ev:'execute',cd:10},victim={h:38,max:100}
 const before=directPower(blade,victim,10)
 for(const id of p.roster){
   const item=stone(id)
   check(item.g===4&&item.desc&&!item.desc.includes('undefined')&&stonePool().includes(id),'school '+id)
   const old=p.arts.length
   acquire(item);acquire(item)
   check(p.arts.length===old+1&&resonant(id)&&!stonePool().includes(id),'unique '+id)
 }
 check(swordHitLimit()===10&&swordSpeed()===572&&Math.abs(directPower(blade,victim,10)-before*3)<1e-6,'sword stone')
 check(missileCount(7)===6&&stonePool().length===0,'stone traits')
 dex(3)
 check(ui.querySelectorAll('.runeArt').length===13&&ui.innerText.includes('비검의 공진석'),'stone album')
 for(const i of p.roster){
  shots=[];en=[];fx=[];fields=[];delay=[];p.skills={[i]:{i,l:7,ev:i?variants[i][0]:1,cd:0}}
  Object.assign(enemy(1,0),{x:p.x+32,y:p.y,h:1e6,max:1e6})
  for(let n=0;n<5;n++){t+=.016;magic(.016)}
  if(i===7)check(shots[0]?.speed===364,'blade flight speed')
  check(shots.every(o=>Number.isFinite(o.vx+o.vy+o.l))&&fields.every(o=>Number.isFinite(o.r+o.l)),'resonant casts '+i)
 }
 p.skills={7:blade};shots=[];en=[];fields=[];delay=[]
 for(let j=0;j<6;j++)Object.assign(enemy(1,0),{x:p.x+110-j*22,y:p.y+45,h:1e5,max:1e5,r:4})
 shoot(blade,p,0,20,{pierce:true})
 const testBlade=shots[0]
 for(let j=0;j<180;j++){t+=.01;magic(.01)}
 check(testBlade.seen.size===5&&testBlade.l<=0,'five extra sword hits')
 p.stones.clear();p.roster=[7];p.auto=false;p.rewards=[1];p.mods[11]=5
 offerRelic()
 const stoneCard=ui.querySelector('.resonance')
 check(stoneCard&&stoneCard.textContent.includes('비검의 공진석'),'equipped school wave')
 stoneCard.click();check(!resonant(7),'first stone tap')
 stoneCard.click();check(resonant(7)&&!p.rewards.length,'second stone tap')
})
console.log('13 resonance stones, research, kill XP, loot, homing, hitbox and extra sword hits passed')
const mobile=await b.newPage({viewport:{width:375,height:667},hasTouch:true,isMobile:true})
await mobile.goto(process.env.GAME_URL||require('url').pathToFileURL(process.cwd()+'/outputs/MoonLightMagician.html').href)
await mobile.evaluate(()=>{
 presets()
 const field=$('teamname')
 const allowed=(el,type)=>el.dispatchEvent(new Event(type,{bubbles:true,cancelable:true}))
 if(getComputedStyle(field).userSelect!=='text'||!allowed(field,'selectstart')||!allowed(field,'contextmenu'))throw Error('editable input')
 save.cleared=1;autoStages.add(1);setup();start()
 for(const el of [c,hud,$('liveAuto')]){
   if(getComputedStyle(el).userSelect!=='none'||['selectstart','contextmenu','dragstart'].some(type=>allowed(el,type)))throw Error('touch selection')
 }
 p.inv=999;spawn=999;p.tokens=1
 p.skills[30].l=7;p.skills[30].ev='speed';p.skills[30].branch=2
 p.skills[1]={i:1,l:7,branch:1,ev:'storm',cd:999}
 p.chests=[{x:-5000,y:0}]
})
const client=await mobile.context().newCDPSession(mobile)
const touch=(type,...touchPoints)=>client.send('Input.dispatchTouchEvent',{type,touchPoints})
const pos=async selector=>{
 const {x,y,width,height}=await mobile.locator(selector).boundingBox()
 return {x:x+width/2,y:y+height/2,id:2}
}
const finger={x:120,y:370,id:1},drag={...finger,x:175}
await touch('touchStart',finger)
await mobile.waitForTimeout(100)
const held=await mobile.evaluate(()=>!p.moving)
const x0=await mobile.evaluate(()=>p.x);await touch('touchMove',drag)
await mobile.waitForTimeout(100)
const moved=await mobile.evaluate(()=>p.x)>x0
await touch('touchStart',drag,await pos('#pace'))
await touch('touchEnd',await pos('#pace'))
await mobile.waitForTimeout(80)
const dragging=await mobile.evaluate(()=>!!stick&&stick.a>0&&speedRun===1)
await touch('touchEnd')
await mobile.waitForTimeout(100)
const resumed=await mobile.evaluate(()=>!stick&&p.moving)
console.log({held,moved,dragging,resumed})
await mobile.evaluate(()=>{speedRun=10;hud.dataset.last='';p.until=999;p.message='touch';window.hudRefresh=setInterval(()=>p.message=String(t),25)})
await touch('touchStart',await pos('#liveFuse'))
await mobile.waitForTimeout(190)
await touch('touchEnd')
await mobile.waitForTimeout(120)
const fusion=await mobile.evaluate(()=>state==='fusion')
console.log({fusion})
await mobile.evaluate(()=>{
 p.auto=false;play();openChest()
})
await mobile.evaluate(()=>{p.wallet=250})
await mobile.keyboard.down('3')
await mobile.keyboard.down('3')
await mobile.keyboard.up('3')
if(await mobile.evaluate(()=>p.box.count||!ui.querySelectorAll('.loot43 .prize')[2].classList.contains('chosenCard')))throw Error('chest key repeat')
await mobile.keyboard.press('2')
if(await mobile.evaluate(()=>p.box.count))throw Error('chest key switch')
await mobile.keyboard.press('Numpad2')
if(await mobile.evaluate(()=>p.box.items[1].done!=='획득 완료'||p.wallet!==250))throw Error('chest numeric confirmation')
await mobile.keyboard.press('2')
await mobile.keyboard.press('2')
await mobile.evaluate(()=>{finishBox();openChest()})
const chest=mobile.locator('.loot43 .prize').first()
await chest.locator('.artifactArt').tap()
if(await mobile.evaluate(()=>p.box.count))throw Error('early chest tap')
await chest.locator('.artifactArt').tap()
if(await mobile.evaluate(()=>p.box.count!==1))throw Error('chest confirmation')
for(const k of ['2','2','3','3'])await mobile.keyboard.press(k)
if(await mobile.evaluate(()=>p.box.count!==2||p.wallet!==0||!p.box.items[1].done||p.box.items[2].done))throw Error('chest key pricing')
await mobile.evaluate(()=>{finishBox();p.skills[30].ev='';evolve(30)})
const evolution=mobile.locator('.cards .card').first()
await evolution.tap()
if(await mobile.evaluate(()=>state!=='evolve'||!!p.skills[30].ev))throw Error('early evolution')
await evolution.tap()
if(await mobile.evaluate(()=>!p.skills[30].ev))throw Error('evolution confirmation')
await mobile.close()
if(!held||!moved||!dragging||!resumed||!fusion)throw Error('mobile controls')
await a.evaluate(()=>localStorage.clear())
await a.reload()
await ev(()=>{
 const check=(v,k)=>{if(!v)throw Error('route '+k)}
 save.unlocked=[MISSILE];save.main=MISSILE;mapStage=1
 dex(2);check(!ui.querySelector('.recipeCard'),'locked')
 save.unlocked.push(16);save.ranks[16]=1;announceSchools([16])
 check(unlockNotice.open&&unlockNotice.querySelectorAll('.routeNews').length===2,'both directions notified')
 unlockNotice.close()
 dex(2)
 check(ui.querySelectorAll('.recipeCard').length===2&&!ui.querySelector('.claim')&&!visibleRecipes().length,'preview only')
 ui.querySelector('[onclick="chooseRoute(32)"]').click()
 check(save.route===32&&JSON.parse(localStorage.moonAtlasSave1).route===32,'persist')
 roster=[MISSILE,16];setup()
 check(ui.querySelectorAll('.roster .guidedRoute').length===2,'roster')
 start()
 choice=[PASS,16,30];showLevel()
 check(ui.querySelectorAll('.cards .guidedRoute').length===2&&!ui.querySelector('.pass.guidedRoute'),'level')
 p.skills[16]={i:16,l:7,ev:'',cd:0}
 evolve(16)
 check(ui.querySelectorAll('.guidedRoute').length===1&&ui.querySelectorAll('.card')[1].classList.contains('guidedRoute'),'evolution')
 p.skills[16].branch=2;p.skills[16].ev=variants[16][1]
 Object.assign(p.skills[30],{l:7,branch:3,ev:variants[30][2]})
 p.tokens=1;play();openFusion()
 check(ui.querySelectorAll('.readyCard').length===2,'ready')
 ui.querySelector('[onclick="selectRecipe(32)"]').click()
 check(pair.join()==='16,30'&&p.tokens===1&&fusionPreview().includes('수정 추격대'),'select')
 combine()
 check(p.tokens===0&&p.bonds[0].ok&&p.retired[30]&&readyRoutes().length===0,'combine')
 dex(2);check(ui.querySelectorAll('.claim').length===1,'reward')
 ui.querySelector('.claim').click()
 check(save.claimed['2-32'],'direction reward')
 save.unlocked=schools.map((_,i)=>i)
 check(cardPool().every(activeSchool)&&!openSchool(2),'archived schools')
 const previousUsed=save.used
 save.used=[29]
 dex(1)
 check(ui.querySelector('.tcg h3')?.textContent==='심연','abyss skill title')
 save.used=previousUsed
 dex(2)
 check(ui.innerText.includes('주력 심연 3번')&&ui.innerText.includes('보조 심연 1번'),'abyss recipe labels')
 p.roster=[5,6,18];p.skills={};p.retired={};p.tokens=1
 for(const i of p.roster)p.skills[i]={i,l:7,branch:1,ev:variants[i][0],cd:0}
 play();openFusion()
 check(ui.querySelectorAll('.readyCard').length===6,'all six directions')
 for(const id of [5,6,33,34,35,36]){
  selectRecipe(id)
  check(pair.join()===routeData(id).slice(0,2).join()&&fusionPreview().includes(recipes[id][3]),'direction '+id)
 }
 dex(2);check(ui.querySelectorAll('.recipeCard').length===16,'all recipes')
 chooseRoute(0);check(routeBranch(0)===1&&routeBranch(7)===1,'zero id')
 chooseRoute(0);check(!currentRoute(),'clear')
})
console.log('official recipe previews, guidance and fusion passed')
await ev(()=>{
 const check=(v,k)=>{if(!v)throw Error('auto route '+k)}
 p.auto=true;p.warpRewards=false;play()
 for(const id of activeRecipes){
  const [i,j,a,b]=routeData(id)
  save.route=id;p.roster=[i,j];p.tokens=1;p.skills={};p.retired={};p.bonds=[]
  check(autoSkill([PASS,j,i])===i&&autoSkill([PASS,j])===j,'skill '+i)
  check(routeItems([makeItem(1,2),stone(j),stone(i)])[0].id===i,'stone '+i)
  for(const k of [i,j]){p.skills[k]={i:k,l:6,cd:0};learn(k)}
  check(p.skills[i].branch===a&&p.skills[j].branch===b,'branch '+i)
  p.auto=false;autoCombine();check(p.tokens===1,'manual')
  p.auto=true;p.tokens=0;autoCombine();check(!p.retired[j],'no token')
  p.tokens=2;autoCombine();autoCombine()
  check(state==='play'&&p.tokens===1&&p.bonds.length===1&&p.bonds[0].ok&&p.retired[j],'fusion '+i)
  check(routeItems([stone(j),stone(i)])[0].id===i,'post fusion')
 }
 save.route=0;p.roster=[0,7];p.retired={};p.skills={}
 check(routeItems([waveItem(5),waveItem(11)])[0].id===11,'satellite relic')
 p.skills[7]={i:7,l:7,branch:2};autoCombine()
 check(autoSkill([PASS,0])===PASS&&routeItems([waveItem(5),waveItem(11)])[0].id===5&&p.tokens===1,'invalid route')
 delete save.route
})
console.log('16 automatic routes, rewards and fallback passed')
const codex=await b.newPage({viewport:{width:375,height:667}})
await codex.goto(a.url())
await codex.evaluate(()=>{
 setup();start();t=150;p.elites=6;p.bolts=100;p.u[1]=4
 p.recent=Array(15).fill(t);progress();t+=6;progress()
 end(false);dex()
 if(ui.querySelectorAll('.secret progress').length!==12||save.schoolBest[17])throw Error('locked schools and burst record')
 if(!goalMeter(1).includes('61%')||!goalMeter(5).includes('50%'))throw Error('partial progress')
})
await codex.reload()
await codex.evaluate(()=>{
 if(save.schoolBest[0][1]!==156||save.schoolBest[1].join()!=='4,100')throw Error('saved school records')
 setup();start();p.elites=6;p.bolts=450;end(false)
 if(openSchool(5)||openSchool(1)||save.schoolBest[1].join()!=='4,100')throw Error('cross-battle progress')
 setup();start();p.elites=12;progress()
 if(!openSchool(5))throw Error('actual unlock')
})
await codex.evaluate(()=>{
 save.unlocked=schools.map((_,i)=>i);save.owned=[30,2];save.main=save.mage=2
 save.route=2;save.ranks[2]=5;save.cards[2]=12;save.cleared=10;save.roster=[2,30,24]
 save.book['2-30-2-1']=true;persist()
})
await codex.reload()
await codex.evaluate(()=>{
 if(save.main!==30||save.mage!==30||currentRoute()||roster.some(i=>!activeSchool(i)))throw Error('inactive loadout')
 if(save.cards[2]!==12||save.ranks[2]!==5||!save.unlocked.includes(2)||!save.book['2-30-2-1'])throw Error('legacy data')
 for(const i of activeSchools)if(paths[i]&&bossIndex(i)<0&&!activeSchool(paths[i][0]))throw Error('unreachable school')
 setup()
 if(ui.querySelectorAll('.roster button').length!==13||ui.innerText.includes('드래곤'))throw Error('inactive roster')
 dex(2)
 if(ui.querySelectorAll('.recipeCard').length!==16||ui.innerText.includes('화룡의 군세'))throw Error('inactive recipe')
})
await codex.close()
console.log('locked school progress, reload, independent battles and unlock passed')
await b.close()})().catch(e=>{console.error(e);process.exit(1)})
