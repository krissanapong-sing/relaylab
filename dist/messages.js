const browser=typeof document!=='undefined';
async function read(lang){
 const url=new URL('./i18n/'+lang+'.json',import.meta.url);
 if(!browser){const {readFile}=await import('node:fs/promises');return JSON.parse(await readFile(url,'utf8'));}
 const r=await fetch(url);if(!r.ok)throw Error('Locale '+r.status);return r.json();
}
const [th,en]=await Promise.all([read('th'),read('en')]);
export const dictionaries={th,en};
export const currentLanguage=()=>browser&&localStorage.getItem('relaylab.language')==='en'?'en':'th';
globalThis.relayWord=(key,lang=currentLanguage())=>dictionaries[lang].ui[key]??key;
globalThis.studyText=key=>dictionaries[currentLanguage()].study[key]??key;
export function localizeExisting(value){const l=currentLanguage();for(const [key,text] of Object.entries(dictionaries[l==='en'?'th':'en'].ui))if(text===value)return dictionaries[l].ui[key];return value;}
const token=/\{\{(ui\d+)\}\}/g;
const bindings=[];
function translateTemplate(s){return s.replace(token,(_,key)=>globalThis.relayWord(key));}
function hydrate(){
 const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const n=walker.currentNode;
  if(n.nodeType===3){const s=n.nodeValue;if(s.includes('{{ui'))bindings.push(()=>n.nodeValue=translateTemplate(s));}
  else for(const a of [...n.attributes])if(a.value.includes('{{ui')){const {name,value}=a;bindings.push(()=>n.setAttribute(name,translateTemplate(value)));}
 }
 for(const apply of bindings)apply();
 document.documentElement.lang=currentLanguage();
}
if(browser){hydrate();window.addEventListener('relay-language',()=>{for(const apply of bindings)apply();document.documentElement.lang=currentLanguage();});}


globalThis.relaySafety=text=>{
 for(const key of Object.keys(th.safety)){
  for(const prefix of [th.safety[key],en.safety[key]]){
   if(text.includes(prefix)){
    const detail=key==='short'?text.slice(text.indexOf(prefix)+prefix.length):'';
    return th.safety[key]+detail+' / '+en.safety[key]+detail;
   }
  }
 }
 return text;
};

export function translatePanelText(root){
 const old=dictionaries[currentLanguage()==='en'?'th':'en'].ui,entries=Object.entries(old).filter(([key,txt])=>txt.length>1&&!/[<>]/.test(txt)&&txt!==globalThis.relayWord(key));
 entries.sort((a,b)=>b[1].length-a[1].length);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const node=walker.currentNode;if(node.parentElement.closest('input,textarea,.locale-control'))continue;
  let text=node.nodeValue;
  for(const [key,from] of entries)if(text.includes(from))text=text.replaceAll(from,globalThis.relayWord(key));
  node.nodeValue=text;
 }
}
