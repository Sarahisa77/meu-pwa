//primeira verificação do navegador para service worker
if ('serviceWorker' in navigator) {
  //esse comando diz ao navegador para esperar o carregamento dapagina imnteira 
  window.addEventListener('load', () => {
    //ele pede para epgar o narquivo sw.js e registrar como service worker 
    navigator.serviceWorker.register('/sw.js')
    // se a resposta for positiva ele mmostra uma mensagem no console diznedo que deu certo
      .then(reg => console.log('Service Worker registrado', reg))
      //é a resposta negatova caso der erro 
      .catch(err => console.log('Service Worker falhou', err));
  });
}
a