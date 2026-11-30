
document.querySelectorAll('[data-envelope]').forEach(el=>el.addEventListener('click',()=>{el.classList.toggle('open');document.querySelector('.hidden-letter')?.classList.toggle('show')}));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
