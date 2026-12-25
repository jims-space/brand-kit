import {$,esc,store,keep} from '/shared/kit.js';
import {ALERTS,channel,total} from './scenes.js';
const ch=channel(),v=store('control',{n:'',ln:'',lr:'',m:5,news:''}),num=()=>$('#n').textContent=total();num();
const send=d=>ch.postMessage(d),bump=d=>{const n=total(total()+d);num();send({count:n})};ch.onmessage=e=>e.data?.count!==undefined&&num();
$('#al').innerHTML=Object.entries(ALERTS).map(([k,a])=>`<button type="button" class="btn two" data-al="${k}">${esc(a[0])}</button>`).join('');
for(const k in v){const i=$('#i-'+k);if(i){i.value=v[k];i.oninput=()=>{v[k]=i.type==='number'?+i.value:i.value;keep('control',v)}}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.al;if(a)send({alert:{k:a,n:v.n}});({plus(){bump(1);if($('#also').checked)send({alert:{k:'rescue',n:v.n||'The client'}})},minus(){bump(-1)},zero(){total(0);num();send({count:0})},show(){send({lower:{n:v.ln,r:v.lr}})},hide(){send({lower:{show:false}})},go(){send({minutes:v.m})},stop(){send({minutes:0})},news(){send({news:v.news})}})[b.id]?.()});
