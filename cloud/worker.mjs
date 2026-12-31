// The browser performs the same validation before applying downloaded data.
function validSnapshot(data){
 const s=data?.save, n=v=>Number.isSafeInteger(v)&&v>=0, school=i=>n(i)&&i<31
 const ids=a=>Array.isArray(a)&&a.length<=31&&a.every(school)
 const dict=o=>o&&Object.getPrototypeOf(o)===Object.prototype
 const date=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)
 const entries=(o,test)=>dict(o)&&Object.entries(o).every(([k,v])=>/^[a-zA-Z0-9_-]{1,40}$/.test(k)&&!Object.hasOwn(Object.prototype,k)&&k!=='__proto__'&&test(v,k))
 const nums=o=>entries(o,n), flags=o=>entries(o,v=>typeof v==='boolean')
 if(data?.format!==1||!dict(s)||!n(data.best)||!n(s.gold)||!school(s.main)||!school(s.mage)||
   !n(s.cleared)||s.cleared>10||!(s.region===undefined||n(s.region)&&s.region<=10)||
   ![s.unlocked,s.owned,s.used,s.roster??[]].every(ids)||
   ![s.cards,s.ranks].every(a=>Array.isArray(a)&&a.length===31&&a.every(n))||s.ranks.some(v=>v>5)||
   !Array.isArray(s.sets)||!s.sets.every(o=>typeof o?.name==='string'&&ids(o.ids)&&school(o.main))||
   !flags(s.claimed)||!entries(s.book,(v,k)=>typeof v==='boolean'&&/^\d+-\d+-[123]-[123]$/.test(k)&&k.split('-').slice(0,2).every(i=>school(+i))))return false
 if(!s.unlocked.includes(30)||!s.unlocked.includes(s.main)||!s.owned.includes(s.mage)||
    (s.route!=null&&!(n(s.route)&&s.route<37))||(s.warps!=null&&!n(s.warps))||
    (s.schoolBest!=null&&!entries(s.schoolBest,(row,k)=>school(+k)&&Array.isArray(row)&&row.length<=3&&row.every(n)))||
    !Array.isArray(s.artifacts)||!s.artifacts.every(k=>typeof k==='string'&&/^[0-4]-\d{1,2}$/.test(k))||
    (s.oldBook!=null&&!entries(s.oldBook,(v,k)=>typeof v==='boolean'&&/^\d+-\d+-\d+-\d+$/.test(k)&&k.split('-').slice(0,2).every(i=>school(+i)))))return false
 const d=s.daily,f=s.feats
 return !!(date(d?.date)&&(!d.paid?.fusion||n(d.result)&&d.result<37)&&nums(d.goals)&&nums(d.values)&&flags(d.paid)&&
   nums(f?.stats)&&entries(f.dates,date)&&flags(f.titlePaid)&&nums(f.repeatPaid)&&
   (f.title==null||n(f.title)&&f.title<100))
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin')
    if (!['https://moon-light-magician.github.io','https://strbr-princess.github.io'].includes(origin))
      return new Response(null,{status:403})
    const headers = {
      'Access-Control-Allow-Origin':origin, 'Vary':'Origin',
      'Access-Control-Allow-Methods':'POST', 'Access-Control-Allow-Headers':'Content-Type',
      'Cache-Control':'no-store', 'Content-Type':'application/json'
    }
    const reply = (status,body=null)=>new Response(body,{status,headers})
    if(request.method==='OPTIONS') return reply(204)
    if(request.method!=='POST') return reply(405)
    const path = new URL(request.url).pathname
    if(!['/upload','/download'].includes(path)) return reply(404)
    if(!(await env.LIMIT.limit({key:request.headers.get('CF-Connecting-IP')||'local'})).success) return reply(429)
    if(!request.body || request.headers.get('Content-Type')!=='application/json') return reply(400)
    const reader=request.body.getReader(), decoder=new TextDecoder()
    let raw='', size=0
    while(true){
      const {done,value}=await reader.read()
      if(done) break
      if((size+=value.length)>131072) return reply(413)
      raw+=decoder.decode(value,{stream:true})
    }
    let data
    try { data=JSON.parse(raw+decoder.decode()) } catch { return reply(400) }
    if(typeof data?.code!=='string'||!/^[A-Za-z]{3}[0-9]{3}$/.test(data.code)) return reply(400)
    const {code,snapshot}=data
    const upload=path==='/upload'
    if(upload&&!validSnapshot(snapshot))return reply(400)
    if(!env.SAVE_TOKEN)return reply(503)
    const base='https://api.github.com/repos/moon-light-magician/cloud-saves'
    const file='/contents/cloud-saves/'+code+'.json'
    const call=(path,body)=>fetch(base+path,{
      method:body?'PUT':'GET', redirect:'error',cache:'no-store',
      headers:{Authorization:'Bearer '+env.SAVE_TOKEN,'User-Agent':'MoonLightMagician-Saves',
        'Content-Type':'application/json',Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},
      body:body?JSON.stringify(body):undefined
    })
    try{
      // Never write to a public repository or mistake a missing token for an unused code.
      const repo=await call('')
      if(!repo.ok||(await repo.json()).private!==true)return reply(503)
      const existing=await call(file)
      if(existing.ok){
        if(upload)return reply(409)
        const item=await existing.json()
        if(item.type!=='file'||item.encoding!=='base64'||item.size>131072)return reply(502)
        const bytes=Uint8Array.from(atob(item.content.replace(/\s/g,'')),ch=>ch.charCodeAt(0))
        const record=JSON.parse(new TextDecoder().decode(bytes))
        return validSnapshot(record)?reply(200,JSON.stringify(record)):reply(502)
      }
      if(existing.status!==404)return reply(503)
      if(!upload)return reply(404)
      const bytes=new TextEncoder().encode(JSON.stringify(snapshot))
      let binary=''
      for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192))
      // Contents API requires a sha to update an existing file. Never supply one.
      const create={message:'Create save '+code,content:btoa(binary)}
      for(let attempt=0;attempt<3;attempt++){
        const result=await call(file,create)
        if(result.status===201)return reply(201)
        if(![409,422].includes(result.status))return reply(503)
        const check=await call(file)
        if(check.ok)return reply(409)
        if(check.status!==404||result.status!==409)break
      }
      return reply(503)
    }catch{return reply(503)}
  }
}
