/* Business Information: 펼칠 때만 내용을 만들어 넣음 (원문 HTML에 텍스트 없음) */
(function(){var b=document.querySelector('.fb-biz-btn'),p=document.getElementById('fbBiz');if(!b||!p)return;
var D='W1si7IOB7Zi4IiwgIuOInOyXkOy9lOuniOy8gO2MhSJdLCBbIuuMgO2RnOydtOyCrCIsICLsobDshLjsm5AiXSwgWyLsgqzsl4XsnpDrk7HroZ3rsojtmLgiLCAiW+2ZleyduCDtlYTsmpRdIl0sIFsi7KO87IaMIiwgIlvtmZXsnbgg7ZWE7JqUXSJdLCBbIuuMgO2RnOyghO2ZlCIsICJb7ZmV7J24IO2VhOyalF0iXSwgWyLrjIDtkZwg7J2066mU7J28IiwgIlvtmZXsnbgg7ZWE7JqUXSJdXQ==';
function dec(s){return JSON.parse(decodeURIComponent(escape(atob(s))))}
b.addEventListener('click',function(){var open=b.getAttribute('aria-expanded')==='true';
if(!open&&!p.dataset.ready){p.innerHTML='<dl>'+dec(D).map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>'}).join('')+'</dl>';p.dataset.ready='1'}
b.setAttribute('aria-expanded',String(!open));p.hidden=open;});})();
