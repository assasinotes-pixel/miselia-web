const screens=[
['Naskah Saya','01-naskah-saya','Buka kembali cerita yang sedang kamu tulis atau mulai naskah baru. Kamu bisa menulis bebas tanpa membaginya menjadi bab.'],
['Menulis','02-menulis','Tuangkan cerita di halaman editor. Saat naskah siap dibagikan, ekspor sebagai dokumen Word (DOCX) atau PDF.'],
['Ruang Ide','03-ruang-ide','Catat dialog yang terlintas di perjalanan. Simpan sebagai fragmen sampai kamu tahu di mana percakapan itu akan muncul.'],
['Daftar Bab','04-daftar-bab','Bagi cerita panjang menjadi beberapa bab. Lihat urutannya dan buka bagian yang ingin kamu lanjutkan.'],
['Tinjau Naskah','05-revisi-tinjau','Cari kata atau potongan kalimat dalam naskah, lalu tinjau kembali bagian yang ingin kamu perbaiki.'],
['Mode Membaca','06-membaca','Baca kembali naskahmu dari sudut pandang pembaca. Dengarkan irama kalimat dan rasakan perpindahan antarparagraf.'],
['Tokoh','07-tokoh','Simpan profil, nama panggilan, dan catatan tentang setiap tokoh agar detail kecil tetap mudah ditemukan.'],
['Riwayat & Versi Penting','08-riwayat-versi','Tandai versi penting sebelum merombak sebuah bab. Telusuri riwayat perubahan saat kamu ingin melihat tulisan sebelumnya.']]
const $=s=>document.querySelector(s), list=$('#contents'),modal=$('dialog')
let active=0
screens.forEach(([name,file,desc],i)=>{
 const row=document.createElement('div')
 row.innerHTML='<button aria-expanded="false" aria-controls="p'+i+'"><span>0'+(i+1)+'</span>'+name+'</button><p id="p'+i+'" hidden>'+desc+'</p>'
 row.firstChild.onclick=()=>{
  select(i)
  if(matchMedia('(max-width:760px)').matches) $('.screen').scrollIntoView()
 }
 list.append(row)
})
function select(i){
 active=(i+screens.length)%screens.length
 const [name,file]=screens[active]
 Array.from(list.children).forEach((r,n)=>{
 r.classList.toggle('current',n===active)
 r.firstChild.setAttribute('aria-expanded',n===active)
 r.lastChild.hidden=n!==active
 })
 $('#shot').src='/layar/'+file+'.png'
 $('#shot').alt=name+' di Android'
 $('#counter').textContent='0'+(active+1)+' / 08'
}
select(0)
list.onkeydown=e=>{
 if(['ArrowUp','ArrowDown'].includes(e.key)){
 e.preventDefault()
 select(active+(e.key==='ArrowUp'?-1:1))
 list.children[active].firstChild.focus()
 }}
$('#plus').onclick=$('#zoom').onclick=()=>{
 $('dialog img').src=$('#shot').src
 $('dialog img').alt=$('#shot').alt
 modal.showModal()
}
modal.onclick=()=>modal.close()
let start
$('.screen').ontouchstart=e=>start=e.touches[0]
$('.screen').ontouchend=e=>{
 const t=e.changedTouches[0],dx=t.clientX-start.clientX
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-start.clientY))select(active-Math.sign(dx))
}
