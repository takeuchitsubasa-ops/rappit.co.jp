(function(){
var f=document.getElementById('rq');if(!f)return;
var EP='https://script.google.com/macros/s/AKfycbwMBu4dDKdsGgq6FczFki-glBZvnC-6FqD1vw2O6gZmeLUw2rY1ELrIjxlli5k77ykzmw/exec';
var btn=f.querySelector('button'),err=f.querySelector('.rq-err'),box=f.querySelector('.rq-in'),done=f.querySelector('.rq-done');
var src=f.getAttribute('data-src')||'hp';try{var q=new URLSearchParams(location.search);src=q.get('src')||q.get('utm_content')||q.get('utm_source')||src}catch(e){}
function val(n){var el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''}
function show(m){err.textContent=m;err.hidden=!m}
// 12/7 資料を選ぶ（AI／マーケ）。マーケを選んだ時は、受け口がマーケの資料を送るよう page を /imadoki-marke/ にする
function doc(){var r=document.querySelector('input[name="doc"]:checked');return r?r.value:'ai'}
var open=document.getElementById('rq-open');
function sync(){if(open)open.href=doc()==='marke'?'imadoki-marke/imadoki-marke-shiryo.pdf':'ai/x/rappit-kaisha-shokai.pdf'}
[].forEach.call(document.querySelectorAll('input[name="doc"]'),function(r){r.addEventListener('change',sync)});
[].forEach.call(document.querySelectorAll('a[data-doc]'),function(a){a.addEventListener('click',function(){var r=document.querySelector('input[name="doc"][value="'+a.getAttribute('data-doc')+'"]');if(r){r.checked=true;sync()}})});
sync();
f.addEventListener('submit',function(ev){
  ev.preventDefault();if(btn.disabled)return;
  var mk=doc()==='marke';
  var d={kind:f.getAttribute('data-kind')||'資料請求',name:val('name'),email:val('email'),company:val('company'),size:val('size'),message:'',src:mk?src+'-marke':src,page:mk?'/imadoki-marke/':location.pathname,hp:val('website')};
  var miss=['name','email','company','size'].filter(function(n){return !d[n]})[0];
  if(miss){show('お名前・メールアドレス・会社名（屋号）・従業員数をご入力ください。');f.querySelector('[name="'+miss+'"]').focus();return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)){show('メールアドレスをご確認ください。');f.querySelector('[name="email"]').focus();return}
  show('');btn.disabled=true;btn.textContent='送信しています';
  fetch(EP,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)})
   .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j||!j.ok)throw 0;try{gtag('event','generate_lead',{form_kind:d.kind,page_path:location.pathname})}catch(e){}
     sync();box.hidden=true;done.hidden=false;done.focus({preventScroll:true});f.scrollIntoView({block:'center'})})
   .catch(function(){btn.disabled=false;btn.textContent='資料を請求する';show('送信できませんでした。お手数ですが、時間をおいて、もう一度お試しください。')});
});
})();
