ECHO Marketing 홈페이지 와이어프레임 v2 (핵심 콘텐츠 10개 반영)

■ 구성 (총 17페이지)
- 기본 페이지 7개: index.html(HOME), about.html, work.html, tech.html, career.html, news.html(NEWSROOM), contact.html
- 콘텐츠 상세 10개: contents/01.html ~ contents/10.html
  · ENTERPRISE 01~04 / COMMERCE 05~06 / GLOBAL 07~08 / TECH 09~10
- assets/
  · 01.svg ~ 10.svg : 콘텐츠 대표 이미지(카드 썸네일 겸용)
  · css/content.css : 상세 페이지 공통 디자인 시스템
  · css/work.css, css/tech.css : WORK·TECH 페이지 스타일(파일 크기 제한 대응으로 분리)
  · js/content.js : 상세 페이지 목차 위치 표시
  · js/content-data.js : 콘텐츠 10개 목록과 태그 (CMS 연동 전 임시 데이터 · 태그를 붙이면 해당 영역에 자동 노출)
      work:enterprise / work:commerce / work:global
      tech:ai-solution / tech:data-infra / tech:dev   → TECH 'TECHNOLOGY IN ACTION' 목록
  · js/content-rail.js : WORK '성공사례 및 인사이트' 슬라이드
  · js/content-tags.js : TECH 목록에 태그 기준으로 콘텐츠 표시
  · css/rail.css : 위 세 영역의 스타일
  · js/work-areas.js : WORK 사업 영역 본문(파일 크기 제한 대응으로 분리, 화면은 동일)

■ 업로드
- 이 폴더 안의 파일과 폴더(assets, contents)를 저장소 맨 바깥에 그대로 올리면 됩니다.
- 모든 경로는 상대 경로입니다. 가장 큰 파일도 60KB 미만입니다.

■ 표시 규칙
- 노란 점선 박스: 사례 · 정량 지표 · 실제 솔루션 화면 등 추가 확인 후 교체할 영역
- 도식 하단 "※ 이해를 돕기 위한 예시": 개념 설명용 수치(실제 데이터 아님)
- 원고 본문은 축약·재작성 없이 반영했습니다. 원고의 편집 메모(→ 표시, 연관 콘텐츠 메모, 시각 자료 메모)는
  본문에서 제외하고 도식 캡션·검토용 박스로 옮겼습니다.
