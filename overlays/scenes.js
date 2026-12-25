// What each overlay is and what can be changed. Shared by the setup page, the overlay itself and the control panel.
export const PLACE={bl:'Bottom left',br:'Bottom right',tl:'Top left',tr:'Top right'};
export const SCENES={
start:{l:'Starting soon',full:1,d:{t:'Starting soon',s:'Somebody has gone to find their trousers',m:10,done:'Any second now',c:'command',p:'polaris'}},
brb:{l:'Back shortly',full:1,d:{t:'Back shortly',s:'The kettle has requested assistance',m:0,done:'Any second now',c:'engineering',p:'medical'}},
end:{l:'Stream over',full:1,d:{t:'You’re safe now',s:'Thanks for watching. Would you like to know more? discord.gg/dVFqubwd8P',m:0,done:'',c:'medical',p:'crew'}},
cam:{l:'Webcam frame',d:{n:'Your name',r:'Probably on mute',c:'command',a:'br',w:480,shape:'wide'}},
lower:{l:'Name banner',d:{n:'Your name',r:'Medic, second class',c:'medical',a:'bl'}},
ticker:{l:'News ticker',d:{t:'Department of Propaganda',x:'Rescue remains free. Lawn care remains suspicious.\nA penguin has been seen near the airlock. Do not salute it.\nReminder: fuel is not a feeling.\nThe Council thanks you for your trousers.',c:'command',v:120}},
alert:{l:'Alerts',d:{k:'follow',n:'Captain Fernsby',x:'',c:'command',v:50}},
count:{l:'Rescue counter',d:{t:'Rescued tonight',c:'medical',a:'tl'}}};
export const ALERTS={follow:['New recruit','penguin',n=>`${n} signed up. Nobody has told them about the trousers.`],sub:['Promoted','laser',n=>`${n} has enlisted properly. There is no snack allowance.`],raid:['Reinforcements','mower',n=>`${n} has arrived with friends. Mind the grass.`],tip:['Against our advice','pie',n=>`${n} paid us. We don’t charge. We’ve bought a pie.`],rescue:['Client rescued','medkit',n=>`${n} is breathing again and has started giving directions.`],loss:['Trousers lost','trousers',n=>`${n} is continuing without them.`]};
// Settings travel in the address, so an overlay needs nothing saved. Only changes from the standard ones are kept.
export const read=q=>{const p=new URLSearchParams(q),k=SCENES[p.get('scene')]?p.get('scene'):'start',v={...SCENES[k].d};for(const a in v)if(p.has(a))v[a]=typeof v[a]==='number'?Math.max(0,Math.min(3840,+p.get(a)||0)):p.get(a).slice(0,900);return[k,v]};
export const write=(k,v)=>{const p=new URLSearchParams({scene:k});for(const a in SCENES[k].d)if(v[a]!==SCENES[k].d[a])p.set(a,v[a]);return'view.html?'+p};
export const channel=()=>new BroadcastChannel('jims-overlays');
export const total=n=>{if(n===undefined)return+localStorage.getItem('jims-rescued')||0;localStorage.setItem('jims-rescued',Math.max(0,n));return Math.max(0,n)};
export const camBox=v=>{const w=Math.max(200,Math.min(1400,v.w)),h=Math.round(v.shape==='square'?w:v.shape==='tall'?w*4/3:w*9/16);return{w,h:Math.min(h,900),x:v.a[1]==='l'?48:1920-48-w,y:v.a[0]==='t'?48:1080-48-74-Math.min(h,900)}};
