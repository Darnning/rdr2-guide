// Serve historical HTML inside a fresh Playwright context, never the user's profile.
import {chromium} from 'playwright'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {blocked,byId,plan} from '../src/planner.js'
import {fresh} from '../src/progress.js'
const old=execFileSync('git',['show','4f507d3:index.html'],{encoding:'utf8'})
const browser=await chromium.launch()
try{
  for(const id of ['U01','B9','M11','M13','M10','C9']){
    const p=await browser.newPage()
    await p.route('**/*',r=>r.fulfill({contentType:'text/html',body:old}))
    await p.goto('http://localhost/baseline.html')
    await p.locator('[data-quick="'+id+'"]').first().click()
    const v7=await p.locator('#recommend b').first().textContent()
    assert.equal(v7,await p.evaluate(id=>JSON.parse(document.querySelector('#data').textContent).rows[id].title,id))
    const s=fresh()
    if(byId[id].marker)s.visible[id]=true
    s.focus=id
    assert(blocked(byId[id],s))
    assert(!plan(s).route.some(x=>x.taskId===id))
    console.log(id,'V7',v7,'V8',blocked(byId[id],s))
    await p.close()
  }
}finally{await browser.close()}
