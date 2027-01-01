const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{
const ctx=await browser.newContext({viewport:{width:393,height:740},isMobile:true,hasTouch:true});const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://localhost:8765/');await page.waitForFunction(()=>navigator.serviceWorker.controller);assert.equal(await page.locator('h1').innerText(),'Salom!');
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
const data=await page.evaluate(()=>RB_LESSONS);assert.equal(data.length,12);assert.equal(data.flatMap(l=>l.words).length,100);assert.equal(new Set(data.flatMap(l=>l.words.map(w=>w[0]))).size,100);
await page.getByRole('button',{name:'Darsni davom ettirish'}).click();await page.getByRole('button',{name:'Kartochkalar'}).click();await page.locator('[data-flip]').click();assert.match(await page.locator('[data-flip]').innerText(),/salom/);await page.getByRole('button',{name:'Bilaman'}).click();await page.getByRole('button',{name:'Orqaga'}).click();
await page.getByRole('button',{name:'Yakuniy test'}).click();for(let i=0;i<8;i++){let ru=await page.locator('h1[lang=ru]').innerText();let uz=data[0].words.find(w=>w[0]===ru)[1];await page.getByRole('button',{name:uz,exact:true}).click();await page.getByRole('button',{name:'Davom etish'}).click()}
assert.match(await page.locator('main').innerText(),/100%/);assert.equal(await page.locator('#balance').innerText(),'16');
await page.getByRole('button',{name:'Qayta mashq qilish'}).click();let ru=await page.locator('h1[lang=ru]').innerText(), uz=data[0].words.find(w=>w[0]===ru)[1];await page.getByRole('button',{name:uz,exact:true}).click();assert.equal(await page.locator('#balance').innerText(),'16');
await page.getByRole('button',{name:'Lug‘at',exact:true}).click();await page.locator('#search').fill('книга');assert.equal(await page.locator('#wordlist .word').count(),1);
await page.getByRole('button',{name:'Profil',exact:true}).click();await page.locator('#name').fill('Dilyorbek');await page.getByRole('button',{name:'Saqlash'}).click();await page.reload();assert.equal(await page.locator('#name').inputValue(),'Dilyorbek');
await ctx.setOffline(true);await page.goto('http://localhost:8765/#home');assert.match(await page.locator('h1').innerText(),/Dilyorbek/);assert.equal(await page.locator('#balance').innerText(),'16');await page.getByRole('button',{name:'Darsni davom ettirish'}).click();assert.match(await page.locator('h1').innerText(),/Alifbo/);assert.deepEqual(errors,[]);console.log('PASS: mobile layout, 12 lessons/100 unique words, flashcards, test scores, repeat reward protection, search, profile persistence, service worker/offline navigation.');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
