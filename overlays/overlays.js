import {$,$$,CORPS,PICS,form,copyText,esc,picUrl,store,keep} from '/shared/kit.js';
import {SCENES,PLACE,ALERTS,write,camBox} from './scenes.js';
const all=store('overlays',{k:'start',v:{}}),V=Object.fromEntries(Object.entries(SCENES).map(([k,s])=>[k,{...s.d,...all.v[k]}]));let k=SCENES[all.k]?all.k:'start';
const T=(q,l,o={})=>({k:q,l,...o}),col=T('c','Colour',{t:'select',o:CORPS,half:1}),at=T('a','Where',{t:'select',o:PLACE,half:1});
const F={full:[T('t','Title',{max:50}),T('s','Underneath',{max:110}),T('m','Countdown minutes, 0 for none',{t:'num'}),T('done','When it runs out',{max:40}),col,T('p','Picture',{t:'select',o:PICS,half:1})],
cam:[T('n','Name',{max:40}),T('r','Underneath',{max:60}),col,at,T('w','Camera width in pixels',{t:'num',half:1}),T('shape','Shape',{t:'select',o:{wide:'Widescreen',square:'Square',tall:'Tall'},half:1})],
lower:[T('n','Name',{max:40}),T('r','Underneath',{max:60}),col,at],ticker:[T('t','Label',{max:40}),T('x','News, one item per line',{t:'area',rows:7}),col,T('v','Speed',{t:'num',half:1})],
alert:[T('k','Alert to preview',{t:'select',o:Object.fromEntries(Object.entries(ALERTS).map(([a,b])=>[a,b[0]]))}),col,T('v','Sound, 0 to 100',{t:'num',half:1})],count:[T('t','Label',{max:30}),col,at]};
const fr=$('#prev'),url=()=>new URL(write(k,V[k]),location.href).href;let tm;
const paint=()=>{all.k=k;all.v=V;keep('overlays',all);$('#url').value=url();const b=camBox(V.cam);$('#hint').textContent=k==='cam'?`Put your camera underneath, ${b.w-12} wide and ${b.h-12} high, at ${b.x+6} across and ${b.y+6} down.`:k==='alert'?'Send alerts from the control panel. It can’t see your follows or subs by itself.':k==='count'?'Add rescues from the control panel, or right-click the source in OBS and choose Interact.':'';clearTimeout(tm);tm=setTimeout(()=>{fr.src=write(k,V[k])+'&demo=1'},250)};
const show=()=>{$$('#pick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));form($('#form'),[{h:SCENES[k].l},...(F[k]||F.full)],V[k],paint);if(k==='cam')$('#f-w').step=20;$('#screen').classList.toggle('see',!SCENES[k].full);paint()};
$('#pick').innerHTML=Object.entries(SCENES).map(([a,s])=>`<button type="button" data-k="${a}">${esc(s.l)}</button>`).join('');$('#pick').onclick=e=>{const b=e.target.closest('button');if(b){k=b.dataset.k;show()}};
$('#screen').style.backgroundImage=`url(${picUrl('fleet')})`;$('#curl').onclick=()=>copyText(url());$('#cdock').onclick=()=>copyText(new URL('control.html',location.href).href);$('#url').onfocus=e=>e.target.select();show();
