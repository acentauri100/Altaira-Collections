function validatePaths(paths){
 if(!Array.isArray(paths)||!paths.length||paths.length>25000)throw Error('Isi motif tidak valid.');
 for(let p of paths){
  if(!simpleColor(p.f)||!simpleColor(p.s)||!Number.isFinite(p.w)||p.w<0||p.w>10000||!Array.isArray(p.parts)||!p.parts.length)throw Error('Properti jalur tidak valid.');
  for(let part of p.parts)if(typeof part.z!=='boolean'||!Array.isArray(part.a)||part.a.length<2||part.a.some(a=>!Array.isArray(a)||a.length!==6||a.some(v=>!Number.isFinite(v)||Math.abs(v)>1e7)))throw Error('Titik jalur tidak valid.')
 }
}
function readBundle(source){
 let {format,doc,catalog}=JSON.parse(source);
 let point=a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite);
 if(format!=='altaira-1'||!doc||!Array.isArray(catalog)||![doc.w,doc.h,doc.step].every(x=>Number.isFinite(x)&&x>=1&&x<=5000)||!simpleColor(doc.bg)||!Object.hasOwn(bases,doc.base)||!Array.isArray(doc.anchors)||!doc.anchors.every(point)||typeof doc.name!=='string'||!Array.isArray(doc.objects))throw Error('Gunakan file proyek Altaira (.json).');
 let ids=new Set();
 for(let o of doc.objects){
  if(typeof o.name!=='string'||typeof o.id!=='string'||!/^[a-z0-9_-]+$/i.test(o.id)||ids.has(o.id))throw Error('ID objek tidak valid.');
  ids.add(o.id);validatePaths(o.paths)
 }
 catalog=catalog.map(o=>{if(typeof o.name!=='string')throw Error('Nama motif tidak valid.');validatePaths(o.paths);return {name:o.name,paths:o.paths}});
 return {doc,catalog}
}
function download(file,data,type){
 let a=document.createElement('a'),href=URL.createObjectURL(new Blob([data],{type}));a.href=href;a.download=file;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),20000);
}
function filename(){return D.name.replace(/[^a-z0-9_-]+/gi,'_').slice(0,75)||'Altaira'}
function saveProject(){if(pen)finishPen(false);autosave();download(filename()+'.altaira.json',JSON.stringify(bundle()),'application/json');notify('Proyek dan katalog diunduh dalam satu berkas.')}
function exportDoc(){
 if(pen)finishPen(false);
 const visible=D.objects.filter(o=>!o.hidden),body=visible.map(o=>'<g aria-label="'+escapeText(o.name)+'">'+o.paths.map(svgPath).join('').replace(/ data-p="[0-9]+"/g,'')+'</g>').join('\n');
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+round(D.w)+'mm" height="'+round(D.h)+'mm" viewBox="0 0 '+round(D.w)+' '+round(D.h)+'" stroke-linecap="round" stroke-linejoin="round" overflow="hidden"><title>'+escapeText(D.name)+'</title><defs><clipPath id="page"><rect width="'+D.w+'" height="'+D.h+'"/></clipPath></defs><rect width="'+D.w+'" height="'+D.h+'" fill="'+D.bg+'"/><g clip-path="url(#page)">'+body+'</g></svg>';
 download(filename()+'_'+round(D.w/10)+'x'+round(D.h/10)+'cm.svg',svg,'image/svg+xml');notify('SVG skala 1:1 diunduh tanpa kisi dan tumpuan.')
}
function ask(title,body,ok,fn){
 modal.innerHTML='<form><h2>'+escapeText(title)+'</h2>'+body+'<div class="mf">'+(fn?'<button type="button" data-a="dismiss">Batal</button>':'')+'<button class="primary" type="submit">'+ok+'</button></div></form>';
 modal.querySelector('form').onsubmit=e=>{e.preventDefault();let data=Object.fromEntries(new FormData(e.target));if(fn&&fn(data)===false)return;modal.close()};
 modal.showModal();let el=modal.querySelector('input');if(el){el.focus();el.select()}
}
const textField=(title,val,fieldName='name')=>field(title,'<input name="'+fieldName+'" maxlength="70" required pattern=".*\\S.*" value="'+escapeText(val)+'">');
function setup(fresh){
 const doc=fresh?{w:200,h:200,bg:'#FFFFFF',name:'Motif baru'}:D;
 let input=(label,k,v)=>field(label,'<input name="'+k+'" type="number" value="'+round(v/10)+'" min="1" max="500" step=".01" required>');
 ask(fresh?'Lembar kerja baru':'Pengaturan lembar',textField('Nama proyek',doc.name)+row(input('Lebar (cm)','w',doc.w),input('Tinggi (cm)','h',doc.h))+
 field('Warna latar','<input name="bg" type="color" value="'+(doc.bg==='none'?'#ffffff':doc.bg)+'" style="padding:2px">')+
 (fresh?'<label style="display:block;margin-top:13px"><input type="checkbox" name="base" checked> Tampilkan tumpuan ceplok</label><p>Proyek sebelumnya akan diganti di penyimpanan lokal. Unduh dahulu jika ingin menyimpan salinannya. Katalog Anda tetap ada.</p>':'<p>Posisi serta ukuran objek tetap saat ukuran lembar berubah.</p>'),fresh?'Buat lembar':'Terapkan',data=>{
  cancelWork();checkpoint();if(fresh){D={objects:[],base:'ceplok',anchors:[],step:10};sel=[];activeTool='select';guides=!!data.base;grid=false;sym='none';repeat=false;Object.assign(paint,defaultPaint)}
  Object.assign(D,{name:data.name.trim(),w:round(data.w*10),h:round(data.h*10),bg:data.bg.toUpperCase()});
  zoom=1;pan=[0,0];refresh(true);autosave()
 })
}
function loadExample(){
 ask('Buka Cakra Saturnus?','<p>Lembar aktif akan diganti dengan contoh. Motif yang telah Anda simpan ke katalog tetap tersedia.</p>','Buka contoh',()=>{
  cancelWork();checkpoint();D=seedDoc();activeTool='select';sel=[];zoom=1;pan=[0,0];repeat=false;guides=grid=false;sym='none';refresh(true);autosave()
 })
}
function saveMotif(){
 if(pen)finishPen(false);
 let ps=pathsOf();if(!ps.length)return notify('Pilih sedikitnya satu objek pada lembar kerja.');
 let name=selected().length===1?selected()[0].name:'Gabungan motif',j=1;
 while(library.some(m=>m.name===name))name=selected()[0].name+' '+(++j);
 ask('Simpan ke katalog',textField('Nama motif',name)+'<p>Salinan seluruh pilihan disimpan di Milik saya. Anda dapat memakainya lagi di lembar baru. Unduh proyek untuk mencadangkan katalog.</p>','Simpan motif',d=>{
  let name=d.name.trim(),idx=2,base=name;
  while(library.some(m=>m.name===name))name=base+' '+idx++;
  let b=bounds(ps);library.unshift({name,paths:transform(clone(ps),p=>sub(p,b.center))});
  tab='mine';$('query').value='';catalogUI();$('catalogScroll').scrollTop=0;autosave();notify(name+' disimpan di Milik saya.')
 })
}
function pickFile(importSvg){
 let input=$('picker');input.value='';input.accept=importSvg?'.svg':'.json';
 input.onchange=async()=>{
  let file=input.files[0];if(!file)return;
  try{
   if(file.size>24000000)throw Error('Ukuran file melebihi 24 MB.');
   let data=await file.text();
   if(importSvg){
    let paths=importGeometry(data,true);validatePaths(paths);addMotif({name:file.name.replace(/\.svg$/i,''),paths});return
   }
   let b=readBundle(data);
   ask('Buka proyek?', '<p>'+escapeText(b.doc.name)+' akan menggantikan lembar aktif. Katalog di dalam berkas akan digabungkan dengan katalog lokal.</p>','Buka proyek',()=>{
    cancelWork();checkpoint();D=b.doc;
    for(let m of b.catalog){
     if(library.some(n=>n.name===m.name&&JSON.stringify(n.paths)===JSON.stringify(m.paths)))continue;
     let k=2,base=m.name;while(library.some(n=>n.name===m.name))m.name=base+' '+k++;
     library.push(m)
    }
    sel=[];activeTool='select';repeat=guides=grid=false;zoom=1;pan=[0,0];sym='none';refresh(true);catalogUI();autosave()
   });
  }catch(err){notify(err instanceof SyntaxError?'Format berkas tidak dikenali.':err.message)}
 };input.click()
}
function help(){
 ask('Panduan singkat','<div class="help">'+[
 ['Berkas','Buat lembar kosong atau buka contoh Cakra Saturnus.'],
 ['V · Pilih','Klik atau seret kotak seleksi. Shift+klik untuk beberapa objek. Tarik sudut untuk mengubah ukuran, Shift untuk meregangkan.'],
 ['P · Pena','Klik untuk titik sudut, klik dan tarik untuk kurva Bézier. Klik titik pertama untuk menutup atau Enter untuk menyelesaikan.'],
 ['N · Titik','Klik jalur lalu geser titik. Klik ganda pada garis untuk menyisipkan titik. Tarik tuas dengan Alt untuk memisah arah.'],
 ['B / L / F / E','Pensil, garis, persegi dan elips. S untuk bintang, C untuk cecek.'],
 ['A · Tumpuan','Tambahkan atau geser titik bebas. Klik dua kali untuk menghapus. T untuk tumpuan, G untuk kisi, M untuk magnet. Alt melepas lekatan.'],
 ['Warna','Klik palet untuk isian, Shift+klik untuk garis. Untuk motif berkelompok gunakan Warna motif di panel properti.'],
 ['Ctrl+G','Kelompokkan. Ctrl+Shift+G memisahkan seluruh bagian. Dua bentuk tertutup dapat disatukan, dipotong atau diiris.'],
 ['Katalog','Tarik motif ke kanvas. Klik Simpan ke katalog untuk membuat salinan dari pilihan.'],
 ['Ctrl+S / O','Unduh proyek beserta katalog atau buka file .altaira.json. Simpan cadangan sebelum memindahkan aplikasi.'],
 ['Navigasi','Gulir untuk zoom. Tahan Spasi sambil menyeret untuk menggeser. 0 untuk pas. R untuk memeriksa pengulangan.'],
 ['Ctrl+Z / Y','Urungkan atau ulangi. Tekan Esc untuk membatalkan alat aktif.']
 ].map(([k,v])=>'<b>'+k+'</b><span>'+v+'</span>').join('')+'</div>','Mengerti')
}
