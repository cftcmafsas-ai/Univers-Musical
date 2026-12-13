(() => {
"use strict";
if(window.MUUniversalActionsInstalled)return;
window.MUUniversalActionsInstalled=true;
const icons={
open:"M10 19V9a2 2 0 0 1 2-2h8l4 4h8a2 2 0 0 1 2 2v2 M8 19h36l-4 22H12z",
share:"M18 32 32 18l14 14 M32 18v26 M13 39v9a3 3 0 0 0 3 3h32a3 3 0 0 0 3-3v-9",
print:"M17 22V10h30v12 M17 42H12a3 3 0 0 1-3-3V27a5 5 0 0 1 5-5h36a5 5 0 0 1 5 5v12a3 3 0 0 1-3 3h-5 M17 36h30v18H17z",
save:"M12 9h34l7 7v38H12z M20 9v15h24V9 M20 54V34h24v20",
saveas:"M12 9h34l7 7v38H12z M20 9v15h24V9 M20 54V34h24v20 M42 43h14 M49 36v14",
download:"M32 9v29 M21 28l11 11 11-11 M12 45v8h40v-8",
copy:"M21 21h29v32H21z M14 43H10V10h30v5",
cut:"M18 18l28 28 M46 18 18 46 M15 15a5 5 0 1 0 0 .1 M49 49a5 5 0 1 0 0 .1",
paste:"M22 13h20v7H22z M17 17h-5v37h40V17h-5 M20 30h24 M20 39h24 M20 48h16",
select:"M14 14h10 M14 14v10 M50 14H40 M50 14v10 M14 50h10 M14 50V40 M50 50H40 M50 50V40",
undo:"M20 21 10 31l10 10 M11 31h24a13 13 0 0 1 0 26h-5",
redo:"M44 21 54 31 44 41 M53 31H29a13 13 0 0 0 0 26h5",
rename:"M11 45 9 55l10-2 30-30-8-8z M36 20l8 8",
move:"M32 8v48 M8 32h48 M24 16l8-8 8 8 M24 48l8 8 8-8 M16 24l-8 8 8 8 M48 24l8 8-8 8",
duplicate:"M10 10h31v31H10z M23 23h31v31H23z",
delete:"M14 18h36 M24 18v-6h16v6 M19 18l3 36h20l3-36 M27 26v20 M37 26v20",
edit:"M12 44 10 54l10-2 31-31-8-8z M37 19l8 8",
add:"M32 12v40 M12 32h40",
close:"M17 17l30 30 M47 17 17 47",
search:"M27 12a15 15 0 1 0 0 30a15 15 0 1 0 0-30 M39 39l13 13",
settings:"M32 10v7 M32 47v7 M10 32h7 M47 32h7 M16 16l5 5 M43 43l5 5 M48 16l-5 5 M21 43l-5 5 M32 22a10 10 0 1 0 0 20a10 10 0 1 0 0-20",
file:"M17 8h20l11 11v37H17z M37 8v12h11 M24 33h17 M24 42h17",
folder:"M8 18h18l6 7h24v29H8z",
calendar:"M13 16h38v38H13z M22 9v14 M42 9v14 M13 27h38 M22 36h7 M35 36h7 M22 45h7",
contact:"M32 30a8 8 0 1 0 0-16a8 8 0 1 0 0 16 M16 52a16 13 0 0 1 32 0 M10 8h44v48H10z",
phone:"M19 10h26v44H19z M27 17h10 M29 47h6",
mail:"M10 16h44v32H10z M11 18l21 17 21-17",
image:"M10 12h44v40H10z M13 46l12-13 9 9 8-10 13 14",
play:"M20 12v40l32-20z",pause:"M19 13h9v38h-9z M36 13h9v38h-9z",stop:"M17 17h30v30H17z",
send:"M9 31 54 10 39 55 29 36z M29 36l25-26",check:"M12 33l13 13 27-29",cancel:"M15 15l34 34 M49 15 15 49",
menu:"M12 18h40 M12 32h40 M12 46h40",back:"M44 13 25 32l19 19 M25 32h28",next:"M20 13l19 19-19 19 M39 32H11",
more:"M15 32h.1 M32 32h.1 M49 32h.1",export:"M32 10v30 M21 30l11 11 11-11 M12 48v7h40v-7",import:"M32 44V14 M21 25l11-11 11 11 M12 48v7h40v-7"
};
const rules=[
[/enregistrer sous|save as/i,"saveas"],[/imprimer|print/i,"print"],[/partager|share/i,"share"],[/télécharger|download/i,"download"],[/enregistrer|sauvegarder|save/i,"save"],
[/couper|cut/i,"cut"],[/copier|copy/i,"copy"],[/coller|paste/i,"paste"],[/tout sélectionner|sélectionner tout|select all/i,"select"],[/annuler|cancel/i,"cancel"],[/rétablir|refaire|redo/i,"redo"],
[/renommer|rename/i,"rename"],[/déplacer|move/i,"move"],[/dupliquer|duplicate/i,"duplicate"],[/supprimer|effacer|archiver|delete/i,"delete"],[/modifier|éditer|edit/i,"edit"],
[/ajouter|nouveau|créer|create|add/i,"add"],[/ouvrir|open/i,"open"],[/importer|import/i,"import"],[/exporter|export/i,"export"],[/rechercher|chercher|search/i,"search"],
[/fermer|close/i,"close"],[/retour|précédent|back/i,"back"],[/suivant|next/i,"next"],[/paramètres|réglages|settings/i,"settings"],[/agenda|calendrier|calendar/i,"calendar"],
[/contact/i,"contact"],[/téléphone|appeler|phone|call/i,"phone"],[/e-?mail|courriel|mail/i,"mail"],[/photo|image/i,"image"],[/dossier|folder/i,"folder"],[/fichier|document|file/i,"file"],
[/lecture|play/i,"play"],[/pause/i,"pause"],[/stop|arrêter/i,"stop"],[/envoyer|send/i,"send"],[/valider|confirmer/i,"check"]
];
const glyphRules=[[/[＋+]/,"add"],[/[×✕✖]/,"close"],[/[🗑]/u,"delete"],[/[✎🖉]/u,"edit"],[/[↗⤴]/,"share"],[/[⎙🖨]/u,"print"],[/[⬇⇩📥]/u,"download"],[/[⬆📤]/u,"upload"],[/[⋯…]/,"more"],[/[☰]/u,"menu"],[/[⚙]/u,"settings"],[/[🔍⌕]/u,"search"],[/[📁]/u,"folder"],[/[📄]/u,"file"],[/[📅]/u,"calendar"],[/[✉📧]/u,"mail"],[/[☎📞]/u,"phone"],[/[▶]/u,"play"],[/[⏸]/u,"pause"],[/[⏹]/u,"stop"],[/[✓✔]/u,"check"]];
const host=location.hostname;
document.documentElement.dataset.muActionTheme=host.includes("ma-gestion-web")?"green":host.includes("espace-creatif")?"orange":host.includes("ma-musique")?"violet":(host.includes("mon-nuage")||location.pathname.startsWith("/mon-nuage/")||host.includes("mon-univers-tv")||host.includes("mon-appli-tv"))?"pink":"cyan";
function icon(name){const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 64 64");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");svg.classList.add("mu-action-svg");const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",icons[name]||icons.more);svg.append(p);return svg;}
function decorate(root=document){root.querySelectorAll("button,[role=button],a.button,.btn,label.up").forEach(b=>{if(b.closest(".mg-context-menu,.mu-universal-menu")||b.dataset.muIconReady==="1")return;const text=[b.dataset.action,b.getAttribute("aria-label"),b.title,b.textContent].filter(Boolean).join(" ");const found=rules.find(([re])=>re.test(text))||glyphRules.find(([re])=>re.test(text));if(!found)return;const name=found[1],raw=(b.textContent||"").trim(),words=/[\p{L}\p{N}]{2,}/u.test(raw);const svg=icon(name);svg.classList.add("mu-action-icon");if(!words){b.replaceChildren(svg);b.dataset.muIconOnly="1";}else{const first=b.firstChild;if(first?.nodeType===Node.TEXT_NODE)first.textContent=first.textContent.replace(/^[\s\p{S}\p{P}\p{Extended_Pictographic}\uFE0F]+/u,"");b.prepend(svg);}b.dataset.muIconReady="1";b.dataset.muIcon=name;});}
const menu=document.createElement("div");menu.className="mu-universal-menu";menu.hidden=true;menu.setAttribute("role","menu");menu.setAttribute("aria-label","Actions contextuelles");document.body.append(menu);
let target=null,timer=null;
const editable=e=>e?.matches?.("input:not([type=file]):not([type=checkbox]):not([type=radio]),textarea,[contenteditable=true]");
const fileLike=e=>e?.matches?.("[data-file],[data-file-id],[data-folder],[data-folder-id],[data-record],[data-record-id],.file-item,.folder-item,.document-item,.record-item,[role=treeitem]");
function hide(){menu.hidden=true;menu.replaceChildren();target=null;}
function item(label,name,fn){const b=document.createElement("button");b.type="button";b.setAttribute("role","menuitem");b.append(icon(name),document.createTextNode(label));b.onclick=async()=>{const t=target;hide();try{await fn(t);}catch(err){console.warn("Action Mon Univers impossible",err);}};menu.append(b);}
function sep(){const d=document.createElement("div");d.className="mu-menu-separator";d.setAttribute("role","separator");menu.append(d);}
function place(x,y){menu.hidden=false;menu.style.left="0";menu.style.top="0";const r=menu.getBoundingClientRect();menu.style.left=Math.max(8,Math.min(x,innerWidth-r.width-8))+"px";menu.style.top=Math.max(8,Math.min(y,innerHeight-r.height-8))+"px";menu.querySelector("button")?.focus({preventScroll:true});}
async function clipboard(value){if(navigator.clipboard?.writeText)return navigator.clipboard.writeText(value);const e=document.createElement("textarea");e.value=value;e.style.cssText="position:fixed;left:-9999px";document.body.append(e);e.select();const ok=document.execCommand("copy");e.remove();if(!ok)throw Error("Presse-papiers indisponible");}
async function edit(kind,e){
e.focus();
if(e.isContentEditable){
 const sel=window.getSelection();
 if(kind==="select"){const r=document.createRange();r.selectNodeContents(e);sel.removeAllRanges();sel.addRange(r);return;}
 if(kind==="copy"||kind==="cut"){
  let r;
  if(sel?.rangeCount&&e.contains(sel.anchorNode))r=sel.getRangeAt(0);
  else{r=document.createRange();r.selectNodeContents(e);}
  const v=r.toString();if(v)await clipboard(v);
  if(kind==="cut"){r.deleteContents();e.dispatchEvent(new Event("input",{bubbles:true}));}
 }
 if(kind==="paste"&&navigator.clipboard?.readText){const v=await navigator.clipboard.readText();e.focus();if(!document.execCommand("insertText",false,v)){let r=sel?.rangeCount&&e.contains(sel.anchorNode)?sel.getRangeAt(0):document.createRange();if(!r.startContainer||!e.contains(r.startContainer)){r=document.createRange();r.selectNodeContents(e);r.collapse(false);}r.deleteContents();r.insertNode(document.createTextNode(v));}e.dispatchEvent(new Event("input",{bubbles:true}));}
 return;
}
if(kind==="select"){e.select?.();return;}
const start=e.selectionStart??0,end=e.selectionEnd??e.value.length;
const a=start!==end?start:0,b=start!==end?end:e.value.length;
if(kind==="copy"||kind==="cut"){
 const v=String(e.value||"").slice(a,b);if(v)await clipboard(v);
 if(kind==="cut"&&e.setRangeText){e.setRangeText("",a,b,"start");e.dispatchEvent(new Event("input",{bubbles:true}));}
}
if(kind==="paste"&&navigator.clipboard?.readText&&!e.readOnly&&!e.disabled){
 const v=await navigator.clipboard.readText();if(e.setRangeText)e.setRangeText(v,a,b,"end");else e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}));
}
}
async function saveAs(e){const a=e?.closest?.("a[href]"),url=e?.dataset?.downloadUrl||e?.dataset?.fileUrl||a?.href;if(url&&url!==location.href){const d=document.createElement("a");d.href=url;d.download=e.dataset?.fileName||a?.download||"";d.rel="noopener";d.click();return;}const v=String(window.getSelection?.()||e?.innerText||document.title+"\\n"+location.href);const blob=new Blob([v],{type:"text/plain;charset=utf-8"});const d=document.createElement("a");d.href=URL.createObjectURL(blob);d.download=(e?.dataset?.fileName||"document").replace(/[\\\\/:*?"<>|]/g,"_")+".txt";d.click();setTimeout(()=>URL.revokeObjectURL(d.href),1000);}
async function share(e){const a=e?.closest?.("a[href]"),data={title:document.title,url:a?.href||location.href,text:(e?.innerText||"").slice(0,400)};if(navigator.share){await navigator.share(data);return;}await clipboard(data.url);}
function show(e,x,y){hide();target=e;if(editable(e)){item("Couper","cut",t=>edit("cut",t));item("Copier","copy",t=>edit("copy",t));item("Coller","paste",t=>edit("paste",t));sep();item("Tout sélectionner","select",t=>edit("select",t));item("Annuler","undo",()=>document.execCommand("undo"));item("Rétablir","redo",()=>document.execCommand("redo"));}else{const a=e?.closest?.("a[href]");if(a){item("Ouvrir","open",t=>location.assign(t.closest("a[href]").href));item("Copier le lien","copy",t=>clipboard(t.closest("a[href]").href));}const selected=String(window.getSelection?.()||"").trim();if(selected||e?.innerText)item("Copier le texte","copy",t=>clipboard(String(window.getSelection?.()||t.innerText||"").trim()));item("Partager","share",share);item("Imprimer","print",()=>window.print());item("Enregistrer sous…","saveas",saveAs);if(a||fileLike(e)){sep();item("Télécharger","download",t=>{const link=t.closest("a[href]")||t.querySelector?.("a[href]");const url=t.dataset.downloadUrl||link?.href;if(url){const d=document.createElement("a");d.href=url;d.download=t.dataset.fileName||link?.download||"";d.click();}});}}place(x,y);}
decorate();
new MutationObserver(rs=>rs.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1)decorate(n);}))).observe(document.documentElement,{childList:true,subtree:true});
// Ma Gestion Web conserve son menu métier existant sur gestion.html.
const nativeMenu=()=>Boolean(window.MGContextMenuInstalled);
document.addEventListener("contextmenu",e=>{if(nativeMenu()||menu.contains(e.target))return;const t=e.target.closest?.("input,textarea,[contenteditable=true],a[href],[data-file],[data-file-id],[data-folder],[data-folder-id],[data-record],[data-record-id],.file-item,.folder-item,.document-item,.record-item,[role=treeitem]")||e.target.closest?.("main,article,.panel,.card");if(!t)return;e.preventDefault();show(t,e.clientX,e.clientY);});
document.addEventListener("pointerdown",e=>{if(e.pointerType!=="touch"||nativeMenu())return;const t=e.target.closest?.("input,textarea,[contenteditable=true],a[href],[data-file],[data-file-id],[data-folder],[data-folder-id],[data-record],[data-record-id],.file-item,.folder-item,.document-item,.record-item,[role=treeitem]");if(!t)return;clearTimeout(timer);timer=setTimeout(()=>show(t,e.clientX,e.clientY),560);},{passive:true});
["pointerup","pointercancel","pointermove"].forEach(n=>document.addEventListener(n,()=>clearTimeout(timer),{passive:true}));
document.addEventListener("click",e=>{if(!menu.hidden&&!menu.contains(e.target))hide();});document.addEventListener("keydown",e=>{if(e.key==="Escape")hide();});window.addEventListener("resize",hide);window.addEventListener("scroll",hide,true);
})();