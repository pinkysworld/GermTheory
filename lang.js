(function(){
  var l;
  try{l=localStorage.getItem('gt_lang')}catch(e){}
  var requested=new URLSearchParams(location.search).get("lang");
  if(requested==="de"||requested==="en"){l=requested}
  if(!l){l=(navigator.language||'de').slice(0,2)==='de'?'de':'en'}
  document.documentElement.lang=l;
  window.toggleLang=function(){
    l=l==='de'?'en':'de';document.documentElement.lang=l;
    if(requested==="de"||requested==="en"){
      var url=new URL(location.href); url.searchParams.set("lang",l);
      history.replaceState(null,"",url); requested=l;
    }
    try{localStorage.setItem('gt_lang',l)}catch(e){}
  };
})();
