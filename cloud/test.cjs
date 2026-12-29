// Run against an isolated local "wrangler dev --local" instance.
const {chromium}=require('playwright'), assert=require('node:assert/strict')
const origin='https://moon-light-magician.github.io'
const src=require('fs').readFileSync('outputs/MoonLightMagician.html','utf8').replace(/const CLOUD_API='[^']*'/,"const CLOUD_API='/api'")
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
 async function device(){
   const page=await b.newPage({viewport:{width:360,height:700}})
   page.setDefaultTimeout(4000)
   await page.route(origin+'/**',async route=>{
     const r=route.request()
     if(r.url()===origin+'/')return route.fulfill({contentType:'text/html',body:src})
     if(!r.url().startsWith(origin+'/api/'))return route.abort()
     const res=await fetch(r.url().replace(origin+'/api','http://127.0.0.1:8787'),{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:r.postData()})
     await route.fulfill({status:res.status,body:await res.text()})
   })
   await page.goto(origin)
   return page
 }
 const a=await device(), d=await device()
 const code='QaZ'+Math.floor(100+Math.random()*900)
 await a.evaluate(()=>{save.gold=321;best=99;persist()})
 async function submit(page,index,name){
   await page.locator('.cloudActions button').nth(index).click()
   await page.locator('dialog input').fill(name)
   await page.locator('dialog [type=submit]').click()
 }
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
 assert.deepEqual(await d.evaluate(()=>[save.gold,best]),[321,99])
 console.log('upload, conflict, exact lookup, preview and restore passed')
 } finally {await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
