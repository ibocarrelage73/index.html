// IBO CARRELAGE — consentement cookies (GA4)
(function(){
  var KEY='ibo-cookie-consent';
  function grant(){ if(typeof gtag==='function'){ gtag('consent','update',{'analytics_storage':'granted'}); } }
  var choice=null; try{ choice=localStorage.getItem(KEY); }catch(e){}
  if(choice==='accepted'){ grant(); return; }
  if(choice==='refused'){ return; }
  function show(){
    if(document.getElementById('ibo-cookie-banner')) return;
    var b=document.createElement('div'); b.id='ibo-cookie-banner';
    b.setAttribute('role','dialog'); b.setAttribute('aria-label','Cookies');
    b.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;background:#111827;color:#fff;border-radius:16px;padding:16px 18px;box-shadow:0 10px 30px rgba(0,0,0,.35);font-family:inherit;max-width:560px;margin:0 auto';
    b.innerHTML='<p style="margin:0 0 12px;font-size:14px;line-height:1.5">Nous utilisons des cookies de mesure d\'audience (Google Analytics) pour améliorer le site. Vous pouvez accepter ou refuser. <a href="/mentions-legales.html#cookies" style="color:#fca5a5;text-decoration:underline">En savoir plus</a></p>'
      +'<div style="display:flex;gap:10px;flex-wrap:wrap"><button id="ibo-cookie-accept" style="background:#dc2626;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-weight:800;cursor:pointer">Accepter</button>'
      +'<button id="ibo-cookie-refuse" style="background:transparent;color:#fff;border:1px solid #9ca3af;border-radius:10px;padding:10px 18px;font-weight:800;cursor:pointer">Refuser</button></div>';
    document.body.appendChild(b);
    document.getElementById('ibo-cookie-accept').onclick=function(){ try{localStorage.setItem(KEY,'accepted');}catch(e){} grant(); b.remove(); };
    document.getElementById('ibo-cookie-refuse').onclick=function(){ try{localStorage.setItem(KEY,'refused');}catch(e){} b.remove(); };
  }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',show); } else { show(); }
})();
