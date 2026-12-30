// Local static builds only. Never submit forms or contact remote origins.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
async function run(){
 const [input,out]=process.argv.slice(2)
 if(!input||!out||!fs.statSync(input).isFile())throw Error('Usage: node qa.cjs index.html new-report-folder')
 fs.mkdirSync(out)
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined,args:['--disable-gpu']})
 try{
 const results=[]
 for(const width of [320,390,768,1024,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',serviceWorkers:'block'})
  const errors=[],blocked=new Set()
  await page.route('**/*',route=>{
   const u=new URL(route.request().url())
   if(['file:','data:','blob:'].includes(u.protocol))return route.continue()
   blocked.add(u.origin);return route.abort()
  })
  page.on('pageerror',e=>errors.push(e.name))
  page.on('console',m=>{if(m.type()==='error')errors.push('console error')})
  page.on('requestfailed',r=>{if(r.url().startsWith('file:'))errors.push('missing local resource')})
  await page.goto(pathToFileURL(path.resolve(input)).href)
  const data=await page.evaluate(async()=>{
   await document.fonts.ready
   const all=q=>[...document.querySelectorAll(q)]
   const issues=[]
   if(!document.title.trim())issues.push('No title')
   if(!document.documentElement.lang)issues.push('No language')
   if(all('h1').length!==1)issues.push('Check heading structure')
   if(document.documentElement.scrollWidth>innerWidth)issues.push('Horizontal overflow')
   for(const el of all('img')){
    if(!el.hasAttribute('alt'))issues.push('Missing alt')
    if(el.complete&&!el.naturalWidth)issues.push('Broken image')
   }
   for(const a of all('a[href^="#"]'))if(a.hash&&!document.getElementById(decodeURIComponent(a.hash.slice(1))))issues.push('Missing anchor target')
   for(const el of all('input:not([type=hidden]),select,textarea,button,a[href]')){
    if(!el.getClientRects().length)continue
    if(!(el.labels?.length||el.innerText?.trim()||el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.querySelector('img[alt]')))issues.push('Check accessible name: '+el.tagName)
   }
   for(const el of all('script[type="application/ld+json"]'))try{JSON.parse(el.textContent)}catch{issues.push('Invalid JSON-LD')}
   return {issues,fonts:[...document.fonts].map(f=>[f.family,f.status]),background:getComputedStyle(document.body).backgroundColor,description:!!document.querySelector('meta[name=description]')?.content,canonical:!!document.querySelector('link[rel=canonical]')}
  })
  await page.screenshot({path:path.join(out,width+'.png'),fullPage:true,animations:'disabled'})
  results.push({width,...data,errors,blocked:[...blocked]})
  await page.close()
 }
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(results,null,2))
 console.log(results.map(x=>[x.width,x.issues,x.errors,x.blocked]))
 if(results.some(r=>r.issues.length||r.errors.length||r.blocked.length))process.exitCode=1
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e.message);process.exitCode=2})
