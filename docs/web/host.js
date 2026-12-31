// OFS host for wasm32. The studio, its renderer and codecs live in the module.
function host(pick, onFile, saveAs) {
  let api, top, bytes, view;
  const encoder=new TextEncoder(), decoder=new TextDecoder();
  const sizes=new Map(), freeLists=new Map();
  function refresh(){
    bytes=new Uint8Array(api.memory.buffer);
    view=new DataView(bytes.buffer);
  }
  function malloc(n){
    n=Math.max(16,Number(n));
    const step=2**Math.max(4,Math.floor(Math.log2(n))-3);
    n=Math.ceil(n/step)*step;
    let p=freeLists.get(n)?.pop();
    if(!p){
      p=top;
      if(p+n>1024**3) throw Error("Out of drawing memory");
      if(p+n>bytes.length){
        api.memory.grow(Math.ceil((p+n-bytes.length)/65536)+16);
        refresh();
      }
      top+=n;
    }
    sizes.set(p,n);
    return p;
  }
  function free(p){
    const n=sizes.get(p);
    if(!n)return;
    sizes.delete(p);
    if(!freeLists.has(n))freeLists.set(n,[]);
    freeLists.get(n).push(p);
  }
  function put(s,p){
    const data=encoder.encode(s);
    if(!p)p=malloc(data.length+1);
    bytes.set(data,p);
    bytes[p+data.length]=0;
    return p;
  }
  const str=p=>p?decoder.decode(bytes.subarray(p,bytes.indexOf(0,p))):"";
  const copy=(d,s,n)=>{bytes.copyWithin(d,s,s+Number(n));return d};
  const compare=(a,b,n)=>{for(let i=0;i<n;i++)if(bytes[a+i]!==bytes[b+i])return bytes[a+i]-bytes[b+i];return 0};
  const files=new Map(),dirs=new Set(["","/","/tmp","assets"]),fds=new Map();
  let next=4;
  function store(name,data){
    files.set(name,data);
    for(let i=name.indexOf("/");i>=0;i=name.indexOf("/",i+1))dirs.add(name.slice(0,i));
  }
  function open(p,w){
    const name=str(p);
    if(!w&&!files.has(name))return -1;
    if(w)store(name,new Uint8Array());
    fds.set(next,{name,w,pos:0,length:files.get(name).length});
    return next++;
  }
  function close(fd){
    const f=fds.get(fd);
    if(!f)return -1;
    fds.delete(fd);
    if(f.w){
      const data=files.get(f.name).slice(0,f.length);
      store(f.name,data);
      onFile(f.name,data);
    }
    return 0;
  }
  function seek(fd,off,whence){
    const f=fds.get(fd);
    if(!f)return -1n;
    const pos=[0,f.pos,f.length][Number(whence)]+Number(off);
    if(!Number.isSafeInteger(pos)||pos<0)return -1n;
    f.pos=pos;
    return BigInt(pos);
  }
  function read(fd,p,n){
    const f=fds.get(fd);
    if(!f)return -1n;
    const data=files.get(f.name).subarray(f.pos,f.pos+Number(n));
    bytes.set(data,p);
    f.pos+=data.length;
    return BigInt(data.length);
  }
  function write(fd,p,n){
    if(fd===1||fd===2){console.log(decoder.decode(bytes.subarray(p,p+Number(n))));return n}
    const f=fds.get(fd);
    if(!f?.w)return -1n;
    let data=files.get(f.name);
    const end=f.pos+Number(n);
    if(end>data.length){
      const more=new Uint8Array(Math.max(end,data.length*2,256));
      more.set(data);
      files.set(f.name,data=more);
    }
    data.set(bytes.subarray(p,p+Number(n)),f.pos);
    f.pos=end;
    f.length=Math.max(f.length,end);
    return n;
  }
  function opendir(p){
    let dir=str(p).replace(/\/$/,"");
    if(!dirs.has(dir))return 0;
    const names=[];
    for(const name of [...dirs,...files.keys()]){
      if(name.startsWith(dir+"/")&&name.length>dir.length+1&&!name.slice(dir.length+1).includes("/"))names.push(name);
    }
    fds.set(next,{dir,names,buf:malloc(300)});
    return next++;
  }
  function readdir(fd){
    const {dir,names,buf}=fds.get(fd);
    if(!names.length)return 0;
    const name=names.pop();
    bytes[buf+18]=dirs.has(name)?4:8;
    put(name.slice(dir.length+1,dir.length+65),buf+19);
    return buf;
  }
  const mkdir=p=>{dirs.add(str(p));return 0}, access=p=>files.has(str(p))||dirs.has(str(p))?0:-1;
  const fseek=(fd,o,w)=>seek(fd,o,w)<0?-1:0;
  const zero=()=>0, fail=()=>-1;
  const env={
    malloc,free,calloc:(n,s)=>{const p=malloc(n*s);bytes.fill(0,p,p+Number(n*s));return p},
    realloc:(p,n)=>{const q=malloc(n);if(p){copy(q,p,Math.min(Number(n),sizes.get(p)));free(p)}return q},
    memcpy:copy,memmove:copy,memset:(p,c,n)=>{bytes.fill(c,p,p+Number(n));return p},
    memcmp:compare,strcmp:(a,b)=>compare(a,b,Math.min(bytes.indexOf(0,a)-a,bytes.indexOf(0,b)-b)+1),
    strlen:p=>BigInt(bytes.indexOf(0,p)-p),
    strchr:(p,c)=>{const i=bytes.indexOf(c,p);return i>=0&&i<=bytes.indexOf(0,p)?i:0},
    strstr:(p,q)=>{const i=str(p).indexOf(str(q));return i<0?0:p+encoder.encode(str(p).slice(0,i)).length},
    strtoll:(p,end,base)=>BigInt(parseInt(str(p),Number(base))||0),strtod:p=>parseFloat(str(p))||0,
    snprintf:(p,n,fmt,args)=>{const s=String(+view.getFloat64(args,true).toPrecision(15));put(s.slice(0,Number(n)-1),p);return s.length},
    sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos,atan2:Math.atan2,fmod:(a,b)=>a%b,
    clock_gettime:(id,p)=>{const t=id?performance.timeOrigin+performance.now():Date.now();view.setBigInt64(p,BigInt(Math.floor(t/1000)),true);view.setBigInt64(p+8,BigInt(Math.floor(t%1000*1e6)),true);return 0},
    localtime_r:(p,out)=>{const d=new Date(Number(view.getBigInt64(p,true))*1000);[d.getSeconds(),d.getMinutes(),d.getHours(),d.getDate(),d.getMonth(),d.getFullYear()-1900,d.getDay()].forEach((v,i)=>view.setInt32(out+i*4,v,true));return out},
    puts:p=>{console.log(str(p));return 0n},exit:n=>{throw Error("OFS exit "+n)},
    opendir,readdir,closedir:fd=>{free(fds.get(fd).buf);fds.delete(fd);return 0},
    mkdir,web_mkdir:mkdir,access,web_access:access,rmdir:p=>dirs.delete(str(p))?0:-1,
    unlink:p=>{const name=str(p);if(!files.delete(name))return -1;onFile(name,null);return 0},
    link:()=>-1, // Draft saving falls back to writing the layer on this host.
    rename:(a,b)=>{const name=str(a),dest=str(b),data=files.get(name);if(!data)return -1;files.delete(name);store(dest,data);onFile(dest,data);onFile(name,null);return 0},
    open:(p,flags)=>open(p,!!(flags&1)),creat:p=>open(p,true),close,read,write,lseek:seek,
    fopen:(p,m)=>Math.max(0,open(p,str(m).includes("w"))),web_fclose:close,web_fseek:fseek,web_seek32:fseek,
    fread:(p,s,n,fd)=>s?read(fd,p,s*n)/s:0n,fwrite:(p,s,n,fd)=>s?write(fd,p,s*n)/s:0n,
    ftell:fd=>BigInt(fds.get(fd)?.pos??-1),web_fputs:(p,fd)=>Number(write(fd,p,env.strlen(p))),
    sd___font_dialog:()=>pick("font"),sd__save_as_dialog:()=>queueMicrotask(saveAs),
    sd___open_url:p=>{const url=str(p);if(url.startsWith("https://"))window.open(url,"_blank","noopener,noreferrer")},
    sd__open_file_dialog:()=>pick(false),sd__layer_add_image:()=>pick(true),
    getenv:zero,readlink:()=>-1n,ioctl:fail,getpid:()=>1,web_system:fail,popen:zero,pclose:fail,fgets:zero,dlsym:zero,pipe:fail,
    posix_spawn_file_actions_init:fail,posix_spawn_file_actions_adddup2:fail,posix_spawn_file_actions_addclose:fail,
    posix_spawn_file_actions_destroy:fail,posix_spawnp:fail,waitpid:fail,pthread_create:fail,pthread_join:fail,
    pthread_mutex_init:zero,pthread_mutex_lock:zero,pthread_mutex_unlock:zero,pthread_cond_init:zero,pthread_cond_wait:zero,pthread_cond_broadcast:zero,sysconf:()=>1n
  };
  return {env,files,store,put,str,free,get bytes(){return bytes},get view(){return view},
    init(exports){api=exports;top=Math.ceil(api.__heap_base.value/16)*16;refresh();api.__ofs_init_globals()}};
}
