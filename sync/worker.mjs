import {DurableObject} from 'cloudflare:workers';
const origin='https://patrickfischerksa.github.io';
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS',
  'Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Max-Age':'86400','Cache-Control':'no-store'};
const reply=(status,body=null)=>new Response(body,{status,headers});
export default {
  async fetch(req,env){
    if(req.headers.get('Origin')!==origin)return reply(403);
    if(req.method==='OPTIONS')return reply(204);
    const auth=req.headers.get('Authorization')||'';
    if(req.method!=='POST'||!/^Bearer [a-f0-9]{64}$/.test(auth))return reply(403);
    const path=new URL(req.url).pathname;
    if(!/^\/(new|list|erase|invite|redeem|get\/[a-f0-9]{64}|put\/[a-f0-9]{64}\/\d{1,9})$/.test(path))return reply(400);
    if(Number(req.headers.get('content-length'))>6000000)return reply(413);
    const token=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(auth));
    const id=Array.from(new Uint8Array(token),n=>n.toString(16).padStart(2,'0')).join('');
    return env.ALBEN.getByName('prag-v1').fetch('https://intern/'+id+path,{method:'POST',body:req.body});
  }
};
export class Alben extends DurableObject {
  constructor(ctx,env){
    super(ctx,env);
    this.sql=ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS albums(a TEXT PRIMARY KEY, bytes INTEGER)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS invites(a TEXT PRIMARY KEY,t TEXT UNIQUE,expires INTEGER,packet BLOB)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS items(a TEXT,k TEXT,v INTEGER,n INTEGER,PRIMARY KEY(a,k))');
    this.sql.exec('CREATE TABLE IF NOT EXISTS chunks(a TEXT,k TEXT,i INTEGER,b BLOB,PRIMARY KEY(a,k,i))');
  }
  async fetch(req){
    const [,a,op,k,v]=new URL(req.url).pathname.split('/');
    const data=(op==='put'||op==='invite')?await req.arrayBuffer():null;
    const q=(sql,...args)=>this.sql.exec(sql,...args);
    if(op==='redeem'){
      const invite=q('SELECT expires,packet FROM invites WHERE t=?',a).toArray()[0];
      if(!invite)return reply(410);
      q('DELETE FROM invites WHERE t=?',a);
      return invite.expires>Date.now()?reply(200,invite.packet):reply(410);
    }
    const album=q('SELECT bytes FROM albums WHERE a=?',a).toArray()[0];
    if(op==='new'){
      if(album)return reply(409);
      if(q('SELECT count(*) AS n FROM albums').one().n>=800)return reply(507);
      q('INSERT INTO albums VALUES (?,0)',a);
      return reply(201);
    }
    if(!album)return reply(404);
    if(op==='invite'){
      if(data.byteLength!==124)return reply(400);
      const ticket=new TextDecoder().decode(data.slice(0,64));
      if(!/^[a-f0-9]{64}$/.test(ticket))return reply(400);
      q('DELETE FROM invites WHERE expires<=?',Date.now());
      q('INSERT INTO invites VALUES(?,?,?,?) ON CONFLICT(a) DO UPDATE SET t=excluded.t,expires=excluded.expires,packet=excluded.packet',a,ticket,Date.now()+90000,data.slice(64));
      return reply(201);
    }
    if(op==='erase'){
      this.ctx.storage.transactionSync(()=>{
        for(const table of ['chunks','items','invites','albums'])q('DELETE FROM '+table+' WHERE a=?',a);
      });
      return reply(204);
    }
    if(op==='list')return reply(200,JSON.stringify(q('SELECT k,v FROM items WHERE a=?',a).toArray()));
    const item=q('SELECT v,n FROM items WHERE a=? AND k=?',a,k).toArray()[0];
    if(op==='get'){
      if(!item)return reply(404);
      return reply(200,new Blob(q('SELECT b FROM chunks WHERE a=? AND k=? ORDER BY i',a,k).toArray().map(r=>r.b)));
    }
    if((item?.v||0)!==Number(v))return reply(409);
    const n=data.byteLength,total=album.bytes+n-(item?.n||0);
    if(!n||n>6000000||total>150000000||n>(item?.n||0)&&q('SELECT sum(bytes) AS used FROM albums').one().used+n-(item?.n||0)>3000000000)return reply(507);
    if(!item&&q('SELECT count(*) AS n FROM items WHERE a=?',a).one().n>=1500)return reply(507);
    this.ctx.storage.transactionSync(()=>{
      q('DELETE FROM chunks WHERE a=? AND k=?',a,k);
      for(let i=0;i<n;i+=1000000)q('INSERT INTO chunks VALUES(?,?,?,?)',a,k,i,data.slice(i,i+1000000));
      q('INSERT OR REPLACE INTO items VALUES(?,?,?,?)',a,k,Number(v)+1,n);
      q('UPDATE albums SET bytes=? WHERE a=?',total,a);
    });
    return reply(204);
  }
}