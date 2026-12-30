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

// 画面を消さないでと、スマホに頼む
async function kesanaide() {
  try {
    await navigator.wakeLock.request('screen');
  } catch (e) {
    console.log(e);   // 断られたときは、何もしない
  }
}

kesanaide();   // 開いたときに頼む

// 別のアプリから戻ってきたら、もう一度頼む
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    kesanaide();
  }
});
