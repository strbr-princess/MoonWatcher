import { DurableObject } from 'cloudflare:workers'

export class SaveStore extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.sql = ctx.storage.sql
    this.sql.exec('CREATE TABLE IF NOT EXISTS saves (code TEXT PRIMARY KEY, data TEXT NOT NULL)')
  }
  create(code, data) {
    return this.sql.exec('INSERT OR IGNORE INTO saves VALUES (?, ?)', code, data).rowsWritten > 0
  }
  read(code) {
    return this.sql.exec('SELECT data FROM saves WHERE code = ?', code).toArray()[0]?.data
  }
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
    const store=env.SAVES.getByName(code.slice(0,1))
    if(path==='/upload'){
      if(snapshot?.format!==1 || !Array.isArray(snapshot.save?.ranks) || !Number.isSafeInteger(snapshot.best)) return reply(400)
      return reply(await store.create(code,JSON.stringify(snapshot)) ? 201 : 409)
    }
    const record=await store.read(code)
    return record ? reply(200,record) : reply(404)
  }
}
