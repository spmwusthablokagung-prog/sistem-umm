const TOKEN='GANTI-DENGAN-KODE-RAHASIA-ANDA';
const out=o=>ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
function doGet(){return out({ok:true,info:'API UMM aktif'})}
function doPost(e){
  const lock=LockService.getScriptLock();
  try{
    lock.waitLock(20000);
    const q=JSON.parse(e.postData.contents);
    if(TOKEN.indexOf('GANTI')===0||q.token!==TOKEN)return out({ok:false,error:'Kode rahasia salah'});
    const ss=SpreadsheetApp.getActiveSpreadsheet();
    if(q.action==='load')return out({ok:true,data:load(ss)});
    if(q.action==='save'){save(ss,q.data);return out({ok:true})}
    return out({ok:false,error:'Aksi tidak dikenal'});
  }catch(err){return out({ok:false,error:String(err)})}
  finally{lock.releaseLock()}
}
function sh(ss,n){return ss.getSheetByName(n)||ss.insertSheet(n)}
function put(ss,n,head,rows){const s=sh(ss,n);s.clear();s.getRange(1,1,1,head.length).setValues([head]).setFontWeight('bold').setBackground('#ede9fe');if(rows.length)s.getRange(2,1,rows.length,head.length).setValues(rows);s.setFrozenRows(1)}
function save(ss,d){
  const js=JSON.stringify(d),ch=[];
  for(let i=0;i<js.length;i+=40000)ch.push(['~'+js.slice(i,i+40000)]);
  const s=sh(ss,'_data');s.clear();s.getRange(1,1,ch.length,1).setValues(ch);s.hideSheet();
  put(ss,'Barang',['Nama','Harga jual','Harga setor','Laba per buah'],d.items.map(i=>[i.name,i.price,i.cost,i.price-i.cost]));
  put(ss,'Penitip',['Nama','No. WhatsApp','Jadwal setoran','Sisa saldo'],d.cons.map(c=>[c.name,c.phone||'',c.sch?c.sch.t+' '+c.sch.v:'',c.saldo||0]));
  put(ss,'Titipan',['Tanggal','Penitip','Barang','Titip','Sisa','Laku','Harga jual','Harga setor','Omzet','Hak penitip','Laba UMM'],d.tit.map(t=>{const k=t.sisa!=null,l=k?t.qty-t.sisa:'';return [t.date,t.cname,t.iname,t.qty,k?t.sisa:'',l,t.price,t.cost,k?l*t.price:'',k?l*t.cost:'',k?l*(t.price-t.cost):'']}));
  put(ss,'Setoran',['Tanggal','Penitip','Jumlah titipan','Total titipan','Potongan','Dibayarkan','Sisa saldo','Catatan'],(d.pay||[]).map(p=>[p.date,p.cname,p.count,p.gross,p.cut,p.amount,p.left||0,p.note||'']));
  put(ss,'Pengeluaran',['Tanggal','Kategori','Keterangan','Jumlah'],(d.exp||[]).map(e=>[e.date,e.cat,e.note||'',e.amt]));
}
function load(ss){const s=ss.getSheetByName('_data');if(!s||s.getLastRow()<1)return null;return JSON.parse(s.getRange(1,1,s.getLastRow(),1).getValues().map(r=>String(r[0]).slice(1)).join(''))}
