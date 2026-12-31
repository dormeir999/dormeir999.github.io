'use strict';
const $ = selector => document.querySelector(selector);
const modal = $('#modal'), content = $('.content');
function present(name) {
  content.replaceChildren($('#'+name).content.cloneNode(true));
  modal.classList.toggle('film', name==='film');
  modal.showModal();
  content.scrollTop=0;
  content.querySelector('video')?.play().catch(()=>{});
}
for (const card of document.querySelectorAll('[data-case]')) {
  card.addEventListener('click',()=>present('case-'+card.dataset.case));
}
$('[data-film]').addEventListener('click',e=>{
  if (e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||!modal.showModal) return;
  e.preventDefault();present('film');
});
$('.dismiss').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{
  content.querySelector('video')?.pause();
  content.replaceChildren();
};
const menu=$('#nav'),toggle=$('.toggle');
function setMenu(isOpen){
  menu.classList.toggle('open',isOpen);
  toggle.setAttribute('aria-expanded',isOpen);
}
toggle.onclick=()=>setMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
 if (e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);toggle.focus()}
});
const filters=[...document.querySelectorAll('[data-filter]')],articles=[...document.querySelectorAll('[data-group]')];
function filterBy(name,showAll=false){
  filters.forEach(button=>button.setAttribute('aria-pressed',name===button.dataset.filter));
  articles.forEach((link,i)=>link.hidden=name==='All'?i>=4&&!showAll:link.dataset.group!==name);
  $('#showall').hidden=showAll||name!=='All';
}
filters.forEach(button=>button.onclick=()=>filterBy(button.dataset.filter,true));
$('#showall').onclick=()=>{filterBy('All',true);articles[4].focus({preventScroll:true})};

