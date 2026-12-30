const hiduke = document.querySelector('#hiduke');
const tokei = document.querySelector('#tokei');

function hyouji(){
  const ima = new Date();

  hiduke.textContent = ima.toLocaleDateString('ja-JP',{
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });
  tokei.textContent = ima.toLocaleTimeString('ja-JP')
}

hyouji();

setInterval(hyouji, 1000);
