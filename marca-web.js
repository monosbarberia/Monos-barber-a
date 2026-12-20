(function(){
  var B="https://ldxxflhwpyzldisydhmd.supabase.co/storage/v1/object/public/marca/";
  function aplica(a){
    var i=document.querySelector("img.logo");
    if(i){var u=a.logo?B+encodeURIComponent(a.logo):"logo.png";
      if(i.getAttribute("src")!==u)i.src=u}
    var f=a.favicon?B+encodeURIComponent(a.favicon):"favicon.jpg";
    document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach(function(l){
      l.removeAttribute("sizes");l.removeAttribute("type");
      if(l.getAttribute("href")!==f)l.href=f});
  }
  try{aplica(JSON.parse(localStorage.getItem("marca")||"{}"))}catch(e){}
  fetch("https://ldxxflhwpyzldisydhmd.supabase.co/rest/v1/ajustes_web?id=eq.1&select=logo,favicon",
    {headers:{apikey:"sb_publishable_zYVUWmP8r6s21WegS23RxQ_G-MOf1TH"}})
  .then(function(r){return r.json()})
  .then(function(d){var a=d&&d[0];if(!a)return;localStorage.setItem("marca",JSON.stringify(a));aplica(a)})
  .catch(function(){});
})();
