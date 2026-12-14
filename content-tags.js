/* =========================================================
   태그 기반 콘텐츠 노출 (CMS 태깅 방식 시뮬레이션)
   - [data-cms-feed="tech"]          : tech:* 태그 콘텐츠를 TECH 'TECHNOLOGY IN ACTION' 목록 맨 앞에 추가
   ========================================================= */
(function(){
  var DATA = window.ECHO_CONTENTS || [];
  var TECH_CAT = {'tech:ai-solution':'AI 솔루션','tech:data-infra':'데이터 인프라','tech:dev':'기술 개발'};
  function has(d,tag){return d.tags.indexOf(tag)>-1}

  document.querySelectorAll('[data-cms-feed="tech"]').forEach(function(grid){
    var html = DATA.filter(function(d){return d.tags.some(function(t){return t.indexOf('tech:')===0})}).map(function(d){
      var tag = d.tags.filter(function(t){return TECH_CAT[t]})[0];
      return '<article class="article cms-item" data-cat="'+TECH_CAT[tag]+'" data-tags="'+d.tags.join(' ')+'">' +
        '<a href="content-'+d.id+'.html"><div class="thumb cms-thumb"><img src="thumb-'+d.id+'.svg" alt=""></div>' +
        '<div class="category">'+(d.techLabel||TECH_CAT[tag])+'</div><h3>'+d.title+'</h3><span class="cms-more">자세히 보기 →</span></a></article>';
    }).join('');
    grid.insertAdjacentHTML('afterbegin', html);
  });

  document.querySelectorAll('[data-cms-related]').forEach(function(box){
    var tag = box.dataset.cmsRelated, max = +(box.dataset.max||3);
    var list = DATA.filter(function(d){return has(d,tag)});
    if(!list.length){box.hidden=true;return}
    box.innerHTML = '<p class="talent-rel-h">연관 콘텐츠</p><ul>' + list.slice(0,max).map(function(d){
      return '<li><a href="content-'+d.id+'.html"><span>'+d.area+'</span>'+d.title+'<i>→</i></a></li>';
    }).join('') + '</ul>';
  });
})();
