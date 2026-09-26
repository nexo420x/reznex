const fs=require('node:fs'),path=require('node:path'),Module=require('node:module'),ts=require('typescript');
function loader(mocks={}) {
 const cache=new Map();
 function load(file){
  const filename=path.resolve(__dirname,'..',file);if(cache.has(filename))return cache.get(filename).exports;
  const instance=new Module(filename,module);cache.set(filename,instance);instance.filename=filename;instance.paths=module.paths;
  instance.require=name=>{
   if(Object.hasOwn(mocks,name))return mocks[name];
   if(name==='server-only')return {};
   if(name.startsWith('@/'))return load(name.slice(2)+'.ts');
   if(name.startsWith('@supabase/')||name==='resend')throw Error('Unmocked external dependency: '+name);
   return module.require(name);
  };
  instance._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true,jsx:ts.JsxEmit.ReactJSX}}).outputText,filename);
  return instance.exports;
 } return load;
}
function database(results={},user=null){
 const calls=[];const client={auth:{getUser:async()=>({data:{user},error:null})},from(table){
  const call={table,filters:[]};calls.push(call);const query={};
  for(const name of ['select','insert','update','upsert'])query[name]=value=>{call[name]=value;return query;};
  query.delete=()=>{call.delete=true;return query;};
  for(const name of ['eq','is','gt','gte','in'])query[name]=(...args)=>{call.filters.push([name,...args]);return query;};
  for(const name of ['order','limit','single','maybeSingle'])query[name]=()=>query;
  query.then=(resolve,reject)=>Promise.resolve({data:null,error:null,...(typeof results[table]==='function'?results[table](call):results[table])}).then(resolve,reject);
  return query;
 }};return {client,calls};
}
function harness(results={},user=null,extra={}){
 const db=database(results,user);
 const rate={checkRateLimit:async()=>({success:true,resetInSeconds:60}),getClientIp:()=> 'synthetic-ip'};
 const load=loader({'@/lib/supabase-admin':{supabaseAdmin:db.client},'@/lib/supabase':{supabase:db.client},'@/lib/supabase/server':{createClient:async()=>db.client},'@/lib/rate-limit':rate,...extra});
 return {load,db,rate};
}
function request(route,body,origin='https://reznex.test') {return new Request('https://reznex.test'+route,{method:'POST',headers:{'content-type':'application/json',origin},body:JSON.stringify(body)});}
function env(t,name,value){const old=process.env[name];if(value===undefined)delete process.env[name];else process.env[name]=value;t.after(()=>{if(old===undefined)delete process.env[name];else process.env[name]=old;});}
module.exports={loader,database,harness,request,env};
