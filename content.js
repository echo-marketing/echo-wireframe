/* 콘텐츠 상세: 목차 현재 위치 표시 */
(function(){
  var links=[].slice.call(document.querySelectorAll('.c-toc a'));
  if(!links.length)return;
  var targets=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))});
  function spy(){
    var off=(typeof hdrOff==='function'?hdrOff():120)+40, cur=0;
    targets.forEach(function(el,i){if(el&&el.getBoundingClientRect().top<=off)cur=i});
    links.forEach(function(a,i){a.classList.toggle('on',i===cur)});
  }
  addEventListener('scroll',spy,{passive:true});spy();
})();
