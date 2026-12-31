/* Basic event regression tests without a graphical browser. */
const vm = require('node:vm')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const path = require('node:path')
const root = path.join(__dirname,'../public/opening')
const run = (f,ctx) => vm.runInNewContext(fs.readFileSync(path.join(root,f),'utf8'),ctx)
let events = {}, messages=[], windowMessage, activeClasses=new Set(), focusCount=0
let parent={postMessage(msg){messages.push(msg)}}
const win={parent,addEventListener(t,fn){if(t==='message')windowMessage=fn}}
const BDAY={on(t,fn){events[t]=fn}}
run('integration-bridge.js',{window:win,BDAY,document:{body:{classList:{add:c=>activeClasses.add(c),remove:c=>activeClasses.delete(c)}},querySelector:()=>({hidden:false,focus(){focusCount++}})}})
assert.equal(events['scene:enter'],undefined,'Entering the projector must not auto-transition')
events.phase({scene:'dark',phase:'lighting'});assert.equal(messages.length,0)
events.phase({scene:'dark',phase:'lit'});assert.equal(messages[0].step,'cake');assert(activeClasses.has('integration-cake-active'))
events.phase({scene:'dark',phase:'lit'});assert.equal(messages.length,1)
windowMessage({source:{},data:{type:'birthday-integration',step:'cake-complete'}});assert(activeClasses.has('integration-cake-active'))
windowMessage({source:parent,data:{type:'birthday-integration',step:'cake-complete'}})
assert(!activeClasses.has('integration-cake-active'));assert.equal(focusCount,1)
events['integration:projection']({left:.2,top:.15,width:.6,height:.5})
assert.equal(messages[1].step,'projector');assert.equal(messages[1].rect.left,.2)
events['integration:projection']({left:0,top:0,width:1,height:1});assert.equal(messages.length,2)
console.log('PASS: cake only after lit, completion restores controls; projector only on explicit projection event, exact reported bounds relayed once.')
