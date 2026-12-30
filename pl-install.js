/* Point League - aiuto all'installazione della PWA (player e player57).
   Mostra una barra in basso SOLO se: telefono, app non ancora installata, non rimandata. Su PC non compare mai.
   Android/Chrome: pulsante "Installa" (apre la conferma del browser). iPhone: istruzioni (Apple non permette un pulsante).
   Uso: caricare questo file nella radice del repository GitHub Pages e, in player/index.html e player57/index.html,
   aggiungere prima della chiusura del body una riga script con src="../pl-install.js" (vedi LEGGIMI). */
(function() {
  var KEY = 'pl_inst_hide';
  function standalone() { try { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; } catch (e) { return false; } }
  if (standalone()) return;
  var forza = /[?&]install=1(&|$)/.test(location.search);   // arrivati dal banner "Meglio con l'app": mostra sempre le istruzioni
  if (!forza) { try { var h = Number(localStorage.getItem(KEY)); if (h && Date.now() < h) return; } catch (e) {} }
  var ua = navigator.userAgent || '';
  var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  if (!ios && !android) return;
  var bar = null, evt = null;
  function nascondi(giorni) { try { localStorage.setItem(KEY, String(Date.now() + giorni * 864e5)); } catch (e) {} if (bar && bar.parentNode) bar.parentNode.removeChild(bar); bar = null; }
  function mostra(html, bottone, azione) {
    if (bar) return;
    bar = document.createElement('div'); bar.id = 'pl-install';
    bar.setAttribute('style', 'position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:2147483647;background:#0b2a5b;color:#fff;border-radius:14px;padding:12px 14px;font:15px/1.35 -apple-system,Segoe UI,Roboto,Arial,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35);display:flex;gap:10px;align-items:center;flex-wrap:wrap');
    bar.innerHTML = '<div style="flex:1 1 180px">' + html + '</div><div style="display:flex;gap:8px">' +
      (bottone ? '<button id="pl-i-ok" style="background:#ffd400;color:#0b2a5b;border:0;border-radius:10px;padding:9px 14px;font:700 14px inherit;font-family:inherit">' + bottone + '</button>' : '') +
      '<button id="pl-i-no" style="background:transparent;color:#cfd8ea;border:1px solid #5f78a6;border-radius:10px;padding:9px 12px;font:14px inherit;font-family:inherit">Non ora</button></div>';
    document.body.appendChild(bar);
    var ok = document.getElementById('pl-i-ok'); if (ok) ok.onclick = azione;
    document.getElementById('pl-i-no').onclick = function() { nascondi(7); };
  }
  window.addEventListener('appinstalled', function() { nascondi(3650); });
  window.addEventListener('beforeinstallprompt', function(e) {     // Android/Chrome: il browser ci consegna il pulsante di installazione
    e.preventDefault(); evt = e;
    mostra('\ud83d\udcf2 <b>Installa Point League</b> sul telefono: si apre con un tocco.', 'Installa', function() {
      if (!evt) return; evt.prompt();
      Promise.resolve(evt.userChoice).then(function(r) { evt = null; nascondi(r && r.outcome === 'accepted' ? 3650 : 7); });
    });
  });
  if (ios) {   // iPhone/iPad: nessuna API di installazione, solo istruzioni. Fuori da Safari non si puo' installare.
    var safari = !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(ua);
    function pronto() {
      var passi = safari
        ? '<div style="font-weight:700;font-size:16px;margin-bottom:6px">\ud83d\udcf2 Installa Point League sul tuo iPhone</div>' +
          '<ol style="margin:0 0 6px 20px;padding:0">' +
          '<li>Tocca <b>Condividi</b> <span style="font-size:18px">\u2b06\ufe0e</span> (il quadrato con la freccia, in basso)</li>' +
          '<li>Scorri e scegli <b>Aggiungi a Home</b></li>' +
          '<li>Tocca <b>Aggiungi</b> in alto a destra</li></ol>' +
          '<div style="text-align:center;font-size:22px;line-height:1">\u2b07\ufe0e</div>'
        : '<div style="font-weight:700;font-size:16px;margin-bottom:6px">\ud83d\udcf2 Apri questa pagina in Safari</div>' +
          'Su iPhone l\'installazione funziona solo da <b>Safari</b>. Copia l\'indirizzo, aprilo in Safari e poi: Condividi \u2192 Aggiungi a Home.';
      mostra(passi, null, null);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function() { setTimeout(pronto, 800); }); else setTimeout(pronto, 800);
  }
  if (android && forza) setTimeout(function() {   // se Chrome non ha offerto il pulsante, istruzioni a mano
    mostra('\ud83d\udcf2 <b>Installa Point League</b>: tocca il menu <b>\u22ee</b> in alto a destra, poi <b>Installa app</b> (o "Aggiungi a schermata Home").', null, null);
  }, 2500);
})();
