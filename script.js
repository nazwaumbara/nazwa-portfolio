const navToggle=document.getElementById('navToggle');
const navLinks=document.getElementById('navLinks');

if(navToggle){
navToggle.addEventListener('click',()=>{
navLinks.classList.toggle('open');
});
}

document.querySelectorAll('[data-target]').forEach(btn=>{
btn.addEventListener('click',()=>{
const target=document.getElementById(btn.dataset.target);
if(target){
target.scrollIntoView({behavior:'smooth'});
}
});
});

const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add('show');
}
});
},{threshold:.1});

document.querySelectorAll('.section,.proj-card,.hero-doc').forEach(el=>{
el.classList.add('reveal');
observer.observe(el);
});

const sections=document.querySelectorAll('section');
const navButtons=document.querySelectorAll('[data-target]');

window.addEventListener('scroll',()=>{
let current='';
sections.forEach(section=>{
const top=section.offsetTop-150;
if(scrollY>=top) current=section.id;
});
navButtons.forEach(btn=>{
btn.classList.toggle('is-active',btn.dataset.target===current);
});
});