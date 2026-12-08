const menuDialog=document.getElementById('menu-dialog'),menuToggle=document.querySelector('.menu-toggle');
function closeMenu(){menuDialog.close();document.body.style.overflow='';menuToggle.focus()}
menuToggle.addEventListener('click',()=>{menuDialog.showModal();document.body.style.overflow='hidden'});
document.querySelector('.close-menu').addEventListener('click',closeMenu);
menuDialog.addEventListener('close',()=>document.body.style.overflow='');
menuDialog.querySelectorAll('a[href]').forEach(a=>a.addEventListener('click',closeMenu));
const dropdown=document.querySelector('.nav-dropdown');document.addEventListener('click',e=>{if(!dropdown.contains(e.target))dropdown.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape')dropdown.open=false});dropdown.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>dropdown.open=false));
document.getElementById('year').textContent=new Date().getFullYear();
