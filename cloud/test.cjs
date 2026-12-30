// Run the real worker against an in-memory GitHub Contents API. No network writes.
const {chromium}=require('playwright'), assert=require('node:assert/strict')
const origin='https://moon-light-magician.github.io'
const src=require('fs').readFileSync('outputs/MoonLightMagician.html','utf8').replace(/const CLOUD_API='[^']*'/,"const CLOUD_API='/api'")
;(async()=>{
 const worker=(await import('./worker.mjs')).default
 const files=new Map(),env={SAVE_TOKEN:'fixture',LIMIT:{limit:async()=>({success:true})}}
 let privateRepo=true
 const base='https://api.github.com/repos/moon-light-magician/cloud-saves'
 global.fetch=async (url,opts)=>{
   assert.equal(opts.headers.Authorization,'Bearer fixture')
   if(url===base)return Response.json({private:privateRepo})
   const path=url.slice(base.length)
   assert.match(path,/^\/contents\/cloud-saves\/[a-zA-Z]{3}[0-9]{3}\.json$/)
   if(opts.method==='GET')return files.has(path)?Response.json({type:'file',encoding:'base64',content:files.get(path)}):new Response(null,{status:404})
   const body=JSON.parse(opts.body)
   assert(!('sha' in body))
   if(files.has(path))return new Response(null,{status:422})
   files.set(path,body.content)
   return new Response(null,{status:201})
 }
 const api=(path,data)=>worker.fetch(new Request('https://example.test/'+path,{
   method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(data)
 }),env)
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
 async function device(){
   const page=await b.newPage({viewport:{width:360,height:700}})
   page.setDefaultTimeout(4000)
   await page.route(origin+'/**',async route=>{
     const r=route.request()
     if(r.url()===origin+'/')return route.fulfill({contentType:'text/html',body:src})
     if(!r.url().startsWith(origin+'/api/'))return route.abort()
     const res=await api(r.url().split('/').pop(),r.postDataJSON())
     await route.fulfill({status:res.status,body:await res.text()})
   })
   await page.goto(origin)
   return page
 }
 const a=await device(), d=await device()
 const code='QaZ'+Math.floor(100+Math.random()*900)
 await a.evaluate(()=>{save.gold=321;best=99;save.sets=[{name:'달빛 ✨',ids:[30],main:30}];save.schoolBest={1:[2,55]};save.artifacts=['3-11'];persist()})
 async function submit(page,index,name){
   await page.locator('.cloudActions button').nth(index).click()
   await page.locator('dialog input').fill(name)
   await page.locator('dialog [type=submit]').click()
 }
 const snapshot=await a.evaluate(()=>({format:1,save,best}))
 const data={code:'AbX777',snapshot}
 assert.equal((await api('upload',{...data,code:'A/1234'})).status,400)
 assert.equal((await api('upload',{...data,snapshot:{format:1}})).status,400)
 privateRepo=false
 assert.equal((await api('upload',data)).status,503)
 privateRepo=true
 const results=await Promise.all([api('upload',data),api('upload',data)])
 assert.deepEqual(results.map(r=>r.status).sort(),[201,409])
 await submit(a,0,code)
 await a.getByText(/저장 완료/).waitFor()
 await submit(d,0,code)
 await d.getByText(/이미 사용/).waitFor()
 await d.getByText('닫기',{exact:true}).click()
 await submit(d,1,code.toLowerCase())
 await d.getByText(/일치하는 기록/).waitFor()
 await d.locator('dialog input').fill(code)
 await d.getByText('기록 찾기').click()
 await d.getByText(/321 골드/).waitFor()
 assert.equal(await d.evaluate(()=>save.gold),0)
 await Promise.all([d.waitForEvent('load'),d.getByText('교체하고 시작').click()])
 assert.deepEqual(await d.evaluate(()=>[save.gold,best,save.sets[0].name,save.schoolBest[1]]),[321,99,'달빛 ✨',[2,55]])
 console.log('upload, conflict, exact lookup, preview and restore passed')
 } finally {await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
