/* Web FP · barra superior comuna i tema (clar / fosc / automàtic).
   Ús a cada pàgina:
     <script src="../compartit/barra.js"></script>   (dins del <head>, perquè el tema s'apliqui abans de pintar)
     <div id="fp-barra" data-app="cobertures" data-arrel="../"></div>   (al principi del <body>)
   data-app: portada | cobertures | aules | programacions | passa-no-passa
   data-arrel: camí fins a la carpeta principal de la web ("" a la portada, "../" a les aplicacions). */
(function(){
  var CLAU='fp.tema';
  var APPS=[
    {id:'cobertures',nom:'Suplències',ruta:'cobertures/index.html'},
    {id:'aules',nom:'Aules',ruta:'aules/index.html'},
    {id:'programacions',nom:'Programacions',ruta:'programacions/index.html'},
    {id:'passa-no-passa',nom:'Passa no passa',ruta:'passa-no-passa/index.html'}
  ];
  var NOMS={auto:'automàtic',clar:'clar',fosc:'fosc'};

  function llegeix(){try{return localStorage.getItem(CLAU)||'auto'}catch(e){return 'auto'}}
  function aplica(t){
    var r=document.documentElement;
    if(t==='clar')r.setAttribute('data-theme','light');
    else if(t==='fosc')r.setAttribute('data-theme','dark');
    else r.removeAttribute('data-theme');
    var b=document.getElementById('fp-tema');
    if(b)b.textContent='Tema: '+NOMS[t];
  }
  aplica(llegeix());

  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}

  function pinta(){
    var el=document.getElementById('fp-barra');
    if(!el)return;
    var app=el.getAttribute('data-app')||'';
    var arrel=el.getAttribute('data-arrel')||'';
    var nav=APPS.map(function(a){
      return '<a href="'+esc(arrel+a.ruta)+'"'+(a.id===app?' aria-current="page"':'')+'>'+esc(a.nom)+'</a>';
    }).join('');
    el.className='fpbar';
    el.setAttribute('role','banner');
    el.innerHTML='<div class="fpbar-in">'+
      '<a class="fpbar-home" href="'+esc(arrel+'index.html')+'" title="Anar a la portada">'+
        '<span class="fpbar-logo"><img src="'+esc(arrel+'compartit/logo/logo-barra.png')+'" alt="Jesuïtes El Clot"></span>'+
        '<span class="fpbar-name">Aplicacions FP</span></a>'+
      '<nav class="fpbar-nav" aria-label="Aplicacions">'+nav+'</nav>'+
      '<button type="button" class="fpbar-theme" id="fp-tema" title="Canviar entre automàtic, clar i fosc"></button>'+
      '</div>';
    var b=document.getElementById('fp-tema');
    b.onclick=function(){
      var ordre=['auto','clar','fosc'];
      var t=ordre[(ordre.indexOf(llegeix())+1)%ordre.length];
      try{localStorage.setItem(CLAU,t)}catch(e){}
      aplica(t);
    };
    aplica(llegeix());
    registraFora(arrel);
  }

  /* Funcionament sense connexió: el fitxer sw.js de la carpeta principal guarda una còpia
     de l'aplicació (mai dades) al navegador. Només funciona quan la web es publica (https o localhost),
     no obrint els fitxers amb doble clic. */
  function registraFora(arrel){
    if(!('serviceWorker' in navigator))return;
    if(location.protocol!=='https:'&&location.hostname!=='localhost'&&location.hostname!=='127.0.0.1')return;
    navigator.serviceWorker.register(arrel+'sw.js',{scope:arrel||'./'}).catch(function(){});
  }

  /* Si es canvia el tema en una altra pestanya, s'aplica també aquí */
  window.addEventListener('storage',function(e){if(e.key===CLAU)aplica(llegeix())});

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pinta);
  else pinta();
})();
