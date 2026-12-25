const splash = document.getElementById('splash');
const app = document.getElementById('app');
window.addEventListener('load', () => {
  setTimeout(() => {
    splash.classList.add('fade');
    app.classList.remove('hidden');
    setTimeout(() => splash.remove(), 400);
  }, 1850);
});

const snow = document.getElementById('snow');
const symbols = ['✦','❄','•','✣'];
for (let i=0;i<34;i++) {
  const f=document.createElement('span');
  f.className='flake';
  f.textContent=symbols[Math.floor(Math.random()*symbols.length)];
  f.style.left=(Math.random()*100)+'%';
  f.style.fontSize=(7+Math.random()*13)+'px';
  f.style.animationDuration=(5+Math.random()*9)+'s';
  f.style.animationDelay=(-Math.random()*14)+'s';
  f.style.setProperty('--drift',(Math.random()*90-45)+'px');
  snow.appendChild(f);
}

let toastTimer;
function notify(message){
  const toast=document.getElementById('toast');
  toast.textContent=message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('show'),1900);
}
document.querySelectorAll('[data-action]').forEach(button=>{
  button.addEventListener('click',()=>{
    const label=button.dataset.action;
    if(button.closest('.bottom-nav')){
      document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.remove('selected'));
      button.classList.add('selected');
    }
    const messages={
      'Lecția curentă':'Lecția demonstrativă este pregătită!',
      'Lecție video':'Previzualizare lecție video',
      'Lecție de citire':'Previzualizare lecție de citire',
      'Lecție audio':'Previzualizare lecție audio',
      'Lecție blocată':'Această lecție este blocată în demonstrație.',
      'Cufăr':'Cufărul demonstrativ este închis.',
      'Lista lecțiilor':'Capitolul 2 · Secțiunea 11',
      'Profil':'Profil demonstrativ',
      'Acasă':'Ecran principal',
      'Cursuri':'Zona cursurilor demonstrative',
      'Clasament':'Clasament demonstrativ',
      'Provocări':'Provocări demonstrative',
      'Magazin':'Magazin demonstrativ',
      'Mai multe':'Mai multe opțiuni'
    };
    notify(messages[label]||label);
  });
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
