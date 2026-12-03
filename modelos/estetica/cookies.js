/* Aviso de cookies (kit LGPD).
   O Pixel da Meta e o Google Analytics SÓ carregam depois do "Aceitar".
   Uso no <head>:
     <script>window.CONSENTIMENTO = { pixel: "ID_DO_PIXEL", ga4: "G-XXXXXXX" };</script>
     <script src="cookies.js" defer></script>
   Link para mudar a escolha (rodapé): <a href="#" onclick="abrirCookies();return false">Preferências de cookies</a>
*/
(function () {
  var CHAVE = "consentimento_cookies_v1";
  var cfg = window.CONSENTIMENTO || {};

  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  function ligarRastreamento() {
    if (cfg.pixel && !window.fbq) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0;
        t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", cfg.pixel); fbq("track", "PageView");
    }
    if (cfg.ga4 && !window.gtag) {
      var s = document.createElement("script"); s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + cfg.ga4; document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag("js", new Date()); gtag("config", cfg.ga4);
    }
  }

  function css() {
    if (document.getElementById("ck-css")) return;
    var st = document.createElement("style"); st.id = "ck-css";
    st.textContent =
      "#ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#1b1d22;" +
      "border:1px solid #ddd;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:16px;font:15px/1.5 system-ui,sans-serif}" +
      "#ck p{margin:0 0 12px}#ck a{color:#0f5f58}#ck .b{display:flex;gap:8px;flex-wrap:wrap}" +
      "#ck button{flex:1;min-width:130px;padding:11px 14px;border-radius:10px;font:600 15px system-ui,sans-serif;cursor:pointer;border:1.5px solid #1b1d22;background:#fff;color:#1b1d22}" +
      "#ck button.ok{background:#1b1d22;color:#fff}#ck button:focus-visible{outline:3px solid #0f5f58;outline-offset:2px}";
    document.head.appendChild(st);
  }

  function mostrar() {
    css();
    var velho = document.getElementById("ck"); if (velho) velho.remove();
    var d = document.createElement("div");
    d.id = "ck"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Aviso de cookies");
    d.innerHTML = '<p>Usamos cookies para o site funcionar e, se você permitir, para medir visitas e melhorar nossos anúncios. ' +
      'Veja a <a href="privacidade.html">Política de Privacidade</a>.</p>' +
      '<div class="b"><button type="button" class="nao">Só os essenciais</button><button type="button" class="ok">Aceitar</button></div>';
    document.body.appendChild(d);
    d.querySelector(".ok").onclick = function () { gravar("sim"); d.remove(); ligarRastreamento(); };
    d.querySelector(".nao").onclick = function () {
      var antes = ler(); gravar("nao"); d.remove();
      if (antes === "sim") location.reload(); // tira o rastreamento que já estava carregado
    };
    d.querySelector(".ok").focus();
  }

  window.abrirCookies = mostrar;
  function iniciar() { var v = ler(); if (v === "sim") ligarRastreamento(); else if (v !== "nao") mostrar(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
