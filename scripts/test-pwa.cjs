const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
function load(file, mocks = {}) {
  const filename = path.resolve(file); const instance = new Module(filename,module);
  instance.filename=filename; instance.paths=module.paths;
  instance.require=name=>Object.hasOwn(mocks,name)?mocks[name]:module.require(name);
  instance._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
  return instance.exports;
}
const {validPushEndpoint}=load('lib/push-server.ts');
test('push accepts known HTTPS delivery providers only',()=>{
  for(const url of ['https://fcm.googleapis.com/fcm/send/abc','https://web.push.apple.com/abc','https://updates.push.services.mozilla.com/wpush/v2/abc','https://wns2.notify.windows.com/abc'])assert.equal(validPushEndpoint(url),true,url);
  for(const url of ['http://fcm.googleapis.com/a','https://127.0.0.1','https://localhost','https://fcm.googleapis.com.evil.test','https://user:pass@fcm.googleapis.com/a','https://fcm.googleapis.com:444/a','file:///etc/passwd',null])assert.equal(validPushEndpoint(url),false,String(url));
});
function fixture({owner='a',remote=[],result={conflict:false,revision:2},during,error=null}={}) {
  let notes=[{id:'note',owner:'a',title:'Local',body:'Text',checklist:[],photos:[],updatedAt:10,revision:1,dirty:true}];
  const supabase={auth:{getSession:async()=>({data:{session:{user:{id:owner},access_token:"test-token"}}}),getUser:async()=>({data:{user:{id:owner}}})},from:()=>({select:async()=>({data:remote,error})}),rpc:async()=>{if(during)notes=during(notes);return {data:result,error:null};}};
  const sync=load('lib/workshop-sync.ts',{'@/lib/supabase':{supabase},'@supabase/supabase-js':{createClient:()=>supabase},'@/lib/workshop-db':{dbRead:async()=>structuredClone(notes),dbUpdateNote:async(id,update)=>{const note=update(notes.find(n=>n.id===id));if(note)notes=[...notes.filter(n=>n.id!==note.id),note];}}});
  return {sync:()=>sync.syncNotes('a'),get:()=>notes};
}
test('confirmed synchronization advances revision and clears dirty flag',async()=>{const f=fixture();assert.equal((await f.sync()).synced,1);assert.equal(f.get()[0].revision,2);assert.equal(f.get()[0].dirty,false);});
test('conflict preserves local content and reports exact note id',async()=>{const f=fixture({result:{conflict:true}});assert.deepEqual((await f.sync()).conflicts,['note']);assert.equal(f.get()[0].title,'Local');assert.equal(f.get()[0].dirty,true);});
test('edits made during cloud request remain pending',async()=>{const f=fixture({during:notes=>notes.map(n=>({...n,body:'New edit',updatedAt:11}))});await f.sync();assert.equal(f.get()[0].body,'New edit');assert.equal(f.get()[0].dirty,true);assert.equal(f.get()[0].revision,2);});
test('changing accounts prevents synchronization under the wrong owner',async()=>{const f=fixture({owner:'b'});await assert.rejects(f.sync);assert.equal(f.get()[0].dirty,true);});
test('missing migration never removes local notes',async()=>{const f=fixture({error:{message:'missing table'}});await assert.rejects(f.sync);assert.equal(f.get()[0].body,'Text');});
test('cloud tombstone hides a previously synchronized note',async()=>{const f=fixture({remote:[{id:'note',revision:3,deleted:true,updated_at:new Date().toISOString(),document:{title:'Remote',body:'',checklist:[],photos:[]}}]});await f.sync();assert.equal(f.get()[0].deleted,true);assert.equal(f.get()[0].revision,3);});
