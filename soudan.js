(function(){
var f=document.getElementById('sd');if(!f)return;
var EP='https://script.google.com/macros/s/AKfycbwMBu4dDKdsGgq6FczFki-glBZvnC-6FqD1vw2O6gZmeLUw2rY1ELrIjxlli5k77ykzmw/exec';
var BOOK='https://calendar.google.com/calendar/appointments/schedules/AcZssZ22UInD1GLLEt0wSn90bUMRkBfsKuHQ0HTt7bIdy24QhfE3XTHQ6lD46czwwAEPf--35vl9U_lY?gv=true';
var btn=f.querySelector('button'),err=f.querySelector('.rq-err'),box=f.querySelector('.rq-in'),done=f.querySelector('.rq-done'),cal=document.getElementById('sd-cal');
var src='hp';try{var q=new URLSearchParams(location.search);src=q.get('src')||q.get('utm_content')||q.get('utm_source')||src}catch(e){}
function val(n){var el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''}
function show(m){err.textContent=m;err.hidden=!m}
f.addEventListener('submit',function(ev){
  ev.preventDefault();if(btn.disabled)return;
  var d={kind:'無料相談',name:val('name'),email:val('email'),company:val('company'),size:val('size'),message:val('message'),src:src,page:location.pathname,hp:val('website')};
  var miss=['name','email','company','size'].filter(function(n){return !d[n]})[0];
  if(miss){show('お名前・メールアドレス・会社名（屋号）・従業員数をご入力ください。');f.querySelector('[name="'+miss+'"]').focus();return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)){show('メールアドレスをご確認ください。');f.querySelector('[name="email"]').focus();return}
  show('');btn.disabled=true;btn.textContent='送信しています';
  fetch(EP,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)})
   .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j||!j.ok)throw 0;try{gtag('event','generate_lead',{form_kind:d.kind,page_path:location.pathname})}catch(e){}
     var i=document.createElement('iframe');i.src=BOOK;i.title='相談の日時を選ぶ';i.className='cal-frame';cal.appendChild(i);
     box.hidden=true;done.hidden=false;f.classList.add('wide');done.focus({preventScroll:true});f.scrollIntoView({block:'start'})})
   .catch(function(){btn.disabled=false;btn.textContent='無料で相談を申し込む';show('送信できませんでした。お手数ですが、時間をおいて、もう一度お試しください。')});
});
})();
