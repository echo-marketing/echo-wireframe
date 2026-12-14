/* =========================================================
   공통 콘텐츠 슬라이드 (WORK · TECH · CAREER 하단)
   - 10개 상세 콘텐츠를 한곳에서 관리하고 각 페이지에 같은 방식으로 노출
   - data-focus="tech|work"     : 해당 페이지와 관련된 콘텐츠를 앞쪽에 배치
   - data-layout="grid"      : 슬라이드 대신 전체 콘텐츠를 한 번에 그리드로 노출 (WORK)
   - data-kind-tabs="1"         : 성공사례 / 인사이트 분류 탭 추가 (WORK)
   - 페이지 어디서든 a[data-kind] / a[data-area] 클릭 시 해당 분류로 이동
   ========================================================= */
(function(){
  var DATA = window.ECHO_CONTENTS || [];
  var AREAS = ['전체','엔터프라이즈','커머스','글로벌','테크'];
  var KINDS = ['전체','성공사례','인사이트'];

  document.querySelectorAll('.crail').forEach(function(root){
    var focus = root.dataset.focus || '';
    var grid = root.dataset.layout === 'grid';
    if(grid) root.classList.add('is-grid');
    var state = {area:'전체', kind:'전체'};
    var order = DATA.slice();
    if(focus==='tech') order.sort(function(a,b){return (b.area==='TECH')-(a.area==='TECH')});

    var tabsHtml = '<div class="crail-tabs" role="tablist" aria-label="콘텐츠 분야">' +
      AREAS.map(function(a){return '<button type="button" data-area="'+a+'">'+a+'</button>'}).join('') + '</div>';
    if(root.dataset.kindTabs) tabsHtml += '<div class="crail-tabs sub" role="tablist" aria-label="콘텐츠 유형">' +
      KINDS.map(function(k){return '<button type="button" data-kind="'+k+'">'+k+'</button>'}).join('') + '</div>';

    root.innerHTML =
      '<div class="crail-head"><div class="crail-filters">'+tabsHtml+'</div>' +
      '<div class="crail-ctrl"><span class="crail-count" aria-live="polite"></span>' +
      '<button type="button" class="crail-btn prev" aria-label="이전 콘텐츠">←</button>' +
      '<button type="button" class="crail-btn next" aria-label="다음 콘텐츠">→</button></div></div>' +
      '<div class="crail-track" tabindex="0" aria-label="콘텐츠 목록"></div>' +
      '<div class="crail-bar"><i></i></div>' +
      '<p class="crail-empty" hidden>해당 분류의 콘텐츠가 없습니다.</p>';

    var track = root.querySelector('.crail-track');
    var bar = root.querySelector('.crail-bar i');
    var count = root.querySelector('.crail-count');

    function render(){
      var list = order.filter(function(d){
        return (state.area==='전체'||d.areaKo===state.area) && (state.kind==='전체'||d.kind===state.kind);
      });
      track.innerHTML = list.map(function(d){
        return '<a class="crail-card" href="content-'+d.id+'.html">' +
          '<div class="crail-th"><img src="thumb-'+d.id+'.svg" alt="" loading="lazy"></div>' +
          '<span class="crail-cat">'+d.area+' · '+d.kind+'</span>' +
          '<h3>'+d.title+'</h3><p>'+d.sub+'</p><span class="crail-more">Read more →</span></a>';
      }).join('');
      root.querySelector('.crail-empty').hidden = list.length>0;
      root.querySelectorAll('[data-area]').forEach(function(b){var on=b.dataset.area===state.area;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
      root.querySelectorAll('[data-kind]').forEach(function(b){var on=b.dataset.kind===state.kind;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
      track.scrollLeft = 0;
      update();
    }
    function step(){var c=track.querySelector('.crail-card');return c?c.getBoundingClientRect().width+20:300}
    function update(){
      if(grid){ count.textContent = '총 ' + track.children.length + '개'; return; }
      var max = track.scrollWidth - track.clientWidth;
      var n = track.children.length;
      var first = n ? Math.min(n, Math.round(track.scrollLeft/step())+1) : 0;
      var vis = n ? Math.max(1, Math.round(track.clientWidth/step())) : 0;
      count.textContent = n ? (first + (vis>1 ? '–' + Math.min(n, first+vis-1) : '') + ' / ' + n) : '0 / 0';
      bar.style.width = n ? Math.min(100, (track.clientWidth/track.scrollWidth)*100) + '%' : '0';
      bar.style.marginLeft = max>0 ? (track.scrollLeft/track.scrollWidth*100) + '%' : '0';
      root.querySelector('.prev').disabled = track.scrollLeft <= 2;
      root.querySelector('.next').disabled = track.scrollLeft >= max-2;
    }
    root.querySelector('.prev').onclick = function(){track.scrollBy({left:-step(),behavior:'smooth'})};
    root.querySelector('.next').onclick = function(){track.scrollBy({left:step(),behavior:'smooth'})};
    track.addEventListener('scroll', update, {passive:true});
    addEventListener('resize', update);
    track.addEventListener('keydown', function(e){
      if(e.key==='ArrowRight'){e.preventDefault();track.scrollBy({left:step(),behavior:'smooth'})}
      if(e.key==='ArrowLeft'){e.preventDefault();track.scrollBy({left:-step(),behavior:'smooth'})}
    });
    /* 마우스 드래그로 넘기기 */
    var down=false,sx=0,sl=0,moved=false;
    track.addEventListener('mousedown',function(e){down=true;moved=false;sx=e.pageX;sl=track.scrollLeft;track.classList.add('drag')});
    addEventListener('mouseup',function(){down=false;track.classList.remove('drag')});
    track.addEventListener('mousemove',function(e){if(!down)return;var dx=e.pageX-sx;if(Math.abs(dx)>4)moved=true;track.scrollLeft=sl-dx});
    track.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false}},true);

    root.addEventListener('click', function(e){
      var b = e.target.closest('button[data-area],button[data-kind]');
      if(!b) return;
      if(b.dataset.area) state.area=b.dataset.area;
      if(b.dataset.kind) state.kind=b.dataset.kind;
      render();
    });
    /* 메뉴·푸터의 성공사례/인사이트 링크와 연동 */
    document.querySelectorAll('a[data-kind],a[data-area]').forEach(function(a){
      if(root.contains(a)) return;
      a.addEventListener('click', function(){
        state = {area:a.dataset.area||'전체', kind:a.dataset.kind||'전체'};
        render();
      });
    });
    render();
  });
})();
