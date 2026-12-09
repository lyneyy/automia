import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {configureClientMode,request,downloadArtifact} from '../local/client-api.mjs';
let checks=0;const check=(name)=>{checks++;console.log('PASS',name);};
const server=createServer((req,res)=>{
 if(req.url==='/slow'){res.writeHead(200,{'Content-Type':'application/json'});res.write('{');req.on('close',()=>res.destroy());return;}
 if(req.url==='/invalid'){res.end('<html>bad gateway</html>');return;}
 if(req.url==='/error'){res.writeHead(409,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Versi draf berubah.'}));return;}
 if(req.url==='/file'){res.writeHead(200,{'Content-Type':'message/rfc822'});res.end('Subject: Tes\r\n\r\nIsi email');return;}
 res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:true}));
});
server.listen(0,'127.0.0.1');await once(server,'listening');const base=`http://127.0.0.1:${server.address().port}`;
try{
 configureClientMode('server');assert.equal((await request(base+'/ok')).ok,true);check('Network JSON success');
 await assert.rejects(request(base+'/invalid'),/Layanan belum merespons/);check('Invalid server response is readable');
 await assert.rejects(request(base+'/error'),e=>e.status===409&&e.message.includes('Versi draf'));check('Server error status retained');
 const response=await downloadArtifact(base+'/file');assert.equal(response.headers.get('content-type'),'message/rfc822');assert.ok((await response.text()).includes('Isi email'));check('Download body and media type preserved');
 const abort=new AbortController();const timer=setTimeout(()=>abort.abort(),80);
 await assert.rejects(Promise.race([request(base+'/slow',undefined,{signal:abort.signal}),new Promise((_,reject)=>{const t=setTimeout(()=>reject(Error('body cancellation stalled')),1500);t.unref();})]),e=>e.name==='AbortError');clearTimeout(timer);check('Abort interrupts body after headers instead of hanging');
 const already=new AbortController();already.abort();await assert.rejects(request(base+'/ok',undefined,{signal:already.signal}),e=>e.name==='AbortError');check('Already-aborted requests stop');
 configureClientMode('browser');
 const analysis=await request('/api/analyze',{text:'Buat email kepada tim@example.com subjek "Tes perangkat"'});assert.equal(analysis.analysis.status,'ready');assert.deepEqual(analysis.analysis.actions,['email']);check('Browser inference uses shared AI without network');
 const unsupported=await request('/api/analyze',{text:'Hapus semua email'});assert.equal(unsupported.analysis.supported,false);check('Browser mode refuses unsupported tasks');
 await assert.rejects(request('/api/workflows'),e=>e.status===503&&e.message.includes('Penyimpanan browser'));check('Unavailable browser storage produces useful error');
 globalThis.indexedDB={open(){throw new DOMException('Blocked','SecurityError');}};
 await assert.rejects(request('/api/workflows'),e=>e.status===503&&e.message.includes('memblokir'));delete globalThis.indexedDB;check('Blocked browser storage fails promptly with guidance');
 const blank=analysis.analysis.entities;await assert.rejects(request('/api/workflows',{instruction:'Buat email',entities:{...blank,recipient:''},actions:['email'],status:'approved'}),/alamat email/);check('Incomplete approval rejected before storage');
 console.log(`${checks} client checks passed; real IndexedDB/browser installation not tested here.`);
}finally{server.closeAllConnections();server.close();}
