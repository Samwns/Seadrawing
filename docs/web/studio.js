"use strict";
const $=s=>document.querySelector(s),canvas=$("canvas"),ctx=canvas.getContext("2d",{alpha:false});
const pt=navigator.language.startsWith("pt"), t=(en,br)=>pt?br:en;
const dialog=$("dialog"),file=$("#file"),kbd=$("#kbd");
if(pt){
  document.documentElement.lang="pt-BR";
  $("#open").textContent="Abrir";$("#layer").textContent="+ Imagem";$("#save").textContent="Salvar .sdraw";$("#download").textContent="Baixar ↗";
  $("dialog p").textContent="Desenhe aqui no navegador. Para a experiência completa em projetos grandes e para trabalhar offline, baixe o aplicativo para Windows, Linux ou Android.";
  $("dialog p+p").textContent="Salve um arquivo .sdraw para guardar uma cópia editável. O armazenamento do navegador pode ser apagado.";
  $("label").lastChild.textContent="Não mostrar novamente";
  $("#continue").textContent="Continuar no navegador";$("dialog a").textContent="Baixar gratuitamente ↗";
}
let timer;
function notify(msg,ms=4500){
  clearTimeout(timer);$("output").textContent=msg;
  if(ms)timer=setTimeout(()=>$("output").textContent="",ms);
}
function warn(){notify(t("Local storage unavailable. Download a .sdraw copy before leaving.","Armazenamento indisponível. Baixe uma cópia .sdraw antes de sair."),9000)}
let db,api,addLayer=false,ready=false,dirty=false,frameImage;
const h=host(pick,persist,()=>save("sdraw"));
function restore(){
  return new Promise(resolve=>{
    const request=indexedDB.open("seadrawing-web",1);
    request.onupgradeneeded=()=>request.result.createObjectStore("gallery");
    request.onerror=request.onblocked=()=>resolve();
    request.onsuccess=()=>{
      db=request.result;
      const tx=db.transaction("gallery"),cursor=tx.objectStore("gallery").openCursor();
      cursor.onsuccess=()=>{const c=cursor.result;if(c){h.store(c.key,c.value);c.continue()}};
      tx.oncomplete=tx.onabort=()=>resolve();
    };
  });
}
function persist(name,data){
  if(name.includes(".part-")||name.startsWith("/download/"))return;
  if(name.includes("/exports/")){
    if(data)download(name.split("/").pop(),data);
    h.files.delete(name);
    return;
  }
  if(!db){if(name.endsWith(".sdraw")&&data)warn();return}
  try{
    const tx=db.transaction("gallery","readwrite"),store=tx.objectStore("gallery");
    if(data)store.put(data,name);else store.delete(name);
    tx.onabort=warn;
  }catch{warn()}
}
function download(name,data){
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([data],{type:name.endsWith(".png")?"image/png":"application/octet-stream"}));
  a.download=name;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function pick(layer){
  addLayer=layer;
  file.accept=layer==="font"?".ttf,.otf,.ttc":layer?"image/*":".sdraw,.ora,.psd,.clip,.ttf,.otf,image/*";
  file.value="";file.click();
}
const get=n=>h.view.getUint32(api[n].value,true),set=(n,v)=>h.view.setUint32(api[n].value,v,true);
function save(ext){
  if(!api.sd__has_doc())return;
  api.sd___finish_edit();
  const title=get("sd__proj_name"),name=(h.str(title)||"Seadrawing").replace(/[^\p{L}\p{N} ._-]/gu,"_")+"."+ext;
  if(ext==="sdraw"){
    if(api.sd___save_current()){
      const data=h.files.get(h.str(get("sd__cur_path")));
      if(data){download(name,data);dirty=false;return}
    }
  }
  const path="/download/"+name,p=h.put(path);
  if(api.io__save_any(p,title)&&h.files.has(path)){
    download(name,h.files.get(path));
    if(ext==="sdraw")dirty=false;
  }else notify(t("Export failed","Falha ao exportar"));
  h.files.delete(path);h.free(p);
}
async function load(f,layer){
  if(!f||!ready)return;
  if(f.size>128*1024*1024){notify(t("Use the desktop app for files above 128 MB.","Abra arquivos acima de 128 MB no aplicativo para PC."));return}
  const name=f.name.replace(/[/\\]/g,"_"),path="/imports/"+Date.now()+"/"+name;
  h.store(path,new Uint8Array(await f.arrayBuffer()));
  const p=h.put(path),label=h.put(name);
  if(layer==="font"||/\.(ttf|otf|ttc)$/i.test(name))api.sd___font_import(p);
  else if(layer){api.sd___add_image_layer(p,label);dirty=true}
  else api.sd__open_external(p);
  api.oal__refresh();canvas.focus();
  h.files.delete(path);
}
file.onchange=()=>load(file.files[0],addLayer);
canvas.ondragover=e=>e.preventDefault();
canvas.ondrop=e=>{e.preventDefault();load(e.dataTransfer.files[0],false)};
$("#save").onclick=()=>save("sdraw");$("#png").onclick=()=>save("png");
$("#open").onclick=()=>pick(false);$("#layer").onclick=()=>pick(true);
$("#continue").onclick=()=>dialog.close();
dialog.onclose=()=>{
  try{if($("#hide").checked)localStorage.setItem("sea-hide","1")}catch{}
  canvas.focus();
};
const mobile=()=>innerWidth<720||matchMedia("(pointer: coarse)").matches;
function resize(){
  const w=canvas.clientWidth,height=canvas.clientHeight;
  if(!w||!height)return;
  const scale=Math.min(1.6,Math.max(1,420/w),1800/w,1600/height);
  canvas.width=Math.round(w*scale);canvas.height=Math.round(height*scale);
  frameImage=ctx.createImageData(canvas.width,canvas.height);
  set("oal__mobile_ui",+mobile());
  api.oal__resize(BigInt(canvas.width),BigInt(canvas.height));
  api.oal__refresh();
}
function frame(){
  api.oal__frame(api.oal___clock_ms());
  if(api.oal__render()){
    const p=get("oal__pixels"),data=new Uint32Array(frameImage.data.buffer),src=new Uint32Array(h.bytes.buffer,p,data.length);
    for(let i=0;i<data.length;i++){
      const v=src[i];data[i]=0xff000000|(v&0xff00)|((v&255)<<16)|((v>>16)&255);
    }
    ctx.putImageData(frameImage,0,0);
    const doc=api.sd__has_doc();
    for(const id of ["#png","#save","#layer"])$(id).disabled=!doc;
    document.title=(doc?h.str(get("sd__proj_name"))+" · ":"")+"Seadrawing Web";
  }
  requestAnimationFrame(frame);
}
const pointers=new Map();
const mods=e=>BigInt(+e.shiftKey+4*(e.ctrlKey||e.metaKey)+8*e.altKey);
function point(e){
  const b=canvas.getBoundingClientRect();
  return [BigInt(Math.round((e.clientX-b.left)*canvas.width/b.width)),BigInt(Math.round((e.clientY-b.top)*canvas.height/b.height))];
}
function pointer(e,kind){
  if(!ready||dialog.open)return;
  const [x,y]=point(e);
  if(kind==="down"){
    canvas.setPointerCapture(e.pointerId);
    let id=0;while([...pointers.values()].some(v=>v.id===id))id++;
    pointers.set(e.pointerId,{id,button:e.button});
    if(get("oal__screen")===3)dirty=true;
  }
  const current=pointers.get(e.pointerId);
  if(!current&&kind!=="move")return;
  api.oal__set_mods(mods(e));
  h.view.setBigInt64(api.sd__cur_mx.value,x,true);h.view.setBigInt64(api.sd__cur_my.value,y,true);set("sd__cur_hover_on",1);
  if(e.pointerType==="pen"&&e.pressure)api.stylus__feed(e.pressure,e.tiltX,e.tiltY,2n,pen);
  if(current?.button===1)api["sd__on_mid_"+kind](x,y);
  else if(current?.button===2){if(kind==="down")api.sd__on_right_down(x,y)}
  else api["oal__touch_"+kind+"_id"](BigInt(current?.id??0),x,y);
  if(kind==="up"){
    pointers.delete(e.pointerId);
    if(e.pointerType==="pen")api.stylus__release();
    if(mobile()&&(get("sd__txt_inline_on")||get("oal___focus_k")===3))kbd.focus({preventScroll:true});
  }
  if(kind==="move"&&!current&&get("oal__screen")===3)api.oal__redraw();
}
canvas.onpointerdown=e=>pointer(e,"down");
canvas.onpointermove=e=>{
  const events=pointers.has(e.pointerId)&&e.getCoalescedEvents?.();
  for(const ev of events?.length?events:[e])pointer(ev,"move");
};
canvas.onpointerup=e=>pointer(e,"up");
function cancel(){if(ready&&pointers.size){pointers.clear();api.oal__touch_cancel();api.stylus__release()}}
canvas.onpointercancel=window.onblur=cancel;
canvas.onlostpointercapture=e=>{if(pointers.has(e.pointerId))cancel()};
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onwheel=e=>{
  e.preventDefault();if(!ready)return;
  const d=BigInt(Math.sign(e.deltaY));
  if(!api.sd__on_wheel_zoom(...point(e),d))api.oal__wheel(d*48n);
};
const keys={Escape:65307,Backspace:65288,Enter:65293,Tab:65289,Delete:65535,ArrowLeft:65361,ArrowUp:65362,ArrowRight:65363,ArrowDown:65364,Home:65360,End:65367};
function key(code,m,s){
  const p=h.put(s);
  if(get("oal__screen")===3)dirty=true;
  api.oal__set_mods(m);
  if(!api.oal__key_event(BigInt(code),m,p)&&code===65307)api.oal__on_back();
  h.free(p);
}
window.onkeydown=e=>{
  if(!ready||dialog.open||e.isComposing||e.target.closest("header")&&(e.key==="Enter"||e.key===" "))return;
  const k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&["o","s"].includes(k)){
    e.preventDefault();if(k==="o")pick(false);else save("sdraw");return;
  }
  const code=keys[e.key]??(e.key.length===1?k.codePointAt(0):0);
  if(!code||e.target===kbd&&e.key.length===1)return;
  e.preventDefault();key(code,mods(e),e.key.length===1&&!e.ctrlKey&&!e.metaKey?e.key:"");
};
kbd.oninput=e=>{if(!e.isComposing){for(const c of kbd.value)key(c.codePointAt(0),0n,c);kbd.value=""}};
window.onbeforeunload=e=>{if(dirty&&api.sd__has_doc()){e.preventDefault();e.returnValue=""}};
let pen;
async function start(){
  const names=["seadrawing.wasm","DejaVuSans.ttf","DejaVuSans-Bold.ttf","icon_crop.png"];
  const [module]=await Promise.all(names.map(async name=>{
    const r=await fetch(name);if(!r.ok)throw Error(name);
    const bytes=await r.arrayBuffer();
    if(name.endsWith(".wasm"))return WebAssembly.instantiate(bytes,{env:h.env});
    h.store(name,new Uint8Array(bytes));
  }));
  await restore().catch(()=>{});
  api=module.instance.exports;h.init(api);
  const enc=new TextEncoder(),lang=["pt","en","es","fr","de","it"].indexOf(navigator.language.slice(0,2));
  for(const dir of ["/tmp/.local/share/seadrawing","/data/user/0/com.samwns.seadrawing/files"]){
    h.store(dir+"/update-enabled.txt",enc.encode("0"));
    h.store(dir+"/news-seen.txt",enc.encode("0.4.3.9.1"));
    if(!h.files.has(dir+"/prefs.txt"))h.store(dir+"/prefs.txt",enc.encode("tut_home=1\ntut_studio=1\nlang="+(lang<0?1:lang)+"\n"));
  }
  set("sd__web_host",1);set("_oal_app_aberta",1);set("mt__enabled",0);set("oal__mobile_ui",+mobile());
  pen=h.put("Web");
  api.oal__set_density(160n);
  api.oal__start(h.put(names[1]),h.put(names[2]),h.put(names[1]));
  set("sd__automatic_updates",0);set("history__budget",(mobile()?80:160)*1024*1024);
  resize();new ResizeObserver(resize).observe(canvas);
  ready=true;$("#open").disabled=false;notify("",0);
  frame();
  let hide=false;try{hide=localStorage.getItem("sea-hide")==="1"}catch{}
  if(!hide)dialog.showModal();
  if(!db)warn();
}
start().catch(e=>{console.error(e);notify(t("Could not start Seadrawing. Reload or open in a new tab.","Falha ao iniciar. Recarregue ou abra em uma nova aba."),0)});
