(()=>{'use strict';
window.MEM_CENTRAL_READY=new Promise(resolve=>window.addEventListener('mon-univers-ready',event=>resolve(event.detail),{once:true}));
function publishUnavailable(error){
 const message=String(error?.message||error||'Connexion centrale indisponible.');
 window.MEM_CENTRAL_PREFS=window.MEM_CENTRAL_PREFS||Object.create(null);
 window.MEM_CENTRAL_STATUS='unavailable';
 window.MEM_CENTRAL_USER=null;
 console.warn('Connexion centrale Ma Musique indisponible ; interface maintenue accessible :',error);
 window.dispatchEvent(new CustomEvent('mon-univers-ready',{detail:{user:null,access:null,error:{message}}}));
}
let sb;
try{
 if(!window.supabase?.createClient)throw new Error('Le service Supabase ne peut pas être initialisé.');
 if(!window.MEM_SUPABASE_URL||!window.MEM_SUPABASE_KEY)throw new Error('La configuration centrale est absente.');
 const sessionStorageAdapter=(function(){
  try{const storage=window.sessionStorage,probe="__mem_session_probe__";storage.setItem(probe,"1");storage.removeItem(probe);return storage;}
  catch(storageError){console.warn("Stockage de session du navigateur indisponible ; session temporaire en mémoire.",storageError);const values=new Map();return {getItem:key=>values.has(key)?values.get(key):null,setItem:(key,value)=>values.set(key,String(value)),removeItem:key=>values.delete(key),key:index=>Array.from(values.keys())[index]??null,get length(){return values.size;}};}
 })();
 sb=window.supabase.createClient(window.MEM_SUPABASE_URL,window.MEM_SUPABASE_KEY,{auth:{storage:sessionStorageAdapter,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
 window.MEM_SB=sb;
}catch(error){
 publishUnavailable(error);
 return;
}
async function requestCentralAppSession(){
 if(window.parent===window)return null;
 let parentOrigin='';try{parentOrigin=new URL(document.referrer).origin;}catch{}
 if(!['https://univers.rodolphetorrestirado.com','https://www.univers.rodolphetorrestirado.com','https://mon-univers.rodolphetorrestirado.com','https://www.mon-univers.rodolphetorrestirado.com'].includes(parentOrigin))return null;
 const nonce=window.crypto?.randomUUID?.()||String(Date.now())+'-'+Math.random().toString(36).slice(2);
 return await new Promise(resolve=>{
  let settled=false;
  const finish=value=>{if(settled)return;settled=true;clearTimeout(timer);window.removeEventListener('message',listener);resolve(value);};
  const listener=event=>{
   if(event.source!==window.parent||event.origin!==parentOrigin)return;
   const data=event.data||{};if(data.nonce!==nonce)return;
   if(data.type==='MU_CENTRAL_APP_SESSION_RESPONSE'&&data.app==='ma-musique'&&data.token_hash&&data.otp_type==='magiclink')finish(data.token_hash);
   else if(data.type==='MU_CENTRAL_APP_SESSION_ERROR')finish(null);
  };
  window.addEventListener('message',listener);
  const timer=setTimeout(()=>finish(null),18000);
  window.parent.postMessage({type:'MU_CENTRAL_APP_SESSION_REQUEST',nonce,app:'ma-musique'},parentOrigin);
 });
}
async function check(){
 try{
  const params=new URLSearchParams(location.hash.slice(1));
  const centralAccess=params.get('mu_sso_access'),centralRefresh=params.get('mu_sso_refresh');
  let tokenHash=params.get('token_hash');const type=params.get('type');
  if(!centralAccess&&!(tokenHash&&type==='magiclink'))tokenHash=await requestCentralAppSession();
  // Une session déjà présente sur Ma Musique ne doit jamais empêcher
  // le transfert de la session centrale reçue depuis Mon Univers.
  // Le jeton SSO le plus récent est toujours prioritaire et remplace la session locale.
  if(centralAccess&&centralRefresh){
   const {error:handoffError}=await sb.auth.setSession({access_token:centralAccess,refresh_token:centralRefresh});
   if(handoffError)throw handoffError;
   history.replaceState(null,'',location.pathname+location.search);
  }else if(tokenHash&&type==='magiclink'){
   const {error:handoffError}=await sb.auth.verifyOtp({token_hash:tokenHash,type:'magiclink'});
   if(handoffError)throw handoffError;
   history.replaceState(null,'',location.pathname+location.search);
  }
  const {data:sessionData,error:sessionError}=await sb.auth.getSession();
  if(sessionError)throw sessionError;
  if(!sessionData.session?.user)throw new Error('La session Mon Univers est absente ou expirée.');
  const {data,error:e}=await sb.auth.getUser();
  if(e)throw e;
  if(!data.user)throw new Error('La session Mon Univers ne contient aucun compte utilisateur.');
  const {data:access,error:a}=await sb.from('app_access').select('access_level,managed_apps!inner(slug)').eq('user_id',data.user.id).eq('managed_apps.slug','ma-musique').maybeSingle();
  if(a)throw a;
  if(!access)throw new Error('Votre compte ne dispose pas de l’accès Ma Musique dans Mon Univers.');
  const pref=await sb.from('app_preferences').select('preference_key,value').eq('owner_id',data.user.id).eq('app_slug','ma-musique');
  if(pref.error)throw pref.error;
  window.MEM_CENTRAL_PREFS=Object.create(null);
  (pref.data||[]).forEach(row=>{window.MEM_CENTRAL_PREFS[row.preference_key]=row.value;});
  window.MEM_SAVE_PREFERENCE=async function(key,value){
   const current=await sb.auth.getUser();
   if(current.error)throw current.error;
   if(!current.data.user||current.data.user.id!==data.user.id)throw new Error('La session centrale a changé. Reconnectez Ma Musique depuis Mon Univers.');
   const saved=await sb.from('app_preferences').upsert({owner_id:data.user.id,app_slug:'ma-musique',preference_key:key,value},{onConflict:'owner_id,app_slug,preference_key'});
   if(saved.error)throw saved.error;
   window.MEM_CENTRAL_PREFS[key]=value;
   return true;
  };
  const legacyPrefs=[
   ['mem-language','language','text'],
   ['mem-radar-liked','radar_liked','json'],
   ['mem-radar-dismissed','radar_dismissed','json'],
   ['mem-maquette-theme-v3','appearance','json'],
   ['mon-espace-musique-celestial-v1','celestial','json']
  ];
  for(const [oldKey,newKey,kind] of legacyPrefs){
   if(Object.prototype.hasOwnProperty.call(window.MEM_CENTRAL_PREFS,newKey))continue;
   const raw=localStorage.getItem(oldKey);
   if(raw===null)continue;
   let value=raw;
   if(kind==='json'){try{value=JSON.parse(raw);}catch{continue;}}
   await window.MEM_SAVE_PREFERENCE(newKey,value);
   localStorage.removeItem(oldKey);
  }
  window.MEM_CENTRAL_STATUS='ready';
  window.MEM_CENTRAL_USER=data.user;
  window.dispatchEvent(new CustomEvent('mon-univers-ready',{detail:{user:data.user,access:access.access_level}}));
 }catch(error){
  publishUnavailable(error);
 }
}
check();
sb.auth.onAuthStateChange(event=>{
 if(event==='SIGNED_OUT'){
  window.MEM_CENTRAL_STATUS='signed-out';
  window.MEM_CENTRAL_USER=null;
  window.dispatchEvent(new CustomEvent('mon-univers-signed-out'));
  // La vitrine reste ouverte ; les opérations centrales refuseront les écritures sans session.
 }
});
})();
let memSignoutTask=null;
async function clearMaMusiqueSession(){
 if(!memSignoutTask)memSignoutTask=window.MEM_SB?.auth.signOut({scope:'local'}).catch(error=>console.warn('Déconnexion locale Ma Musique',error)).finally(()=>{memSignoutTask=null;});
 if(memSignoutTask)await memSignoutTask;
 window.dispatchEvent(new CustomEvent('mon-univers-signed-out'));
}
let memSignoutChannel=null;
try{if(typeof BroadcastChannel!=='undefined')memSignoutChannel=new BroadcastChannel('mu-central-signout-v1');}
catch(error){console.warn('Canal de déconnexion inter-onglets indisponible ; la déconnexion directe reste active.',error);}
memSignoutChannel?.addEventListener('message',event=>{
 if(event.data?.type==='MU_CENTRAL_SIGNOUT')clearMaMusiqueSession();
});
window.addEventListener('message',event=>{
 let host='';try{host=new URL(event.origin).hostname.replace(/^www\./,'')}catch{return}
 if(!['univers.rodolphetorrestirado.com','mon-univers.rodolphetorrestirado.com'].includes(host)||event.source!==window.parent||event.data?.type!=='MU_CENTRAL_SIGNOUT')return;
 memSignoutChannel?.postMessage({type:'MU_CENTRAL_SIGNOUT'});
 clearMaMusiqueSession();
});
