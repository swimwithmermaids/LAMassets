document.documentElement.classList.add('js');
const toggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('#navigation');
function closeMenu(){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open')}
toggle.addEventListener('click',()=>{const state=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!state));nav.classList.toggle('open',!state)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus()}});
document.getElementById('year').textContent=new Date().getFullYear();
const faith=document.getElementById('faith');
document.getElementById('faith-link').addEventListener('click',()=>{faith.open=true});
if(location.hash==='#faith')faith.open=true;
window.addEventListener('hashchange',()=>{if(location.hash==='#faith')faith.open=true});
